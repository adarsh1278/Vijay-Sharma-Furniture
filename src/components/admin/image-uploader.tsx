"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload, X, Loader2 } from "lucide-react";
import type { ProductImage } from "@/lib/products/types";

interface ImageUploaderProps {
  value: ProductImage[];
  onChange: (images: ProductImage[]) => void;
}

export function ImageUploader({ value, onChange }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) {
      return;
    }
    setBusy(true);
    setError(null);

    const body = new FormData();
    Array.from(fileList).forEach((file) => body.append("files", file));

    try {
      const response = await fetch("/api/upload", { method: "POST", body });
      if (!response.ok) {
        throw new Error("Upload failed");
      }
      const data = (await response.json()) as { images: ProductImage[] };
      onChange([...value, ...data.images]);
    } catch {
      setError("Upload failed. Check your connection and try again.");
    } finally {
      setBusy(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  async function removeImage(publicId: string) {
    onChange(value.filter((image) => image.publicId !== publicId));
    fetch("/api/upload/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicId })
    }).catch(() => undefined);
  }

  return (
    <div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {value.map((image) => (
          <div key={image.publicId} className="relative aspect-square rounded-lg overflow-hidden border border-line group">
            <Image src={image.url} alt="Product" fill sizes="120px" className="object-cover" />
            <button
              type="button"
              onClick={() => removeImage(image.publicId)}
              className="absolute top-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink/80 text-paper opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Remove image"
            >
              <X size={14} />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="aspect-square rounded-lg border-2 border-dashed border-line flex flex-col items-center justify-center gap-1 text-slate hover:border-brass hover:text-brass transition-colors disabled:opacity-60"
        >
          {busy ? <Loader2 size={20} className="animate-spin" /> : <Upload size={20} />}
          <span className="text-xs font-medium">{busy ? "Uploading" : "Add"}</span>
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(event) => handleFiles(event.target.files)}
      />

      {error && <p className="mt-2 text-sm text-danger">{error}</p>}
      <p className="mt-2 text-xs text-slate">The first image is used as the cover. Upload multiple photos per product.</p>
    </div>
  );
}
