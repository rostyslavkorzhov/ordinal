import * as React from "react"

/* A drawn landscape that stands in for photos, so the samples need no pictures from anywhere. */

const moods = {
  day: { sky: ["#dfe9ee", "#f6f3ea"], sun: "#fff6dc", hills: ["#c3d0d0", "#a3b7b1", "#7f9a8e", "#5d7c6b", "#3f5d4d"] },
  dusk: { sky: ["#39445f", "#e3a484"], sun: "#ffe0b8", hills: ["#8d7688", "#675a75", "#4a4561", "#30304b", "#1c1f33"] },
  night: {
    sky: ["#090c16", "#26344f"],
    sun: "#dfe6f2",
    hills: ["#28364d", "#1d293d", "#151e2e", "#0e1521", "#080c14"],
  },
} as const

const ridge = (layer: number, seed: number) => {
  const base = 470 + layer * 88
  const points = Array.from({ length: 41 }, (_, i) => {
    const x = i * 40
    const y =
      base +
      Math.sin(i * 0.21 + seed + layer * 1.7) * (62 - layer * 6) +
      Math.sin(i * 0.53 + seed * 2.3 + layer) * 22 +
      Math.sin(i * 1.31 + layer * 3.1 + seed) * 5
    return `${x} ${y.toFixed(1)}`
  })
  return `M0 900L${points.join("L")}L1600 900Z`
}

export function Hills({
  mood = "day",
  seed = 1,
  ...props
}: React.ComponentProps<"svg"> & { mood?: keyof typeof moods; seed?: number }) {
  const id = React.useId()
  const { sky, sun, hills } = moods[mood]
  return (
    <svg aria-hidden viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="size-full" {...props}>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="0.75" stopColor={sky[1]} />
        </linearGradient>
        <radialGradient id={`${id}g`}>
          {[
            [0, 0.95],
            [0.1, 0.55],
            [0.25, 0.28],
            [0.5, 0.1],
            [0.75, 0.025],
            [1, 0],
          ].map(([at, opacity]) => (
            <stop key={at} offset={at} stopColor={sun} stopOpacity={opacity} />
          ))}
        </radialGradient>
        {hills.map((fill, i) => (
          <linearGradient key={fill} id={`${id}h${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={fill} />
            <stop offset="1" stopColor={hills[Math.max(0, i - 1)]} />
          </linearGradient>
        ))}
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}s)`} />
      <circle cx={900 + seed * 90} cy="330" r="420" fill={`url(#${id}g)`} />
      {hills.map((fill, i) => (
        <path key={fill} d={ridge(i, seed)} fill={`url(#${id}h${i})`} />
      ))}
    </svg>
  )
}
