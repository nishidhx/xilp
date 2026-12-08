export const DashedGridBackground = () => {
  return (
    <div
      aria-hidden="true"
      style={{
        maskImage: "radial-gradient(ellipse 90% 85% at 50% 40%, #000 70%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 90% 85% at 50% 40%, #000 70%, transparent 100%)",
      }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <svg
        className="h-full w-full text-white/[0.08] light:text-black/[0.07]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="xilp-dashed-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#xilp-dashed-grid)" />
      </svg>
    </div>
  );
};
