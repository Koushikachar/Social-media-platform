"use client";

import { UploadDropzone } from "@/lib/uploadthing";
import { XIcon } from "lucide-react";
import Image from "next/image";

interface ImageUploadProps {
  onChange: (url: string) => void;
  value: string;
  endpoint: "postImage";
}

function ImageUpload({ endpoint, onChange, value }: ImageUploadProps) {
  if (value) {
    return (
      <div className="relative w-40 h-40">
        <Image
          src={value}
          alt="Uploaded Image"
          className="rounded-md object-cover"
          height={100}
          width={200}
        />
        <button
          onClick={() => onChange("")}
          type="button"
          aria-label="Remove image"
          className="absolute top-1 right-1 p-1 bg-red-500 rounded-full shadow-sm hover:bg-red-600 transition"
        >
          <XIcon className="h-4 w-4 text-white" />
        </button>
      </div>
    );
  }

  return (
    <UploadDropzone
      endpoint={endpoint}
      onClientUploadComplete={(res) => {
        onChange(res?.[0].url || "");
      }}
      onUploadError={(error: Error) => {
        console.error("Upload failed:", error);
      }}
      className="border-dashed border-2 border-gray-300 rounded-md p-4 text-center"
    />
  );
}

export default ImageUpload;
