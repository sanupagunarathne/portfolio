# Sound

All sound is synthesized live with Web Audio in `src/lib/sfx.ts`. No audio files are downloaded.

## Rules

- Off by default. The Menu panel's speaker button turns it on; the choice is saved as `portfolio-sound`.
- Audio only starts after a deliberate click or key press (browser autoplay rules), and nothing plays in a hidden tab.
- A limiter and a small synthetic room (convolution reverb) sit on the master bus. Each effect has a minimum spacing so drags and fast simulations never machine-gun.
- Effects are panned toward where they happen on screen.

## Where sounds play

| Place | Sound |
| --- | --- |
| Every control | Hover blip; click, link, toggle on/off, menu and "How it works" open/close; tabs pluck a rising scale; sliders tick at a pitch that follows the value |
| Home | Each star flash is a lightning strike: a sharp crack with echoes, a tearing sizzle, then four seconds of rolling thunder from brown noise, panned to the star |
| Circles that draw | Chime when your drawing is rebuilt |
| Racing line | Whoosh and engine rev when a lap is run |
| Tearable cloth | Rips as threads tear or are cut; gust whoosh |
| Murmuration | Wing flutter on scatter, swell on attract, hawk screech |
| Chaos pendulums | Swing whoosh on release |
| Gravity slingshot | Slingshot zap scaled by pull; collision thuds weighted by mass; rogue-star whoosh |
| Maze solver | Carving ticks, rising search ticks, success arpeggio when the path is found |
| Ripple tank | Water drops pitched by height |
| Game of Life | Pops while painting, shuffle for a random soup |
| Infinite zoom | Rising whoosh diving in, falling whoosh pulling out |
| Noise currents | Low whoosh when stirring, chime for a new seed |
| Sorting race | "Sound of sorting" ticks pitched by the leader's bar, a chime per finisher and a final arpeggio |
| Living patterns | Drops when painting, swell when reseeding |

## Pause controls

The Home starfield no longer has a pause button; it is decorative, stays still under reduced motion and stops in background tabs. Playground experiments pause themselves off screen and in background tabs, so their Play/Pause button only appears when reduced motion has started them paused.

`tests/sound.spec.ts` counts scheduled synthesizer voices to check that sound stays silent while off and plays for controls, Playground events and Home explosions when on.
