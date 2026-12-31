"use client";
import { useState } from "react";

export function ProductImageGallery({ images, name }: { images: string[]; name: string }) {
  const [selected, setSelected] = useState(0);
  const current = images[selected];
  return <div className="product-gallery">
    <div className="detailimage gallery-main">{current ? <img src={current} alt={`${name} — ${selected + 1}`} /> : <div className="fakecard">✦</div>}</div>
    {images.length > 1 && <div className="gallery-thumbs" aria-label="Product images">{images.map((src,index)=><button type="button" key={`${src}-${index}`} className={`gallery-thumb ${selected===index?"selected":""}`} onClick={()=>setSelected(index)} aria-label={`Xem ảnh ${index+1}`} aria-pressed={selected===index}><img src={src} alt=""/></button>)}</div>}
  </div>;
}
