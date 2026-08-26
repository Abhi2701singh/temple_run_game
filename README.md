# 🏛️ Relic Odyssey: Jungle Guardian

A premium, highly-attractive 3D endless runner mobile/web game with an original ancient jungle-adventure theme. Built with modern Three.js WebGL and procedural Web Audio.

---

## 🌟 Game Highlights

- **5 Unique 3D Biomes**:
  1. 🌿 **Emerald Jungle** (Overgrown stone pathways, waterfalls, glowing pollen)
  2. 🏛️ **Lost Temple** (Golden sandstone, burning wall torches, hieroglyphic pillars)
  3. 💎 **Crystal Cave** (Subterranean caves, glowing crystals, neon fog)
  4. 🌋 **Lava Ruins** (Obsidian bridges, magma chasms, fire jets, falling embers)
  5. ☁️ **Sky Bridge** (Ancient suspension bridges high above clouds)

- **3D Procedural Rigged Characters & Companions**:
  - *Leo Explorer*, *Maya Sun-Priestess*, *Shadow Ninja*, *Golden Sentinel*, *Cyber Explorer*
  - *Spirit Fox*, *Baby Phoenix*, *Golden Golem Pup*

- **Power-Ups & Physics**:
  - 🧲 **Relic Magnet**: Pulls nearby golden coins.
  - 🛡️ **Sun Aegis Shield**: Protects from fatal obstacle collisions.
  - 🦅 **Sky Glider Boost**: Fly high above ground traps into golden coin rings.
  - ⏳ **Chrono Shift (Slow-Mo)**: Dilates time for high-speed corners.
  - ⚡ **2X Multiplier**: Boosts score and gold gains.

- **100% Procedural Web Audio Synthesizer**:
  - Dynamic tribal percussion, basslines, and arpeggios that adapt to each biome.
  - Crisp sound effects for jumping, sliding, turning, crashes, coin chimes, and guardian roars. Zero external MP3 404 dependencies!

- **Controls**:
  - 📱 **Mobile Touch**: Swipe Left/Right (Lane Change & 90° Corner Turns), Swipe Up (Jump), Swipe Down (Slide).
  - 💻 **Keyboard**: `A` / `D` or `←` / `→` (Lanes & Turns), `W` / `↑` / `Space` (Jump), `S` / `↓` (Slide), `P` / `Esc` (Pause).

---

## 🚀 How to Deploy to Cloudflare Pages (100% Free)

### Method 1: Direct Drag & Drop (Fastest - 1 minute)
1. Log into [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages** -> **Create Application** -> **Pages** -> **Upload assets**.
2. Set a project name (e.g. `relic-odyssey-game`).
3. Drag and drop this whole game folder (or the root directory containing `index.html`) directly into the upload box.
4. Click **Deploy Site**! Your 3D game is immediately live worldwide on Cloudflare's ultra-fast global CDN for free with SSL!

### Method 2: Via GitHub Repository
1. Push this folder to your GitHub account:
   ```bash
   git init
   git add .
   git commit -m "Initial release of Relic Odyssey 3D"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/relic-odyssey.git
   git push -u origin main
   ```
2. In Cloudflare Pages, select **Connect to Git** and choose the repository.
3. Build Settings:
   - **Framework preset**: None
   - **Build command**: *(leave blank)*
   - **Build output directory**: `.` (or `/` root)
4. Click **Save and Deploy**. Cloudflare will automatically build and deploy your game on every push!

---

## 💻 Local Testing

To test and play locally, start any local HTTP server:

```bash
# Using Python 3:
python3 -m http.server 3000

# Then open http://localhost:3000 in your browser!
```

---

## 🛠️ Architecture

- `index.html` - Master HTML entry point with canvas and HUD overlay
- `src/style.css` - Aztec/Mayan gold glassmorphism UI styles
- `src/main.js` - Application bootstrap
- `src/core/`
  - `Game.js` - Central loop, state machine, collision engine
  - `Storage.js` - LocalStorage state persistence
  - `InputManager.js` - Touch swipe, keyboard, tilt coordinator
  - `CameraController.js` - Dynamic chase camera with speed FOV & shake
- `src/world/`
  - `Biomes.js` - Configuration for the 5 environments
  - `ChunkBuilder.js` - Procedural 3D track pieces & geometry
  - `ObstacleFactory.js` - 3D obstacle models & hitboxes
  - `CollectibleFactory.js` - 3D coins, gems, chests, and powerups
  - `WorldManager.js` - Infinite streaming manager
- `src/entities/`
  - `Player.js` - Rigged adventurer with animations & skins
  - `Guardian.js` - Mythical chaser monster entity
  - `Pet.js` - Companion pets with orbital physics & perks
  - `Glider.js` - Flying boost wings model
- `src/systems/`
  - `PowerUpManager.js` - Power-up buffs & magnet physics
  - `MissionManager.js` - Quest progression tracker
  - `ParticleSystem.js` - GPU particle emitters (mist, sparks, embers)
- `src/audio/`
  - `SoundSynth.js` - Web Audio procedural sound effects synthesizer
  - `MusicEngine.js` - Procedural dynamic adventure music engine
- `src/ui/`
  - `UIManager.js` - HUD, screen switcher, toasts
  - `ShopUI.js` - Store for skins, pets, and upgrades
  - `DailyRewardsUI.js` - 7-day login calendar
  - `LeaderboardUI.js` - Tournament ranking tables
