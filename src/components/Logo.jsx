import React from "react";
import { BRAND } from "../constants/brand";

export default function Logo({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transition: "transform 0.3s ease", cursor: "pointer" }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}

    >      

      <g id="globe-group" transform="translate(50, 50)">
       
        <circle cx="0" cy="0" r="40" stroke={BRAND.gold} strokeWidth="5" fill="none" />
        
       
        <path
          d="M-20 -12C-12 -18, -5 -10, 4 -15C12 -18, 15 -8, 8 2C0 10, -5 6, -10 15C-15 22, -22 12, -20 -12Z"
          fill={BRAND.teal}
          opacity="0.85"
        />
        <path
          d="M15 8C22 4, 25 10, 20 18C16 24, 12 15, 15 8Z"
          fill={BRAND.tealDark}
          opacity="0.85"
        />

        
        <circle
          cx="0"
          cy="0"
          r="45"
          stroke={BRAND.gold}
          strokeWidth="2"
          strokeDasharray="5 4"
          fill="none"
          opacity="0.9"
        />

        
        <g transform="translate(32, -32) rotate(45)">
          <path
            d="M0 0L14 6L6 8L4 14L0 0Z"
            fill={BRAND.gold}
          />
        </g>
      </g>
    </svg>
  );
}