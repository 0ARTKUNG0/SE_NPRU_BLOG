import { useState, useRef, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import postsService from '../services/posts.service';
import Editor from '../components/Editor';
import { UserContext } from '../context/user.context';

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const editorRef = useRef(null);
  const { userInfo } = useContext(UserContext);

  const [form, setForm] = useState({
    title: '',
    summary: '',
    content: '',
    coverPreview: '',
    coverFile: null,
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load existing post data
  useEffect(() => {
    const loadPost = async () => {
      try {
        const response = await postsService.getPostById(id);
        const foundPost = response.data;
        
        if (!foundPost) {
          Swal.fire({
            title: 'Error!',
            text: 'Post not found',
            icon: 'error',
            confirmButtonText: 'OK'
          }).then(() => {
            navigate('/');
          });
          return;
        }

        // Check if current user is the post owner
        const postAuthorId = foundPost.author?._id || foundPost.author;
        if (userInfo?.id !== postAuthorId) {
          Swal.fire({
            title: 'Unauthorized!',
            text: 'You are not allowed to edit this post',
            icon: 'error',
            confirmButtonText: 'OK'
          }).then(() => {
            navigate('/');
          });
          return;
        }

        setForm({
          title: foundPost.title || '',
          summary: foundPost.summary || '',
          content: foundPost.content || '',
          coverPreview: foundPost.coverImage || '',
          coverFile: null
        });

      } catch (error) {
        console.error('Error loading post:', error);
        Swal.fire({
          title: 'Error!',
          text: 'Failed to load post',
          icon: 'error',
          confirmButtonText: 'OK'
        }).then(() => {
          navigate('/');
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadPost();
  }, [id, navigate, userInfo]);

  // Handle Text Inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Handle Editor Content
  const handleContentChange = (value) => {
    setForm((prev) => ({ ...prev, content: value }));
    if (errors.content) {
      setErrors((prev) => ({ ...prev, content: '' }));
    }
  };

  // Handle File Input
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid File',
        text: 'Please select an image file (JPG, PNG, GIF, or WebP)',
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      Swal.fire({
        icon: 'error',
        title: 'File Too Large',
        text: 'Image must be less than 5MB',
      });
      return;
    }

    setForm((prev) => ({
      ...prev,
      coverFile: file,
      coverPreview: URL.createObjectURL(file),
    }));
  };

  // Clear selected file
  const handleClearFile = () => {
    setForm((prev) => ({ ...prev, coverFile: null, coverPreview: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.summary.trim()) newErrors.summary = 'Summary is required';
    
    // Check content
    const strippedContent = form.content.replace(/<(.|\n)*?>/g, '').trim();
    if (!strippedContent) newErrors.content = 'Content is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      Swal.fire({
        icon: 'error',
        title: 'Validation Error',
        text: 'Please fill in all required fields.',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('summary', form.summary);
      formData.append('content', form.content);
      
      // If new file selected, send it; otherwise send existing coverImage URL
      if (form.coverFile) {
        formData.append('cover', form.coverFile);
      } else {
        formData.append('coverImage', form.coverPreview);
      }

      await postsService.updatePost(id, formData);

      await Swal.fire({
        title: 'Updated!',
        text: 'Your post has been successfully updated.',
        icon: 'success',
        confirmButtonText: 'Great!'
      });

      navigate(`/posts/${id}`);
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: 'Error',
        text: error.response?.data?.message || error.message || 'Failed to update post',
        icon: 'error'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-8">
      <div className="max-w-4xl mx-auto">
        <div className="card bg-base-100 shadow-xl overflow-hidden">
          <div className="card-body p-0">
            
            {/* Header */}
            <div className="bg-warning text-warning-content p-6 text-center">
              <h1 className="text-3xl font-bold">Edit Post</h1>
              <p className="opacity-80 mt-1">Update your story details</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
              
              {/* Title */}
              <div className="form-control w-full">
                <label className="label" htmlFor="title">
                  <span className="label-text font-semibold text-base">Title <span className="text-error">*</span></span>
                </label>
                <input 
                  type="text" 
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter an engaging title" 
                  className={`input input-bordered w-full focus:input-warning ${errors.title ? 'input-error' : ''}`} 
                />
                {errors.title && <label className="label"><span className="label-text-alt text-error">{errors.title}</span></label>}
              </div>

              {/* Summary */}
              <div className="form-control w-full">
                <label className="label" htmlFor="summary">
                  <span className="label-text font-semibold text-base">Summary <span className="text-error">*</span></span>
                  <span className="label-text-alt text-gray-500">{form.summary.length}/200</span>
                </label>
                <textarea 
                  id="summary"
                  name="summary"
                  value={form.summary}
                  onChange={handleChange}
                  maxLength={200}
                  placeholder="Write a short teaser (max 200 chars)" 
                  className={`textarea textarea-bordered w-full h-24 focus:textarea-warning ${errors.summary ? 'textarea-error' : ''}`} 
                ></textarea>
                {errors.summary && <label className="label"><span className="label-text-alt text-error">{errors.summary}</span></label>}
              </div>

              {/* Cover Image Upload */}
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-semibold text-base">Cover Image</span>
                </label>
                
                <input 
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="file-input file-input-bordered w-full"
                />
                <p className="text-sm text-gray-500 mt-1">Leave empty to keep current image</p>

                {/* Preview */}
                {form.coverPreview && (
                  <div className="mt-4 relative">
                    <img 
                      src={form.coverPreview} 
                      alt="Preview" 
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <button 
                      type="button"
                      onClick={handleClearFile}
                      className="btn btn-circle btn-sm btn-error absolute top-2 right-2"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>

              {/* Content Editor */}
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text font-semibold text-base">Content <span className="text-error">*</span></span>
                </label>
                <Editor
                  ref={editorRef}
                  value={form.content}
                  onChange={handleContentChange}
                  placeholder="Write your story here..."
                />
                {errors.content && <label className="label"><span className="label-text-alt text-error">{errors.content}</span></label>}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => navigate(-1)} 
                  className="btn btn-ghost flex-1"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-warning flex-1" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Updating...
                    </>
                  ) : (
                    '✏️ Update Post'
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditPost;
