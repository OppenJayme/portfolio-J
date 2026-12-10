"use client";

import Image from "next/image";
import { assetPath } from "@/lib/site";
import { useId, useRef } from "react";

export function ProjectImage({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const captionId = useId();

  return (
    <figure className="case-figure">
      <button
        type="button"
        className="image-open"
        onClick={() => dialog.current?.showModal()}
        aria-label="Enlarge project image"
      >
        <Image
          src={assetPath(src)}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 800px) 100vw, 1200px"
          className="case-image"
        />
        <span className="image-open-label">
          View full image <span aria-hidden="true">↗</span>
        </span>
      </button>
      <figcaption>{caption}</figcaption>
      <dialog
        className="image-dialog"
        ref={dialog}
        aria-label="Project image"
        aria-describedby={captionId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-inner">
          <form method="dialog">
            <button type="submit" className="dialog-close" autoFocus>
              Close image <span aria-hidden="true">×</span>
            </button>
          </form>
          <Image
            src={assetPath(src)}
            alt={alt}
            width={width}
            height={height}
            sizes="95vw"
            className="dialog-image"
          />
          <p id={captionId}>{caption}</p>
        </div>
      </dialog>
    </figure>
  );
}
