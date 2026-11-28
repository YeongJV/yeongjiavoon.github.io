(() => {
  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  };

  // Theme switcher (Ice / Lilac / Mint)
  const themeButtons = document.querySelectorAll('.theme-dot');
  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    themeButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.theme === theme);
    });
    try {
      localStorage.setItem('yjv-theme', theme);
    } catch {
      // Ignore storage restrictions
    }
  };

  try {
    const savedTheme = localStorage.getItem('yjv-theme');
    if (savedTheme && ['ice', 'lilac', 'mint'].includes(savedTheme)) {
      setTheme(savedTheme);
    }
  } catch {
    // Ignore
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.theme || 'ice';
      setTheme(next);
      showToast(`Theme switched: ${next.toUpperCase()}`);
    });
  });

  // Mobile menu toggle
  const menuBtn = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive Virtual Avatar: 3D Tilt + Mood Switcher
  const avatarTilt = document.getElementById('avatar-tilt');
  if (avatarTilt) {
    avatarTilt.addEventListener('mousemove', (e) => {
      const rect = avatarTilt.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 9;
      const rotateX = (0.5 - y) * 9;
      avatarTilt.style.setProperty('--mx', `${Math.round(x * 100)}%`);
      avatarTilt.style.setProperty('--my', `${Math.round(y * 100)}%`);
      avatarTilt.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    avatarTilt.addEventListener('mouseleave', () => {
      avatarTilt.style.transform = '';
    });
  }

  const avatarMoods = [
    { label: '</> CODING', speech: 'Shipping full-stack web, mobile & AI apps.' },
    { label: '✦ AI MODE', speech: 'Integrating smart AI workflows & clean REST APIs.' },
    { label: '◈ FREELANCE', speech: 'Open to freelance builds — let’s collaborate!' },
  ];
  let moodIndex = 0;
  const moodBtn = document.getElementById('avatar-mood-btn');
  const moodLabel = document.getElementById('avatar-mood-label');
  const avatarSpeech = document.getElementById('avatar-speech');

  if (moodBtn && moodLabel && avatarSpeech) {
    moodBtn.addEventListener('click', () => {
      moodIndex = (moodIndex + 1) % avatarMoods.length;
      const current = avatarMoods[moodIndex];
      moodLabel.textContent = current.label;
      avatarSpeech.textContent = current.speech;
    });
  }

  // Collapsible Y2K Windows
  document.querySelectorAll('[data-collapse]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const win = btn.closest('[data-window]');
      if (!win) return;
      const collapsed = win.classList.toggle('is-collapsed');
      const title = win.querySelector('.window__title')?.textContent || 'Window';
      showToast(collapsed ? `${title} minimized` : `${title} restored`);
    });
  });

  // Skill category filtering + Skill inspector
  const filterTabs = document.querySelectorAll('.filter-tab');
  const skillPills = document.querySelectorAll('.skill-pill');
  const skillText = document.getElementById('skill-inspector-text');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      filterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      skillPills.forEach((pill) => {
        const match = filter === 'all' || pill.dataset.category === filter;
        pill.classList.toggle('is-hidden', !match);
      });
    });
  });

  skillPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      skillPills.forEach((p) => p.classList.remove('is-selected'));
      pill.classList.add('is-selected');
      const name = pill.querySelector('strong')?.textContent || '';
      const note = pill.dataset.note || '';
      if (skillText) {
        skillText.textContent = `${name} — ${note}`;
      }
    });
  });

  // Project Inspector Modal
  const projectData = {
    'food-delivery': {
      file: 'PRJ_01 // JAVA',
      badge: 'Public GitHub Repo',
      title: 'Food Delivery Order Scheduling',
      desc: 'A Java repository hosted on GitHub centered on food delivery order scheduling and structured object-oriented design.',
      points: [
        'Implemented scheduling logic in Java with clean modular separation.',
        'Focused on reliable order handling and readable OOP code.',
        'Available publicly on GitHub under YeongJV.',
      ],
      tags: ['Java', 'Order Scheduling', 'OOP'],
      url: 'https://github.com/YeongJV/food-delivery-order-scheduling',
      linkLabel: 'Open Repository ↗',
    },
    'fullstack-ai': {
      file: 'PRJ_02 // WEB + AI',
      badge: 'Academic Focus',
      title: 'Full-Stack Web & AI Solutions',
      desc: 'End-to-end academic web projects pairing modern React/Next.js frontends with Node.js APIs, MySQL databases, and AI integration.',
      points: [
        'Built responsive user interfaces using TypeScript and Next.js.',
        'Designed REST APIs and MySQL schemas for structured data persistence.',
        'Integrated AI-powered features and conducted software testing.',
      ],
      tags: ['Next.js', 'TypeScript', 'Node.js', 'MySQL', 'AI Integration'],
      url: 'https://github.com/YeongJV',
      linkLabel: 'View GitHub Profile ↗',
    },
    'mobile-cloud': {
      file: 'PRJ_03 // MOBILE + CLOUD',
      badge: 'Academic Focus',
      title: 'Mobile & Cloud Applications',
      desc: 'Cross-platform mobile development using React Native connected to cloud-hosted services and tested workflows.',
      points: [
        'Developed cross-platform mobile screens with React Native & JavaScript.',
        'Connected mobile clients to REST APIs and AWS cloud infrastructure.',
        'Applied software testing practices for dependable user experiences.',
      ],
      tags: ['React Native', 'JavaScript', 'REST APIs', 'AWS', 'Software Testing'],
      url: 'https://github.com/YeongJV',
      linkLabel: 'View GitHub Profile ↗',
    },
  };

  const projectModal = document.getElementById('project-modal');
  const modalFile = document.getElementById('modal-file');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalPoints = document.getElementById('modal-points');
  const modalTags = document.getElementById('modal-tags');
  const modalLink = document.getElementById('modal-link');

  const closeProjectModal = () => {
    if (projectModal) projectModal.hidden = true;
  };

  document.querySelectorAll('[data-inspect]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.inspect;
      const item = projectData[key];
      if (!item || !projectModal) return;

      modalFile.textContent = item.file;
      modalBadge.textContent = item.badge;
      modalTitle.textContent = item.title;
      modalDesc.textContent = item.desc;
      modalPoints.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join('');
      modalTags.innerHTML = item.tags.map((tag) => `<span>${tag}</span>`).join('');
      modalLink.href = item.url;
      modalLink.textContent = item.linkLabel;
      projectModal.hidden = false;
    });
  });

  document.getElementById('modal-close')?.addEventListener('click', closeProjectModal);
  document.getElementById('modal-close-btn')?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // Copy contact value buttons
  const copyText = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(label || `Copied: ${value}`);
      return true;
    } catch {
      showToast(`Copy: ${value}`);
      return false;
    }
  };

  document.querySelectorAll('.copy-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      if (!value) return;
      const original = button.textContent;
      await copyText(value, `Copied ${value}`);
      button.textContent = 'Copied!';
      setTimeout(() => {
        button.textContent = original;
      }, 1500);
    });
  });

  // Quick Inquiry Builder
  const topicPills = document.querySelectorAll('.topic-pill');
  let selectedTopic = 'Full-Stack Web App';

  topicPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      topicPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      selectedTopic = pill.dataset.topic || 'Freelance Project';
    });
  });

  const inquiryForm = document.getElementById('inquiry-form');
  const inqName = document.getElementById('inq-name');
  const inqMessage = document.getElementById('inq-message');
  const inqCopy = document.getElementById('inq-copy');

  const buildInquiry = () => {
    const sender = (inqName?.value || '').trim() || 'A visitor';
    const body = (inqMessage?.value || '').trim() || 'Hi Jia Voon, I would like to discuss a project.';
    const subject = `[Portfolio Inquiry] ${selectedTopic} — from ${sender}`;
    const fullBody = `Hi Jia Voon,\n\nProject Type: ${selectedTopic}\nFrom: ${sender}\n\n${body}`;
    return { subject, fullBody };
  };

  inquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const { subject, fullBody } = buildInquiry();
    const mailto = `mailto:jiavoony@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
    window.location.href = mailto;
    showToast('Opening email draft...');
  });

  inqCopy?.addEventListener('click', () => {
    const { fullBody } = buildInquiry();
    copyText(fullBody, 'Inquiry message copied!');
  });

  // Command Palette (Ctrl/Cmd + K)
  const cmdModal = document.getElementById('cmd-modal');
  const cmdOpen = document.getElementById('cmd-open');
  const cmdClose = document.getElementById('cmd-close');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');

  const commands = [
    { label: 'Jump to About', hint: '#about', run: () => document.getElementById('about')?.scrollIntoView() },
    { label: 'Jump to Skills', hint: '#skills', run: () => document.getElementById('skills')?.scrollIntoView() },
    { label: 'Jump to Projects', hint: '#projects', run: () => document.getElementById('projects')?.scrollIntoView() },
    { label: 'Jump to Contact', hint: '#contact', run: () => document.getElementById('contact')?.scrollIntoView() },
    { label: 'Copy Email (jiavoony@gmail.com)', hint: 'clipboard', run: () => copyText('jiavoony@gmail.com', 'Email copied!') },
    { label: 'Switch Theme: Ice Cyan', hint: 'theme', run: () => setTheme('ice') },
    { label: 'Switch Theme: Iridescent Lilac', hint: 'theme', run: () => setTheme('lilac') },
    { label: 'Switch Theme: Mint Silver', hint: 'theme', run: () => setTheme('mint') },
    { label: 'Open GitHub (@YeongJV)', hint: 'external', run: () => window.open('https://github.com/YeongJV', '_blank', 'noopener') },
    { label: 'Open LinkedIn', hint: 'external', run: () => window.open('https://www.linkedin.com/in/jia-voon-yeong', '_blank', 'noopener') },
  ];

  let activeCmdIdx = 0;
  let filteredCmds = commands;

  const renderCmds = (query = '') => {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    filteredCmds = commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    activeCmdIdx = 0;

    cmdList.innerHTML = '';
    if (!filteredCmds.length) {
      cmdList.innerHTML = '<li class="cmd-item"><span>No matching command</span></li>';
      return;
    }

    filteredCmds.forEach((cmd, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cmd-item${idx === 0 ? ' is-active' : ''}`;
      btn.innerHTML = `<span>${cmd.label}</span><span class="cmd-item__hint">${cmd.hint}</span>`;
      btn.addEventListener('click', () => {
        cmd.run();
        closeCmdModal();
      });
      li.appendChild(btn);
      cmdList.appendChild(li);
    });
  };

  const openCmdModal = () => {
    if (!cmdModal || !cmdInput) return;
    cmdModal.hidden = false;
    cmdInput.value = '';
    renderCmds('');
    setTimeout(() => cmdInput.focus(), 20);
  };

  const closeCmdModal = () => {
    if (cmdModal) cmdModal.hidden = true;
  };

  cmdOpen?.addEventListener('click', openCmdModal);
  cmdClose?.addEventListener('click', closeCmdModal);
  cmdModal?.addEventListener('click', (e) => {
    if (e.target === cmdModal) closeCmdModal();
  });

  cmdInput?.addEventListener('input', () => renderCmds(cmdInput.value));
  cmdInput?.addEventListener('keydown', (e) => {
    const items = cmdList?.querySelectorAll('.cmd-item') || [];
    if (!filteredCmds.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeCmdIdx = (activeCmdIdx + 1) % filteredCmds.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeCmdIdx = (activeCmdIdx - 1 + filteredCmds.length) % filteredCmds.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filteredCmds[activeCmdIdx]?.run();
      closeCmdModal();
      return;
    } else {
      return;
    }

    items.forEach((el, i) => el.classList.toggle('is-active', i === activeCmdIdx));
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal?.hidden) openCmdModal();
      else closeCmdModal();
    } else if (e.key === 'Escape') {
      closeCmdModal();
      closeProjectModal();
    }
  });

  // Scroll Reveal + Active Nav Link
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const navLinks = document.querySelectorAll('.nav__link');
    const secObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.section === id);
          });
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );
    document.querySelectorAll('main section[id]').forEach((sec) => secObs.observe(sec));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Live Malaysia Time (UTC+8)
  const clockEl = document.getElementById('myt-clock');
  const updateClock = () => {
    if (!clockEl) return;
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kuala_Lumpur',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    clockEl.textContent = `MYT ${formatted}`;
  };
  updateClock();
  setInterval(updateClock, 30000);

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
