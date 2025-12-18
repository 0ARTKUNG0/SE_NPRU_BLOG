import { useState } from 'react';

const PostForm = ({ initialData = {}, onSubmit, submitButtonText = 'Submit' }) => {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    summary: initialData.summary || '',
    content: initialData.content || '',
    cover: initialData.cover || ''
  });

  const [imagePreview, setImagePreview] = useState(initialData.cover || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData(prev => ({
          ...prev,
          cover: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await onSubmit(formData);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Title</span>
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter post title"
          className="input input-bordered w-full"
          required
        />
      </div>

      {/* Summary */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Summary</span>
        </label>
        <textarea
          name="summary"
          value={formData.summary}
          onChange={handleChange}
          placeholder="Enter a brief summary"
          className="textarea textarea-bordered h-24"
          required
        />
      </div>

      {/* Content */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Content</span>
        </label>
        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          placeholder="Enter post content"
          className="textarea textarea-bordered h-64"
          required
        />
      </div>

      {/* Upload Image */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Upload Image</span>
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="file-input file-input-bordered w-full"
        />
        <label className="label">
          <span className="label-text-alt">Or use existing image URL</span>
        </label>
        <input
          type="url"
          name="cover"
          value={formData.cover}
          onChange={(e) => {
            handleChange(e);
            setImagePreview(e.target.value);
          }}
          placeholder="Or enter image URL"
          className="input input-bordered w-full"
        />
      </div>

      {/* Submit Button */}
      <div className="form-control mt-6">
        <button 
          type="submit" 
          className={`btn btn-primary w-full ${isLoading ? 'loading' : ''}`}
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : submitButtonText}
        </button>
      </div>
    </form>
  );
};

export default PostForm;
