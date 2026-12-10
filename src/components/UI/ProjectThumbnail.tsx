import { useId } from "react";

interface ProjectThumbnailProps {
  artwork: "editorial" | "pixel";
  imageUrl?: string;
  alt: string;
  className?: string;
}

export function ProjectThumbnail({
  artwork,
  imageUrl,
  alt,
  className = "",
}: ProjectThumbnailProps) {
  const uid = useId().replace(/:/g, "");
  const edBgId = `edBg-${uid}`;
  const edIrisId = `edIris-${uid}`;
  const pxGridId = `pxGrid-${uid}`;

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        className={`h-full w-full bg-neutral-100 object-cover object-top ${className}`}
      />
    );
  }

  if (artwork === "editorial") {
    return (
      <svg
        viewBox="0 0 640 320"
        role="img"
        aria-label={alt}
        className={`h-full w-full ${className}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={edBgId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e879b3" />
            <stop offset="55%" stopColor="#d967a7" />
            <stop offset="100%" stopColor="#b24788" />
          </linearGradient>
          <linearGradient id={edIrisId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5897d6" />
            <stop offset="55%" stopColor="#284c82" />
            <stop offset="100%" stopColor="#e580b4" />
          </linearGradient>
        </defs>
        <rect width="640" height="320" fill={`url(#${edBgId})`} />
        {/* Hair strands */}
        <path
          d="M0,0 L430,0 C390,95 360,190 385,320 L0,320 Z"
          fill="#1b1822"
        />
        <path
          d="M270,0 C245,110 230,210 250,320 L315,320 C292,200 308,95 340,0 Z"
          fill="#2d2638"
        />
        <path
          d="M365,0 C340,85 335,150 360,220 C380,145 395,70 420,0 Z"
          fill="#15121b"
        />
        {/* Eye */}
        <path
          d="M402,155 C445,112 525,112 572,155 C525,196 445,198 402,155 Z"
          fill="#fdf2f8"
        />
        <ellipse cx="486" cy="155" rx="46" ry="40" fill={`url(#${edIrisId})`} />
        <circle cx="486" cy="157" r="18" fill="#14111d" />
        <circle cx="468" cy="140" r="8" fill="#ffffff" />
        <circle cx="504" cy="171" r="4" fill="#fde7f3" />
        {/* Lashes & brow */}
        <path
          d="M390,152 C438,100 534,102 586,154"
          fill="none"
          stroke="#14111d"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M412,84 C472,62 536,64 590,82"
          fill="none"
          stroke="#14111d"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Subtle halftone accent dots */}
        <circle cx="566" cy="222" r="4" fill="#14111d" opacity="0.28" />
        <circle cx="586" cy="222" r="4" fill="#14111d" opacity="0.28" />
        <circle cx="576" cy="238" r="4" fill="#14111d" opacity="0.28" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 320"
      role="img"
      aria-label={alt}
      className={`h-full w-full ${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Warm skin/sand pixel backdrop */}
      <rect width="640" height="320" fill="#caa892" />
      {/* Dark hair framing */}
      <path
        d="M0,0 H640 V120 H560 V80 H460 V110 H360 V70 H260 V110 H150 V75 H0 Z"
        fill="#1c1817"
      />
      <rect x="0" y="0" width="76" height="320" fill="#26201f" />
      <rect x="564" y="0" width="76" height="320" fill="#26201f" />
      <rect x="76" y="70" width="44" height="72" fill="#3a2f2b" />
      <rect x="520" y="70" width="44" height="72" fill="#3a2f2b" />
      {/* Left pixel eye */}
      <rect x="128" y="136" width="144" height="60" fill="#f7f1ec" />
      <rect x="124" y="128" width="152" height="14" fill="#1c1817" />
      <rect x="176" y="140" width="52" height="54" fill="#3d4945" />
      <rect x="192" y="152" width="20" height="28" fill="#151312" />
      <rect x="182" y="144" width="12" height="12" fill="#ffffff" />
      {/* Right pixel eye */}
      <rect x="368" y="136" width="144" height="60" fill="#f7f1ec" />
      <rect x="364" y="128" width="152" height="14" fill="#1c1817" />
      <rect x="416" y="140" width="52" height="54" fill="#3d4945" />
      <rect x="432" y="152" width="20" height="28" fill="#151312" />
      <rect x="422" y="144" width="12" height="12" fill="#ffffff" />
      {/* Nose bridge shading */}
      <rect
        x="304"
        y="144"
        width="32"
        height="110"
        fill="#b48e76"
        opacity="0.6"
      />
      {/* Pixel grid overlay */}
      <defs>
        <pattern
          id={pxGridId}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 16 0 L 0 0 0 16"
            fill="none"
            stroke="#1c1817"
            strokeWidth="1"
            opacity="0.22"
          />
        </pattern>
      </defs>
      <rect width="640" height="320" fill={`url(#${pxGridId})`} />
    </svg>
  );
}
