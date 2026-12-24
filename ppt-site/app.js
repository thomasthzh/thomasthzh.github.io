/* ============================================================================
   ppt.thomasthzh.top · 15-Slide Engine, Auto Video Control & Light Animations
   ============================================================================ */
(() => {
  'use strict';

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  const SPEAKER_NOTES = {
    1: `【封面 · 周子越】
大家好，我是周子越。今天我分享的主题是《人类将才华埋葬在昨天——重读〈1844手稿〉：当智力脱离肉身》。`,
    2: `【第一部分 · 异化与主客体倒置】
第一，“异化”是一个相当重要的词汇，从字面意思看，“异化”就是事物脱离常轨。那么这意味着事物本身应当有一个本质。这相当形而上学，马克思也犯过错误。1844年的手稿中，他以动物对比人类：动物与生命活动同一，仅在肉体直接需要下支配片面的生产；而人类有意识的“类存在物”，能脱离肉体需要，会依照“美的规律”进行自由全面的生产。这便是马克思的一个小错误。我们如何确定，人生本质应当是自由全面生产，而不是像机器一样工作呢？凭什么前者就可以是本质呢？一年后，马克思敏锐捕捉到这个问题，改口说“人的本质是一切社会关系的总和”，用动态的表述来解决前面固定的本质。但抛开青年马克思在哲学定义上的这个小瑕疵，他在现实层面对“异化”现象的解剖依然极其精准。在马克思这里，异化核心就是主客体倒置：你亲手创造出来的东西，脱离了你的控制，反过来变成支配你、奴役你的力量。具体到《1844手稿》，它包含四层：你和产品异化、和劳动过程异化、和人的创造本质异化，以及人和人变成互相内卷的竞争对手。`,
    3: `【第二部分 · 为什么反对异化（锤子 vs 矿镐）】
第二，为什么我们要反对异化呢？从纯实用主义来看，如果造物支配人，能让人类活得更舒服，我们似乎没必要反对。但是问题在于，这种支配会剥夺你的“容错率”和“自主权”。当我造出一把锤子，我可以决定什么时候挥舞它，什么时候放下它。但是当我用矿车挖出一车煤，我没法放下矿镐。我必须在它规定的时间表里旋转，一旦我停下来，我就会失去生产资料；哪怕全社会生产力已经过剩，我依然要为之拼命加班。反对造物支配创造者，本质上是反对“本该服务于我的工具，反过来威胁人的生存”。`,
    4: `【第三部分 · 私有财产、个人占有与共产主义】
第三，私有财产、个人占有与共产主义的关系。很多人对马克思有一个根深蒂固的误解，认为共产主义是个人占有的对立面，要强制平均、否定个性。其实那不是共产主义，那是平均主义——马克思在《1844手稿》里甚至把那种粗陋的平均主义痛骂为“普遍的忌妒”。共产主义要消灭的，从来不是你用来维持生活的个人占有，而是资产阶级私有制。

古典国民经济学把私有财产当成不言自明的前提，仿佛真理天然如此。但东西不会自己长出“私有权”的标签。如果一个工人劳动之后，产品却归了另一个不干活的人，这说明在劳动发生的当下，工人就已经和自己的活动、产品割裂了。马克思用宗教打过一个比方：不是先有了上帝，人类才变得愚昧；而是人类先在理智上迷误、把自己的力量投射出去，才造出了上帝。同理，私有财产最初并不是异化劳动的原因，而是异化劳动的结果，后来才反过来变成维持和加剧异化的工具。

那么，资产阶级私有制到底可怕在哪？在于它让“过去支配现在”，让钱雇佣劳动力去生钱，也就是“死的劳动支配活的劳动”。资本手里握着的厂房、机器，乃至今天巨头垄断的互联网平台和算力集群，本质上都是过去积累下来的死劳动。它不需要像你一样每天打卡加班，只需要摆在那里，凭借对生产资料的占有，就能永久地支配今天无数人的活劳动。你拼命写下的代码、跑出的业绩、创造的新价值，绝大部分都沉淀成了资本更庞大的底座；而你拿到的，往往只是维持明天继续干活的工资。在资本搭好的这套系统里，所有后来的奋斗者，都在无意识地为过去的资本增殖打工。它挤压的不是资本，而是你实实在在的时间、尊严和生活。

因此，我们反而能看到，真正与个人占有产生激烈矛盾的，恰恰是资本主义本身——因为马克思想要终结的，从来不是你手里维持体面生活的那点占有，而是这种拿“过去”去永久支配和收割“现在”的规则。`,
    5: `【第四部分 · 需求与货币的异化：当智力脱离肉身】
第四，需求与货币的异化。马克思写下了这样一段话：货币可以把现实变为观念，也可以把观念变为现实，使一切人的和自然的品质发生普遍颠倒。这令我毛骨悚然。为什么令我害怕？是商品拜物教？是乔布斯和黄仁勋被自己的公司开除？这些固然可怕，但是这都是过去时。他们与我们这个时代比起来，微不足道。我们正在经历人类生产力变革史上最大的一次振荡。人工智能的涌现和推理智能，可以在一天内走完我们一生所积累的知识、经验、教训。智力在历史上第一次脱离肉身，从劳动要素变成了资本要素，智能，不再是人类的禀赋。我们一辈子的学识，不过是给人工智能供火电的两吨煤吗？货币的缺乏可以让一个极致的天才终身无缘对应的资源；而货币的充盈，又可以让脑满肠肥的资本家砸出冠绝今古的策略和智能。接下来，白领等脑力工作者要面对的，可能是之前工人的下场：工人是按时雇佣的劳动力，柴油也是按量购买的能源。马克思的总结是：货币是“有形的神明”和“人尽可夫的娼妇”，它把观念变成现实、把现实变成观念，使一切人的和自然的品质发生普遍颠倒。`,
    6: `【第五部分 · 我的这一年】
第五，接下来我将结合我自身经历讲讲：今年年初，我想和朋友玩MC。联机很困难，于是我开始学习服务器知识，搭建了一个服务器，和小伙伴玩得很开心。三月去本部打了黑客松，感觉还不错。五月份搓了我自己的管家agent爱丽丝。六月份搓出属于自己的服务器，七月份帮老师做项目，得到了自己的工位。AI在变强，我也在成长。
然而最近，我有一种恐慌，这种恐慌只能用接下来我的作品来展示。AI的进步速度远超我们，我们先前掌握的一切技术栈和作品，都在进行技术贬值。这种对于贬值的恐慌促使我花了大量的资金，搓了一个又一个自己的项目，来跟上时代。`,
    7: `【作品 1/6 · 万点飞花 WebOS】
这是万点飞花 WebOS 的原官网实录视频——从六月自己装的那台服务器出发，一路搭起个人集群桌面。`,
    8: `【作品 2/6 · SyncAction】
这是 SyncAction 的原官网 30 秒实录视频——跨浏览器实时协作工作空间。`,
    9: `【作品 3/6 · LightLaunchpad】
这是 LightLaunchpad 的原官网实机页面——Windows 原生轻量启动台（右上角可切换实机截图）。`,
    10: `【作品 4/6 · 尼龙资料站 & 爱丽丝】
这是尼龙资料站和五月搓出来、后来不断重构的管家 Agent 爱丽丝。`,
    11: `【作品 5/6 · 陈 sir 地壶球课堂】
这是七月帮老师做的地壶球课堂项目，也换来了我的工位。`,
    12: `【作品 6/6 · 个人主页】
这是把这些作品收进同一张目录的个人主页。花掉大量资金与精力搓出一个又一个项目——但是，这又能跟上多久呢？`,
    13: `【尾声 · MC 的落幕】
我在三个月的紧追慢赶后，我那个玩 MC 的朋友问我，我们的 MC 服务器，是如何落幕的呢？
曲终人不见，江上数峰青。
谢谢大家。`
  };

  /* --------------------------------------------------------------------------
     Slide Engine + Auto Video Play/Pause
     -------------------------------------------------------------------------- */
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let current = 1;

  const progressFill = document.getElementById('progress-fill');
  const pageCode = document.getElementById('page-code');
  const actIndicator = document.getElementById('act-indicator');
  const curNumEl = document.getElementById('cur-num');
  const totNumEl = document.getElementById('tot-num');
  const dotNav = document.getElementById('dot-nav');
  const notesDrawer = document.getElementById('notes-drawer');
  const notesBtn = document.getElementById('notes-btn');
  const notesTitle = document.getElementById('notes-slide-title');
  const notesBody = document.getElementById('notes-body');
  const overviewModal = document.getElementById('overview-modal');
  const overviewGrid = document.getElementById('overview-grid');

  if (totNumEl) totNumEl.textContent = String(total).padStart(2, '0');

  slides.forEach((s, idx) => {
    const n = idx + 1;
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `第 ${n} 页`);
    dot.addEventListener('click', () => goTo(n));
    dotNav.appendChild(dot);

    const card = document.createElement('button');
    card.className = 'ov-card';
    card.innerHTML = `<span>${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span><strong>${s.dataset.title || ''}</strong><small>${s.dataset.act || ''}</small>`;
    card.addEventListener('click', () => { goTo(n); toggleOverview(false); });
    overviewGrid.appendChild(card);
  });

  function syncSlideVideos() {
    slides.forEach((s, idx) => {
      const vids = s.querySelectorAll('video.slide-video');
      vids.forEach((v) => {
        if (idx + 1 === current) {
          v.play?.().catch(() => {});
        } else {
          v.pause?.();
        }
      });
    });
  }

  function goTo(n, updateHash = true) {
    current = clamp(n, 1, total);
    slides.forEach((s, idx) => s.classList.toggle('is-active', idx + 1 === current));
    Array.from(dotNav.children).forEach((d, idx) => d.classList.toggle('is-active', idx + 1 === current));
    Array.from(overviewGrid.children).forEach((c, idx) => c.classList.toggle('is-current', idx + 1 === current));

    const activeSlide = slides[current - 1];
    const numStr = String(current).padStart(2, '0');
    if (curNumEl) curNumEl.textContent = numStr;
    if (pageCode) pageCode.textContent = `${numStr} / ${String(total).padStart(2, '0')}`;
    if (actIndicator) actIndicator.textContent = activeSlide.dataset.act || '';
    if (progressFill) progressFill.style.width = `${(current / total) * 100}%`;
    if (notesTitle) notesTitle.textContent = `${numStr} · ${activeSlide.dataset.title || ''}`;
    if (notesBody) notesBody.textContent = SPEAKER_NOTES[current] || '';
    if (updateHash) history.replaceState(null, '', `#slide-${current}`);
    syncSlideVideos();
  }

  document.getElementById('prev-btn')?.addEventListener('click', () => goTo(current - 1));
  document.getElementById('next-btn')?.addEventListener('click', () => goTo(current + 1));
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => goTo(Number(btn.dataset.goto)));
  });

  function toggleNotes(force) {
    const open = force !== undefined ? force : !notesDrawer.classList.contains('is-open');
    notesDrawer.classList.toggle('is-open', open);
    notesDrawer.setAttribute('aria-hidden', String(!open));
    notesBtn?.classList.toggle('is-on', open);
  }
  notesBtn?.addEventListener('click', () => toggleNotes());
  document.getElementById('notes-close')?.addEventListener('click', () => toggleNotes(false));

  function toggleOverview(force) {
    const open = force !== undefined ? force : !overviewModal.classList.contains('is-open');
    overviewModal.classList.toggle('is-open', open);
    overviewModal.setAttribute('aria-hidden', String(!open));
  }
  document.getElementById('overview-btn')?.addEventListener('click', () => toggleOverview());
  document.getElementById('overview-close')?.addEventListener('click', () => toggleOverview(false));
  overviewModal?.addEventListener('click', (e) => { if (e.target === overviewModal) toggleOverview(false); });
  document.getElementById('fs-btn')?.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

  // Timer
  const timerBtn = document.getElementById('timer-btn');
  const timerDisplay = document.getElementById('timer-display');
  let timerRunning = false;
  let timerSeconds = 0;
  let timerHandle = null;
  function renderTimer() {
    const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
    const s = String(timerSeconds % 60).padStart(2, '0');
    if (timerDisplay) timerDisplay.textContent = `${m}:${s}`;
  }
  timerBtn?.addEventListener('click', () => {
    timerRunning = !timerRunning;
    timerBtn.classList.toggle('is-running', timerRunning);
    if (timerRunning) timerHandle = setInterval(() => { timerSeconds += 1; renderTimer(); }, 1000);
    else clearInterval(timerHandle);
  });
  timerBtn?.addEventListener('dblclick', () => { timerSeconds = 0; renderTimer(); });

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); goTo(current + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goTo(current - 1); }
    else if (e.key === 'Home') goTo(1);
    else if (e.key === 'End') goTo(total);
    else if (e.key.toLowerCase() === 'n') toggleNotes();
    else if (e.key.toLowerCase() === 'o') toggleOverview();
    else if (e.key.toLowerCase() === 'f') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    } else if (e.key === 'Escape') { toggleOverview(false); toggleNotes(false); }
  });

  let touchX = 0;
  window.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  window.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 60) goTo(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  const hashMatch = location.hash.match(/slide-(\d+)/);
  goTo(hashMatch ? Number(hashMatch[1]) : 1, false);

  /* --------------------------------------------------------------------------
     Subtle Light Paper Ribbons (Migrated from profile.thomasthzh.top)
     -------------------------------------------------------------------------- */
  const bgCanvas = document.getElementById('bg-stage-canvas');
  if (bgCanvas) {
    const bctx = bgCanvas.getContext('2d', { alpha: true });
    let bw = window.innerWidth;
    let bh = window.innerHeight;
    let bdpr = Math.min(1.5, window.devicePixelRatio || 1);
    function resizeBg() {
      bw = window.innerWidth; bh = window.innerHeight;
      bdpr = Math.min(1.5, window.devicePixelRatio || 1);
      bgCanvas.width = Math.round(bw * bdpr); bgCanvas.height = Math.round(bh * bdpr);
    }
    window.addEventListener('resize', resizeBg, { passive: true });
    resizeBg();
    function drawBg(now) {
      const t = now * 0.00028;
      bctx.save();
      bctx.setTransform(bdpr, 0, 0, bdpr, 0, 0);
      bctx.clearRect(0, 0, bw, bh);
      const colors = ['rgba(29, 78, 216, 0.08)', 'rgba(201, 59, 43, 0.07)', 'rgba(24, 24, 23, 0.06)'];
      for (let r = 0; r < 3; r++) {
        bctx.beginPath();
        const baseY = bh * (0.24 + r * 0.27);
        const amp = 24 + r * 10;
        for (let x = 0; x <= bw; x += 32) {
          const y = baseY + Math.sin(x * 0.0028 + t * (1.4 + r * 0.3) + r * 1.9) * amp;
          if (x === 0) bctx.moveTo(x, y); else bctx.lineTo(x, y);
        }
        bctx.strokeStyle = colors[r];
        bctx.lineWidth = 1.1;
        bctx.stroke();
      }
      bctx.restore();
      requestAnimationFrame(drawBg);
    }
    requestAnimationFrame(drawBg);
  }

  /* --------------------------------------------------------------------------
     15x15 Interactive Dot-Matrix "T" (Cover + Slide 14)
     -------------------------------------------------------------------------- */
  const T_PATTERN = [
    '000000000000000',
    '011111111111110',
    '011111111111110',
    '011111111111110',
    '000000111000000',
    '000000111000000',
    '000000111000000',
    '000000111000000',
    '000000111000000',
    '000000111000000',
    '000000111000000',
    '000000111000000',
    '000000111000000',
    '000000111000000',
    '000000000000000'
  ];

  function createTMatrix(canvasId, initialMode = 'prism') {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    let mode = initialMode;
    const pointer = { active: false, x: -999, y: -999 };
    const N = 15;
    const dots = [];
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) dots.push({ r, c, on: T_PATTERN[r][c] === '1', ox: 0, oy: 0 });
    }
    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.active = true;
      pointer.x = ((e.clientX - rect.left) / rect.width) * canvas.width;
      pointer.y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    });
    canvas.addEventListener('pointerleave', () => { pointer.active = false; });

    function render(now) {
      const w = canvas.width, h = canvas.height;
      const pad = w * 0.08, step = (w - pad * 2) / (N - 1), t = now * 0.002;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const bx = pad + d.c * step, by = pad + d.r * step;
        let tx = bx, ty = by;
        if (mode === 'orbit' && d.on) {
          tx += Math.cos(t + d.r * 0.35 + d.c * 0.25) * 3.2;
          ty += Math.sin(t + d.c * 0.35) * 3.2;
        }
        if (pointer.active) {
          const dx = bx - pointer.x, dy = by - pointer.y, dist = Math.hypot(dx, dy);
          if (dist < 76 && dist > 1) {
            const push = (1 - dist / 76) * 16;
            tx += (dx / dist) * push; ty += (dy / dist) * push;
          }
        }
        d.ox += (tx - bx - d.ox) * 0.16; d.oy += (ty - by - d.oy) * 0.16;
        const x = bx + d.ox, y = by + d.oy;
        let radius = d.on ? step * 0.31 : step * 0.11;
        let color = d.on ? '#181817' : 'rgba(24, 24, 23, 0.14)';
        if (mode === 'prism' && d.on) {
          const wave = Math.sin(t * 1.1 + d.c * 0.28 + d.r * 0.18);
          color = wave > 0.35 ? '#c93b2b' : (wave < -0.35 ? '#1d4ed8' : '#181817');
        } else if (mode === 'orbit' && d.on) {
          const wave = 0.5 + 0.5 * Math.sin(t * 1.5 - Math.hypot(d.c - 7, d.r - 7) * 0.55);
          color = wave > 0.6 ? '#1d4ed8' : '#181817';
          radius *= 0.85 + wave * 0.28;
        } else if (mode === 'radar') {
          const ang = Math.atan2(d.r - 7, d.c - 7);
          const sweep = ((t * 1.35) % (Math.PI * 2)) - Math.PI;
          const diff = Math.abs(Math.atan2(Math.sin(ang - sweep), Math.cos(ang - sweep)));
          const glow = Math.max(0, 1 - diff / 1.0);
          color = d.on ? (glow > 0.35 ? '#c93b2b' : '#181817') : `rgba(29, 78, 216, ${0.12 + glow * 0.32})`;
          if (d.on) radius *= 0.9 + glow * 0.34;
        }
        ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
      }
      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
    return { setMode: (m) => { mode = m; } };
  }

  const coverMatrix = createTMatrix('cover-t-canvas', 'prism');
  const p6Matrix = createTMatrix('mini-t-canvas', 'prism');

  document.querySelectorAll('#cover-matrix-modes button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#cover-matrix-modes button').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      coverMatrix?.setMode(btn.dataset.mode);
    });
  });
  document.querySelectorAll('#p6-matrix-modes button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#p6-matrix-modes button').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      p6Matrix?.setMode(btn.dataset.mode);
    });
  });

  // Slide 11: LightLaunchpad live iframe vs screenshots toggle
  const llpLive = document.getElementById('llp-live-wrap');
  const llpShots = document.getElementById('llp-shots-wrap');
  document.querySelectorAll('#llp-mode-btns button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#llp-mode-btns button').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const isLive = btn.dataset.llp === 'live';
      if (llpLive) llpLive.hidden = !isLive;
      if (llpShots) llpShots.hidden = isLive;
    });
  });

  // Slide 13: Curling throw
  document.getElementById('curling-throw-btn')?.addEventListener('click', () => {
    document.querySelectorAll('.rink-house .stone').forEach((st) => {
      const rx = Math.round((Math.random() - 0.5) * 86);
      const ry = Math.round((Math.random() - 0.5) * 86);
      st.style.transform = `translate(${rx}px, ${ry}px)`;
    });
  });

  // Slide 3: Fourfold alienation focus
  const alienItems = document.querySelectorAll('#alien-grid .f-item');
  alienItems.forEach((item) => {
    item.addEventListener('click', () => {
      alienItems.forEach(c => c.classList.toggle('is-active', c === item));
    });
  });
})();
