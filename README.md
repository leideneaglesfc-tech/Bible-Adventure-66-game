# 📖 Bible Adventure 66

![Godot Engine](https://shields.io)
![Platform](https://shields.io)
![Scripture](https://shields.io)

**Bible Adventure 66** is a 3D interactive adventure game built with **Godot Engine 4** that guides players through all **66 books of the Bible** (from Genesis to Revelation) using **New King James Version (NKJV)** scripture, 3D exploration, and built-in voice narration.

---

## ✨ Key Features

- **All 66 Books of the Bible:** Journey chronologically from Genesis to Revelation using a unified, accessible 3D gameplay loop.
- **Verse-by-Verse 3D Beacon System:** Walk to glowing beacons in the 3D world to unlock sequential verses, trigger character animations, and complete chapter goals.
- **Offline Male & Female Narrator:** Powered by Godot’s native Text-to-Speech (`DisplayServer.tts_speak`) with toggleable Male and Female storytelling voices and verse replay controls—no internet connection or external API keys required.
- **Biblical Eras & 3D Environments:** Features stylized 3D characters, animals, landscapes, and ancient stone cities across Creation, the Patriarchs, the Exodus, the Kingdom era, the Prophets, the Gospels, and Revelation.
- **Mobile & PC Ready:** Uses pooled 3D beacons and modular JSON chapter loading to run smoothly on Android phones as well as desktop PCs.

---

## 🎮 Controls

| Action | Windows PC (Keyboard & Mouse) | Android (Touchscreen) |
| :--- | :--- | :--- |
| **Move Character** | `W A S D` or `Arrow Keys` | On-screen Joystick / Touch Controls |
| **Jump** | `Space` | Jump Button |
| **Orbit Camera** | Hold `Left` or `Right` Mouse Button + Drag | Single-Finger Screen Drag |
| **Unlock Verse Beacon** | Walk into the glowing beacon | Walk into the glowing beacon |

---

## 📁 Repository Structure

```text
Bible-Adventure-66/
├── assets/
│   └── models/                 # .glb / .gltf 3D characters, animals, trees, and ancient buildings
├── data/
│   └── scriptures/             # Lightweight NKJV chapter JSON files (e.g., genesis_1.json)
├── scenes/
│   ├── objects/
│   │   └── VerseBeacon.tscn    # Reusable glowing verse beacon (Area3D)
│   └── world/
│       └── BaseChapterWorld.tscn # Master 3D gameplay scene shared across all 66 books
├── scripts/
│   ├── BaseChapterWorld.gd     # Chapter progression, beacon pooling, and offline TTS narrator
│   ├── PlayerController.gd     # Third-person 3D movement, camera orbit, and character animations
│   └── VerseBeacon.gd          # Beacon rotation, bobbing, and player trigger logic
├── .gitignore                  # Godot 4 ignore rules
└── project.godot               # Main Godot 4 project file
```

---

## 🚀 Getting Started

### Prerequisites
- **[Godot Engine 4.3+](https://godotengine.org)** (Standard GDScript version)
- **Android Build Template & JDK 17** *(only required if exporting an Android `.apk`)*

### Clone & Run Locally
1. Clone the repository to your computer:
   ```bash
   git clone https://github.com
   cd Bible-Adventure-66
   ```
2. Open **Godot Engine 4**, click **Import**, and select the `project.godot` file inside the folder.
3. Open `res://scenes/world/BaseChapterWorld.tscn` and press **F5** (or click **Play**) to start the game.

---

## 📦 Exporting Builds

- **Windows PC (`.exe`):** Go to **Project → Export → Add… → Windows Desktop**, configure your export path, and click **Export Project**.
- **Android (`.apk`):** Go to **Project → Export → Add… → Android**, ensure your Android SDK and debug keystore are configured in **Editor Settings**, and click **Export Project**.

---

## 📖 Scripture & Credits

- **Scripture Text:** New King James Version (NKJV)
- **3D Models:** CC0 Stylized `.glb` / `.gltf` asset packs
- **Engine:** Built with [Godot Engine](https://godotengine.org)
