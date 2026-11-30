interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  fullPage?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: "w-4 h-4",
  md: "w-7 h-7",
  lg: "w-10 h-10",
};

export default function Spinner({
  size = "md",
  label,
  fullPage = false,
  className = "",
}: SpinnerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-2.5 ${
        fullPage ? "min-h-[50vh] w-full" : "py-6"
      } ${className}`}
    >
      <svg
        className={`${SIZE_CLASSES[size]} animate-spin text-[#3B72D9]`}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle
          className="opacity-20"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          className="opacity-95"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>

      {label && <span className="text-xs text-gray-500">{label}</span>}
    </div>
  );
}
