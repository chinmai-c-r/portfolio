"use client";

import { Button } from "@/components/ui/button";
import { Delete, UploadIcon } from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

const PDFUploader = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Handle file selection
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const pdfFiles = acceptedFiles.filter(
      (file) => file.type === "application/pdf"
    );
    setFiles((prev) => [...prev, ...pdfFiles]);
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: true,
  });

  // Remove a file from the list
  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // Upload files to API
  const handleUpload = async () => {
    if (files.length === 0) return;
    setUploading(true);
    setMessage(null);

    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (response.ok) {
        setMessage("Upload successful! 🎉");
        setFiles([]); // Clear files after success
      } else {
        setMessage(`Error: ${data.error || "Something went wrong!"}`);
      }
    } catch (error) {
      if (error instanceof Error)
        setMessage(`Upload failed. Please try again. ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 border rounded-lg shadow-md">
      {/* Drag & Drop Area */}
      <div
        {...getRootProps()}
        className="border-2 border-dashed p-6 rounded-lg cursor-pointer hover:bg-gray-100 text-center"
      >
        <input {...getInputProps()} />
        <UploadIcon className="mx-auto text-gray-600 text-3xl mb-2" />
        <p className="text-gray-600">
          Drag & drop PDFs here, or click to select
        </p>
      </div>

      {/* Selected Files List */}
      {files.length > 0 && (
        <ul className="mt-4">
          {files.map((file, index) => (
            <li
              key={index}
              className="flex justify-between items-center p-2 border-b text-gray-600"
            >
              {file.name}
              <button
                onClick={() => removeFile(index)}
                className="text-red-500 hover:text-red-700"
              >
                <Delete />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Upload Button */}
      <Button
        onClick={handleUpload}
        variant={"outline"}
        className="mt-4 w-full py-2 rounded-lg"
        disabled={uploading || files.length === 0}
      >
        {uploading ? "Uploading..." : "Upload PDFs"}
      </Button>

      {/* Upload Status Message */}
      {message && (
        <p className="mt-2 text-center text-sm text-gray-700">{message}</p>
      )}
    </div>
  );
};

export default PDFUploader;
