import horizontalOrnament from "../assets/ornaments/transparent/horizontal.png";
import headerConveyorStrip from "../assets/ornaments/header-conveyor-strip.png";
import leftOrnament from "../assets/ornaments/transparent/left.png";
import rightOrnament from "../assets/ornaments/transparent/right.png";
import triangleOrnament from "../assets/ornaments/transparent/triangle.png";
import heroOrnament from "../assets/ornaments/copy_09EE6959-9CFD-4D25-959B-405F1FD313D9.png";
import brandMark from "../assets/ornaments/copy_623E4EC2-25D9-4A2B-BA87-EC1A05F21639.jpeg";
import brandWordmark from "../assets/ornaments/copy_DEEC5269-866B-451A-B004-F757C6A7C741.jpeg";
import largeTriangleOrnament from "../assets/ornaments/copy_21A1C976-87E2-4850-AB5F-0BD6F9131EC0.png";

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
      className={`cc-ornament-image object-contain ${className}`}
    />
  );
}

export function OrnamentHeader({ className = "" }: OrnamentProps) {
  return (
    <div className={`cc-ornament-conveyor ${className}`} aria-hidden="true">
      <div className="cc-ornament-conveyor__track">
        {[0, 1].map((group) => (
          <div className="cc-ornament-conveyor__group" key={group}>
            {Array.from({ length: 12 }, (_, motif) => (
              <img
                key={motif}
                src={headerConveyorStrip}
                alt=""
                className="cc-ornament-conveyor__image"
              />
            ))}
          </div>
        ))}
      </div>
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
      <OrnamentImage src={horizontalOrnament} className="h-9 w-28" />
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

export function HeroOrnament({ className = "" }: OrnamentProps) {
  return <img src={heroOrnament} alt="" aria-hidden="true" className={`block object-contain mix-blend-multiply ${className}`} />;
}

export function LargeTriangleOrnament({ className = "" }: OrnamentProps) {
  return (
    <span className={`block overflow-hidden ${className}`} aria-hidden="true">
      <img src={largeTriangleOrnament} alt="" className="h-[140%] w-full object-cover object-bottom" />
    </span>
  );
}

export function CorCprLogo({ className = "" }: OrnamentProps) {
  return <img src={brandMark} alt="" aria-hidden="true" className={`object-cover object-center ${className}`} />;
}

export function CorCprWordmark({ className = "" }: OrnamentProps) {
  return <img src={brandWordmark} alt="CorCPR" className={`object-cover object-center ${className}`} />;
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


