# Custom 3D Models (.glb)

Place optional Draco-compressed or standard binary glTF 2.0 (`.glb`) files in this folder to automatically upgrade the procedural fallback models in **Bible Adventures 66**:

| Filename | Replaces | Supported Skeletal Animation Clip Names |
| --- | --- | --- |
| `player.glb` | Playable traveler avatar | `idle`, `walk` (or `run`) |
| `npc.glb` | Human companions | `idle`, `walk`, `wave` (or `greet`) |
| `tree.glb` | Island & biome trees | `idle` (optional sway) |
| `animal.glb` | Land animals | `idle`, `walk`, `wave` (or `greet`) |
| `beacon.glb` | Chapter story beacons | `idle`, `open` (or `activate`) |

All models are loaded via `GLTFLoader` + `DRACOLoader`, automatically grounded at `y = 0`, scaled to fit the scene, and crossfade embedded skeletal animations smoothly. If any `.glb` file is missing, the engine seamlessly renders its sculpted procedural 3D fallback.
