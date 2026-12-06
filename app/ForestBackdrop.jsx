import Image from "next/image";

// Shared forest photo behind every public page (Figma RESULT "picture bg").
// shade: overlay opacity; height: px of page covered by the photo (default: whole page).
// variant: a page-specific overlay instead of the shade gradient ("about", "map").
// src: "/images/forest-full.webp" is Figma's full-size fill (3024×4032) for pages whose
// backdrop is taller than 1920px, where the 1440×1920 hero.jpg would be stretched (R4 D15).
export default function ForestBackdrop({
  shade = 0.69,
  height,
  variant,
  priority = false,
  src = "/images/hero.jpg",
}) {
  const style = { "--forest-shade": shade };
  if (height) style["--forest-height"] = `${height}px`;
  return (
    <div
      className={variant ? `forest-backdrop forest-backdrop--${variant}` : "forest-backdrop"}
      aria-hidden="true"
      style={style}
    >
      <Image
        className="forest-backdrop__photo"
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="(min-width: 1440px) 1440px, 100vw"
      />
    </div>
  );
}
