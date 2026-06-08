"use client";

import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { FileUpload, FileUploadTrigger } from "@/components/ui/file-upload";

type Props = {
  value: File[];
  onChange: (files: File[]) => void;
  maxFiles?: number;
};

const UploadMultipleImages = ({ value, onChange, maxFiles = 6 }: Props) => {
  const files = value ?? [];
  const isSingle = maxFiles === 1;

  const handleRemove = (index: number) => {
    onChange(files.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full max-w-md">
      <FileUpload
        value={files}
        onValueChange={onChange}
        accept="image/*"
        maxFiles={maxFiles}
        multiple={!isSingle}
      >
        <div className="grid grid-cols-3 gap-2">
          {files.map((file, index) => (
            <div key={index} className="relative aspect-square group">
              <Image
                src={file instanceof File ? URL.createObjectURL(file) : file}
                alt={""}
                fill
                className="rounded-lg object-cover"
              />

              <Button
                type="button"
                size="icon"
                variant="secondary"
                className="absolute top-1 right-1 size-6 opacity-0 group-hover:opacity-100"
                onClick={() => handleRemove(index)}
              >
                <X className="size-3" />
              </Button>
            </div>
          ))}

          {files.length < maxFiles && (
            <FileUploadTrigger asChild>
              <button className="flex aspect-square items-center justify-center rounded-lg border-2 border-dashed hover:border-primary">
                <ImagePlus className="size-6 text-muted-foreground" />
              </button>
            </FileUploadTrigger>
          )}
        </div>
      </FileUpload>

      <p className="mt-2 text-center text-xs text-muted-foreground">
        {files.length}/{maxFiles} image
      </p>
    </div>
  );
};

export default UploadMultipleImages;
