
type AdBannerProps = {
  src: string;
  type?: 'image' | 'video';
  alt?: string;
  href?: string;
};

export function AdBanner({
  src,
  type = 'image',
  alt = 'Advertisement',
  href,
}: AdBannerProps) {
  const content =
    type === 'video' ? (
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
      />
    ) : (
      <img
        src={src}
        alt={alt}
        loading="lazy"
      />
    );

  return (
    <div className="ad-banner">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
}
