# JavaScript Drum Machine

An interactive browser-based Drum Machine built with vanilla JavaScript (ES6+), HTML5 Audio, and CSS Grid. Trigger nine distinct percussion and synth samples using either mouse clicks or keyboard keys (`Q`, `W`, `E`, `A`, `S`, `D`, `Z`, `X`, `C`) with real-time visual pad feedback and live sound-name readouts.

## Features

- **9-Pad MPC Grid:** Organized in a 3x3 layout matching standard `QWE / ASD / ZXC` keyboard ergonomics.
- **Dual Input Support:** Triggers audio clips immediately on both button click and `keydown` events (case-insensitive).
- **Zero-Latency Retriggering:** Resets `audio.currentTime = 0` before calling `audio.play()` so rapid consecutive hits play cleanly without waiting for the previous sample to finish.
- **Live Display Readout:** Updates `#display` with a unique descriptive label for each triggered clip.
- **Tactile Visual Feedback:** Highlights active pads momentarily on both pointer and keyboard activation.

## Sound Mapping

| Key | Sample Name | Audio File |
| :--- | :--- | :--- |
| `Q` | Heater 1 | `Heater-1.mp3` |
| `W` | Heater 2 | `Heater-2.mp3` |
| `E` | Heater 3 | `Heater-3.mp3` |
| `A` | Heater 4 | `Heater-4_1.mp3` |
| `S` | Clap | `Heater-6.mp3` |
| `D` | Open-HH | `Dsc_Oh.mp3` |
| `Z` | Kick-n'-Hat | `Kick_n_Hat.mp3` |
| `X` | Kick | `RP4_KICK_1.mp3` |
| `C` | Closed-HH | `Cev_H2.mp3` |

## Project Structure

```text
js-drum-machine/
├── index.html
├── styles.css
├── script.js
└── README.md
