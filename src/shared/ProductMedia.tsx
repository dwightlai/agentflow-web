import { ImageOff } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

type ProductMediaProps = {
  src: string;
  alt: string;
  caption?: string;
  aspectRatio?: string;
};

export function ProductMedia({
  src,
  alt,
  caption,
  aspectRatio = "16 / 10"
}: ProductMediaProps) {
  const [failed, setFailed] = useState(false);
  const { t } = useTranslation("common");

  return (
    <figure className="product-media">
      <div
        className="product-media-frame"
        data-testid="product-media-frame"
        style={{ aspectRatio }}
      >
        {failed ? (
          <div className="media-fallback" role="status">
            <ImageOff aria-hidden="true" />
            <span>{t("media.unavailable")}</span>
          </div>
        ) : (
          <img src={src} alt={alt} onError={() => setFailed(true)} />
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
