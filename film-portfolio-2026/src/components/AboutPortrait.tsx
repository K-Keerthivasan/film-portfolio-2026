import Image from "next/image";
import { Camera } from "lucide-react";

type AboutPortraitProps = {
  src: string;
  alt: string;
  caption?: string;
  /** Shown in the frame corner, e.g. "London, ON". */
  tag?: string;
};

/**
 * Portrait for the About page, framed like a film still.
 *
 * The source is pre-cropped to 4:5 so it fills the frame exactly — see
 * public/images/README.md. A placeholder card sits behind the photo so the
 * layout still reads if the file is ever missing.
 */
export default function AboutPortrait({
  src,
  alt,
  caption,
  tag,
}: AboutPortraitProps) {
  return (
    <figure className="portrait">
      <div className="portrait-frame">
        <div className="portrait-placeholder" aria-hidden="true">
          <Camera className="icon icon-lg" />
          <span className="portrait-placeholder-title">Portrait pending</span>
          <span className="portrait-placeholder-note">
            Drop a photo at <code>public/images/about-portrait.jpg</code>
          </span>
        </div>

        <Image
          className="portrait-img"
          src={src}
          alt={alt}
          fill
          // Two-column on desktop, single column under 900px.
          sizes="(max-width: 900px) min(420px, 100vw), 40vw"
          quality={88}
          priority
        />

        <span className="portrait-grain" aria-hidden="true" />
        <span className="portrait-corner portrait-corner-tl" aria-hidden="true" />
        <span className="portrait-corner portrait-corner-br" aria-hidden="true" />
        {tag ? <span className="portrait-tag">{tag}</span> : null}
      </div>

      {caption ? (
        <figcaption className="portrait-caption">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
