import Image from "next/image";

type ProductImage = {
  src: string;
  alt: string;
  objectPosition?: string;
  zoom?: number;
};

type CanopyImageViewProps = {
  image: ProductImage;
  sizes: string;
  priority?: boolean;
  hoverZoom?: boolean;
};

export function CanopyImageView({
  image,
  sizes,
  priority,
  hoverZoom = false,
}: CanopyImageViewProps) {
  const zoom = image.zoom ?? 1;
  const objectPosition = image.objectPosition ?? "center center";

  return (
    <div
      className="absolute inset-0 origin-center"
      style={zoom !== 1 ? { transform: `scale(${zoom})` } : undefined}
    >
      <div
        className={
          hoverZoom
            ? "h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            : "h-full w-full"
        }
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition }}
        />
      </div>
    </div>
  );
}
