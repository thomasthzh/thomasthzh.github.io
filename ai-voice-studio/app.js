(() => {
  'use strict';

  const canvas = document.getElementById('wave-canvas');
  const ctx = canvas.getContext('2d');
  const pitchSlider = document.getElementById('pitch-slider');
  const formantSlider = document.getElementById('formant-slider');
  const gainSlider = document.getElementById('gain-slider');
  const pitchOut = document.getElementById('pitch-out');
  const formantOut = document.getElementById('formant-out');
  const gainOut = document.getElementById('gain-out');
  const hudEngine = document.getElementById('hud-engine');
  const hudPitch = document.getElementById('hud-pitch');
  const hudGain = document.getElementById('hud-gain');
  const hudLat = document.getElementById('hud-lat');
  const modeBtns = Array.from(document.querySelectorAll('.mode-btn'));
  const animBtn = document.getElementById('toggle-anim');
  const toneBtn = document.getElementById('toggle-tone');

  const leaseBtns = Array.from(document.querySelectorAll('.lease-btn'));
  const lockBadge = document.getElementById('lock-badge');
  const vramMeter = document.getElementById('vram-meter');
  const vramOwner = document.getElementById('vram-owner');
  const vramUsage = document.getElementById('vram-usage');
  const vramFill = document.getElementById('vram-fill');
  const leaseLog = document.getElementById('lease-log');

  const chainNodes = Array.from(document.querySelectorAll('.chain-node'));
  const stageTag = document.getElementById('stage-tag');
  const stageDesc = document.getElementById('stage-desc');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mode = 'rvc';
  let running = !reduceMotion;
  let phase = 0;
  let rafId = 0;

  let audioCtx = null;
  let osc1 = null;
  let osc2 = null;
  let masterGain = null;
  let toneOn = false;

  const MODES = {
    rvc: {
      hud: 'ENGINE: RVC Zero-Gradio (CUDA Worker)',
      hop: 'EST. HOP: ~165 ms',
      harmonics: [1.0, 0.48, 0.24, 0.14],
      waveColorA: '#7dd3fc',
      waveColorB: '#a78bfa'
    },
    genie: {
      hud: 'ENGINE: Genie-TTS (CPU ONNX Runtime)',
      hop: 'EST. HOP: ~310 ms (First Chunk)',
      harmonics: [1.0, 0.62, 0.31, 0.1],
      waveColorA: '#34d399',
      waveColorB: '#7dd3fc'
    }
  };

  const LEASES = {
    rvc: {
      badge: 'MUTEX: LOCKED',
      badgeClass: '',
      owner: 'OWNER: rvc_worker (exclusive)',
      gb: 4.6,
      pct: 38,
      bg: 'linear-gradient(90deg, #7dd3fc, #a78bfa)',
      log: '[broker] lease=rvc_worker mutex=ACQUIRED vram=4.6GB queue=0 oom_guard=ON'
    },
    genie: {
      badge: 'MUTEX: RELEASED',
      badgeClass: 'is-free',
      owner: 'OWNER: none (Genie-TTS runs on CPU ONNX)',
      gb: 0.4,
      pct: 4,
      bg: 'linear-gradient(90deg, #34d399, #7dd3fc)',
      log: '[broker] lease=released engine=genie_onnx device=CPU vram_reserved=0.4GB'
    },
    train: {
      badge: 'MUTEX: TRAINING',
      badgeClass: 'is-train',
      owner: 'OWNER: applio_workbench (inference queued)',
      gb: 10.2,
      pct: 85,
      bg: 'linear-gradient(90deg, #fbbf24, #f97316)',
      log: '[broker] lease=applio_train mutex=EXCLUSIVE rvc_worker=PAUSED oom_prevented=TRUE'
    }
  };

  const STAGES = {
    mic: {
      tag: 'STAGE 01 · INPUT',
      html: '物理麦克风采集或本地打字配音文本进入 <code>studio_hub</code>。日常试听可独立路由至物理耳机，不会改动系统默认输入设备。'
    },
    broker: {
      tag: 'STAGE 02 · ARBITRATION',
      html: '<code>gpu_broker</code> 以单卡互斥租约管理 GPU 使用权：实时 RVC 推理、模型导出与 Applio 训练严禁并行抢占显存。'
    },
    engine: {
      tag: 'STAGE 03 · SYNTHESIS',
      html: '<code>rvc_worker</code> 以 Zero-Gradio 常驻进程执行实时变声；<code>genie_worker</code> 运行 CPU ONNX 轻量文字转语音，释放显存给其他任务。'
    },
    cable: {
      tag: 'STAGE 04 · VIRTUAL ROUTING',
      html: '处理后的 PCM 音频帧经环形缓冲输出至用户本机安装的 <code>VB-CABLE</code> 虚拟麦克风，并保持耳机独立监听低抖动。'
    },
    sink: {
      tag: 'STAGE 05 · EXTERNAL APP',
      html: 'WeChat / OBS 等应用仅接收虚拟麦音频流。按住微信语音键后再用 <code>Ctrl+Alt+F8</code> 触发播报；工作室绝不代替用户点击发送。'
    }
  };

  function getParams() {
    const pitch = Number(pitchSlider.value);
    const formant = Number(formantSlider.value);
    const gainDb = Number(gainSlider.value);
    const ratio = Math.pow(2, pitch / 12);
    const gainLin = Math.pow(10, gainDb / 20);
    return { pitch, formant, gainDb, ratio, gainLin };
  }

  function updateHud() {
    const { pitch, formant, gainDb, ratio } = getParams();
    const m = MODES[mode];
    const pitchStr = `${pitch >= 0 ? '+' : ''}${pitch} st`;
    const gainStr = `${gainDb >= 0 ? '+' : ''}${gainDb.toFixed(1)} dB`;
    const formStr = `${formant >= 0 ? '+' : ''}${formant.toFixed(1)}`;
    pitchOut.textContent = pitchStr;
    formantOut.textContent = formStr;
    gainOut.textContent = gainStr;
    hudEngine.textContent = m.hud;
    hudPitch.textContent = `PITCH: ${pitchStr} (×${ratio.toFixed(3)})`;
    hudGain.textContent = `GAIN: ${gainStr} · FORMANT: ${formStr}`;
    hudLat.textContent = m.hop;

    if (toneOn && audioCtx && osc1 && osc2 && masterGain) {
      const now = audioCtx.currentTime;
      const baseFreq = mode === 'rvc' ? 220 : 261.63;
      const shifted = baseFreq * ratio;
      const formantFactor = Math.pow(2, formant * 0.14);
      osc1.frequency.setTargetAtTime(shifted, now, 0.03);
      osc2.frequency.setTargetAtTime(shifted * 2 * formantFactor, now, 0.03);
      masterGain.gain.setTargetAtTime(Math.min(0.14, 0.055 * Math.pow(10, gainDb / 20)), now, 0.04);
    }
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.max(160, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawScope() {
    const w = canvas.getBoundingClientRect().width || 900;
    const h = canvas.getBoundingClientRect().height || 220;
    const mid = h / 2;
    const { formant, ratio, gainLin } = getParams();
    const m = MODES[mode];

    ctx.clearRect(0, 0, w, h);

    // Subtle oscilloscope grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 44) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.beginPath();
    ctx.moveTo(0, mid);
    ctx.lineTo(w, mid);
    ctx.stroke();

    // Reference input wave
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1.4;
    for (let x = 0; x <= w; x += 2) {
      const t = (x / w) * Math.PI * 6;
      const env = 0.55 + 0.45 * Math.sin((x / w) * Math.PI);
      const y = mid + Math.sin(t + phase) * 32 * env;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Processed harmonic output wave
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, m.waveColorA);
    grad.addColorStop(1, m.waveColorB);
    ctx.beginPath();
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.4;
    const freqScale = Math.min(2.6, Math.max(0.45, ratio));
    const formantTilt = 1 + formant * 0.22;
    const amp = Math.min(h * 0.42, 34 * gainLin);

    for (let x = 0; x <= w; x += 2) {
      const u = x / w;
      const env = Math.pow(Math.sin(u * Math.PI), 0.75);
      const t = u * Math.PI * 6 * freqScale;
      const ySum =
        m.harmonics[0] * Math.sin(t + phase * 1.15) +
        m.harmonics[1] * Math.sin(t * 2 * formantTilt + phase * 1.9) +
        m.harmonics[2] * Math.sin(t * 3 + phase * 2.4) +
        m.harmonics[3] * Math.sin(t * 4.5 - phase * 1.2);
      const y = mid + ySum * amp * 0.72 * env;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function tick() {
    if (!running) return;
    phase += mode === 'rvc' ? 0.055 : 0.036;
    drawScope();
    rafId = window.requestAnimationFrame(tick);
  }

  function setMode(next) {
    mode = next;
    modeBtns.forEach((b) => {
      const active = b.dataset.mode === next;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    updateHud();
    drawScope();
  }

  function setLease(key) {
    const data = LEASES[key];
    if (!data) return;
    leaseBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.lease === key));
    lockBadge.textContent = data.badge;
    lockBadge.className = `lock-badge mono ${data.badgeClass}`.trim();
    vramOwner.textContent = data.owner;
    vramUsage.textContent = `${data.gb.toFixed(1)} / 12.0 GB (${data.pct}%)`;
    vramMeter.setAttribute('aria-valuenow', String(data.gb));
    vramFill.style.width = `${data.pct}%`;
    vramFill.style.background = data.bg;
    leaseLog.textContent = data.log;
  }

  function stopTone() {
    toneOn = false;
    if (osc1) { try { osc1.stop(); } catch (_) {} osc1.disconnect(); osc1 = null; }
    if (osc2) { try { osc2.stop(); } catch (_) {} osc2.disconnect(); osc2 = null; }
    if (masterGain) { masterGain.disconnect(); masterGain = null; }
    toneBtn.textContent = 'Web Audio 试音: 关';
    toneBtn.classList.remove('is-on');
  }

  function startTone() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) {
      toneBtn.textContent = '浏览器不支持 Web Audio';
      return;
    }
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.05;
    masterGain.connect(audioCtx.destination);

    osc1 = audioCtx.createOscillator();
    osc2 = audioCtx.createOscillator();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    const subGain = audioCtx.createGain();
    subGain.gain.value = 0.28;
    osc1.connect(masterGain);
    osc2.connect(subGain);
    subGain.connect(masterGain);
    osc1.start();
    osc2.start();
    toneOn = true;
    toneBtn.textContent = 'Web Audio 试音: 开';
    toneBtn.classList.add('is-on');
    updateHud();
  }

  modeBtns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
  [pitchSlider, formantSlider, gainSlider].forEach((el) => {
    el.addEventListener('input', () => {
      updateHud();
      if (!running) drawScope();
    });
  });

  animBtn.textContent = running ? '暂停波形' : '启动波形';
  animBtn.addEventListener('click', () => {
    running = !running;
    animBtn.textContent = running ? '暂停波形' : '启动波形';
    if (running) rafId = window.requestAnimationFrame(tick);
    else window.cancelAnimationFrame(rafId);
  });

  toneBtn.addEventListener('click', () => {
    if (toneOn) stopTone();
    else startTone();
  });

  leaseBtns.forEach((b) => b.addEventListener('click', () => setLease(b.dataset.lease)));

  chainNodes.forEach((node) => {
    node.addEventListener('click', () => {
      const info = STAGES[node.dataset.stage];
      if (!info) return;
      chainNodes.forEach((n) => n.classList.toggle('is-active', n === node));
      stageTag.textContent = info.tag;
      stageDesc.innerHTML = info.html;
    });
  });

  window.addEventListener('resize', () => {
    resizeCanvas();
    drawScope();
  });

  window.addEventListener('beforeunload', stopTone);

  resizeCanvas();
  updateHud();
  drawScope();
  if (running) rafId = window.requestAnimationFrame(tick);
})();
