"use client";

import { upload } from "@vercel/blob/client";
import { useState } from "react";

const maxImages = 12;
const maxImageSize = 8 * 1024 * 1024;
const allowedTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

export function ProductGalleryUpload({ initial = [] }: { initial?: string[] }) {
  const [images, setImages] = useState(initial);
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  function addUrl() {
    const next = url.trim();
    if (!next.startsWith("https://")) {
      setMessage("Vui lòng nhập đường dẫn ảnh HTTPS công khai.");
      return;
    }
    if (images.length >= maxImages) {
      setMessage("Mỗi sản phẩm có thể có tối đa 12 ảnh.");
      return;
    }
    setImages((current) => [...current, next]);
    setUrl("");
    setMessage("");
  }

  async function uploadFiles(files: FileList | null) {
    if (!files?.length) return;
    const remaining = maxImages - images.length;
    if (remaining <= 0) {
      setMessage("Mỗi sản phẩm có thể có tối đa 12 ảnh.");
      return;
    }

    const selected = Array.from(files).slice(0, remaining);
    const uploaded: string[] = [];
    setBusy(true);
    setMessage("");

    try {
      for (const file of selected) {
        if (!allowedTypes.has(file.type)) {
          throw new Error("Chỉ hỗ trợ ảnh JPEG, PNG, WebP hoặc AVIF.");
        }
        if (file.size > maxImageSize) {
          throw new Error("Mỗi ảnh cần có dung lượng tối đa 8 MB.");
        }

        const safeName =
          file.name
            .normalize("NFKD")
            .replace(/[^a-zA-Z0-9._-]/g, "-")
            .slice(-100) || "product-image";
        const blob = await upload(`products/${safeName}`, file, {
          access: "public",
          contentType: file.type,
          handleUploadUrl: "/api/admin/image-upload",
        });
        uploaded.push(blob.url);
      }

      setImages((current) => [...current, ...uploaded].slice(0, maxImages));
      setMessage(`Đã tải lên ${uploaded.length} ảnh.`);
      if (files.length > selected.length) {
        setMessage(`Đã tải ${uploaded.length} ảnh; giới hạn là ${maxImages} ảnh.`);
      }
    } catch (error) {
      if (uploaded.length) {
        setImages((current) => [...current, ...uploaded].slice(0, maxImages));
      }
      setMessage(
        error instanceof Error ? error.message : "Tải ảnh lên thất bại.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="formgroup product-gallery-upload">
      <label>Ảnh sản phẩm (tối đa 12 ảnh, 8 MB/ảnh)</label>
      <input type="hidden" name="imageUrls" value={JSON.stringify(images)} />
      <div className="gallery-url-row">
        <input
          type="url"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="Dán đường dẫn ảnh HTTPS"
        />
        <button type="button" className="btn light" onClick={addUrl}>
          Thêm ảnh
        </button>
      </div>
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        multiple
        disabled={busy || images.length >= maxImages}
        onChange={(event) => {
          void uploadFiles(event.target.files);
          event.currentTarget.value = "";
        }}
      />
      {busy && <small className="quiet">Đang tải ảnh lên…</small>}
      {message && !busy && <small className="quiet">{message}</small>}
      {images.length > 0 && (
        <div className="upload-thumbs">
          {images.map((image, index) => (
            <div className="upload-thumb" key={`${image}-${index}`}>
              <img src={image} alt={`Ảnh ${index + 1}`} />
              <button
                type="button"
                onClick={() =>
                  setImages((current) => current.filter((_, i) => i !== index))
                }
                aria-label={`Xóa ảnh ${index + 1}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
