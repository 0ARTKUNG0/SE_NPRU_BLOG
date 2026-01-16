const multer = require("multer");
const path = require("path");
const { bucket } = require("../config/firebase.config");

// Set Storage Engine with multer
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5000000 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        checkFileType(file, cb);
    }
}).single("cover");

function checkFileType(file, cb) {
    const filetypes = /jpg|jpeg|png|gif|webp/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb("Error: Images Only!");
    }
}

// Upload to Firebase using Admin SDK
async function uploadToFirebase(req, res, next) {
    if (!req.file) {
        // No file uploaded, continue without cover
        next();
        return;
    }

    // Create unique filename
    const timestamp = Date.now();
    const fileName = `covers/${timestamp}_${req.file.originalname}`;
    
    const blob = bucket.file(fileName);
    const blobStream = blob.createWriteStream({
        metadata: {
            contentType: req.file.mimetype,
        }
    });

    blobStream.on('error', (error) => {
        console.error("Firebase upload error:", error);
        res.status(500).json({ message: error.message || "Something went wrong while uploading to Firebase" });
    });

    blobStream.on('finish', async () => {
        try {
            // Make the file publicly accessible
            await blob.makePublic();
            
            // Get the public URL
            req.firebaseUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;
            next();
        } catch (error) {
            console.error("Error making file public:", error);
            res.status(500).json({ message: "Error making file accessible" });
        }
    });

    blobStream.end(req.file.buffer);
}

const fileMiddleware = {
    upload,
    uploadToFirebase
};

module.exports = fileMiddleware;
