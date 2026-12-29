/* Kunal Gavande – portfolio. React 18 + Tailwind, runs directly in the browser (no build step). */
(function () {
  const { useState, useEffect, useRef, Fragment } = React;
  const h = React.createElement;

  /* ---------- Content ---------- */

  const GH_USER = 'kunalgavande352-sketch';

  const PROFILE = {
    name: 'Kunal Gavande',
    status: 'Available for opportunities',
    graduate: '2026 Graduate',
    typing: ['MERN Stack Developer', 'React Developer', 'Software Engineer'],
    subtitle: 'Software Engineer | React Developer',
    intro: 'I am a Computer Science Engineering graduate passionate about building modern, responsive, and scalable web applications using JavaScript technologies.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL'],
    about: "I'm a 2026 Computer Science Engineering graduate with a strong interest in full-stack web development. I have hands-on experience building web applications using React.js, Node.js, Express.js, MongoDB, and PostgreSQL. I enjoy developing user-friendly interfaces, building REST APIs, implementing authentication, and working with databases. I'm currently looking for opportunities as a Software Developer or MERN Stack Developer where I can contribute and grow.",
    email: 'kunalgavande352@gmail.com',
    emailAlt: 'kunalgavande82@gmail.com',
    linkedin: 'https://www.linkedin.com/in/kunal-gavande-1332b334a/',
    leetcode: 'https://leetcode.com/u/kunalgavande/',
    github: `https://github.com/${GH_USER}`,
    location: 'Chhindwara, Madhya Pradesh',
    resume: 'resume.pdf', // must be in the same folder as portfolio.html (name is case-sensitive)
    resumeName: 'Kunal-Gavande-Resume.pdf',
    photo: 'kunal.jpg',
  };

  const NAV = [
    { id: 'home', label: 'Home', n: '01' },
    { id: 'about', label: 'About', n: '02' },
    { id: 'skills', label: 'Skills', n: '03' },
    { id: 'projects', label: 'Projects', n: '04' },
    { id: 'education', label: 'Education', n: '05' },
    { id: 'experience', label: 'Experience', n: '06' },
    { id: 'certifications', label: 'Certifications', n: '07' },
    { id: 'resume', label: 'Resume', n: '08' },
    { id: 'contact', label: 'Contact', n: '09' },
  ];

  const ABOUT_CARDS = [
    { icon: 'book', title: 'Education', text: 'B.Tech in Computer Science Engineering, NRI Institute of Research & Technology (2022–2026).' },
    { icon: 'code', title: 'Developer journey', text: 'Grounded in DSA, OOP and DBMS, then applied in full-stack projects built with React, Node.js and MongoDB.' },
    { icon: 'award', title: 'MERN Stack training', text: 'Full Stack Developer Trainee at Sheryians Coding School.' },
    { icon: 'briefcase', title: 'Career interests', text: 'Full-stack web development, user-friendly interfaces, REST APIs and authentication.' },
    { icon: 'arrow', title: 'Professional goals', text: 'Land a Software Developer or MERN Stack Developer role where I can contribute and grow.' },
  ];

  const SKILLS = [
    { title: 'Programming languages', items: ['JavaScript', 'Java', 'SQL'] },
    { title: 'Frontend', items: ['HTML', 'CSS', 'React.js', 'Next.js', 'Tailwind CSS'] },
    { title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
    { title: 'Database', items: ['MongoDB', 'PostgreSQL'] },
    { title: 'ORM', items: ['Sequelize', 'Mongoose'] },
    { title: 'Developer tools', items: ['Git', 'GitHub', 'Postman', 'VS Code'] },
    { title: 'Core concepts', items: ['OOP', 'DBMS', 'DSA', 'JWT Authentication'] },
  ];

  const PROJECTS = [
    {
      id: 'learnmate',
      featured: true,
      title: 'LearnMate – AI-Powered Learning Assistant',
      initials: 'LM',
      description: 'An AI-powered learning platform that helps students understand and study documents using AI.',
      features: [
        'AI-powered document summarization',
        'PDF upload and processing',
        'AI-generated flashcards',
        'Interactive quizzes',
        'AI chat assistant',
        'User authentication and history',
      ],
      tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Google Gemini API', 'JWT'],
      github: 'https://github.com/kunalgavande352-sketch/LearnMate--AI-Learning-Assistant',
      live: null, // add your live demo URL here
    },
    {
      id: 'clinic',
      featured: false,
      title: 'Doctor Appointment Management System',
      initials: 'DA',
      description: 'A web-based appointment management platform designed to manage doctor appointments and patient queues.',
      features: [
        'Appointment booking',
        'Patient management',
        'Doctor management',
        'JWT authentication',
        'Admin dashboard',
        'Queue and token management',
      ],
      tech: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Sequelize', 'Socket.IO'],
      github: 'https://github.com/kunalgavande352-sketch/clinic-server-backend',
      live: null, // add your live demo URL here
    },
  ];

  const EDUCATION = {
    degree: 'B.Tech Computer Science Engineering',
    school: 'NRI Institute of Research & Technology',
    university: 'RGPV University',
    period: '2022–2026',
    cgpa: '7.28',
  };

  const EXPERIENCE = [
    {
      role: 'Full Stack Developer Trainee',
      org: 'Sheryians Coding School',
      period: 'MERN Stack training',
      points: [
        'Built full-stack web applications with React, Node.js, Express.js and MongoDB.',
        'Designed REST APIs and implemented JWT-based authentication.',
        'Worked with PostgreSQL and Sequelize for relational data in the clinic system.',
        'Used Git, GitHub and Postman for version control and API testing.',
      ],
    },
  ];

  const CERTS = [
    { title: 'MERN Stack Certificate of Excellence', tag: 'MERN Stack' },
    { title: 'Java Programming Certification', tag: 'Java' },
    { title: 'Next.js Certification', tag: 'Next.js' },
  ];

  /* ---------- Icons (Feather-style strokes, plus two brand marks) ---------- */

  const GH_MARK = 'M12 .5C5.37.5 0 5.78 0 12.292c0 5.211 3.438 9.63 8.205 11.188.6.111.82-.254.82-.567 0-.28-.01-1.022-.015-2.005-3.338.711-4.042-1.582-4.042-1.582-.546-1.361-1.335-1.725-1.335-1.725-1.087-.731.084-.716.084-.716 1.205.082 1.838 1.215 1.838 1.215 1.07 1.803 2.809 1.282 3.495.981.108-.763.417-1.282.76-1.577-2.665-.295-5.466-1.309-5.466-5.827 0-1.287.465-2.339 1.235-3.164-.135-.298-.54-1.497.105-3.121 0 0 1.005-.316 3.3 1.209.96-.262 1.98-.392 3-.398 1.02.006 2.04.136 3 .398 2.28-1.525 3.285-1.209 3.285-1.209.645 1.624.24 2.823.12 3.121.765.825 1.23 1.877 1.23 3.164 0 4.53-2.805 5.527-5.475 5.817.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.92 24 17.502 24 12.292 24 5.78 18.627.5 12 .5z';
  const LI_MARK = 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

  const ICONS = {
    github: { fill: true, d: [GH_MARK] },
    linkedin: { fill: true, d: [LI_MARK] },
    download: { d: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'] },
    arrow: { d: ['M5 12h14', 'M12 5l7 7-7 7'] },
    mail: { d: ['M4 4h16v16H4z', 'M22 6l-10 7L2 6'] },
    pin: { d: ['M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z', 'M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'] },
    ext: { d: ['M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6', 'M15 3h6v6', 'M10 14L21 3'] },
    menu: { d: ['M3 12h18', 'M3 6h18', 'M3 18h18'] },
    close: { d: ['M18 6L6 18', 'M6 6l12 12'] },
    sun: { d: ['M12 1v2', 'M12 21v2', 'M4.2 4.2l1.4 1.4', 'M18.4 18.4l1.4 1.4', 'M1 12h2', 'M21 12h2', 'M4.2 19.8l1.4-1.4', 'M18.4 5.6l1.4-1.4', 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z'] },
    moon: { d: ['M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z'] },
    code: { d: ['M16 18l6-6-6-6', 'M8 6l-6 6 6 6'] },
    award: { d: ['M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', 'M8.21 13.89L7 23l5-3 5 3-1.21-9.12'] },
    book: { d: ['M4 19.5A2.5 2.5 0 0 1 6.5 17H20', 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'] },
    briefcase: { d: ['M2 7h20v14H2z', 'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'] },
    check: { d: ['M20 6L9 17l-5-5'] },
    top: { d: ['M12 19V5', 'M5 12l7-7 7 7'] },
    code2: { d: ['M16 18l6-6-6-6', 'M8 6l-6 6 6 6'] },
    star: { d: ['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'] },
  };

  function Icon({ name, size = 18, className = '' }) {
    const def = ICONS[name];
    return h(
      'svg',
      {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        className,
        fill: def.fill ? 'currentColor' : 'none',
        stroke: def.fill ? 'none' : 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
      },
      def.d.map((d, i) => h('path', { key: i, d }))
    );
  }

  /* ---------- Small building blocks ---------- */

  // Fades an element in once it scrolls into view.
  function Reveal({ children, delay = 0, className = '' }) {
    const ref = useRef(null);
    const [on, setOn] = useState(false);
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      if (!('IntersectionObserver' in window)) { setOn(true); return; }
      const io = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { setOn(true); io.disconnect(); } },
        { threshold: 0, rootMargin: '0px 0px -40px 0px' }
      );
      io.observe(el);
      return () => io.disconnect();
    }, []);
    return h('div', { ref, className: `reveal ${on ? 'in' : ''} ${className}`, style: { transitionDelay: `${delay}ms` } }, children);
  }

  function SectionHead({ n, title, kicker }) {
    return h(
      'div',
      { className: 'mb-12' },
      n && h('p', { className: 'font-mono text-sm text-accent2' }, `${n}.`),
      h('h2', { className: 'mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl' }, title),
      kicker && h('p', { className: 'mt-3 max-w-2xl text-muted' }, kicker)
    );
  }

  function Section({ id, className = '', children }) {
    return h('section', { id, className: `scroll-mt-20 mx-auto max-w-6xl px-5 py-24 sm:px-8 ${className}` }, children);
  }

  function useTyping(words) {
    const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [index, setIndex] = useState(0);
    const [text, setText] = useState('');
    const [deleting, setDeleting] = useState(false);
    useEffect(() => {
      if (reduce) return;
      const word = words[index % words.length];
      let t;
      if (!deleting && text === word) {
        t = setTimeout(() => setDeleting(true), 1600);
      } else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        t = setTimeout(
          () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
          deleting ? 40 : 85
        );
      }
      return () => clearTimeout(t);
    }, [text, deleting, index, words, reduce]);
    return reduce ? words[0] : text;
  }

  /* ---------- Navigation ---------- */

  function ThemeButton({ theme, onToggle }) {
    const isLight = theme === 'light';
    return h(
      'button',
      {
        type: 'button',
        className: 'icon-btn',
        onClick: onToggle,
        'aria-label': isLight ? 'Switch to dark mode' : 'Switch to light mode',
        title: isLight ? 'Dark mode' : 'Light mode',
      },
      h(Icon, { name: isLight ? 'moon' : 'sun', size: 18 })
    );
  }

  function Navbar({ theme, onToggleTheme, active }) {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    useEffect(() => {
      const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, []);
    return h(
      'header',
      { className: 'fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/85 backdrop-blur-md' },
      h(
        'nav',
        { className: 'mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8', 'aria-label': 'Main' },
        h(
          'a',
          { href: '#home', className: 'font-display text-lg font-bold', onClick: close },
          h('span', { className: 'text-accent' }, 'KG'),
          h('span', { className: 'text-muted font-normal' }, ' / Kunal')
        ),
        h(
          'ul',
          { className: 'hidden items-center gap-0.5 lg:flex' },
          NAV.map((item) =>
            h(
              'li',
              { key: item.id },
              h(
                'a',
                {
                  href: `#${item.id}`,
                  className: `whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] transition-colors hover:text-accent ${active === item.id ? 'text-accent' : 'text-muted'}`,
                  'aria-current': active === item.id ? 'true' : undefined,
                },
                item.label
              )
            )
          )
        ),
        h(
          'div',
          { className: 'flex items-center gap-2' },
          h(ThemeButton, { theme, onToggle: onToggleTheme }),
          h(
            'button',
            {
              type: 'button',
              className: 'icon-btn lg:hidden',
              onClick: () => setOpen(!open),
              'aria-label': open ? 'Close menu' : 'Open menu',
              'aria-expanded': open,
            },
            h(Icon, { name: open ? 'close' : 'menu', size: 18 })
          )
        )
      ),
      open &&
        h(
          'ul',
          { className: 'border-t border-line/60 bg-bg px-5 pb-4 pt-2 lg:hidden' },
          NAV.map((item) =>
            h(
              'li',
              { key: item.id },
              h(
                'a',
                {
                  href: `#${item.id}`,
                  onClick: close,
                  className: `flex items-center justify-between border-b border-line/50 py-3 text-base ${active === item.id ? 'text-accent' : ''}`,
                },
                item.label,
                h('span', { className: 'font-mono text-xs text-muted' }, item.n)
              )
            )
          )
        )
    );
  }

  /* ---------- Links ---------- */

  // Opens every external link in a new tab from a script click, so it works inside the page frame.
  function openExternal(ev) {
    const a = ev.target.closest && ev.target.closest('a[href^="http"]');
    if (!a) return;
    ev.preventDefault();
    window.open(a.href, '_blank', 'noopener,noreferrer');
  }

  /* ---------- Hero ---------- */

  function DevIllustration() {
    return h(
      'svg',
      {
        viewBox: '0 0 480 380',
        className: 'mx-auto w-full max-w-lg drop-shadow-[0_30px_60px_rgba(139,92,246,0.25)]',
        role: 'img',
        'aria-label': 'Illustration of a developer coding at a desk',
      },
      h(
        'defs',
        null,
        h(
          'linearGradient',
          { id: 'kgScreen', x1: 0, y1: 0, x2: 1, y2: 1 },
          h('stop', { offset: '0%', stopColor: '#8B5CF6' }),
          h('stop', { offset: '100%', stopColor: '#22D3EE' })
        ),
        h(
          'radialGradient',
          { id: 'kgGlow' },
          h('stop', { offset: '0%', stopColor: '#8B5CF6', stopOpacity: 0.35 }),
          h('stop', { offset: '100%', stopColor: '#8B5CF6', stopOpacity: 0 })
        )
      ),
      h('circle', { cx: 240, cy: 180, r: 190, fill: 'url(#kgGlow)' }),
      // Monitor
      h('rect', { x: 110, y: 50, width: 260, height: 170, rx: 14, fill: '#171725', stroke: '#2C2C42', strokeWidth: 2 }),
      h('rect', { x: 124, y: 64, width: 232, height: 142, rx: 8, fill: '#0E0E1A' }),
      h('rect', { x: 124, y: 64, width: 232, height: 4, fill: 'url(#kgScreen)', opacity: 0.9 }),
      // Code lines on screen
      [
        [140, 84, 70, '#8B5CF6'],
        [156, 100, 96, '#22D3EE'],
        [156, 116, 60, '#A1A1B5'],
        [156, 132, 110, '#8B5CF6'],
        [140, 148, 40, '#22D3EE'],
        [156, 164, 80, '#A1A1B5'],
        [140, 180, 30, '#8B5CF6'],
      ].map(([x, y, w, c], i) =>
        h('rect', { key: i, x, y, width: w, height: 6, rx: 3, fill: c, opacity: 0.85 })
      ),
      // Stand, keyboard, desk
      h('rect', { x: 230, y: 220, width: 20, height: 22, fill: '#2A2A40' }),
      h('rect', { x: 200, y: 240, width: 80, height: 8, rx: 4, fill: '#2A2A40' }),
      h('rect', { x: 150, y: 250, width: 120, height: 7, rx: 3, fill: '#3A3A55' }),
      h('rect', { x: 40, y: 262, width: 400, height: 12, rx: 6, fill: '#2A2A40' }),
      // Developer
      h('path', { d: 'M318 262 C318 215 332 196 360 196 C388 196 402 215 402 262 Z', fill: '#8B5CF6' }),
      h('line', { x1: 330, y1: 230, x2: 288, y2: 214, stroke: '#8B5CF6', strokeWidth: 14, strokeLinecap: 'round' }),
      h('circle', { cx: 286, cy: 212, r: 7, fill: '#E8B596' }),
      h('circle', { cx: 360, cy: 160, r: 24, fill: '#E8B596' }),
      h('path', { d: 'M336 156 C336 132 384 130 384 156 C378 146 344 144 336 156 Z', fill: '#1E1B3A' }),
      // Plant
      h('rect', { x: 64, y: 222, width: 34, height: 40, rx: 6, fill: '#22D3EE', opacity: 0.8 }),
      h('ellipse', { cx: 70, cy: 205, rx: 12, ry: 22, fill: '#22D3EE' }),
      h('ellipse', { cx: 90, cy: 200, rx: 10, ry: 20, fill: '#8B5CF6' }),
      // Floating tokens
      h('text', { x: 36, y: 70, fill: '#22D3EE', fontFamily: 'monospace', fontSize: 28, fontWeight: 700 }, '{ }'),
      h('text', { x: 396, y: 130, fill: '#8B5CF6', fontFamily: 'monospace', fontSize: 22, fontWeight: 700 }, '</>'),
      h('rect', { x: 392, y: 36, width: 70, height: 28, rx: 14, fill: '#171725', stroke: '#22D3EE', strokeWidth: 1.5 }),
      h('text', { x: 427, y: 55, fill: '#22D3EE', fontFamily: 'monospace', fontSize: 13, textAnchor: 'middle' }, 'REST API')
    );
  }

  function Hero({ typed }) {
    const socials = [
      { label: 'GitHub', href: PROFILE.github, icon: 'github' },
      { label: 'LinkedIn', href: PROFILE.linkedin, icon: 'linkedin' },
     ];
    return h(
      'section',
      { id: 'home', className: 'relative mx-auto grid min-h-screen max-w-6xl scroll-mt-20 items-center gap-12 px-5 pb-20 pt-28 sm:px-8 lg:grid-cols-2' },
      h(
        'div',
        { className: 'order-2 lg:order-1' },
        h(
          'div',
          { className: 'hero-in inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-3.5 py-1.5 text-sm' },
          h(
            'span',
            { className: 'relative flex h-2.5 w-2.5' },
            h('span', { className: 'absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60' }),
            h('span', { className: 'relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500' })
          ),
          h('span', null, PROFILE.status),
          h('span', { className: 'text-muted' }, `· ${PROFILE.graduate}`)
        ),
        h('h1', { className: 'hero-in mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl' }, "Hi, I'm Kunal Gavande 👋"),
        h(
          'p',
          { className: 'hero-in mt-4 min-h-[2.25rem] font-display text-2xl text-accent2 sm:text-3xl', 'aria-live': 'polite' },
          typed,
          h('span', { className: 'caret', 'aria-hidden': 'true' }, '|')
        ),
        h('p', { className: 'hero-in mt-2 text-muted' }, PROFILE.subtitle),
        h('p', { className: 'hero-in mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg' }, PROFILE.intro),
        h(
          'div',
          { className: 'hero-in mt-8 flex flex-wrap gap-3' },
          h('a', { href: PROFILE.resume, download: PROFILE.resumeName, className: 'btn-primary' }, h(Icon, { name: 'download', size: 18 }), 'Download Resume'),
          h('a', { href: '#projects', className: 'btn-ghost' }, 'View Projects', h(Icon, { name: 'arrow', size: 18 }))
        ),
        h(
          'div',
          { className: 'hero-in mt-7 flex items-center gap-2.5' },
          socials.map((s) =>
            h('a', { key: s.label, href: s.href, target: '_blank', rel: 'noopener noreferrer', className: 'icon-btn', 'aria-label': s.label, title: s.label }, h(Icon, { name: s.icon, size: 18 }))
          )
        ),
        h(
          'ul',
          { className: 'hero-in mt-8 flex flex-wrap gap-2' },
          PROFILE.stack.map((t) => h('li', { key: t, className: 'chip' }, t))
        )
      ),
      h('div', { className: 'order-1 lg:order-2 hero-in' }, h(DevIllustration))
    );
  }

  /* ---------- Roles ---------- */

  const ROLES = [
    {
      icon: 'code',
      title: 'Software Engineer',
      text: 'Writing clean, optimized and maintainable code, grounded in Data Structures and Algorithms, DBMS and OOP.',
    },
    {
      icon: 'briefcase',
      title: 'MERN Stack Developer',
      text: 'Building scalable web applications with React, Node.js, Express.js, MongoDB and PostgreSQL.',
    },
  ];

  function Roles() {
    return h(
      Section,
      { id: 'roles', className: 'pt-10 pb-4' },
      h(
        'div',
        { className: 'grid gap-5 md:grid-cols-2' },
        ROLES.map((r, i) =>
          h(
            Reveal,
            { key: r.title, delay: i * 90 },
            h(
              'div',
              { className: 'group flex h-full items-start gap-5 rounded-2xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/60' },
              h('span', { className: 'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent' }, h(Icon, { name: r.icon, size: 22 })),
              h(
                'div',
                null,
                h('h3', { className: 'font-display text-xl font-bold' }, r.title),
                h('p', { className: 'mt-2 text-sm leading-relaxed text-muted' }, r.text)
              )
            )
          )
        )
      )
    );
  }

  /* ---------- About ---------- */

  function About() {
    const [noPhoto, setNoPhoto] = useState(false);
    return h(
      Section,
      { id: 'about' },
      h(SectionHead, { n: '02', title: 'About me' }),
      h(
        'div',
        { className: 'grid items-start gap-12 md:grid-cols-[18rem_1fr]' },
        h(
          Reveal,
          { className: 'mx-auto w-full max-w-xs md:mx-0' },
          h(
            'div',
            { className: 'relative' },
            h('div', { className: 'absolute -inset-2 rounded-[1.75rem] bg-gradient-to-br from-accent/50 to-accent2/40 opacity-60', 'aria-hidden': 'true' }),
            noPhoto
              ? h('div', { className: 'relative flex aspect-[4/5] w-full items-center justify-center rounded-3xl border border-line bg-card font-display text-6xl font-bold text-accent' }, 'KG')
              : h('img', {
                  src: PROFILE.photo,
                  alt: 'Portrait of Kunal Gavande',
                  width: 796,
                  height: 1024,
                  loading: 'lazy',
                  onError: () => setNoPhoto(true),
                  className: 'relative aspect-[4/5] w-full rounded-3xl border border-line object-cover',
                }),
            h('p', { className: 'mt-4 font-display text-lg font-bold' }, 'Kunal Gavande'),
            h('p', { className: 'text-sm text-muted' }, 'MERN Stack Developer · Chhindwara, MP')
          )
        ),
        h(
          'div',
          null,
          h(
            Reveal,
            null,
            h('p', { className: 'text-lg leading-relaxed text-fg/90 sm:text-xl' }, PROFILE.about),
            h(
              'div',
              { className: 'mt-8 flex flex-wrap gap-2' },
              ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'JWT'].map((t) => h('span', { key: t, className: 'chip' }, t))
            )
          ),
          h(
            'div',
            { className: 'mt-10 grid gap-4 sm:grid-cols-2' },
            ABOUT_CARDS.map((c, i) =>
              h(
                Reveal,
                { key: c.title, delay: i * 70, className: i === 0 ? 'sm:col-span-2' : '' },
                h(
                  'div',
                  { className: 'h-full rounded-2xl border border-line bg-card p-5 transition duration-300 hover:border-accent/50' },
                  h(Icon, { name: c.icon, size: 20, className: 'text-accent2' }),
                  h('h3', { className: 'mt-3 font-display text-lg font-bold' }, c.title),
                  h('p', { className: 'mt-1.5 text-sm leading-relaxed text-muted' }, c.text)
                )
              )
            )
          )
        )
      )
    );
  }

  /* ---------- Skills ---------- */

  function Skills() {
    return h(
      Section,
      { id: 'skills' },
      h(SectionHead, { n: '03', title: 'Technical skills', kicker: 'The tools I reach for when building a product from the database up to the interface.' }),
      h(
        'div',
        { className: 'grid gap-4 md:grid-cols-2 lg:grid-cols-3' },
        SKILLS.map((group, i) =>
          h(
            Reveal,
            { key: group.title, delay: (i % 3) * 80 },
            h(
              'div',
              { className: 'h-full rounded-2xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50' },
              h('h3', { className: 'font-display text-lg font-bold' }, group.title),
              h(
                'ul',
                { className: 'mt-4 flex flex-wrap gap-2' },
                group.items.map((item) => h('li', { key: item, className: 'rounded-lg border border-line px-2.5 py-1 text-sm' }, item))
              )
            )
          )
        )
      )
    );
  }

  /* ---------- Projects ---------- */

  function ProjectPreview({ project }) {
    return h(
      'div',
      { className: `project-preview relative h-44 overflow-hidden border-b border-line` },
      h(
        'div',
        { className: 'absolute inset-4 rounded-xl border border-white/10 bg-bg/70 p-4 backdrop-blur-sm' },
        h('div', { className: 'flex gap-1.5' }, [0, 1, 2].map((i) => h('span', { key: i, className: 'h-2 w-2 rounded-full bg-muted/50' }))),
        h('div', { className: 'mt-4 space-y-2.5' }, [70, 92, 56, 80].map((w, i) => h('div', { key: i, className: 'skeleton', style: { width: `${w}%`, opacity: i === 0 ? 1 : 0.5 } })))
      ),
      h('span', { className: 'absolute bottom-3 right-5 font-display text-4xl font-bold text-white/25' }, project.initials)
    );
  }

  function ProjectCard({ project }) {
    return h(
      Reveal,
      { className: 'h-full' },
      h(
        'article',
        { className: 'group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_24px_60px_-24px_rgba(139,92,246,0.55)]' },
        h(ProjectPreview, { project }),
        h(
          'div',
          { className: 'flex flex-1 flex-col p-6' },
          project.featured &&
            h('span', { className: 'mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent' }, h(Icon, { name: 'star', size: 12 }), 'Featured Project'),
          h('h3', { className: 'font-display text-xl font-bold leading-snug' }, project.title),
          h('p', { className: 'mt-2 text-sm leading-relaxed text-muted' }, project.description),
          h(
            'ul',
            { className: 'mt-5 grid gap-2 text-sm sm:grid-cols-2' },
            project.features.map((f) =>
              h('li', { key: f, className: 'flex gap-2' }, h(Icon, { name: 'check', size: 15, className: 'mt-0.5 shrink-0 text-accent2' }), h('span', null, f))
            )
          ),
          h(
            'div',
            { className: 'mt-5 flex flex-wrap gap-1.5' },
            project.tech.map((t) => h('span', { key: t, className: 'chip' }, t))
          ),
          h(
            'div',
            { className: 'mt-auto flex flex-wrap gap-3 pt-7' },
            h('a', { href: project.github, target: '_blank', rel: 'noopener noreferrer', className: 'btn-ghost' }, h(Icon, { name: 'github', size: 16 }), 'GitHub'),
            project.live &&
              h('a', { href: project.live, target: '_blank', rel: 'noopener noreferrer', className: 'btn-primary' }, 'Live demo', h(Icon, { name: 'ext', size: 16 }))
          )
        )
      )
    );
  }

  function GitHubPanel() {
    const [state, setState] = useState({ status: 'loading' });
    useEffect(() => {
      let alive = true;
      Promise.all([
        fetch(`https://api.github.com/users/${GH_USER}`).then((r) => (r.ok ? r.json() : Promise.reject())),
        fetch(`https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=3`).then((r) => (r.ok ? r.json() : Promise.reject())),
      ])
        .then(([user, repos]) => { if (alive) setState({ status: 'ok', user, repos }); })
        .catch(() => { if (alive) setState({ status: 'error' }); });
      return () => { alive = false; };
    }, []);

    return h(
      Reveal,
      { className: 'mt-10' },
      h(
        'div',
        { className: 'rounded-2xl border border-line bg-card p-6 sm:p-8' },
        h(
          'div',
          { className: 'flex flex-wrap items-center justify-between gap-4' },
          h('div', { className: 'flex items-center gap-3' }, h(Icon, { name: 'github', size: 22 }), h('h3', { className: 'font-display text-lg font-bold' }, 'GitHub activity')),
          h('a', { href: PROFILE.github, target: '_blank', rel: 'noopener noreferrer', className: 'text-sm text-accent hover:underline' }, `@${GH_USER}`)
        ),
        state.status === 'loading' &&
          h('div', { className: 'mt-6 space-y-3' }, [1, 2, 3].map((i) => h('div', { key: i, className: 'skeleton', style: { width: `${90 - i * 15}%` } }))),
        state.status === 'error' &&
          h('p', { className: 'mt-5 text-sm text-muted' }, 'GitHub could not be reached right now. The profile link above still works.'),
        state.status === 'ok' &&
          h(
            Fragment,
            null,
            h(
              'div',
              { className: 'mt-6 grid grid-cols-2 gap-4 sm:w-fit' },
              [
                ['Public repos', state.user.public_repos],
                ['Followers', state.user.followers],
              ].map(([label, value]) =>
                h('div', { key: label, className: 'rounded-xl border border-line px-5 py-3' }, h('p', { className: 'font-display text-2xl font-bold text-accent2' }, value), h('p', { className: 'text-xs text-muted' }, label))
              )
            ),
            h(
              'ul',
              { className: 'mt-6 grid gap-3 md:grid-cols-3' },
              state.repos.map((r) =>
                h(
                  'li',
                  { key: r.id },
                  h(
                    'a',
                    { href: r.html_url, target: '_blank', rel: 'noopener noreferrer', className: 'block h-full rounded-xl border border-line p-4 transition hover:border-accent/60' },
                    h('p', { className: 'truncate font-semibold' }, r.name),
                    h('p', { className: 'mt-1 line-clamp-2 min-h-[2.5rem] text-sm text-muted' }, r.description || 'No description yet.'),
                    h('p', { className: 'mt-3 flex gap-3 text-xs text-muted' }, r.language || 'Code', h('span', null, `★ ${r.stargazers_count}`))
                  )
                )
              )
            )
          )
      )
    );
  }

  function Projects() {
    const tags = ['All', ...Array.from(new Set(PROJECTS.flatMap((p) => p.tech)))];
    const [filter, setFilter] = useState('All');
    const shown = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tech.includes(filter));
    return h(
      Section,
      { id: 'projects' },
      h(SectionHead, { n: '04', title: 'Featured projects', kicker: 'Two full-stack projects, from authentication and REST APIs to AI features and real-time queues.' }),
      h(
        'div',
        { className: 'mb-8 flex flex-wrap gap-2', role: 'group', 'aria-label': 'Filter projects by technology' },
        tags.map((t) =>
          h(
            'button',
            {
              key: t,
              type: 'button',
              onClick: () => setFilter(t),
              'aria-pressed': filter === t,
              className: `rounded-full border px-4 py-1.5 text-sm transition ${filter === t ? 'border-accent bg-accent text-white' : 'border-line bg-card text-muted hover:border-accent/50 hover:text-fg'}`,
            },
            t
          )
        )
      ),
      h(
        'div',
        { className: 'grid gap-6 md:grid-cols-2' },
        shown.map((p) => h(ProjectCard, { key: p.id, project: p })),
        shown.length === 0 && h('p', { className: 'text-muted' }, 'No projects use that technology yet.')
      ),
      h(GitHubPanel)
    );
  }

  /* ---------- Education & Experience ---------- */

  function Education() {
    return h(
      Section,
      { id: 'education' },
      h(SectionHead, { n: '05', title: 'Education' }),
      h(
        'div',
        { className: 'grid gap-6 lg:grid-cols-[1fr_auto]' },
        h(
          Reveal,
          null,
          h(
            'div',
            { className: 'relative h-full rounded-2xl border border-line bg-card p-7 sm:p-9' },
            h('span', { className: 'font-mono text-sm text-accent2' }, EDUCATION.period),
            h('h3', { className: 'mt-3 font-display text-2xl font-bold sm:text-3xl' }, EDUCATION.degree),
            h('p', { className: 'mt-4 text-lg' }, EDUCATION.school),
            h('p', { className: 'text-muted' }, EDUCATION.university)
          )
        ),
        h(
          Reveal,
          { delay: 120 },
          h(
            'div',
            { className: 'flex h-full min-w-[14rem] flex-col justify-center rounded-2xl border border-accent/40 bg-gradient-to-br from-accent/20 to-accent2/10 p-7 text-center' },
            h('p', { className: 'text-sm uppercase tracking-widest text-muted' }, 'CGPA'),
            h('p', { className: 'mt-2 font-display text-7xl font-bold leading-none text-fg' }, EDUCATION.cgpa)
          )
        )
      )
    );
  }

  function Experience() {
    return h(
      Section,
      { id: 'experience' },
      h(SectionHead, { n: '06', title: 'Training & experience' }),
      EXPERIENCE.map((job) =>
        h(
          Reveal,
          { key: job.role },
          h(
            'div',
            { className: 'grid gap-6 rounded-2xl border border-line bg-card p-7 sm:p-9 md:grid-cols-[1fr_1.4fr]' },
            h(
              'div',
              null,
              h(Icon, { name: 'briefcase', size: 22, className: 'text-accent2' }),
              h('h3', { className: 'mt-4 font-display text-2xl font-bold' }, job.role),
              h('p', { className: 'mt-2 text-lg text-fg/90' }, job.org),
              h('p', { className: 'mt-1 text-sm text-muted' }, job.period)
            ),
            h(
              'ul',
              { className: 'space-y-4' },
              job.points.map((p) =>
                h('li', { key: p, className: 'flex gap-3 leading-relaxed text-muted' }, h('span', { className: 'mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent' }), h('span', null, p))
              )
            )
          )
        )
      )
    );
  }

  /* ---------- Resume viewer ---------- */

  const PDFJS_SRC = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  const PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  // Loads pdf.js once; resolves to the library.
  function loadPdfJs() {
    if (window.__pdfjsReady) return window.__pdfjsReady;
    window.__pdfjsReady = new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = PDFJS_SRC;
      el.onload = () => resolve(window.pdfjsLib);
      el.onerror = () => { window.__pdfjsReady = null; reject(new Error('pdf.js')); };
      document.head.appendChild(el);
    });
    return window.__pdfjsReady;
  }

  // Draws every PDF page onto a canvas, so it also works on phones, which often cannot show a PDF in a frame.
  async function drawPdf(el) {
    const res = await fetch(PROFILE.resume);
    if (!res.ok) throw new Error('missing');
    const data = new Uint8Array(await res.arrayBuffer());
    // A real PDF starts with "%PDF". Some hosts send an HTML page when the file is missing.
    if (String.fromCharCode(...data.slice(0, 4)) !== '%PDF') throw new Error('missing');
    const lib = await loadPdfJs();
    lib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    const pdf = await lib.getDocument({ data }).promise;
    el.innerHTML = '';
    const width = Math.min(el.clientWidth - 32 || 760, 860);
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const base = page.getViewport({ scale: 1 });
      const sharp = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      const vp = page.getViewport({ scale: (width / base.width) * sharp });
      const canvas = document.createElement('canvas');
      canvas.width = vp.width;
      canvas.height = vp.height;
      canvas.style.width = '100%';
      canvas.style.maxWidth = `${width}px`;
      canvas.className = 'mx-auto block bg-white shadow-lg';
      el.appendChild(canvas);
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
    }
  }

  function Resume() {
    const host = useRef(null);
    // Browsers block fetch() when the page is opened by double-click (file://), so use a frame there.
    const local = window.location.protocol === 'file:';
    const [state, setState] = useState(local ? 'ok' : 'loading');
    useEffect(() => {
      if (local) return;
      let alive = true;
      drawPdf(host.current)
        .then(() => { if (alive) setState('ok'); })
        .catch((e) => { if (alive) setState(e.message === 'missing' ? 'missing' : 'error'); });
      return () => { alive = false; };
    }, []);

    const message = {
      loading: 'Loading resume…',
      missing: 'The resume file is not available right now.',
      error: 'The preview could not be loaded. Use the buttons above.',
    }[state];

    return h(
      Section,
      { id: 'resume' },
      h(SectionHead, { n: '08', title: 'Resume', kicker: 'Read it here or download a copy.' }),
      h(
        'div',
        { className: 'mb-5 flex flex-wrap gap-3' },
        h('a', { href: PROFILE.resume, download: PROFILE.resumeName, className: 'btn-primary' }, h(Icon, { name: 'download', size: 16 }), 'Download PDF'),
        h('a', { href: PROFILE.resume, target: '_blank', rel: 'noopener', className: 'btn-ghost' }, 'Open in new tab', h(Icon, { name: 'ext', size: 16 }))
      ),
      message && h('p', { className: 'mb-4 text-sm text-muted', role: 'status' }, message),
      local
        ? h('iframe', { src: PROFILE.resume, title: 'Resume', className: 'h-[80vh] w-full rounded-2xl border border-line bg-card' })
        : h('div', { ref: host, className: `flex flex-col items-center gap-6 rounded-2xl border border-line bg-card p-4 ${state === 'missing' || state === 'error' ? 'hidden' : ''}` })
    );
  }

  /* ---------- Certifications ---------- */

  function Certifications() {
    return h(
      Section,
      { id: 'certifications' },
      h(SectionHead, { n: '07', title: 'Certifications' }),
      h(
        'div',
        { className: 'grid gap-5 md:grid-cols-3' },
        CERTS.map((c, i) =>
          h(
            Reveal,
            { key: c.title, delay: i * 80, className: 'h-full' },
            h(
              'div',
              { className: 'flex h-full flex-col rounded-2xl border border-line bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/50' },
              h('span', { className: 'flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent' }, h(Icon, { name: 'award', size: 22 })),
              h('h3', { className: 'mt-5 font-display text-lg font-bold leading-snug' }, c.title),
              h('p', { className: 'mt-auto pt-5 font-mono text-xs text-accent2' }, c.tag)
            )
          )
        )
      )
    );
  }

  /* ---------- Contact ---------- */

  /* ---------- Copy link ---------- */

  // Copies text to the clipboard. The sandboxed page may not allow the modern API, so fall back to a hidden field.
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true, () => legacyCopy(text));
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    field.remove();
    return ok;
  }

  function CopyButton({ text }) {
    const [done, setDone] = useState(false);
    return h(
      'button',
      {
        type: 'button',
        className: 'btn-ghost !px-3 !py-1.5 text-xs',
        onClick: () => copyText(text).then((ok) => { if (ok) { setDone(true); setTimeout(() => setDone(false), 2000); } }),
      },
      done ? 'Copied' : 'Copy link'
    );
  }

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);

    const validate = (f) => {
      const e = {};
      if (f.name.trim().length < 2) e.name = 'Please enter your name (at least 2 characters).';
      if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.';
      if (f.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
      return e;
    };

    const update = (key) => (ev) => {
      const next = { ...form, [key]: ev.target.value };
      setForm(next);
      if (errors[key]) setErrors(validate(next));
      if (sent) setSent(false);
    };

    const submit = (ev) => {
      ev.preventDefault();
      const e = validate(form);
      setErrors(e);
      if (Object.keys(e).length) return;
      // No backend yet: this opens the visitor's email app with the message ready to send.
      const subject = encodeURIComponent(`Portfolio enquiry from ${form.name.trim()}`);
      const body = encodeURIComponent(`${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setSent(true);
      setForm({ name: '', email: '', message: '' });
    };

    const lines = [
      { icon: 'mail', label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
      { icon: 'mail', label: 'Email (alternate)', value: PROFILE.emailAlt, href: `mailto:${PROFILE.emailAlt}` },
      { icon: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/kunal-gavande-1332b334a', href: PROFILE.linkedin },
      { icon: 'github', label: 'GitHub', value: `@${GH_USER}`, href: PROFILE.github },
      { icon: 'code2', label: 'LeetCode', value: 'kunalgavande', href: PROFILE.leetcode },
      { icon: 'pin', label: 'Location', value: PROFILE.location, href: null },
    ];

    return h(
      Section,
      { id: 'contact' },
      h(SectionHead, { n: '09', title: "Let's build something", kicker: 'Open to Software Developer and MERN Stack Developer roles. Send a note and I will get back to you.' }),
      h(
        'div',
        { className: 'grid gap-10 lg:grid-cols-[1fr_1.2fr]' },
        h(
          Reveal,
          null,
          h(
            'ul',
            { className: 'space-y-4' },
            lines.map((l) =>
              h(
                'li',
                { key: l.label, className: 'flex items-center gap-4 rounded-2xl border border-line bg-card p-4' },
                h('span', { className: 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent' }, h(Icon, { name: l.icon, size: 18 })),
                h(
                  'div',
                  { className: 'min-w-0' },
                  h('p', { className: 'text-xs uppercase tracking-widest text-muted' }, l.label),
                  l.href
                    ? h('a', { href: l.href, target: l.href.startsWith('http') ? '_blank' : undefined, rel: 'noopener noreferrer', className: 'block truncate hover:text-accent' }, l.value)
                    : h('p', { className: 'truncate' }, l.value)
                ),
                l.label === 'LinkedIn' && h('div', { className: 'ml-auto shrink-0' }, h(CopyButton, { text: PROFILE.linkedin }))
              )
            )
          )
        ),
        h(
          Reveal,
          { delay: 100 },
          h(
            'form',
            { onSubmit: submit, noValidate: true, className: 'space-y-5 rounded-2xl border border-line bg-card p-6 sm:p-8', 'aria-label': 'Contact form' },
            h(
              'div',
              null,
              h('label', { htmlFor: 'cf-name', className: 'mb-1.5 block text-sm font-medium' }, 'Name'),
              h('input', {
                id: 'cf-name', type: 'text', autoComplete: 'name', value: form.name, onChange: update('name'),
                className: `field ${errors.name ? 'field-error' : ''}`, placeholder: 'Your name',
                'aria-invalid': !!errors.name, 'aria-describedby': errors.name ? 'cf-name-err' : undefined,
              }),
              errors.name && h('p', { id: 'cf-name-err', className: 'mt-1.5 text-sm text-red-400' }, errors.name)
            ),
            h(
              'div',
              null,
              h('label', { htmlFor: 'cf-email', className: 'mb-1.5 block text-sm font-medium' }, 'Email'),
              h('input', {
                id: 'cf-email', type: 'email', autoComplete: 'email', value: form.email, onChange: update('email'),
                className: `field ${errors.email ? 'field-error' : ''}`, placeholder: 'you@company.com',
                'aria-invalid': !!errors.email, 'aria-describedby': errors.email ? 'cf-email-err' : undefined,
              }),
              errors.email && h('p', { id: 'cf-email-err', className: 'mt-1.5 text-sm text-red-400' }, errors.email)
            ),
            h(
              'div',
              null,
              h('label', { htmlFor: 'cf-message', className: 'mb-1.5 block text-sm font-medium' }, 'Message'),
              h('textarea', {
                id: 'cf-message', rows: 5, value: form.message, onChange: update('message'),
                className: `field resize-y ${errors.message ? 'field-error' : ''}`, placeholder: 'Tell me about the role or project…',
                'aria-invalid': !!errors.message, 'aria-describedby': errors.message ? 'cf-message-err' : undefined,
              }),
              errors.message && h('p', { id: 'cf-message-err', className: 'mt-1.5 text-sm text-red-400' }, errors.message)
            ),
            h(
              'div',
              { className: 'flex flex-wrap items-center justify-between gap-4' },
              h('button', { type: 'submit', className: 'btn-primary' }, h(Icon, { name: 'mail', size: 16 }), 'Send message'),
              sent && h('p', { className: 'text-sm text-accent2', role: 'status' }, 'Your email app should open with the message ready to send.')
            )
          )
        )
      )
    );
  }

  /* ---------- Footer ---------- */

  function Footer() {
    const year = new Date().getFullYear();
    return h(
      'footer',
      { className: 'border-t border-line/70' },
      h(
        'div',
        { className: 'mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-10 text-sm text-muted sm:flex-row sm:px-8' },
        h('p', null, `© ${year} ${PROFILE.name}. All rights reserved.`),
        h('p', { className: 'font-mono text-xs' }, 'Designed and developed by Kunal.'),
        h(
          'div',
          { className: 'flex items-center gap-2' },
          h('a', { href: PROFILE.github, target: '_blank', rel: 'noopener noreferrer', className: 'icon-btn', 'aria-label': 'GitHub' }, h(Icon, { name: 'github', size: 17 })),
          h('a', { href: PROFILE.linkedin, target: '_blank', rel: 'noopener noreferrer', className: 'icon-btn', 'aria-label': 'LinkedIn' }, h(Icon, { name: 'linkedin', size: 17 })),
          h('a', { href: PROFILE.leetcode, target: '_blank', rel: 'noopener noreferrer', className: 'icon-btn', 'aria-label': 'LeetCode' }, h(Icon, { name: 'code2', size: 17 })),
          h('a', { href: `mailto:${PROFILE.email}`, className: 'icon-btn', 'aria-label': 'Email' }, h(Icon, { name: 'mail', size: 17 })),
          h('a', { href: '#home', className: 'icon-btn', 'aria-label': 'Back to top' }, h(Icon, { name: 'top', size: 17 }))
        )
      )
    );
  }

  /* ---------- App ---------- */

  function App() {
    const [theme, setTheme] = useState(() =>
      document.documentElement.classList.contains('light') ? 'light' : 'dark'
    );
    const [progress, setProgress] = useState(0);
    const [active, setActive] = useState('home');

    useEffect(() => {
      document.documentElement.classList.toggle('light', theme === 'light');
      try { localStorage.setItem('theme', theme); } catch (e) { /* storage blocked: still works */ }
    }, [theme]);

    useEffect(() => {
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
        let current = 'home';
        for (const item of NAV) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= 140) current = item.id;
        }
        setActive(current);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
      document.addEventListener('click', openExternal);
      return () => document.removeEventListener('click', openExternal);
    }, []);

    const typed = useTyping(PROFILE.typing);

    return h(
      Fragment,
      null,
      h('div', { className: 'fixed left-0 top-0 z-[60] h-0.5 bg-gradient-to-r from-accent to-accent2', style: { width: `${progress}%` }, 'aria-hidden': 'true' }),
      h(Navbar, { theme, onToggleTheme: () => setTheme(theme === 'light' ? 'dark' : 'light'), active }),
      h('main', null,
        h(Hero, { typed }),
        h(Roles),
        h(About),
        h(Skills),
        h(Projects),
        h(Education),
        h(Experience),
        h(Certifications),
        h(Resume),
        h(Contact)
      ),
      h(Footer)
    );
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();