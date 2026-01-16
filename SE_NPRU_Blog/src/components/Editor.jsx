import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { forwardRef, useRef, useImperativeHandle } from "react";

const Editor = forwardRef(({ value, onChange, placeholder = "Write your content here..." }, ref) => {
  const quillRef = useRef(null);

  useImperativeHandle(ref, () => ({
    getEditor: () => quillRef.current?.getEditor(),
  }));

  const toolbarOptions = [
    [{ header: [1, 2, 3, false] }],
    [{ font: [] }],
    [{ size: ["small", false, "large", "huge"] }],

    ["bold", "italic", "underline", "strike"],
    [{ color: [] }, { background: [] }],

    [{ list: "ordered" }, { list: "bullet" }],
    [{ indent: "-1" }, { indent: "+1" }],
    [{ align: [] }],

    ["blockquote", "code-block"],
    ["link", "image"],

    ["clean"],
  ];

  const modules = {
    toolbar: toolbarOptions,
  };

  const formats = [
    "header",
    "font",
    "size",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "list",
    "indent",
    "align",
    "blockquote",
    "code-block",
    "link",
    "image",
  ];

  return (
    <div className="editor-container">
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        style={{
          minHeight: "300px",
          backgroundColor: "white",
        }}
      />
      <style>{`
        .editor-container .ql-container {
          min-height: 250px;
          font-size: 16px;
          line-height: 1.6;
          background: white;
        }
        .editor-container .ql-editor {
          min-height: 250px;
          color: #000000 !important;
        }
        .editor-container .ql-editor.ql-blank::before {
          color: #666666;
          font-style: italic;
        }
        .editor-container .ql-toolbar {
          background: #f8f9fa;
          border-radius: 8px 8px 0 0;
        }
        .editor-container .ql-container {
          border-radius: 0 0 8px 8px;
        }
      `}</style>
    </div>
  );
});

Editor.displayName = "Editor";

export default Editor;
