/**
 * UIManager: Coordinates all visual overlays, HUD updates, toasts, modals, and screen flows.
 */

import { Storage } from '../core/Storage.js';
import { SoundSynth } from '../audio/SoundSynth.js';
import { Music } from '../audio/MusicEngine.js';
import { ShopUI } from './ShopUI.js';
import { DailyRewardsUI } from './DailyRewardsUI.js';
import { LeaderboardUI } from './LeaderboardUI.js';
import { CHARACTER_SKINS } from '../entities/Player.js';

export class UIManager {
  constructor(game) {
    this.game = game;

    // Sub-UIs
    this.shopUI = new ShopUI(game);
    this.dailyUI = new DailyRewardsUI(game);
    this.leaderboardUI = new LeaderboardUI(game);

    // Cache Screen & Modal Elements
    this.screens = {
      menu: document.getElementById('menu-screen'),
      hud: document.getElementById('hud-screen'),
      gameover: document.getElementById('gameover-modal'),
      pause: document.getElementById('pause-modal'),
      revive: document.getElementById('revive-modal'),
      missions: document.getElementById('missions-modal'),
      settings: document.getElementById('settings-modal')
    };

    this.hud = {
      score: document.getElementById('hud-score'),
      distance: document.getElementById('hud-distance'),
      coins: document.getElementById('hud-coins'),
      gems: document.getElementById('hud-gems'),
      biome: document.getElementById('hud-biome-name'),
      powerups: document.getElementById('hud-powerups')
    };

    // Screen FX & Banner Elements
    this.damageVignette = document.getElementById('damage-vignette');
    this.speedLines = document.getElementById('speed-lines-overlay');
    this.biomeBanner = document.getElementById('biome-banner');
    this.biomeBannerTitle = document.getElementById('biome-banner-title');
    this.actionTextContainer = document.getElementById('action-text-container');

    // Milestone Tracker Elements
    this.progressFill = document.getElementById('hud-progress-fill');
    this.progressRunner = document.getElementById('hud-progress-runner');
    this.progressTargetName = document.getElementById('hud-target-name');
    this.progressTargetDist = document.getElementById('hud-target-dist');

    this.toastContainer = document.getElementById('toast-container');

    this.bindEvents();
    this.updateHomeStats();
  }

  bindEvents() {
    // 1. Play Button
    const playBtn = document.getElementById('play-btn');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        SoundSynth.playClick();
        this.screens.menu.classList.add('hidden');
        this.game.startRun();
      });
    }

    // 2. Menu Navigation Buttons
    this.bindClick('nav-shop-btn', () => this.shopUI.open());
    this.bindClick('nav-daily-btn', () => this.dailyUI.open());
    this.bindClick('nav-leaderboard-btn', () => this.leaderboardUI.open());
    this.bindClick('nav-missions-btn', () => this.openMissions());
    this.bindClick('nav-settings-btn', () => this.openSettings());

    // 3. Pause & Resume
    this.bindClick('hud-pause-btn', () => this.game.pause());
    this.bindClick('pause-resume-btn', () => this.game.resume());
    this.bindClick('pause-restart-btn', () => {
      this.hidePauseModal();
      this.game.startRun();
    });
    this.bindClick('pause-menu-btn', () => {
      this.hidePauseModal();
      this.showMenu();
    });

    // 4. Revive
    this.bindClick('revive-btn', () => this.game.revivePlayer());
    this.bindClick('revive-skip-btn', () => {
      this.hideReviveModal();
      this.game.finishGameOver();
    });

    // 5. Game Over Buttons
    this.bindClick('gameover-replay-btn', () => {
      this.screens.gameover.classList.add('hidden');
      this.game.startRun();
    });
    this.bindClick('gameover-menu-btn', () => {
      this.screens.gameover.classList.add('hidden');
      this.showMenu();
    });
    this.bindClick('gameover-shop-btn', () => {
      this.screens.gameover.classList.add('hidden');
      this.showMenu();
      this.shopUI.open();
    });

    // 6. Settings Modal
    this.bindClick('close-settings-btn', () => this.closeSettings());
    this.bindClick('close-missions-btn', () => this.closeMissions());

    // Settings Inputs
    const musicSlider = document.getElementById('setting-music-vol');
    if (musicSlider) {
      musicSlider.value = Storage.get('settings')?.musicVolume ?? 0.7;
      musicSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        Music.setVolume(val);
        const s = Storage.get('settings');
        s.musicVolume = val;
        Storage.set('settings', s);
      });
    }

    const sfxSlider = document.getElementById('setting-sfx-vol');
    if (sfxSlider) {
      sfxSlider.value = Storage.get('settings')?.sfxVolume ?? 0.8;
      sfxSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        SoundSynth.setVolume(val);
        const s = Storage.get('settings');
        s.sfxVolume = val;
        Storage.set('settings', s);
      });
    }

    const hapticsToggle = document.getElementById('setting-haptics');
    if (hapticsToggle) {
      hapticsToggle.checked = Storage.get('settings')?.haptics ?? true;
      hapticsToggle.addEventListener('change', (e) => {
        const s = Storage.get('settings');
        s.haptics = e.target.checked;
        Storage.set('settings', s);
      });
    }

    // Phone Tilt Controls (Gyroscope)
    const tiltToggle = document.getElementById('setting-tilt');
    const btnTiltPerm = document.getElementById('btn-request-tilt');
    if (tiltToggle) {
      tiltToggle.checked = Storage.get('settings')?.tiltControls ?? false;
      if (btnTiltPerm && tiltToggle.checked) btnTiltPerm.classList.remove('hidden');

      tiltToggle.addEventListener('change', (e) => {
        const s = Storage.get('settings');
        s.tiltControls = e.target.checked;
        Storage.set('settings', s);
        if (btnTiltPerm) {
          btnTiltPerm.classList.toggle('hidden', !e.target.checked);
        }
      });
    }

    if (btnTiltPerm) {
      btnTiltPerm.addEventListener('click', async () => {
        SoundSynth.playClick();
        if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
          try {
            const resp = await DeviceOrientationEvent.requestPermission();
            if (resp === 'granted') {
              this.showToast('✅ Gyroscope Motion Activated!', '#10b981');
            } else {
              this.showToast('❌ Permission Denied for Motion', '#ef4444');
            }
          } catch (err) {
            this.showToast('Motion Sensor Active!', '#10b981');
          }
        } else {
          this.showToast('Motion Sensor Ready!', '#10b981');
        }
      });
    }

    // Graphics Quality Preset Buttons
    const qualityBtns = document.querySelectorAll('.quality-pill-btn');
    const currentQuality = Storage.get('settings')?.graphicsQuality || 'high';
    qualityBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.quality === currentQuality);
      btn.addEventListener('click', () => {
        SoundSynth.playClick();
        qualityBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const q = btn.dataset.quality;
        const s = Storage.get('settings');
        s.graphicsQuality = q;
        Storage.set('settings', s);
        this.game.applyGraphicsQuality(q);
        this.showToast(`Graphics set to ${q.toUpperCase()}`, '#38bdf8');
      });
    });
  }

  bindClick(id, callback) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        SoundSynth.playClick();
        callback();
      });
    }
  }

  showMenu() {
    this.game.state = 'MENU';
    this.screens.hud.classList.add('hidden');
    this.screens.gameover.classList.add('hidden');
    this.screens.pause.classList.add('hidden');
    this.screens.revive.classList.add('hidden');
    this.screens.menu.classList.remove('hidden');
    this.setSpeedLines(false);
    this.updateHomeStats();
  }

  showHUD() {
    this.screens.menu.classList.add('hidden');
    this.screens.gameover.classList.add('hidden');
    this.screens.pause.classList.add('hidden');
    this.screens.revive.classList.add('hidden');
    this.screens.hud.classList.remove('hidden');
  }

  updateHUD(data) {
    if (this.hud.score) this.hud.score.textContent = data.score.toLocaleString();
    if (this.hud.distance) this.hud.distance.textContent = `${data.distance}m`;
    if (this.hud.coins) this.hud.coins.textContent = data.coins;
    if (this.hud.gems) this.hud.gems.textContent = data.gems;

    if (this.hud.biome && data.biome) {
      this.hud.biome.textContent = `${data.biome.icon} ${data.biome.name}`;
    }

    // Milestone Progress Bar (500m interval goals)
    const dist = data.distance;
    const nextMilestone = (Math.floor(dist / 500) + 1) * 500;
    const prevMilestone = Math.floor(dist / 500) * 500;
    const pct = Math.min(100, Math.max(0, ((dist - prevMilestone) / 500) * 100));

    if (this.progressFill) this.progressFill.style.width = `${pct}%`;
    if (this.progressRunner) this.progressRunner.style.left = `${pct}%`;
    if (this.progressTargetDist) this.progressTargetDist.textContent = `${nextMilestone}m`;

    // Circular Radial Power-Up Timers
    if (this.hud.powerups) {
      let html = '';
      const C = 138.23; // 2 * PI * 22
      for (const [type, pData] of Object.entries(data.activePowerUps)) {
        const ratio = Math.max(0, Math.min(1, pData.remaining / pData.duration));
        const dashOffset = C * (1 - ratio);
        const sec = Math.ceil(pData.remaining);
        const isCritical = sec <= 3;

        html += `
          <div class="radial-powerup-item ${isCritical ? 'critical' : ''}">
            <svg class="radial-powerup-svg" viewBox="0 0 58 58">
              <circle class="radial-track" cx="29" cy="29" r="22" />
              <circle class="radial-fill" cx="29" cy="29" r="22"
                stroke="${pData.config.color}"
                stroke-dasharray="${C}"
                stroke-dashoffset="${dashOffset}" />
            </svg>
            <div class="radial-powerup-content">
              <span class="radial-powerup-icon">${pData.config.icon}</span>
              <span class="radial-powerup-sec">${sec}s</span>
            </div>
          </div>
        `;
      }
      this.hud.powerups.innerHTML = html;
    }
  }

  showBiomeBanner(biome) {
    if (!this.biomeBanner || !this.biomeBannerTitle) return;
    this.biomeBannerTitle.textContent = `${biome.icon} ${biome.name}`;
    this.biomeBanner.classList.remove('hidden');

    this.biomeBanner.style.animation = 'none';
    this.biomeBanner.offsetHeight; // Force reflow
    this.biomeBanner.style.animation = 'biomeBannerAnim 3.2s cubic-bezier(0.16, 1, 0.3, 1) forwards';

    setTimeout(() => {
      this.biomeBanner.classList.add('hidden');
    }, 3200);
  }

  triggerDamageFlash() {
    if (!this.damageVignette) return;
    this.damageVignette.classList.remove('hidden');
    this.damageVignette.style.animation = 'none';
    this.damageVignette.offsetHeight;
    this.damageVignette.style.animation = 'damagePulse 0.5s ease-out forwards';

    setTimeout(() => {
      this.damageVignette.classList.add('hidden');
    }, 500);
  }

  setSpeedLines(active) {
    if (this.speedLines) {
      this.speedLines.classList.toggle('hidden', !active);
    }
  }

  showActionText(text, color = '#fef08a') {
    if (!this.actionTextContainer) return;
    const el = document.createElement('div');
    el.className = 'action-popup';
    el.style.color = color;
    el.textContent = text;
    this.actionTextContainer.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }

  updateHomeStats() {
    const coinEl = document.getElementById('home-coins');
    const gemEl = document.getElementById('home-gems');
    const highscoreEl = document.getElementById('home-highscore');
    const distanceEl = document.getElementById('home-best-distance');

    if (coinEl) coinEl.textContent = Storage.get('coins');
    if (gemEl) gemEl.textContent = Storage.get('gems');
    if (highscoreEl) highscoreEl.textContent = (Storage.get('highScore') || 0).toLocaleString();
    if (distanceEl) distanceEl.textContent = `${Storage.get('bestDistance') || 0}m`;

    this.updateHomeCharacterPreview();
  }

  updateHomeCharacterPreview() {
    const charId = Storage.get('selectedCharacter');
    const skin = CHARACTER_SKINS[charId] || CHARACTER_SKINS.explorer_leo;
    const nameEl = document.getElementById('home-char-name');
    const titleEl = document.getElementById('home-char-title');
    if (nameEl) nameEl.textContent = skin.name;
    if (titleEl) titleEl.textContent = skin.title;
  }

  showPauseModal() {
    this.screens.pause.classList.remove('hidden');
  }

  hidePauseModal() {
    this.screens.pause.classList.add('hidden');
  }

  showReviveModal() {
    this.screens.revive.classList.remove('hidden');
    let countdown = 5;
    const countEl = document.getElementById('revive-timer-count');
    if (countEl) countEl.textContent = countdown;

    const timer = setInterval(() => {
      countdown--;
      if (countEl) countEl.textContent = countdown;
      if (countdown <= 0 || this.game.state !== 'REVIVE') {
        clearInterval(timer);
        if (this.game.state === 'REVIVE') {
          this.hideReviveModal();
          this.game.finishGameOver();
        }
      }
    }, 1000);
  }

  hideReviveModal() {
    this.screens.revive.classList.add('hidden');
  }

  showGameOverScreen(data) {
    this.screens.hud.classList.add('hidden');
    this.screens.gameover.classList.remove('hidden');
    this.setSpeedLines(false);

    const scoreEl = document.getElementById('gameover-score');
    const distEl = document.getElementById('gameover-distance');
    const coinsEl = document.getElementById('gameover-coins');
    const gemsEl = document.getElementById('gameover-gems');
    const highBadge = document.getElementById('gameover-new-high');

    if (scoreEl) scoreEl.textContent = data.score.toLocaleString();
    if (distEl) distEl.textContent = `${data.distance}m`;
    if (coinsEl) coinsEl.textContent = `+${data.coins}`;
    if (gemsEl) gemsEl.textContent = `+${data.gems}`;

    if (highBadge) {
      highBadge.classList.toggle('hidden', !data.isNewHigh);
    }

    if (data.isNewHigh && window.confetti) {
      window.confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
    }

    this.updateHomeStats();
  }

  openMissions() {
    this.renderMissions();
    this.screens.missions.classList.remove('hidden');
  }

  closeMissions() {
    this.screens.missions.classList.add('hidden');
  }

  renderMissions() {
    const container = document.getElementById('missions-list');
    if (!container) return;

    const missions = this.game.missions.getMissions();
    let html = '';

    missions.forEach(m => {
      const pct = Math.min(100, Math.floor((m.progress / m.target) * 100));
      html += `
        <div class="mission-card ${m.completed ? 'completed' : ''}">
          <div class="mission-header">
            <span class="mission-title">${m.title}</span>
            <span class="mission-reward">${m.rewardType === 'gems' ? '💎' : '🪙'} ${m.reward}</span>
          </div>
          <div class="mission-bar-track">
            <div class="mission-bar-fill" style="width: ${pct}%"></div>
          </div>
          <div class="mission-footer">
            <span class="mission-progress">${m.progress}/${m.target}</span>
            ${m.completed ? `
              <button class="btn btn-claim-mission" data-id="${m.id}">Claim Reward</button>
            ` : `
              <span class="mission-status-tag">In Progress</span>
            `}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;

    container.querySelectorAll('.btn-claim-mission').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        this.game.missions.claimMission(id);
        this.renderMissions();
        this.updateHomeStats();
      });
    });
  }

  openSettings() {
    this.screens.settings.classList.remove('hidden');
  }

  closeSettings() {
    this.screens.settings.classList.add('hidden');
  }

  showToast(message, color = '#f59e0b') {
    if (!this.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'game-toast';
    toast.style.borderLeftColor = color;
    toast.textContent = message;

    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 400);
    }, 2200);
  }
}
