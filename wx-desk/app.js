(() => {
  'use strict';

  const toolBtns = Array.from(document.querySelectorAll('.tool-item'));
  const hitlToggle = document.getElementById('hitl-checkbox');
  const runBtn = document.getElementById('run-rpc-btn');
  const reqEl = document.getElementById('rpc-request');
  const resEl = document.getElementById('rpc-response');
  const statusEl = document.getElementById('rpc-status-text');
  const auditEl = document.getElementById('audit-strip');
  const copyBtns = Array.from(document.querySelectorAll('.copy-btn'));
  const toastEl = document.getElementById('toast');

  let activeTool = 'list_chats';
  let seq = 1041;
  let toastTimer = 0;

  function buildPayloads(tool, hitlOn, id) {
    switch (tool) {
      case 'list_chats':
        return {
          latencyMs: 11,
          status: '200 OK',
          request: {
            jsonrpc: '2.0',
            id,
            method: 'tools/call',
            params: {
              name: 'list_chats',
              arguments: {
                only_watched: true,
                limit: 3
              }
            }
          },
          response: {
            jsonrpc: '2.0',
            id,
            result: {
              mode: 'read_only_sqlite',
              synthetic: true,
              chats: [
                {
                  chat_id: 'chat_syn_alpha_001',
                  display_name: 'Project Alpha 协作群（示例）',
                  kind: 'group',
                  unread_count: 2
                },
                {
                  chat_id: 'chat_syn_design_002',
                  display_name: '示例联系人 A（设计评审）',
                  kind: 'direct',
                  unread_count: 0
                },
                {
                  chat_id: 'chat_syn_release_003',
                  display_name: '版本发布同步群（示例）',
                  kind: 'group',
                  unread_count: 1
                }
              ]
            }
          }
        };

      case 'get_context':
        return {
          latencyMs: 16,
          status: '200 OK',
          request: {
            jsonrpc: '2.0',
            id,
            method: 'tools/call',
            params: {
              name: 'get_context',
              arguments: {
                chat_id: 'chat_syn_alpha_001',
                window_before: 2,
                window_after: 1
              }
            }
          },
          response: {
            jsonrpc: '2.0',
            id,
            result: {
              chat_id: 'chat_syn_alpha_001',
              truncated: false,
              messages: [
                {
                  msg_id: 'syn_m_8801',
                  sender: '示例成员 A',
                  ts: '2026-12-20T10:12:00+08:00',
                  text: '静态门户的相对路径检查已经全部通过。'
                },
                {
                  msg_id: 'syn_m_8802',
                  sender: 'self',
                  is_self: true,
                  ts: '2026-12-20T10:13:20+08:00',
                  text: '收到，下午合并前再核对一次无外部 CDN。'
                },
                {
                  msg_id: 'syn_m_8803',
                  sender: '示例成员 B',
                  ts: '2026-12-20T10:14:05+08:00',
                  text: '已确认全部示例数据均为虚构占位符。'
                }
              ]
            }
          }
        };

      case 'compose_draft':
        return {
          latencyMs: hitlOn ? 9 : 24,
          status: hitlOn ? 'AWAITING APPROVAL' : '200 SIMULATED',
          request: {
            jsonrpc: '2.0',
            id,
            method: 'tools/call',
            params: {
              name: 'compose_draft',
              arguments: {
                chat_id: 'chat_syn_design_002',
                preview: hitlOn,
                draft_text: '示例草稿：本周评审文档已更新至共享目录，请方便时核对第 2 节。'
              }
            }
          },
          response: hitlOn
            ? {
                jsonrpc: '2.0',
                id,
                result: {
                  state: 'preview_only',
                  sent: false,
                  requires_human_confirmation: true,
                  reason: 'HITL_GATE_ENABLED: 草稿已暂存本地界面，未触达官方客户端发送按钮。',
                  draft_id: `draft_syn_${id}`
                }
              }
            : {
                jsonrpc: '2.0',
                id,
                result: {
                  state: 'simulated_dispatch',
                  sent: false,
                  sandbox_note: '演示模式不会发送任何真实消息；本机需额外开启 auto_send 并校验回执。',
                  target_check: 'unique_title_verified',
                  receipt_policy: 'wal_is_self_1_confirm'
                }
              }
        };

      case 'health_check':
      default:
        return {
          latencyMs: 6,
          status: '200 OK',
          request: {
            jsonrpc: '2.0',
            id,
            method: 'tools/call',
            params: {
              name: 'health_check',
              arguments: {}
            }
          },
          response: {
            jsonrpc: '2.0',
            id,
            result: {
              ok: true,
              watcher: 'ReadDirectoryChangesW:active',
              sqlite_mode: 'read_only',
              credentials: 'dpapi_user_scoped',
              transports: {
                stdio: 'ready',
                http_loopback: '127.0.0.1:18766/mcp (bearer_required)'
              },
              injection: false
            }
          }
        };
    }
  }

  function render(bumpSeq) {
    if (bumpSeq) seq += 1;
    const hitlOn = hitlToggle.checked;
    const payload = buildPayloads(activeTool, hitlOn, seq);
    reqEl.textContent = JSON.stringify(payload.request, null, 2);
    resEl.textContent = JSON.stringify(payload.response, null, 2);
    const ms = payload.latencyMs + (bumpSeq ? (seq % 7) : 0);
    statusEl.textContent = `${payload.status} · ${ms} ms`;
    statusEl.style.color = activeTool === 'compose_draft' && hitlOn ? '#fbbf24' : '#6ee7b7';
    auditEl.textContent = `[audit] seq=${seq} method=tools/call tool=${activeTool} hitl=${hitlOn ? 'REQUIRED' : 'SIM_BYPASS'} sandbox=LOCAL_SYNTHETIC`;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 1800);
  }

  toolBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTool = btn.dataset.tool || 'list_chats';
      toolBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      render(false);
    });
  });

  hitlToggle.addEventListener('change', () => render(true));
  runBtn.addEventListener('click', () => render(true));

  copyBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy === 'req' ? reqEl.textContent : resEl.textContent;
      try {
        await navigator.clipboard.writeText(text);
        showToast(btn.dataset.copy === 'req' ? '已复制 Request JSON' : '已复制 Response JSON');
      } catch (_) {
        showToast('请手动选中代码复制');
      }
    });
  });

  render(false);
})();
