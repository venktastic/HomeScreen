/* ========================================
   HSE Home — Interactions (v4)
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  // ── Mock Data ──
  const tasks = [
    {
      id: 1,
      title: 'Overdue Safety Observation Review',
      location: 'Zone B',
      priority: 'High',
      time: 'Overdue',
      assignedBy: 'Ahmed Al-Rashid',
      type: 'Observation Review',
      dueDate: 'Mar 4, 2026 — 5:00 PM',
      description: 'Review the safety observation reports submitted for Zone B. Three observations flagged by the site foreman require immediate review and corrective action assignments.'
    },
    {
      id: 2,
      title: 'Approve Confined Space Permit',
      location: 'Plant Room',
      priority: 'Medium',
      time: 'Due 2:00 PM',
      assignedBy: 'Sarah Mitchell',
      type: 'Permit Approval',
      dueDate: 'Mar 5, 2026 — 2:00 PM',
      description: 'Review and approve the confined space entry permit for maintenance works in the Plant Room. Gas testing and rescue plan documentation attached.'
    },
    {
      id: 3,
      title: 'Verify Scaffolding Inspection',
      location: 'Tower C',
      priority: 'High',
      time: 'Due 4:30 PM',
      assignedBy: 'James Cooper',
      type: 'Inspection Verification',
      dueDate: 'Mar 5, 2026 — 4:30 PM',
      description: 'Verify scaffolding inspection results for Tower C. The scaffold was erected yesterday and requires sign-off before crews can access upper levels.'
    }
  ];

  const aiCards = {
    ddc: {
      name: 'DDC Safety Hub',
      tagline: 'Your on-site safety assistant',
      color: 'teal',
      suggestions: [
        { icon: '🔒', text: 'Lockout/tagout procedures' },
        { icon: '🦺', text: 'PPE requirements for hot works' },
        { icon: '📋', text: 'Emergency evacuation points' },
        { icon: '⚠️', text: 'Confined space entry checklist' }
      ]
    },
    hse: {
      name: 'HSE Knowledge',
      tagline: 'Safety compliance at your fingertips',
      color: 'purple',
      suggestions: [
        { icon: '📖', text: 'OSHA fall protection standards' },
        { icon: '🏗️', text: 'Excavation safety requirements' },
        { icon: '🔥', text: 'Fire prevention plan guidelines' },
        { icon: '💊', text: 'First aid response protocols' }
      ]
    },
    compliance: {
      name: 'Compliance Assistant',
      tagline: 'Standards, policies & guidelines',
      color: 'slate',
      suggestions: [
        { icon: '📑', text: 'ISO 45001 requirements overview' },
        { icon: '✅', text: 'Environmental compliance checklist' },
        { icon: '📊', text: 'Incident reporting regulations' },
        { icon: '🔍', text: 'Audit preparation guidelines' }
      ]
    }
  };

  const workspaces = [
    { id: 'ddc', name: 'Destinations Development Company', role: 'HSE Manager', logo: 'D', active: true },
    { id: 'neom', name: 'NEOM Construction', role: 'Safety Officer', logo: 'N', active: false },
    { id: 'rda', name: 'Red Sea Development Authority', role: 'Inspector', logo: 'R', active: false }
  ];

  // ── Modal ──
  function openModal(title, bodyHTML) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHTML;
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', e => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  // Swipe-down to dismiss
  let touchStartY = 0;
  const modal = document.getElementById('modal');
  modal.addEventListener('touchstart', e => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  modal.addEventListener('touchend', e => {
    const delta = e.changedTouches[0].clientY - touchStartY;
    if (delta > 80) closeModal();
  }, { passive: true });

  // ── Hamburger → Workspace Picker ──
  document.getElementById('menuBtn').addEventListener('click', () => {
    const items = workspaces.map(ws => `
      <div class="workspace-item ${ws.active ? 'workspace-item--active' : ''}" data-ws="${ws.id}">
        <div class="workspace-item__logo">${ws.logo}</div>
        <div class="workspace-item__info">
          <div class="workspace-item__name">${ws.name}</div>
          <div class="workspace-item__role">${ws.role}</div>
        </div>
        ${ws.active ? `
          <div class="workspace-item__check">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        ` : ''}
      </div>
    `).join('');

    openModal('Switch Workspace', `
      <div class="workspace-list">${items}</div>
      <div style="text-align:center;margin-top:16px;">
        <button style="
          background:var(--app-bg);
          border:1px dashed var(--app-border);
          border-radius:var(--r-md);
          padding:12px;
          width:100%;
          cursor:pointer;
          font-family:var(--font);
          font-size:13px;
          font-weight:600;
          color:var(--app-text-2);
          display:flex;
          align-items:center;
          justify-content:center;
          gap:6px;
        ">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Join New Workspace
        </button>
      </div>
    `);

    // Make workspace items clickable
    setTimeout(() => {
      document.querySelectorAll('.workspace-item').forEach(item => {
        item.addEventListener('click', () => {
          const ws = workspaces.find(w => w.id === item.dataset.ws);
          if (ws) {
            workspaces.forEach(w => w.active = false);
            ws.active = true;
            document.querySelector('.header__company').textContent = ws.name;
            closeModal();
          }
        });
      });
    }, 50);
  });

  // ── Alert Pills ──
  document.querySelectorAll('.alert-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const status = pill.dataset.status;
      const details = {
        overdue: {
          title: 'Overdue Observations',
          body: `<div style="text-align:center;padding:20px 0;">
            <div style="font-size:40px;margin-bottom:12px;">⚠️</div>
            <h3 style="font-size:16px;font-weight:700;margin-bottom:6px;">3 Overdue Observations</h3>
            <p style="font-size:13px;color:var(--app-text-2);line-height:1.55;">
              Safety observations requiring immediate review.<br/>
              Oldest overdue by <strong>48 hours</strong>.
            </p>
          </div>`
        },
        incidents: {
          title: 'Incidents',
          body: `<div style="text-align:center;padding:20px 0;">
            <div style="font-size:40px;margin-bottom:12px;">🚨</div>
            <h3 style="font-size:16px;font-weight:700;margin-bottom:6px;">5 Safety Events</h3>
            <p style="font-size:13px;color:var(--app-text-2);line-height:1.55;">
              <strong>2</strong> Near Misses • <strong>2</strong> First Aid • <strong>1</strong> Lost Time<br/>
              All events require investigation.
            </p>
          </div>`
        },
        approvals: {
          title: 'Pending Approvals',
          body: `<div style="text-align:center;padding:20px 0;">
            <div style="font-size:40px;margin-bottom:12px;">📋</div>
            <h3 style="font-size:16px;font-weight:700;margin-bottom:6px;">4 Pending Approvals</h3>
            <p style="font-size:13px;color:var(--app-text-2);line-height:1.55;">
              <strong>2</strong> Permits • <strong>1</strong> Risk Assessment • <strong>1</strong> Method Statement
            </p>
          </div>`
        }
      };
      const d = details[status];
      if (d) openModal(d.title, d.body);
    });
  });

  // ── Quick Actions ──
  document.querySelectorAll('.qa-card').forEach(card => {
    card.addEventListener('click', () => {
      const name = card.dataset.action;
      const iconHTML = card.querySelector('.qa-card__icon').innerHTML;
      openModal(`Create ${name}`, `
        <div class="create-action__icon">${iconHTML}</div>
        <p class="create-action__hint">
          Tap to start a new <strong>${name}</strong>.<br/>
          Fill in details, attach photos, and assign to team members.<br/><br/>
          <em style="color:var(--app-text-3);font-size:11px;">
            This is a preview — form fields will appear here.
          </em>
        </p>
      `);
    });
  });

  // ── Task Cards ──
  document.querySelectorAll('.task-card').forEach(card => {
    card.addEventListener('click', () => {
      const t = tasks.find(x => x.id === +card.dataset.task);
      if (!t) return;
      const pc = t.priority === 'High' ? 'var(--danger)' : 'var(--warning)';
      openModal('Task Details', `
        <div class="task-detail__header">
          <div class="task-detail__priority" style="background:${pc}"></div>
          <div class="task-detail__info">
            <h3>${t.title}</h3>
            <span class="task-card__badge task-card__badge--${t.priority.toLowerCase()}">${t.priority} Priority</span>
          </div>
        </div>
        <p style="font-size:13px;color:var(--app-text-2);line-height:1.55;margin-bottom:16px;">${t.description}</p>
        <div class="task-detail__row">
          <div class="task-detail__row-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
          <span class="task-detail__row-label">Location</span>
          <span class="task-detail__row-value">${t.location}</span>
        </div>
        <div class="task-detail__row">
          <div class="task-detail__row-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div>
          <span class="task-detail__row-label">Due</span>
          <span class="task-detail__row-value">${t.dueDate}</span>
        </div>
        <div class="task-detail__row">
          <div class="task-detail__row-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
          <span class="task-detail__row-label">Assigned by</span>
          <span class="task-detail__row-value">${t.assignedBy}</span>
        </div>
        <div class="task-detail__row" style="border-bottom:none;">
          <div class="task-detail__row-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
          <span class="task-detail__row-label">Type</span>
          <span class="task-detail__row-value">${t.type}</span>
        </div>
      `);
    });
  });

  // ── View All Tasks ──
  document.getElementById('viewAllTasks').addEventListener('click', () => {
    openModal('All Tasks', `
      <div style="text-align:center;padding:28px 0;">
        <div style="font-size:40px;margin-bottom:12px;">📋</div>
        <h3 style="font-size:16px;font-weight:700;margin-bottom:6px;">Task List</h3>
        <p style="font-size:13px;color:var(--app-text-2);line-height:1.55;">
          You have <strong>8 tasks</strong> across 4 zones.<br/>
          3 are overdue and need attention.
        </p>
      </div>
    `);
  });

  // ── AI Cards ──
  document.querySelectorAll('.ai-card').forEach(card => {
    card.addEventListener('click', () => {
      const ai = aiCards[card.dataset.ai];
      if (!ai) return;
      const sug = ai.suggestions.map(s => `
        <div class="ai-chat__suggestion">
          <span class="ai-chat__suggestion-icon">${s.icon}</span>
          <span>${s.text}</span>
        </div>
      `).join('');
      openModal(ai.name, `
        <div class="ai-chat__welcome">
          <div class="ai-chat__avatar ai-chat__avatar--${ai.color}">🤖</div>
          <div class="ai-chat__name">${ai.name}</div>
          <div class="ai-chat__tagline">${ai.tagline}</div>
          <div class="ai-chat__suggestions">${sug}</div>
        </div>
        <div class="ai-chat__input-bar">
          <div class="ai-chat__input-wrapper">
            <input type="text" class="ai-chat__input" placeholder="Ask a question..." />
            <button class="ai-chat__send" aria-label="Send">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>
      `);
    });
  });

  // ── Bottom Nav ──
  const navTabs = document.querySelectorAll('.nav-tab');
  navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      navTabs.forEach(t => t.classList.remove('nav-tab--active'));
      tab.classList.add('nav-tab--active');
      const name = tab.dataset.tab;
      if (name !== 'home') {
        const labels = { actions: 'Actions & Tasks', dashboard: 'Dashboard' };
        const icons = { actions: '📋', dashboard: '📊' };
        openModal(labels[name] || name, `
          <div style="text-align:center;padding:28px 0;">
            <div style="font-size:40px;margin-bottom:12px;">${icons[name]}</div>
            <h3 style="font-size:16px;font-weight:700;margin-bottom:6px;">
              ${labels[name]} Screen
            </h3>
            <p style="font-size:13px;color:var(--app-text-2);">Coming soon.</p>
          </div>
        `);
      }
    });
  });

  // ══════════════════════════════════════
  //  CLIENT THEME ENGINE
  // ══════════════════════════════════════

  const themePresets = {
    185: { accent: '#0B6E71', dark: '#064E50', light: '#14919B', soft: '#E6F5F5', name: 'Teal' },
    210: { accent: '#1E56A0', dark: '#133B6E', light: '#2E78D2', soft: '#E8EFF8', name: 'Blue' },
    350: { accent: '#C41E3A', dark: '#8B1528', light: '#E8425A', soft: '#FBEAED', name: 'Red' },
    145: { accent: '#0F7B3F', dark: '#0A5A2D', light: '#15A353', soft: '#E6F5EC', name: 'Green' },
    30:  { accent: '#D97706', dark: '#A35A04', light: '#F59E0B', soft: '#FEF3E2', name: 'Orange' },
    270: { accent: '#7C3AED', dark: '#5B21B6', light: '#A78BFA', soft: '#F0EAFF', name: 'Purple' },
    330: { accent: '#DB2777', dark: '#9D174D', light: '#F472B6', soft: '#FDE8F0', name: 'Pink' }
  };

  function applyClientTheme(hue) {
    const theme = themePresets[hue];
    if (!theme) return;

    const root = document.documentElement;
    root.style.setProperty('--client-accent', theme.accent);
    root.style.setProperty('--client-accent-dark', theme.dark);
    root.style.setProperty('--client-accent-light', theme.light);
    root.style.setProperty('--client-accent-soft', theme.soft);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme.accent);
  }

  // Theme switcher demo
  const swatches = document.querySelectorAll('.theme-swatch');
  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      swatches.forEach(s => s.classList.remove('theme-swatch--active'));
      swatch.classList.add('theme-swatch--active');
      applyClientTheme(+swatch.dataset.hue);
    });
  });

});
