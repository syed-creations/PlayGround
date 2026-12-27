import { TEAMS, AWAY_GK, HOME_GK } from './config.js';

const $ = (id) => document.getElementById(id);

/**
 * DOM front-end: menus, broadcast HUD, banners and touch-safe overlays.
 * All gameplay state comes from Game.snapshot / hooks; this class never mutates the match.
 */
export class GameUI {
  constructor(handlers) {
    this.h = handlers;
    this.state = 'boot';
    this.paused = false;
    this.muted = false;
    this.touch = false;
    this._summary = null;
    this._hud = {};
    this._timers = {};

    this.overlay = $('overlay');
    this.hud = $('hud');
    this.announceEl = $('announce');
    this.goalEl = $('goal-banner');
    this.toastEl = $('toast');
    this.bootEl = $('boot');

    this._bindChrome();

    this.overlay.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      btn.blur();
      const map = {
        play: this.h.play,
        resume: this.h.resume,
        restart: this.h.restart,
        quit: this.h.quit,
        secondhalf: this.h.secondHalf,
        rematch: this.h.rematch,
        mute: this.h.toggleMute,
      };
      if (map[action]) map[action]();
    });
  }

  _bindChrome() {
    $('btn-pause').addEventListener('click', (e) => {
      e.currentTarget.blur();
      this.h.togglePause();
    });
    $('btn-camera').addEventListener('click', (e) => {
      e.currentTarget.blur();
      this.h.toggleCamera();
    });
    $('btn-mute').addEventListener('click', (e) => {
      e.currentTarget.blur();
      this.h.toggleMute();
    });
    // Never leave focus on a button (Space/Enter are game keys).
    document.addEventListener('keyup', (e) => {
      if ((e.code === 'Space' || e.code === 'Enter') && document.activeElement && document.activeElement.tagName === 'BUTTON') {
        document.activeElement.blur();
      }
    });
  }

  setTouch(on) {
    this.touch = on;
    document.body.classList.toggle('touch', on);
  }

  setMuted(muted) {
    this.muted = muted;
    const btn = $('btn-mute');
    btn.classList.toggle('is-off', muted);
    btn.setAttribute('aria-label', muted ? 'Unmute sound (M)' : 'Mute sound (M)');
    const ms = $('menu-sound');
    if (ms) ms.textContent = muted ? 'Sound: Off' : 'Sound: On';
  }

  bootDone() {
    this.bootEl.classList.add('done');
    setTimeout(() => {
      if (this.bootEl) this.bootEl.style.display = 'none';
    }, 600);
  }

  setSummary(summary) {
    this._summary = summary;
  }

  /* ------------------------------------------------------------------ */
  /*  Overlay plumbing                                                   */
  /* ------------------------------------------------------------------ */

  _setOverlay(kind, html) {
    this.overlay.className = `overlay kind-${kind}`;
    this.overlay.dataset.kind = kind;
    this.overlay.innerHTML = html;
    this.overlay.scrollTop = 0;
  }

  _hideOverlay() {
    this.overlay.classList.add('is-hidden');
  }

  onState(state, game) {
    const prev = this.state;
    this.state = state;
    const inMatch = state !== 'menu' && state !== 'boot';
    this.hud.classList.toggle('is-hidden', !inMatch);
    this.hud.setAttribute('aria-hidden', inMatch ? 'false' : 'true');

    if (this.paused) this.setPaused(false);

    if (state === 'menu') {
      this._hideGoal();
      this._announceHide();
      this._setOverlay('menu', this._menuHtml());
      return;
    }
    if (state === 'kickoff') {
      this._hideGoal();
      this._hideOverlay();
      if (prev === 'menu') this.announce('KICK <b>OFF</b>');
      else if (prev === 'halftime') this.announce('<b>SECOND</b> HALF');
      else this._announceHide();
      return;
    }
    if (state === 'play') {
      this._hideOverlay();
      if (prev === 'menu' || prev === 'fulltime') this._announceHide();
      return;
    }
    if (state === 'goal') {
      this._hideOverlay();
      return;
    }
    if (state === 'halftime') {
      this._hideGoal();
      this._announceHide();
      this._renderHalftime(this._summary || game.getSummary());
      return;
    }
    if (state === 'fulltime') {
      this._hideGoal();
      this._announceHide();
      this._renderFulltime(game.getSummary());
    }
  }

  setPaused(paused, snapshot) {
    if (paused) {
      if (this.state !== 'play' && this.state !== 'kickoff' && this.state !== 'goal') return;
      this.paused = true;
      this._setOverlay('panel', this._pauseHtml(snapshot || {}));
      this.overlay.dataset.kind = 'pause';
    } else {
      this.paused = false;
      if (this.overlay.dataset.kind === 'pause') {
        this._hideOverlay();
        delete this.overlay.dataset.kind;
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Overlay templates                                                  */
  /* ------------------------------------------------------------------ */

  _menuHtml() {
    return `
      <div class="menu">
        <div class="menu-kicker">Matchday 01 · Golazo Park</div>
        <h1 class="menu-title"><span class="t-lime">GOLAZO</span><span class="t-cream">PARK</span></h1>
        <div class="menu-tagline">FULL-PITCH FOOTBALL <i>·</i> PURE <b>ARCADE</b></div>
        <p class="menu-copy">Take the wheel for <b>Azure FC</b> in a fast, full-pitch 3D kickabout. Dribble, pass, press and bend one into the top corner — <b>Coral United</b> will not sit back.</p>
        <div class="matchup">
          <span class="chip"><i class="az"></i>AZURE FC · YOU</span>
          <span class="chip"><i class="cr"></i>CORAL UNITED · CPU</span>
          <span class="chip"><i class="lm"></i>2 × 45 MIN CLOCK</span>
        </div>
        <div class="menu-actions">
          <button type="button" class="btn btn-primary btn-hero" data-action="play">Play Now <span class="btn-arrow">▶</span></button>
          <button type="button" class="btn btn-ghost" id="menu-sound" data-action="mute">${this.muted ? 'Sound: Off' : 'Sound: On'}</button>
        </div>
        <div class="menu-keys only-desktop">
          <div class="key-row"><span class="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span> Move up-field</div>
          <div class="key-row"><span class="keys"><kbd>Shift</kbd></span> Sprint (drains energy)</div>
          <div class="key-row"><span class="keys"><kbd>Space</kbd></span> Hold to charge · release to shoot</div>
          <div class="key-row"><span class="keys"><kbd>F</kbd></span> Pass · tackle when defending</div>
          <div class="key-row"><span class="keys"><kbd>Q</kbd></span> Switch player</div>
          <div class="key-row"><span class="keys"><kbd>V</kbd><kbd>M</kbd><kbd>P</kbd></span> Camera · sound · pause</div>
        </div>
        <div class="menu-keys only-touch">
          <div class="key-row"><span class="keys"><kbd>JOYSTICK</kbd></span> Move up-field</div>
          <div class="key-row"><span class="keys"><kbd>HOLD SHOOT</kbd></span> Charge, release to strike</div>
          <div class="key-row"><span class="keys"><kbd>PASS</kbd></span> Pass · tackle when defending</div>
          <div class="key-row"><span class="keys"><kbd>SPRINT</kbd><kbd>SWITCH</kbd></span> Burst of pace · change player</div>
        </div>
        <div class="menu-foot">Tip: carry it into the box, hold shoot, then release toward the corner away from the keeper.</div>
      </div>`;
  }

  _scoreHtml(score) {
    return `
      <div class="panel-score">
        <div class="ps-team home"><i></i><span>AZURE</span></div>
        <div class="ps-nums"><span>${score.home}</span><i>:</i><span>${score.away}</span></div>
        <div class="ps-team away"><span>CORAL</span><i></i></div>
      </div>`;
  }

  _statsHtml(stats) {
    const rows = [
      { label: 'Possession', h: stats.possession.home, a: stats.possession.away, suffix: '%' },
      { label: 'Shots', h: stats.shots.home, a: stats.shots.away },
      { label: 'On target', h: stats.onTarget.home, a: stats.onTarget.away },
      { label: 'Passes', h: stats.passes.home, a: stats.passes.away },
      { label: 'Saves', h: stats.saves.home, a: stats.saves.away },
    ];
    const body = rows
      .map((r) => {
        const total = r.h + r.a;
        let hp = total > 0 ? Math.round((r.h / total) * 100) : 50;
        hp = Math.max(6, Math.min(94, hp));
        const sfx = r.suffix || '';
        return `
          <div class="stat-row">
            <span class="val home">${r.h}${sfx}</span>
            <div class="stat-mid">
              <span class="stat-label">${r.label}</span>
              <div class="stat-bar"><i class="hb" style="width:${hp}%"></i><i class="ab" style="width:${100 - hp}%"></i></div>
            </div>
            <span class="val away">${r.a}${sfx}</span>
          </div>`;
      })
      .join('');
    return `<div class="stat-rows">${body}</div>`;
  }

  _panelKeysHtml() {
    return `
      <div class="panel-keys only-desktop">
        <span><span class="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span> Move</span>
        <span><span class="keys"><kbd>Space</kbd></span> Hold &amp; release to shoot</span>
        <span><span class="keys"><kbd>F</kbd></span> Pass / tackle</span>
        <span><span class="keys"><kbd>Q</kbd></span> Switch</span>
        <span><span class="keys"><kbd>Shift</kbd></span> Sprint</span>
      </div>`;
  }

  _renderHalftime(summary) {
    const html = `
      <div class="panel" role="dialog" aria-label="Half time">
        <div class="panel-kicker">Matchday 01 · Half time</div>
        <h2 class="panel-title">HALF <b>TIME</b></h2>
        ${this._scoreHtml(summary.score)}
        ${this._statsHtml(summary.stats)}
        <div class="panel-actions">
          <button type="button" class="btn btn-primary" data-action="secondhalf">Start Second Half <span class="btn-arrow">▶</span></button>
          <button type="button" class="btn btn-ghost" data-action="quit">Quit to Menu</button>
        </div>
      </div>`;
    this._setOverlay('panel', html);
  }

  _renderFulltime(summary) {
    const { home, away } = summary.score;
    const title = home > away ? 'AZURE <b>WIN</b>' : away > home ? 'CORAL <b>WIN</b>' : 'HONOURS <b>EVEN</b>';
    const cls = away > home ? 'panel-title coral' : 'panel-title';
    const html = `
      <div class="panel" role="dialog" aria-label="Full time">
        <div class="panel-kicker">Full time · 90:00</div>
        <h2 class="${cls}">${title}</h2>
        ${this._scoreHtml(summary.score)}
        ${this._statsHtml(summary.stats)}
        <div class="panel-actions">
          <button type="button" class="btn btn-primary" data-action="rematch">Rematch <span class="btn-arrow">▶</span></button>
          <button type="button" class="btn btn-ghost" data-action="quit">Main Menu</button>
        </div>
      </div>`;
    this._setOverlay('panel', html);
  }

  _pauseHtml(snapshot) {
    const score = snapshot.score || { home: 0, away: 0 };
    const clock = snapshot.clock || '00:00';
    const html = `
      <div class="panel" role="dialog" aria-label="Paused">
        <div class="panel-kicker">Match paused · ${clock}</div>
        <h2 class="panel-title">TIME <b>OUT</b></h2>
        ${this._scoreHtml(score)}
        <div class="panel-actions">
          <button type="button" class="btn btn-primary" data-action="resume">Resume <span class="btn-arrow">▶</span></button>
          <button type="button" class="btn btn-ghost" data-action="restart">Restart Match</button>
          <button type="button" class="btn btn-ghost" data-action="quit">Quit to Menu</button>
        </div>
        ${this._panelKeysHtml()}
      </div>`;
    return html;
  }

  /* ------------------------------------------------------------------ */
  /*  Live HUD                                                           */
  /* ------------------------------------------------------------------ */

  updateHud(s) {
    if (!s || this.state === 'menu' || this.state === 'boot') return;
    const c = this._hud;
    if (c.home !== s.score.home) {
      c.home = s.score.home;
      $('hud-home').textContent = c.home;
    }
    if (c.away !== s.score.away) {
      c.away = s.score.away;
      $('hud-away').textContent = c.away;
    }
    if (c.clock !== s.clock) {
      c.clock = s.clock;
      $('hud-clock').textContent = c.clock;
    }
    const halfText = s.half === 1 ? '1ST HALF' : '2ND HALF';
    if (c.half !== halfText) {
      c.half = halfText;
      $('hud-half').textContent = halfText;
    }
    if (c.possHome !== s.possession.home) {
      c.possHome = s.possession.home;
      $('poss-home').textContent = `${c.possHome}%`;
      $('poss-away').textContent = `${100 - c.possHome}%`;
      $('poss-fill-home').style.width = `${c.possHome}%`;
    }
    const a = s.active;
    if (a) {
      if (c.pcNum !== a.number) {
        c.pcNum = a.number;
        $('pc-number').textContent = c.pcNum;
      }
      if (c.pcName !== a.name) {
        c.pcName = a.name;
        $('pc-name').textContent = c.pcName;
      }
      if (c.pcRole !== a.role) {
        c.pcRole = a.role;
        $('pc-role').textContent = a.role === 'CM' ? 'MIDFIELDER' : a.role === 'ST' ? 'STRIKER' : a.role === 'LB' || a.role === 'RB' ? 'FULL-BACK' : a.role;
      }
    }
    const stam = Math.round(s.stamina);
    if (c.stam !== stam) {
      c.stam = stam;
      $('pc-stamina-fill').style.width = `${stam}%`;
    }
    const tired = s.stamina < 26 || s.sprintLocked;
    if (c.tired !== tired) {
      c.tired = tired;
      document.querySelector('.player-card').classList.toggle('is-tired', tired);
    }
    const charging = !!s.charging && s.state === 'play';
    if (c.charging !== charging) {
      c.charging = charging;
      $('charge-meter').classList.toggle('on', charging);
      $('charge-meter').setAttribute('aria-hidden', charging ? 'false' : 'true');
    }
    const pct = charging ? Math.round(s.charge * 100) : 0;
    if (c.chargePct !== pct) {
      c.chargePct = pct;
      $('charge-fill').style.width = `${pct}%`;
      $('charge-pct').textContent = `${pct}%`;
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Banners, toasts                                                    */
  /* ------------------------------------------------------------------ */

  announce(html) {
    const el = this.announceEl;
    el.innerHTML = html;
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(this._timers.announce);
    this._timers.announce = setTimeout(() => el.classList.remove('show'), 1320);
  }

  _announceHide() {
    clearTimeout(this._timers.announce);
    this.announceEl.classList.remove('show');
  }

  showGoal(info) {
    const el = this.goalEl;
    const team = TEAMS[info.scoringTeam];
    const isHome = info.scoringTeam === 'home';
    el.className = `goal-banner ${isHome ? 'home' : 'away'}`;
    $('gb-kicker').textContent = `${team.longName.toUpperCase()} · ${info.ownGoal ? 'OWN GOAL' : 'GOAL'}`;
    $('gb-title').textContent = 'GOAL!';
    $('gb-name').textContent = info.scorerName || team.name;
    $('gb-num').textContent = info.scorerNumber || '';
    $('gb-minute').textContent = info.clock || '';
    $('gb-score').textContent = `AZURE ${info.score.home} – ${info.score.away} CORAL`;
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(this._timers.goal);
    this._timers.goal = setTimeout(() => this._hideGoal(), 2520);
    this._announceHide();
  }

  _hideGoal() {
    clearTimeout(this._timers.goal);
    this.goalEl.classList.remove('show');
  }

  toast(html, ms = 1250) {
    const el = this.toastEl;
    el.innerHTML = html;
    el.classList.add('show');
    clearTimeout(this._timers.toast);
    this._timers.toast = setTimeout(() => el.classList.remove('show'), ms);
  }

  event(name, data) {
    if (this.state !== 'play' && this.state !== 'goal') return;
    if (name === 'save') {
      const gk = data.team === 'home' ? HOME_GK.name : AWAY_GK.name;
      const team = TEAMS[data.team].name;
      this.toast(`${data.caught ? 'SAVE!' : 'PARRIED!'} <b>${gk}</b> · ${team} KEEPER`);
    } else if (name === 'post') {
      this.toast('<b>OFF THE WOODWORK!</b>');
    } else if (name === 'goalkick') {
      this.toast(`GOAL KICK · <b>${TEAMS[data.team].name}</b>`);
    }
  }

  flashCamera(mode) {
    this.toast(mode === 'tactical' ? 'CAMERA · <b>TACTICAL</b>' : 'CAMERA · <b>BROADCAST</b>', 900);
  }
}
