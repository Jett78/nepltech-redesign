"use client";
import React from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

type texteditor = {
  name: string;
  value?: string;
  className: string;
};

const modules = {
  toolbar: {
    container: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image", "video"],
      ["clean"],
    ],
  },
};

const ReactQuillEditor = ({ value, className }: texteditor) => {
  return (
    <ReactQuill
      theme="snow"
      value={value}
      modules={modules}
      className={className}
    />
  );
};

export default ReactQuillEditor;
