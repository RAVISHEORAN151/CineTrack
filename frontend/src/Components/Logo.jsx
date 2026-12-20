import { useId, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import "./Logo.css";

export default function Logo({ size = 62 }) {
  const uid = useId().replace(/:/g, "");
  const grad = `grad-${uid}`;
  const mask = `mask-${uid}`;

  const location = useLocation();

  const previousPath = useRef(location.pathname);
  const [pageChanged, setPageChanged] = useState(false);

  useEffect(() => {
    if (previousPath.current === location.pathname) {
      return;
    }

    previousPath.current = location.pathname;

    setPageChanged(false);

    const frame = requestAnimationFrame(() => {
      setPageChanged(true);
    });

    const timer = setTimeout(() => {
      setPageChanged(false);
    }, 1000);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [location.pathname]);

  return (
    <span
      className="logo-wrapper relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        className="logo-icon"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={grad}
            x1="4"
            y1="4"
            x2="36"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#E8708C" />
            <stop offset="1" stopColor="#B83458" />
          </linearGradient>

          <mask id={mask}>
  <rect width="40" height="40" fill="white" />

  {/* 6 sprocket holes */}
  <circle cx="20"    cy="7.5"   r="2" fill="black" />
  <circle cx="30.83" cy="13.75" r="2" fill="black" />
  <circle cx="30.83" cy="26.25" r="2" fill="black" />
  <circle cx="20"    cy="32.5"  r="2" fill="black" />
  <circle cx="9.17"  cy="26.25" r="2" fill="black" />
  <circle cx="9.17"  cy="13.75" r="2" fill="black" />
</mask>
        </defs>

        <g
          className={`logo-reel ${pageChanged ? "page-spin" : ""}`}
        >
          <circle
            cx="20"
            cy="20"
            r="18"
            fill={`url(#${grad})`}
            mask={`url(#${mask})`}
          />
        </g>
      </svg>

      {/* Empire icon in the center */}
      <i
        className="fa-solid fa-compact-disc pointer-events-none absolute"
        aria-hidden="true"
        style={{
          fontSize: size * 0.36,
          color: "white",
          lineHeight: 1,
        }}
      />
    </span>
  );
}