import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import postsService from "../services/posts.service";
import Editor from "../components/Editor";

const CreatePost = () => {
  const navigate = useNavigate();
  const editorRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    summary: "",
    content: "",
    coverPreview: "",
    coverFile: null,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // text input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // file input
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFormData((prev) => ({
      ...prev,
      coverFile: file,
      coverPreview: URL.createObjectURL(file),
    }));
    
    if (errors.cover) setErrors((prev) => ({ ...prev, cover: '' }));
  };

  // editor
  const handleContentChange = (value) => {
    setFormData((prev) => ({ ...prev, content: value }));
    if (errors.content) {
      setErrors((prev) => ({ ...prev, content: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.summary.trim()) newErrors.summary = 'Summary is required';
    
    const strippedContent = formData.content.replace(/<(.|\n)*?>/g, '').trim();
    if (!strippedContent) newErrors.content = 'Content is required';
    
    if (!formData.coverFile) newErrors.cover = 'Cover image is required';
    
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
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("summary", formData.summary);
      data.append("content", formData.content);

      if (formData.coverFile) {
        data.append("cover", formData.coverFile);
      }

      await postsService.createPost(data);

      await Swal.fire({
        icon: "success",
        title: "Created Successfully! 🎉",
      });

      navigate("/");
    } catch (error) {
      Swal.fire(
        "Error",
        error.response?.data?.message || error.message,
        "error"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="card bg-base-100 shadow-xl p-6">
        <h1 className="text-3xl font-bold mb-6 text-center">
          📝 Create New Post
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* TITLE */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Title *</span>
            </label>
            <input
              type="text"
              name="title"
              placeholder="Enter post title"
              className={`input input-bordered w-full ${errors.title ? 'input-error' : ''}`}
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <span className="text-error text-sm mt-1">{errors.title}</span>}
          </div>

          {/* COVER */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Cover Image *</span>
            </label>
            <input
              type="file"
              accept="image/*"
              className={`file-input file-input-bordered w-full ${errors.cover ? 'file-input-error' : ''}`}
              onChange={handleFileChange}
            />
            {errors.cover && <span className="text-error text-sm mt-1">{errors.cover}</span>}
          </div>

          {/* Preview */}
          {formData.coverPreview && (
            <img
              src={formData.coverPreview}
              alt="Preview"
              className="w-full h-48 object-cover rounded-lg"
            />
          )}

          {/* SUMMARY */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Summary *</span>
              <span className="label-text-alt">{formData.summary.length}/200</span>
            </label>
            <textarea
              name="summary"
              placeholder="Write a short summary"
              className={`textarea textarea-bordered w-full ${errors.summary ? 'textarea-error' : ''}`}
              rows={4}
              maxLength={200}
              value={formData.summary}
              onChange={handleChange}
            />
            {errors.summary && <span className="text-error text-sm mt-1">{errors.summary}</span>}
          </div>

          {/* CONTENT */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Content *</span>
            </label>
            <Editor
              ref={editorRef}
              value={formData.content}
              onChange={handleContentChange}
            />
            {errors.content && <span className="text-error text-sm mt-1">{errors.content}</span>}
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Creating...
              </>
            ) : (
              '🚀 Create Post'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
