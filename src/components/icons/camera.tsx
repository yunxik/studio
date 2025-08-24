
import * as React from "react"
import { SVGProps } from "react"

export const CameraIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 32 32"
    {...props}
  >
    <g clipPath="url(#a)">
      <path
        stroke="url(#b)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M23.5 9.5h-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2h-2a4 4 0 0 0-4 4v9a4 4 0 0 0 4 4h15a4 4 0 0 0 4-4v-9a4 4 0 0 0-4-4Z"
      />
      <path
        stroke="url(#c)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M16 22.5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"
      />
      <path
        stroke="url(#d)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M23.5 14.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
      />
    </g>
    <defs>
      <linearGradient
        id="b"
        x1={3}
        x2={30.5}
        y1={17.25}
        y2={17.25}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#A921B5" />
        <stop offset={0.484} stopColor="#E6006D" />
        <stop offset={1} stopColor="#FFD600" />
      </linearGradient>
      <linearGradient
        id="c"
        x1={11}
        x2={21}
        y1={17.5}
        y2={17.5}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#A921B5" />
        <stop offset={0.484} stopColor="#E6006D" />
        <stop offset={1} stopColor="#FFD600" />
      </linearGradient>
      <linearGradient
        id="d"
        x1={23}
        x2={24}
        y1={13.5}
        y2={13.5}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#A921B5" />
        <stop offset={0.484} stopColor="#E6006D" />
        <stop offset={1} stopColor="#FFD600" />
      </linearGradient>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h32v32H0z" />
      </clipPath>
    </defs>
  </svg>
)
