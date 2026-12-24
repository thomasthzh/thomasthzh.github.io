(() => {
  'use strict';

  const PORTALS = [
    {
      id: 'syncaction',
      name: 'SyncAction',
      domain: 'collab',
      domainLabel: '协作与网络',
      url: 'https://thomasthzh.github.io/SyncAction/',
      urlLabel: 'thomasthzh.github.io/SyncAction/',
      external: true,
      status: 'GitHub Pages · LIVE',
      statusClass: 'status-live',
      accent: '#06b6d4',
      monogram: 'SA',
      tags: ['Chrome/Edge', 'Workspace', 'CRDT'],
      desc: '面向 Chrome 与 Edge 的共享协作浏览器工作区，实时同步标签组、视口与团队操作上下文。'
    },
    {
      id: 'lightlaunchpad',
      name: 'LightLaunchpad',
      domain: 'desktop',
      domainLabel: '桌面原生',
      url: 'https://thomasthzh.github.io/LightLaunchpad/',
      urlLabel: 'thomasthzh.github.io/LightLaunchpad/',
      external: true,
      status: 'GitHub Pages · LIVE',
      statusClass: 'status-live',
      accent: '#38bdf8',
      monogram: 'LL',
      tags: ['Windows', 'Launcher', 'Portable'],
      desc: '轻量 Windows 快捷启动台，统一收纳可执行程序、快捷方式与常用 URL，即开即用低驻留。'
    },
    {
      id: 'tunpack',
      name: 'TUnpack',
      domain: 'desktop',
      domainLabel: '桌面原生',
      url: 'https://thomasthzh.github.io/TUnpack/',
      urlLabel: 'thomasthzh.github.io/TUnpack/',
      external: true,
      status: 'GitHub Pages · LIVE',
      statusClass: 'status-live',
      accent: '#f59e0b',
      monogram: 'TU',
      tags: ['Windows x64', 'Archive', 'Magic Bytes'],
      desc: 'Windows x64 原生轻量解压工具：按内容魔数识别格式，支持分卷归档、密码本与伪装包识别。'
    },
    {
      id: 'gamemodhub',
      name: 'GameModHub',
      domain: 'desktop',
      domainLabel: '桌面原生',
      url: 'https://thomasthzh.github.io/GameModHub/',
      urlLabel: 'thomasthzh.github.io/GameModHub/',
      external: true,
      status: 'GitHub Pages · LIVE',
      statusClass: 'status-live',
      accent: '#a78bfa',
      monogram: 'GM',
      tags: ['Unity', 'Unreal', 'Godot', 'RPG Maker'],
      desc: '通用单机游戏 Mod 与调试控制台编排器，覆盖 Unity Mono/IL2CPP、Unreal、Ren’Py 与 Godot 等引擎。'
    },
    {
      id: 'alice-is-watching',
      name: 'AliceIsWatching',
      domain: 'collab',
      domainLabel: '协作与网络',
      url: 'https://thomasthzh.github.io/AliceIsWatching/',
      urlLabel: 'thomasthzh.github.io/AliceIsWatching/',
      external: true,
      status: 'GitHub Pages · LIVE',
      statusClass: 'status-live',
      accent: '#60a5fa',
      monogram: 'AW',
      tags: ['Android', 'Tailscale', 'Gateway'],
      desc: '爱丽丝在看着你：原生 Android 伴侣应用，通过 Tailscale 私网直连本机 Windows 网关接续 Codex / Antigravity / DSH。'
    },
    {
      id: 'proxy-setup-assistant',
      name: 'Proxy-Setup-Assistant',
      domain: 'collab',
      domainLabel: '协作与网络',
      url: 'https://thomasthzh.github.io/Proxy-Setup-Assistant/',
      urlLabel: 'thomasthzh.github.io/Proxy-Setup-Assistant/',
      external: true,
      status: 'GitHub Pages · LIVE',
      statusClass: 'status-live',
      accent: '#34d399',
      monogram: 'PS',
      tags: ['Clash Verge', 'Mihomo', 'VPS'],
      desc: '桌面代理环境向导：本机检查、Clash Verge Rev 准备、国内直连分流与 Hysteria 2 + Trojan 部署指引。'
    },
    {
      id: 'ai-voice-studio',
      name: 'AI-Voice-Studio',
      domain: 'ai',
      domainLabel: 'AI 与本地工作室',
      url: './ai-voice-studio/',
      urlLabel: './ai-voice-studio/',
      external: false,
      status: '子门户 · LIVE',
      statusClass: 'status-sub',
      accent: '#7dd3fc',
      icon: './ai-voice-studio/assets/studio_icon.svg',
      tags: ['RVC', 'Genie-TTS', 'GPU Broker', 'VB-Cable'],
      desc: '永雏爱丽丝本地语音工作室：交互式谐波控制台、单卡显存互斥锁与虚拟麦信号链（私有源码，仅展示公开原理）。'
    },
    {
      id: 'wx-desk',
      name: 'WxDesk',
      domain: 'ai',
      domainLabel: 'AI 与本地工作室',
      url: './wx-desk/',
      urlLabel: './wx-desk/',
      external: false,
      status: '子门户 · LIVE',
      statusClass: 'status-sub',
      accent: '#10b981',
      icon: './wx-desk/assets/wxdesk-256.png',
      tags: ['Go + WebView2', 'SQLite RO', 'MCP'],
      desc: '微信桌面协同与标准 MCP 检视器：本地只读分库监听与人工审核门控 JSON-RPC 2.0 模拟（私有源码不公开）。'
    },
    {
      id: 'dialog-insight',
      name: 'Dialog Insight',
      domain: 'ai',
      domainLabel: 'AI 与本地工作室',
      url: './dialog-insight/',
      urlLabel: './dialog-insight/',
      external: false,
      status: '子门户 · LIVE',
      statusClass: 'status-sub',
      accent: '#f59e0b',
      monogram: 'DI',
      tags: ['DPAPI', 'AES-GCM', 'Budget Cap'],
      desc: '对话洞察工作台纯合成演示：多会话时间线、只读/云暂停门控、$6.00 日硬上限与命名管道 CLI（零真实截图）。'
    },
    {
      id: 'ppt-site',
      name: '人类将才华埋葬在昨天',
      domain: 'talk',
      domainLabel: '演讲与商业',
      url: './ppt-site/',
      urlLabel: './ppt-site/',
      external: false,
      status: '子门户 · LIVE',
      statusClass: 'status-sub',
      accent: '#e05242',
      monogram: '18',
      tags: ['Mind Map', '13 Slides', 'Speaker Notes'],
      desc: '重读《1844 手稿》：当智力脱离肉身。一体化思维导图与完整 13 页演讲文稿，含计时、讲稿抽屉与全屏模式。'
    },
    {
      id: 'alice-ai-shop',
      name: 'alice-ai-shop',
      domain: 'talk',
      domainLabel: '演讲与商业',
      url: 'https://thomasthzh.github.io/alice-ai-shop/',
      urlLabel: 'thomasthzh.github.io/alice-ai-shop/',
      external: true,
      status: 'GitHub Pages · LIVE',
      statusClass: 'status-live',
      accent: '#f472b6',
      monogram: 'AS',
      tags: ['Showcase', 'Static Store', 'Pages'],
      desc: '爱丽丝 AI 商业与产品展示站，托管于 GitHub Pages 的轻量化静态橱窗页面。'
    }
  ];

  const gridEl = document.getElementById('portal-grid');
  const emptyEl = document.getElementById('empty-state');
  const countEl = document.getElementById('visible-count');
  const searchEl = document.getElementById('portal-search');
  const filterBtns = Array.from(document.querySelectorAll('.filter-pill'));
  const viewBtns = Array.from(document.querySelectorAll('.view-btn'));
  const resetBtn = document.getElementById('reset-filter-btn');

  let activeFilter = 'all';
  let activeQuery = '';

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function render() {
    const q = activeQuery.trim().toLowerCase();
    const filtered = PORTALS.filter((p) => {
      if (activeFilter !== 'all' && p.domain !== activeFilter) return false;
      if (!q) return true;
      const hay = [p.name, p.domainLabel, p.desc, p.urlLabel, p.status, ...p.tags].join(' ').toLowerCase();
      return hay.includes(q);
    });

    countEl.textContent = String(filtered.length);

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    gridEl.innerHTML = filtered.map((p) => {
      const targetAttr = p.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      const actionText = p.external ? (p.status.includes('LIVE') ? '访问官网 ↗' : '查看仓库 ↗') : '打开子门户 →';
      const badgeInner = p.icon
        ? `<img src="${escapeHtml(p.icon)}" alt="${escapeHtml(p.name)} 图标" loading="lazy" />`
        : escapeHtml(p.monogram);
      const tagsHtml = p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('');

      return `
        <a class="portal-card" href="${escapeHtml(p.url)}"${targetAttr} style="--card-accent:${escapeHtml(p.accent)}">
          <div class="portal-top">
            <div class="portal-id">
              <span class="portal-badge" aria-hidden="true">${badgeInner}</span>
              <span class="portal-domain">${escapeHtml(p.domainLabel)}</span>
            </div>
            <span class="status-chip ${escapeHtml(p.statusClass)}">${escapeHtml(p.status)}</span>
          </div>
          <div class="portal-body">
            <h3 class="portal-title">${escapeHtml(p.name)}</h3>
            <p class="portal-desc">${escapeHtml(p.desc)}</p>
          </div>
          <div class="portal-tags">${tagsHtml}</div>
          <div class="portal-foot">
            <span class="portal-url mono">${escapeHtml(p.urlLabel)}</span>
            <span class="portal-open">${actionText}</span>
          </div>
        </a>
      `;
    }).join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      render();
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isList = btn.dataset.view === 'list';
      gridEl.classList.toggle('is-list', isList);
      viewBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  searchEl.addEventListener('input', () => {
    activeQuery = searchEl.value;
    render();
  });

  resetBtn.addEventListener('click', () => {
    activeFilter = 'all';
    activeQuery = '';
    searchEl.value = '';
    filterBtns.forEach((b) => {
      const active = b.dataset.filter === 'all';
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    render();
    searchEl.focus();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchEl && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        searchEl.focus();
      }
    } else if (e.key === 'Escape' && document.activeElement === searchEl) {
      searchEl.value = '';
      activeQuery = '';
      render();
      searchEl.blur();
    }
  });

  render();

  /* Subtle Orbital Hairline Grid Canvas (reduced-motion safe) */
  const canvas = document.getElementById('orbital-canvas');
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let phase = 0;
  let rafId = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    const step = width < 640 ? 48 : 64;
    ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
    for (let y = step / 2; y < height; y += step) {
      for (let x = step / 2; x < width; x += step) {
        const wave = Math.sin((x * 0.004) + phase) * Math.cos((y * 0.004) - phase * 0.7);
        const r = wave > 0.65 ? 1.4 : 0.85;
        ctx.fillRect(x, y, r, r);
      }
    }

    const cx = width * 0.78;
    const cy = Math.min(height * 0.24, 220);
    const radii = [120, 210, 310];
    ctx.save();
    radii.forEach((radius, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(56, 189, 248, ${0.075 - idx * 0.018})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      const angle = phase * (idx % 2 === 0 ? 0.55 : -0.35) + idx * 1.9;
      const sx = cx + Math.cos(angle) * radius;
      const sy = cy + Math.sin(angle) * radius;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = idx === 0 ? 'rgba(56, 189, 248, 0.65)' : 'rgba(167, 139, 250, 0.42)';
      ctx.fill();
    });
    ctx.restore();
  }

  function tick() {
    phase += 0.0045;
    drawFrame();
    rafId = window.requestAnimationFrame(tick);
  }

  resize();
  drawFrame();
  if (!reduceMotion) {
    rafId = window.requestAnimationFrame(tick);
  }

  window.addEventListener('resize', () => {
    resize();
    drawFrame();
  });

  document.addEventListener('visibilitychange', () => {
    if (reduceMotion) return;
    if (document.hidden) {
      window.cancelAnimationFrame(rafId);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }
  });
})();
