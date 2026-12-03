# Design: The Night Room

The homepage opens on an explorable 3D room modeled entirely in code (React Three Fiber + drei, no downloaded models). The room is the portfolio's navigation; everything below it is the full readable content.

## Colour (app/globals.css `:root`)
| Token | Value | Job |
|---|---|---|
| `--night` | #07090f | ground |
| `--navy` | #10141f | panels, cards, accent sections |
| `--cream` | #ece5d8 | text, primary buttons |
| `--red` | #e07a4f | copper accent: numbers, labels, small marks only |
| `--sky` | #7cc4ff | monitor glow |
| `--muted` | #9aa0b4 | secondary text |

In the 3D scene: walls #323b62/#3a4470, warm wood #c98a5b, lamp light #ffb067, moonlight #b9c7ff.

## Type
Archivo variable, self-hosted. Display 900, tight; text 400–600.

## The room (components/world)
- `stations.ts`: camera position/target per place (Room, Work = monitor, About = photo frame, Skills = bookshelf, Experience = corkboard, Contact = window).
- `scene.tsx`: room, lights (moon through the window, desk lamp, monitor, neon), animated details (typing code + keyboard, steam, real-time clock, swaying plant, flickering neon, dust, stars). Camera eases between stations; the view window shifts so objects sit beside text/panels.
- `world.tsx`: loader, intro copy, dock, side panels, and the real clickable page rendered on the 3D monitor (desktop) or as a sheet (phones).
- Reduced motion: no swoops or idle animation; WebGL failure falls back to a static hero.
