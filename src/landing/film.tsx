import type * as React from "react"

import { Assistant, Board, Figures, Orders, Week, type Point } from "./scenes"

import "./film.css"

/**
 * `look` is the point of the ground in the middle of the picture, and `phone` the one for a phone. `from` and `to` are the
 * two ends of the camera's way. Where there is less motion, only the first scene is shown.
 */
const scenes: { Scene: () => React.ReactNode; look: Point; phone: Point; from: string; to: string }[] = [
  {
    Scene: Board,
    look: [630, 230],
    phone: [655, 265],
    from: "translate3d(80px, 40px, -40px) rotateX(26deg) rotateY(-10deg) rotateZ(7deg)",
    to: "translate3d(-40px, 0px, 10px) rotateX(23deg) rotateY(-7deg) rotateZ(6deg)",
  },
  {
    Scene: Assistant,
    look: [440, 220],
    phone: [290, 292],
    from: "translate3d(-30px, 150px, 20px) rotateX(20deg) rotateY(14deg) rotateZ(-5deg)",
    to: "translate3d(20px, -70px, 70px) rotateX(16deg) rotateY(9deg) rotateZ(-3deg)",
  },
  {
    Scene: Figures,
    look: [510, 226],
    phone: [330, 226],
    from: "translate3d(90px, 40px, -120px) rotateX(34deg) rotateY(-18deg) rotateZ(10deg)",
    to: "translate3d(-60px, 0px, -20px) rotateX(26deg) rotateY(-9deg) rotateZ(6deg)",
  },
  {
    Scene: Orders,
    look: [430, 300],
    phone: [270, 290],
    from: "translate3d(70px, 50px, -60px) rotateX(24deg) rotateY(-14deg) rotateZ(5deg)",
    to: "translate3d(-60px, 0px, -10px) rotateX(21deg) rotateY(-11deg) rotateZ(4deg)",
  },
  {
    Scene: Week,
    look: [560, 250],
    phone: [580, 250],
    from: "translate3d(-60px, 50px, -40px) rotateX(24deg) rotateY(14deg) rotateZ(-6deg)",
    to: "translate3d(50px, 0px, 10px) rotateX(21deg) rotateY(10deg) rotateZ(-5deg)",
  },
]

/**
 * The invented workshop again, filmed by a camera that never quite stops. It is for the eye only. The words in it are
 * English, so a scene runs from left to right on every page.
 */
export function Film({ paused }: { paused: boolean }) {
  return (
    <div inert aria-hidden className="film" data-paused={paused || undefined}>
      {scenes.map(({ Scene, look: [x, y], phone: [nearX, nearY], from, to }, nr) => (
        <div
          key={nr}
          dir="ltr"
          className="film-scene"
          style={
            {
              "--nr": nr,
              "--x": x,
              "--y": y,
              "--near-x": nearX,
              "--near-y": nearY,
              "--from": from,
              "--to": to,
            } as React.CSSProperties
          }
        >
          <Scene />
        </div>
      ))}
      {[
        ["2px", "46%", "84%"],
        ["9px", "72%", "116%"],
      ].map(([blur, sharp, soft]) => (
        <div
          key={blur}
          className="film-lens"
          style={{ "--blur": blur, "--sharp": sharp, "--soft": soft } as React.CSSProperties}
        />
      ))}
      <div className="film-dip" />
      <div className="film-ground" />
    </div>
  )
}
