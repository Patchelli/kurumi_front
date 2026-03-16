type BrandLockupProps = {
  compact?: boolean;
  titleClassName?: string;
  subtitleClassName?: string;
  className?: string;
  symbolClassName?: string;
};

const brandText = {
  title: "Kurumí",
  subtitle: "Financeiro, produtividade e evolução guiada",
};

function BrandSymbol({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_brand_lockup)">
        <rect
          x="-24"
          y="-9"
          width="145"
          height="101"
          fill="url(#paint0_radial_brand_lockup)"
        />
        <path
          d="M23.2916 34.1665C21.1698 34.1729 19.1231 33.3817 17.5575 31.9497C15.9918 30.5177 15.0215 28.5496 14.839 26.4357C14.6565 24.3218 15.2751 22.2165 16.5722 20.5374C17.8693 18.8583 19.7501 17.728 21.8416 17.3707C28.7291 16.0415 30.5416 15.4132 32.9583 12.4165C34.1666 14.8332 35.3749 17.4673 35.3749 22.0832C35.3749 28.729 29.5991 34.1665 23.2916 34.1665Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.4165 35.375C12.4165 31.75 14.6519 28.8983 18.5548 28.125C21.479 27.545 24.4998 25.7083 25.7082 24.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <radialGradient
          id="paint0_radial_brand_lockup"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(89.6925 106.536 -152.948 104.089 39.8265 -4.39647)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#CEF205" stopOpacity="0.8" />
          <stop offset="0.473211" stopColor="#81E168" />
          <stop offset="0.89717" stopColor="#6ADA85" />
          <stop offset="0.959507" stopColor="#014017" />
        </radialGradient>
        <clipPath id="clip0_brand_lockup">
          <rect width="48" height="48" rx="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default function BrandLockup({
  compact = false,
  titleClassName = "",
  subtitleClassName = "",
  className = "",
  symbolClassName = "",
}: BrandLockupProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`.trim()}>
      <BrandSymbol
        className={`${compact ? "h-10 w-10" : "h-12 w-12"} text-[var(--app-brand-symbol-stroke)] ${symbolClassName}`.trim()}
      />

      {!compact && (
        <div className="min-w-0">
          <div
            className={`text-xl font-black tracking-[-0.04em] text-[var(--md-sys-color-on-surface)] ${titleClassName}`.trim()}
          >
            {brandText.title}
          </div>

          <p
            className={`text-xs leading-5 text-[var(--md-sys-color-on-surface-variant)] ${subtitleClassName}`.trim()}
          >
            {brandText.subtitle}
          </p>
        </div>
      )}
    </div>
  );
}
