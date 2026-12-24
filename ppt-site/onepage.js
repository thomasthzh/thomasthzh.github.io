/* ============================================================================
   ppt.thomasthzh.top · Single-Page Interactive Broadsheet Engine
   ============================================================================ */
(() => {
  'use strict';

  const FULL_SCRIPT = `【开场 · 周子越】
大家好，我是周子越。今天分享的主题是《人类将才华埋葬在昨天——重读〈1844手稿〉：当智力脱离肉身》。

【第一 · 异化与主客体倒置】
“异化”字面意思是事物脱离常轨，暗含事物本身有个固定本质，这相当形而上学，马克思也犯过小错误。1844年手稿中他对比动物（肉体直接需要、片面生产）与人类（类存在物、按“美的规律”自由全面生产）——凭什么前者就是本质？一年后马克思敏锐捕捉到这个问题，改口说“人的本质是一切社会关系的总和”，用动态关系解决固定本质。抛开哲学定义上的小瑕疵，他对现实异化的解剖极其精准：核心就是主客体倒置——你亲手创造的东西脱离控制，反过来支配、奴役你。包含四层：与产品、与劳动过程、与创造本质异化，以及人与人互相内卷。

【第二 · 为什么反对异化（锤子 vs 矿镐）】
从纯实用主义看，如果造物支配人让人更舒服，似乎没必要反对。但问题在于这种支配会剥夺你的“容错率”和“自主权”。我造出一把锤子，可以决定什么时候挥舞、什么时候放下；但用矿车挖出一车煤，我没法放下矿镐——必须在规定时间表里旋转，停下来就会失去生产资料，哪怕生产力过剩依然要拼命加班。反对造物支配创造者，本质是反对“本该服务于我的工具，反过来威胁人的生存”。

【第三 · 私有财产、个人占有与过去支配现在】
很多人误解共产主义是个人占有的对立面、要强制平均——那不是共产主义，那是平均主义，马克思痛骂粗陋平均主义是“普遍的忌妒”。共产主义要消灭的是资产阶级私有制，而非维持生活的个人占有。东西不会自己长出私有权标签，正如人把力量投射出去造了上帝，私有财产最初是异化劳动的结果，后来互为因果。
资产阶级私有制的可怕之处在于“过去支配现在”，即“死的劳动支配活的劳动”。厂房、机器、乃至今天巨头垄断的互联网平台和算力集群，都是过去积累的死劳动，不用打卡加班，摆在那里就能永久支配无数人的活劳动。你写下的代码、跑出的业绩，绝大部分沉淀成资本更庞大的底座，拿到的只是维持明天继续干活的工资——挤压的是你的时间、尊严和生活。真正与个人占有激烈矛盾的，恰恰是资本主义本身。

【第四 · 需求与货币的异化：当智力脱离肉身】
货币可以把现实变为观念，也可以把观念变为现实。商品拜物教、乔布斯或黄仁勋被公司开除都是过去时；我们正经历人类生产力史上最大振荡：AI 一天走完我们一生的知识、经验、教训。智力历史上第一次脱离肉身，从劳动要素变成资本要素。我们一辈子的学识，不过是给人工智能供火电的两吨煤吗？货币缺乏让极致天才无缘资源，货币充盈让资本家砸出冠绝今古的智能。白领正面对工人曾面对的下场：按时雇佣的劳动力 ≈ 按量购买的柴油。

【第五 · 我的这一年与 MC 的落幕】
年初想和朋友玩 MC，学服务器知识搭服玩得很开心；三月去本部打黑客松；五月搓了自己的管家 Agent 爱丽丝；六月搓出自己的服务器；七月帮老师做项目得到工位。AI 在变强，我也在成长。
然而最近我有一种恐慌：AI 进步远超我们，先前掌握的技术栈和作品都在技术贬值。对贬值的恐慌促使我花大量资金搓了一个又一个项目（点开下方 6 个作品演示）。但是，这又能跟上多久呢？三个月的紧追慢赶后，那个玩 MC 的朋友问我：我们的 MC 服务器，是如何落幕的呢？
曲终人不见，江上数峰青。谢谢大家。`;

  /* 1. Notes Drawer, Timer & Fullscreen */
  const notesDrawer = document.getElementById('notes-drawer');
  const notesBtn = document.getElementById('notes-btn');
  const notesBody = document.getElementById('notes-body');
  if (notesBody) notesBody.textContent = FULL_SCRIPT;

  function toggleNotes(force) {
    const open = force !== undefined ? force : !notesDrawer.classList.contains('is-open');
    notesDrawer.classList.toggle('is-open', open);
    notesDrawer.setAttribute('aria-hidden', String(!open));
    notesBtn?.classList.toggle('is-on', open);
  }
  notesBtn?.addEventListener('click', () => toggleNotes());
  document.getElementById('notes-close')?.addEventListener('click', () => toggleNotes(false));

  document.getElementById('fs-btn')?.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

  const timerBtn = document.getElementById('timer-btn');
  const timerDisplay = document.getElementById('timer-display');
  let running = false, secs = 0, handle = null;
  function renderTimer() {
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    if (timerDisplay) timerDisplay.textContent = `${m}:${s}`;
  }
  timerBtn?.addEventListener('click', () => {
    running = !running;
    timerBtn.classList.toggle('is-running', running);
    if (running) handle = setInterval(() => { secs += 1; renderTimer(); }, 1000);
    else clearInterval(handle);
  });
  timerBtn?.addEventListener('dblclick', () => { secs = 0; renderTimer(); });

  /* 2. In-Page Theater / Zoom Modal */
  const modal = document.getElementById('theater-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalLink = document.getElementById('modal-link');
  const modalBody = document.getElementById('modal-body');
  let activeCleanup = null;

  function openModal(title, url, htmlContent) {
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    modalTitle.textContent = title;
    if (url) {
      modalLink.href = url;
      modalLink.hidden = false;
    } else {
      modalLink.hidden = true;
    }
    modalBody.innerHTML = htmlContent;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    modalBody.querySelectorAll('video').forEach(v => v.pause?.());
    modalBody.innerHTML = '';
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeModal(); toggleNotes(false); }
    else if (e.key.toLowerCase() === 'n') toggleNotes();
    else if (e.key.toLowerCase() === 'f') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    }
  });

  // Image Zoom triggers (4 editorial illustrations + 5 timeline photos + MC ending)
  document.querySelectorAll('[data-zoom-img]').forEach((el) => {
    el.addEventListener('click', () => {
      const src = el.dataset.zoomImg;
      const title = el.dataset.zoomTitle || '大图预览';
      openModal(title, '', `<img class="modal-zoom-img" src="${src}" alt="${title}" />`);
    });
  });

  // 6 Project Theater triggers
  document.querySelectorAll('[data-theater]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.theater;
      if (key === 'webos') {
        openModal(
          '万点飞花 WebOS · 原官网实录视频',
          'https://webos.thomasthzh.top/',
          `<video class="modal-video" controls autoplay muted loop playsinline poster="https://webos.thomasthzh.top/showcase/film/hero-poster.webp"><source src="https://webos.thomasthzh.top/showcase/film/hero-film.mp4" type="video/mp4" /></video>`
        );
      } else if (key === 'syncaction') {
        openModal(
          'SyncAction · 原官网 30s 实录视频',
          'https://syncaction.thomasthzh.top/',
          `<video class="modal-video" controls autoplay muted loop playsinline poster="https://syncaction.thomasthzh.top/assets/syncaction-film-v6-poster.webp"><source src="https://syncaction.thomasthzh.top/assets/syncaction-film-v6-30s.mp4" type="video/mp4" /></video>`
        );
      } else if (key === 'lightlaunchpad') {
        openModal(
          'LightLaunchpad · 22s 60fps 液态玻璃宣传影片（4.03 MB 原生 C++）',
          'https://lightlaunchpad.thomasthzh.top/',
          `<div class="cinema-frame">
            <canvas id="hero-film-canvas" aria-label="LightLaunchpad 宣传影片"></canvas>
            <div class="film-progress"><div id="film-progress-fill" class="film-progress-fill"></div></div>
            <div class="film-hud">
              <div class="film-chapters">
                <button type="button" class="film-chapter is-active">01 · Alt+D</button>
                <button type="button" class="film-chapter">02 · 开发微工具</button>
                <button type="button" class="film-chapter">03 · F3 屏幕贴图</button>
                <button type="button" class="film-chapter">04 · 液态取色</button>
                <button type="button" class="film-chapter">05 · 连点器套件</button>
                <button type="button" class="film-chapter">06 · 多维热力图</button>
                <button type="button" class="film-chapter">07 · 4.03 MB</button>
              </div>
              <div class="film-controls">
                <span id="film-timecode" class="timecode">0.0s / 22.0s</span>
                <button id="film-play" type="button" class="hud-btn">暂停</button>
                <button id="film-mute" type="button" class="hud-btn">开启音效</button>
                <button id="film-replay" type="button" class="hud-btn">重播</button>
              </div>
            </div>
          </div>`
        );
        // Load/re-run lightlaunchpad-film.js dynamically against the fresh canvas
        const s = document.createElement('script');
        s.src = `lightlaunchpad-film.js?t=${Date.now()}`;
        document.body.appendChild(s);
        activeCleanup = () => { s.remove(); };
      } else if (key === 'nylon') {
        openModal(
          '尼龙资料站 & 管家 Agent 爱丽丝',
          'https://nylon.thomasthzh.top/',
          `<div class="modal-two">
            <img src="https://nylon.thomasthzh.top/static/shell/img/daily-masthead.1a75184d5e8d.webp" alt="尼龙资料站" />
            <div class="modal-info">
              <img src="https://nylon.thomasthzh.top/static/shell/img/alice-hd.49c96da62b0b.webp" style="width:110px;height:110px;object-fit:cover" alt="爱丽丝" />
              <h4>爱丽丝 · 四工具审核闭环</h4>
              <p>magpie 多渠道路由 → pi-ai 均输平准 → pi-agent-core 心脏与渐进式短时记忆 → 4 Tools 每日自动审核资料站。</p>
            </div>
          </div>`
        );
      } else if (key === 'curling') {
        openModal(
          '陈 sir 地壶球课堂 · 帮老师落地的真实项目',
          'https://class.chensirsport.cn/',
          `<div class="modal-two">
            <img src="photos/workstation.jpg" alt="工位实拍" />
            <div class="modal-info">
              <img src="https://class.chensirsport.cn/assets/course-mark.png" style="width:64px;height:64px;border:none;object-fit:contain" alt="标志" />
              <h4>panel · class · test 课堂系统</h4>
              <p>七月接下老师项目，持续封堵课堂小花招，也换来了属于自己的工位。</p>
            </div>
          </div>`
        );
      } else if (key === 'profile') {
        openModal(
          '个人主页 · 15×15 交互点阵「T」',
          'https://profile.thomasthzh.top/',
          `<div style="display:flex;flex-direction:column;align-items:center;gap:12px">
            <div class="seg-btns" id="modal-t-modes">
              <button class="is-active" data-mode="prism">棱镜</button>
              <button data-mode="orbit">星轨</button>
              <button data-mode="radar">雷达</button>
            </div>
            <canvas id="modal-t-canvas" class="t-modal-canvas" width="340" height="340"></canvas>
          </div>`
        );
        activeCleanup = mountTMatrix('modal-t-canvas', 'modal-t-modes');
      }
    });
  });

  /* 3. Interactive 15x15 Dot-Matrix "T" inside Modal */
  const T_PAT = [
    '000000000000000','011111111111110','011111111111110','011111111111110',
    '000000111000000','000000111000000','000000111000000','000000111000000',
    '000000111000000','000000111000000','000000111000000','000000111000000',
    '000000111000000','000000111000000','000000000000000'
  ];
  function mountTMatrix(canvasId, modesId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    let mode = 'prism', alive = true, raf = 0;
    const ptr = { active: false, x: -999, y: -999 };
    const dots = [];
    for (let r = 0; r < 15; r++) for (let c = 0; c < 15; c++) dots.push({ r, c, on: T_PAT[r][c] === '1', ox: 0, oy: 0 });
    canvas.addEventListener('pointermove', (e) => {
      const rc = canvas.getBoundingClientRect();
      ptr.active = true; ptr.x = ((e.clientX - rc.left) / rc.width) * canvas.width; ptr.y = ((e.clientY - rc.top) / rc.height) * canvas.height;
    });
    canvas.addEventListener('pointerleave', () => { ptr.active = false; });
    document.querySelectorAll(`#${modesId} button`).forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll(`#${modesId} button`).forEach(x => x.classList.remove('is-active'));
        b.classList.add('is-active');
        mode = b.dataset.mode;
      });
    });
    function draw(now) {
      if (!alive) return;
      const w = canvas.width, pad = w * 0.08, step = (w - pad * 2) / 14, t = now * 0.002;
      ctx.clearRect(0, 0, w, w);
      for (const d of dots) {
        const bx = pad + d.c * step, by = pad + d.r * step;
        let tx = bx, ty = by;
        if (mode === 'orbit' && d.on) { tx += Math.cos(t + d.r * 0.35 + d.c * 0.25) * 3; ty += Math.sin(t + d.c * 0.35) * 3; }
        if (ptr.active) {
          const dx = bx - ptr.x, dy = by - ptr.y, dist = Math.hypot(dx, dy);
          if (dist < 76 && dist > 1) { const p = (1 - dist / 76) * 16; tx += (dx / dist) * p; ty += (dy / dist) * p; }
        }
        d.ox += (tx - bx - d.ox) * 0.16; d.oy += (ty - by - d.oy) * 0.16;
        let r = d.on ? step * 0.31 : step * 0.11;
        let col = d.on ? '#181817' : 'rgba(24,24,23,0.14)';
        if (mode === 'prism' && d.on) { const wv = Math.sin(t * 1.1 + d.c * 0.28 + d.r * 0.18); col = wv > 0.35 ? '#c93b2b' : (wv < -0.35 ? '#1d4ed8' : '#181817'); }
        else if (mode === 'orbit' && d.on) { const wv = 0.5 + 0.5 * Math.sin(t * 1.5 - Math.hypot(d.c - 7, d.r - 7) * 0.55); col = wv > 0.6 ? '#1d4ed8' : '#181817'; r *= 0.85 + wv * 0.28; }
        else if (mode === 'radar') {
          const ang = Math.atan2(d.r - 7, d.c - 7), sw = ((t * 1.35) % (Math.PI * 2)) - Math.PI;
          const g = Math.max(0, 1 - Math.abs(Math.atan2(Math.sin(ang - sw), Math.cos(ang - sw))) / 1.0);
          col = d.on ? (g > 0.35 ? '#c93b2b' : '#181817') : `rgba(29,78,216,${0.12 + g * 0.32})`;
          if (d.on) r *= 0.9 + g * 0.34;
        }
        ctx.beginPath(); ctx.arc(bx + d.ox, by + d.oy, r, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return () => { alive = false; cancelAnimationFrame(raf); };
  }

  /* 4. Subtle Light Paper Background Curves */
  const bg = document.getElementById('bg-stage-canvas');
  if (bg) {
    const ctx = bg.getContext('2d', { alpha: true });
    let w = window.innerWidth, h = window.innerHeight, dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const resize = () => { w = window.innerWidth; h = window.innerHeight; bg.width = Math.round(w * dpr); bg.height = Math.round(h * dpr); };
    window.addEventListener('resize', resize, { passive: true });
    resize();
    function tick(now) {
      const t = now * 0.00025;
      ctx.save(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      ['rgba(29,78,216,0.07)', 'rgba(201,59,43,0.06)', 'rgba(24,24,23,0.05)'].forEach((c, r) => {
        ctx.beginPath();
        const y0 = h * (0.25 + r * 0.25);
        for (let x = 0; x <= w; x += 36) {
          const y = y0 + Math.sin(x * 0.0026 + t * (1.3 + r * 0.3) + r * 2) * (20 + r * 8);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = c; ctx.lineWidth = 1; ctx.stroke();
      });
      ctx.restore();
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
})();
