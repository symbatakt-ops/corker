import horizontalOrnament from "../assets/ornaments/Снимок_экрана_—_2026-11-29_в_20.01.58-transparent.png";
import leftOrnament from "../assets/ornaments/Снимок_экрана_—_2026-11-29_в_20.06.41-transparent.png";
import rightOrnament from "../assets/ornaments/Снимок_экрана_—_2026-11-29_в_20.06.49-transparent.png";
import triangleOrnament from "../assets/ornaments/Снимок_экрана_—_2026-11-29_в_20.07.35-transparent.png";

type OrnamentProps = { className?: string };

type OrnamentImageProps = OrnamentProps & {
  src: string;
  alt?: string;
};

function OrnamentImage({ src, className = "", alt = "" }: OrnamentImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      className={`cc-ornament-image object-contain mix-blend-multiply ${className}`}
    />
  );
}

export function OrnamentHeader({ className = "" }: OrnamentProps) {
  return (
    <div className={`flex items-center gap-4 px-4 sm:gap-6 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-burgundy-200" />
      <OrnamentImage src={horizontalOrnament} className="h-14 w-[190px] sm:h-16 sm:w-[220px]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-burgundy-200" />
    </div>
  );
}

export function OrnamentCorner({ className = "" }: OrnamentProps) {
  return <OrnamentImage src={leftOrnament} className={className} />;
}

export function OrnamentRightCorner({ className = "" }: OrnamentProps) {
  return <OrnamentImage src={rightOrnament} className={className} />;
}

export function OrnamentDivider({ className = "" }: OrnamentProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-burgundy-200" />
      <OrnamentImage src={horizontalOrnament} className="h-12 w-36" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-burgundy-200" />
    </div>
  );
}

export function QoshqarMotif({ className = "" }: OrnamentProps) {
  return <OrnamentImage src={horizontalOrnament} className={className} />;
}

export function OrnamentAccent({ className = "" }: OrnamentProps) {
  return <OrnamentImage src={triangleOrnament} className={className} />;
}

export function OrnamentRow({ className = "" }: OrnamentProps) {
  return (
    <div className={`flex items-center justify-center gap-8 ${className}`} aria-hidden="true">
      <OrnamentImage src={leftOrnament} className="h-10 w-12" />
      <OrnamentImage src={horizontalOrnament} className="h-10 w-28" />
      <OrnamentImage src={rightOrnament} className="h-10 w-12" />
    </div>
  );
}

export function OrnamentGallery({ className = "" }: OrnamentProps) {
  return (
    <div className={`grid grid-cols-3 items-center gap-5 ${className}`} aria-hidden="true">
      <OrnamentImage src={leftOrnament} className="h-full w-full" />
      <OrnamentImage src={triangleOrnament} className="h-full w-full" />
      <OrnamentImage src={rightOrnament} className="h-full w-full" />
    </div>
  );
}

export function HeartPulse({ className = "" }: OrnamentProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 28S4 20 4 12.5C4 8 7.5 4 12 4C14 4 15.5 5 16 6.5C16.5 5 18 4 20 4C24.5 4 28 8 28 12.5C28 20 16 28 16 28Z" fill="currentColor" />
      <path d="M8 15H12L14 11L17 19L19 15H24" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
