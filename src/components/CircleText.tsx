import clsx from "clsx";

type Props = {
  textColor?: string;
  backgroundColor?: string;
  className?: string;
};

/**
 * The spinning roundel badge. The lettering rides an SVG `textPath`, so the
 * words can be edited without touching any path data.
 */
export default function CircleText({
  textColor = "#1E2FA0",
  backgroundColor = "#FFD500",
  className,
}: Props) {
  const label = "VITALIZE BODY AND MIND · #GOXTREME · ";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 123 123"
      className={clsx("circle-text", className)}
      aria-labelledby="circle-text"
    >
      <title id="circle-text">Vitalize body and mind. #GoXtreme.</title>

      <circle cx="61.5" cy="61.5" r="61" fill={backgroundColor} />
      <circle
        cx="61.5"
        cy="61.5"
        r="40"
        fill="none"
        stroke={textColor}
        strokeWidth="2.5"
        opacity="0.35"
      />

      <defs>
        <path
          id="circle-text-path"
          d="M61.5 8.5a53 53 0 1 1 0 106 53 53 0 0 1 0-106"
        />
      </defs>

      <g className="animate-spin-slow origin-center">
        <text
          fill={textColor}
          fontSize="10.5"
          fontWeight="800"
          letterSpacing="0.7"
        >
          <textPath href="#circle-text-path" startOffset="0">
            {label}
          </textPath>
        </text>
      </g>

      {/* the X mark at the centre of the badge */}
      <g fill={textColor}>
        <path d="M46 46h9l22 31h-9z" />
        <path d="M68 46h9L55 77h-9z" />
      </g>
    </svg>
  );
}
