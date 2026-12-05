// Heading set on an SVG path (Figma TEXT_PATH). The visible text is SVG; the heading's
// accessible text is the visually hidden span. `path` is SVG path data in viewBox units.
export default function CurvedTitle({
  id,
  text,
  path,
  viewBox,
  as: Tag = "h2",
  fontSize = 64,
  startOffset = "0",
  className = "",
}) {
  const width = Number(viewBox.split(" ")[2]);
  const pathId = `${id}-path`;
  return (
    <Tag id={id} className={`curved-title ${className}`.trim()}>
      <svg
        className="curved-title__svg"
        viewBox={viewBox}
        style={{ maxWidth: `${width}px` }}
        aria-hidden="true"
        focusable="false"
      >
        <path id={pathId} d={path} fill="none" />
        <text className="curved-title__text" fontSize={fontSize}>
          <textPath href={`#${pathId}`} startOffset={startOffset}>
            {text}
          </textPath>
        </text>
      </svg>
      <span className="visually-hidden">{text}</span>
    </Tag>
  );
}
