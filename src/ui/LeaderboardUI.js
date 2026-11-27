/**
 * LeaderboardUI: Global and local tournament score ranking display.
 * Allows custom player naming and real-time world champion rankings.
 */

import { Storage } from '../core/Storage.js';
import { SoundSynth } from '../audio/SoundSynth.js';

export class LeaderboardUI {
  constructor(game) {
    this.game = game;
    this.modal = document.getElementById('leaderboard-modal');
    this.bindEvents();
  }

  bindEvents() {
    const closeBtn = document.getElementById('close-leaderboard-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        SoundSynth.playClick();
        this.close();
      });
    }

    const saveNameBtn = document.getElementById('btn-save-player-name');
    const nameInput = document.getElementById('leaderboard-player-name');
    if (saveNameBtn && nameInput) {
      saveNameBtn.addEventListener('click', () => {
        const val = nameInput.value.trim();
        if (val) {
          SoundSynth.playClick();
          Storage.set('playerName', val);
          if (this.game.ui) {
            this.game.ui.showToast(`Explorer Name saved: ${val}!`, '#10b981');
          }
          this.render();
        }
      });

      nameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          saveNameBtn.click();
        }
      });
    }
  }

  open() {
    this.render();
    this.modal.classList.remove('hidden');
  }

  close() {
    this.modal.classList.add('hidden');
  }

  render() {
    const container = document.getElementById('leaderboard-list');
    const nameInput = document.getElementById('leaderboard-player-name');
    if (nameInput) {
      nameInput.value = Storage.get('playerName') || 'Explorer';
    }

    if (!container) return;

    const list = Storage.get('leaderboard') || [];
    let html = '';

    list.forEach((entry, idx) => {
      const rank = idx + 1;
      let badge = `#${rank}`;
      if (rank === 1) badge = '🥇 1st';
      else if (rank === 2) badge = '🥈 2nd';
      else if (rank === 3) badge = '🥉 3rd';

      const countryFlag = entry.country || '🌍';

      html += `
        <div class="leaderboard-row ${entry.isPlayer ? 'player-row' : ''}">
          <div class="rank-badge rank-${rank}">${badge}</div>
          <div class="player-avatar">${entry.avatar || '🏃'}</div>
          <div class="player-details">
            <div class="player-name">${countryFlag} ${entry.name}</div>
            <div class="player-dist">🏃 ${entry.distance}m</div>
          </div>
          <div class="player-score">${entry.score.toLocaleString()} pts</div>
        </div>
      `;
    });

    container.innerHTML = html;
  }
}
