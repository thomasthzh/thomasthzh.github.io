(() => {
  'use strict';

  const THREADS = {
    alpha: {
      label: 'THREAD: Project Alpha (SYNTHETIC)',
      messages: [
        {
          sender: '示例成员 A',
          ts: '10:04',
          self: false,
          text: '我们周五下午 4 点前能不能把演示页的验收范围冻结？后面想留半天检查相对路径。'
        },
        {
          sender: '我（示例）',
          ts: '10:06',
          self: true,
          text: '可以，静态页面与合成数据今天晚些时候就能对齐，私有目录不会进入公开构建。'
        },
        {
          sender: '示例成员 B',
          ts: '10:09',
          self: false,
          text: '那我先按 390px 和 1440px 两档视口准备验收清单，有冲突再群里标红。'
        }
      ],
      fact: '对方明确提出周五 16:00 前冻结验收范围，并预留半天检查相对路径；成员 B 确认覆盖 390px/1440px。',
      infer: '团队当前首要关注点是发布边界干净与零回归，而不是继续增加新功能模块。',
      watch: '确认晚间对齐后，成员 B 是否反馈窄屏折行或对比度问题；暂不需自动起草回复。'
    },
    trip: {
      label: 'THREAD: Weekend Trip (SYNTHETIC)',
      messages: [
        {
          sender: '示例友人',
          ts: '18:20',
          self: false,
          text: '周六早上的高铁你是想坐 8:15 那班还是 9:05 的？9 点那班可以多睡会儿。'
        },
        {
          sender: '我（示例）',
          ts: '18:22',
          self: true,
          text: '9:05 吧，到了正好直接去吃午饭，不用赶早高峰地铁。'
        },
        {
          sender: '示例友人',
          ts: '18:25',
          self: false,
          text: '行，我顺便看下车站附近的寄存柜，下午轻装逛展览。'
        }
      ],
      fact: '双方已就周六 9:05 班次达成一致，对方主动提及查看车站寄存柜。',
      infer: '对方倾向节奏宽松的行程安排，希望避免上午往返折腾。',
      watch: '待对方回复寄存柜位置与午饭备选，确认出票状态即可。'
    },
    design: {
      label: 'THREAD: Design Review (SYNTHETIC)',
      messages: [
        {
          sender: '示例评审',
          ts: '14:11',
          self: false,
          text: '深石墨底配上琥珀强调色挺克制，不过次要说明文字的灰度好像稍微偏暗了一点。'
        },
        {
          sender: '我（示例）',
          ts: '14:14',
          self: true,
          text: '好眼力，我把正文副色往上提半档，顺便确认 tabular monospace 数字对齐。'
        },
        {
          sender: '示例评审',
          ts: '14:16',
          self: false,
          text: '预算条超过 80% 时记得换个更明显的提示文案，别只靠颜色变化区分。'
        }
      ],
      fact: '评审指出两项可访问性建议：提升次要文本对比度、预算预警增加文字状态而不只依赖色彩。',
      infer: '评审关注真实可读性与无障碍细节，而非视觉炫技。',
      watch: '观察本页滑块推至 $4.80 与 $6.00 时，状态徽章和文案同步切换是否清晰。'
    }
  };

  const CLI = {
    status: {
      cmd: `$env:PYTHONPATH='src'\n.\\.venv\\Scripts\\python.exe -m wechat_intent.control status`,
      out: `{\n  "ok": true,\n  "ingest_alive": true,\n  "cloud_analysis": "paused",\n  "daily_cap_usd": 6.00,\n  "estimated_spent_usd": 2.45,\n  "synthetic_demo": true\n}`
    },
    pause_cloud: {
      cmd: `$env:PYTHONPATH='src'\n.\\.venv\\Scripts\\python.exe -m wechat_intent.control pause_cloud`,
      out: `{\n  "ok": true,\n  "action": "pause_cloud",\n  "ingest_preserved": true,\n  "note": "Read-only local capture continues; queued cloud jobs stay parked."\n}`
    },
    resume_cloud: {
      cmd: `$env:PYTHONPATH='src'\n.\\.venv\\Scripts\\python.exe -m wechat_intent.control resume_cloud`,
      out: `{\n  "ok": true,\n  "action": "resume_cloud",\n  "daily_cap_usd": 6.00,\n  "policy": "Only unattempted valid tasks; unknown charges remain reserved."\n}`
    },
    shutdown: {
      cmd: `$env:PYTHONPATH='src'\n.\\.venv\\Scripts\\python.exe -m wechat_intent.control shutdown`,
      out: `{\n  "ok": true,\n  "action": "shutdown",\n  "pipe_closed": true,\n  "encrypted_vault_flushed": true\n}`
    }
  };

  const threadBtns = Array.from(document.querySelectorAll('.thread-btn'));
  const activeLabel = document.getElementById('active-thread-label');
  const msgList = document.getElementById('messages-list');
  const factEl = document.getElementById('insight-fact');
  const inferEl = document.getElementById('insight-infer');
  const watchEl = document.getElementById('insight-watch');

  const btnReadonly = document.getElementById('btn-readonly');
  const btnResume = document.getElementById('btn-resume');
  const cloudBadge = document.getElementById('cloud-state-badge');
  const telQueue = document.getElementById('tel-queue');
  const budgetSlider = document.getElementById('budget-slider');
  const budgetReadout = document.getElementById('budget-readout');
  const budgetFill = document.getElementById('budget-fill');
  const budgetNote = document.getElementById('budget-note');

  const cliTabs = Array.from(document.querySelectorAll('.cli-tab'));
  const cliSnippet = document.getElementById('cli-snippet');
  const cliOutput = document.getElementById('cli-output');
  const copyBtn = document.getElementById('copy-cli-btn');
  const toastEl = document.getElementById('toast');

  let cloudPaused = true;
  let activeCmd = 'status';
  let toastTimer = 0;

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function renderThread(key) {
    const t = THREADS[key] || THREADS.alpha;
    activeLabel.textContent = t.label;
    msgList.innerHTML = t.messages.map((m) => `
      <div class="msg ${m.self ? 'is-self' : ''}">
        <div class="msg-meta mono">
          <span>${escapeHtml(m.sender)}</span>
          <span>${escapeHtml(m.ts)}</span>
        </div>
        <p>${escapeHtml(m.text)}</p>
      </div>
    `).join('');
    factEl.textContent = t.fact;
    inferEl.textContent = t.infer;
    watchEl.textContent = t.watch;
  }

  function updateBudgetAndCloud() {
    const spent = Number(budgetSlider.value);
    const cap = 6.0;
    const pct = Math.min(100, (spent / cap) * 100);
    budgetReadout.textContent = `$${spent.toFixed(2)} / $6.00`;
    budgetFill.style.width = `${pct.toFixed(1)}%`;

    if (spent >= cap) {
      budgetFill.style.background = '#f87171';
      budgetNote.textContent = '已触达 $6.00 日硬上限：自动锁定云端推理，仅保留本地只读采集与任务排队。';
      cloudBadge.textContent = 'BUDGET LOCKED · RO';
      cloudBadge.className = 'state-badge mono is-locked';
      telQueue.textContent = '5 待处理（等待次日重置）';
      return;
    }

    if (spent >= 4.8) {
      budgetFill.style.background = 'linear-gradient(90deg, #d97706, #ef4444)';
      budgetNote.textContent = '已超过 80% 预警线：保留未知费用预留，建议仅对高优先级会话执行深入复盘。';
    } else {
      budgetFill.style.background = 'linear-gradient(90deg, #d97706, #f59e0b)';
      budgetNote.textContent = '已知与未知预留费用均计入上限；重试与重启不会自动抬高额度，触达 $6.00 后自动保持仅采集。';
    }

    if (cloudPaused) {
      cloudBadge.textContent = 'CLOUD: PAUSED';
      cloudBadge.className = 'state-badge mono';
      telQueue.textContent = '3 待处理（暂停保留）';
    } else {
      cloudBadge.textContent = 'CLOUD: ACTIVE';
      cloudBadge.className = 'state-badge mono is-active';
      telQueue.textContent = '0 积压（受 $6.00 硬限约束）';
    }
  }

  function renderCli(cmd) {
    activeCmd = cmd;
    const entry = CLI[cmd] || CLI.status;
    cliSnippet.textContent = entry.cmd;
    cliOutput.textContent = entry.out;
    cliTabs.forEach((tab) => {
      const active = tab.dataset.cmd === cmd;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  threadBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      threadBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderThread(btn.dataset.thread);
    });
  });

  btnReadonly.addEventListener('click', () => {
    cloudPaused = true;
    btnReadonly.classList.add('is-active');
    btnResume.classList.remove('is-active');
    updateBudgetAndCloud();
  });

  btnResume.addEventListener('click', () => {
    cloudPaused = false;
    btnResume.classList.add('is-active');
    btnReadonly.classList.remove('is-active');
    updateBudgetAndCloud();
  });

  budgetSlider.addEventListener('input', updateBudgetAndCloud);

  cliTabs.forEach((tab) => {
    tab.addEventListener('click', () => renderCli(tab.dataset.cmd));
  });

  copyBtn.addEventListener('click', async () => {
    const text = CLI[activeCmd].cmd;
    try {
      await navigator.clipboard.writeText(text);
      toastEl.textContent = `已复制 ${activeCmd} 命令`;
    } catch (_) {
      toastEl.textContent = '请手动选中代码复制';
    }
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toastEl.hidden = true; }, 1800);
  });

  renderThread('alpha');
  updateBudgetAndCloud();
  renderCli('status');
})();
