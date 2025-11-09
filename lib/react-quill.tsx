"use client";
import React from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

type texteditor = {
  name: string;
  value?: string;
  onChange: (e: any) => void; // eslint-disable-line @typescript-eslint/no-explicit-any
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

const ReactQuillEditor = ({ name, value, className, onChange }: texteditor) => {
  const handleQuillChange = (val: string) => {
    onChange({
      target: {
        name,
        value: val,
      },
    });
  };
  return (
    <ReactQuill
      theme="snow"
      value={value}
      modules={modules}
      onChange={handleQuillChange}
      className={className}
    />
  );
};

export default ReactQuillEditor;
