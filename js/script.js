/* ==========================================================================
   MAGOMED YAKHOUTOV — Portfolio · Interactions
   ========================================================================== */

(() => {
  'use strict';

  /* -------- Particles canvas -------- */
  const canvas = document.getElementById('bgCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.2 + .3,
        dx: (Math.random() - .5) * .25,
        dy: (Math.random() - .5) * .25,
        o: Math.random() * .5 + .15
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,229,255,${p.o})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      requestAnimationFrame(drawParticles);
    };
    drawParticles();
  }

  /* -------- Nav scroll state -------- */
  const nav = document.getElementById('mainNav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------- Mobile menu -------- */
  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      burger.classList.toggle('open', open);
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.classList.remove('open');
    }));
  }

  /* -------- Reveal on scroll -------- */
  const els = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: .1, rootMargin: '0px 0px -50px 0px' });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(el => el.classList.add('in'));
  }

  /* -------- Project filters -------- */
  const filts = document.querySelectorAll('.filt');
  const cards = document.querySelectorAll('.pcard');
  filts.forEach(btn => {
    btn.addEventListener('click', () => {
      filts.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.f;
      cards.forEach(c => {
        if (f === 'all' || c.dataset.cat === f) c.classList.remove('hidden');
        else c.classList.add('hidden');
      });
    });
  });

  /* -------- Smooth scroll -------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
    });
  });

})();

/* ============================================================
   VEILLE — IoT & IA
   ============================================================ */
(function () {

  const data = [
    {
      title: 'Septembre – Octobre 2024',
      summary: 'Rentrée 2024 — l\'IoT dépasse les 15 milliards d\'appareils connectés dans le monde, et l\'IA générative s\'installe dans les outils professionnels. La question de la sécurité devient centrale.',
      articles: [
        {
          source: 'Usine Digitale',
          date: '10 septembre 2024',
          title: 'L\'IoT industriel dépasse 15 milliards de connexions mondiales',
          desc: 'Selon une étude Ericsson, le nombre d\'appareils IoT connectés a franchi le cap des 15 milliards à l\'échelle mondiale. L\'industrie 4.0 tire la croissance, notamment avec les capteurs en usine et la maintenance prédictive.',
          url: 'https://www.usine-digitale.fr/'
        },
        {
          source: '01net',
          date: '25 septembre 2024',
          title: 'ChatGPT en entreprise : adoption massive et risques de fuite de données',
          desc: 'Plusieurs grandes entreprises françaises ont intégré des assistants IA dans leurs workflows. Mais des incidents de fuite de données confidentielles relancent le débat sur l\'encadrement de l\'IA générative au travail.',
          url: 'https://www.01net.com/'
        }
      ]
    },
    {
      title: 'Novembre – Décembre 2024',
      summary: 'Fin 2024 — l\'IA s\'accélère avec de nouveaux modèles et la Commission Européenne publie les premières lignes directrices de l\'AI Act. L\'IoT médical se développe mais soulève des questions de conformité RGPD.',
      articles: [
        {
          source: 'Numerama',
          date: '14 novembre 2024',
          title: 'AI Act européen : ce qui change pour les développeurs d\'IA',
          desc: 'La Commission Européenne publie les premières lignes directrices de l\'AI Act. Les systèmes IA à haut risque (médical, recrutement, crédit) doivent désormais répondre à des exigences strictes de transparence et d\'auditabilité.',
          url: 'https://www.numerama.com/'
        },
        {
          source: 'CNIL',
          date: '9 décembre 2024',
          title: 'IoT médical et RGPD : nouvelles recommandations',
          desc: 'La CNIL publie un guide pratique sur la collecte de données de santé via les objets connectés. Les fabricants sont invités à adopter le privacy by design dès la conception du matériel.',
          url: 'https://www.cnil.fr/'
        }
      ]
    },
    {
      title: 'Janvier – Février 2025',
      summary: 'Début 2025 — OpenAI lance GPT-4o et Apple intègre l\'IA dans son écosystème. En IoT, de nouvelles failles critiques touchent des routeurs grand public, rappelant l\'importance de la mise à jour des firmwares.',
      articles: [
        {
          source: 'OpenAI Blog',
          date: '15 janvier 2025',
          title: 'GPT-4o : multimodalité native pour tous les utilisateurs',
          desc: 'OpenAI rend disponible GPT-4o en version standard. Le modèle traite texte, images et audio en temps réel, ouvrant de nouvelles perspectives pour l\'automatisation et les interfaces intelligentes.',
          url: 'https://openai.com/news/'
        },
        {
          source: 'Le Monde Informatique',
          date: '3 février 2025',
          title: 'Failles critiques sur des routeurs IoT grand public',
          desc: 'Des chercheurs en sécurité révèlent des vulnérabilités critiques (RCE) sur plusieurs modèles de routeurs connectés très répandus. Des millions de foyers sont potentiellement exposés. La mise à jour du firmware est urgente.',
          url: 'https://www.lemondeinformatique.fr/'
        }
      ]
    },
    {
      title: 'Mars – Avril 2025',
      summary: 'Printemps 2025 — l\'IA s\'invite dans la cybersécurité avec des outils de détection d\'intrusion basés sur le machine learning. Les villes intelligentes multiplient les capteurs IoT, soulevant des débats sur la surveillance.',
      articles: [
        {
          source: 'Silicon.fr',
          date: '18 mars 2025',
          title: 'IA et cybersécurité : la détection d\'intrusions entre dans une nouvelle ère',
          desc: 'Les SIEM nouvelle génération intègrent des modèles de machine learning capables de détecter des comportements anormaux en temps réel sur les réseaux d\'entreprise. Une avancée majeure contre les menaces persistantes avancées (APT).',
          url: 'https://www.silicon.fr/'
        },
        {
          source: 'Numerama',
          date: '7 avril 2025',
          title: 'Smart cities : trop de capteurs IoT = trop de risques ?',
          desc: 'L\'essor des villes intelligentes s\'accompagne d\'une multiplication de capteurs (caméras, détecteurs de bruit, qualité d\'air…). Les associations de défense des libertés alertent sur les risques pour la vie privée des citoyens.',
          url: 'https://www.numerama.com/'
        }
      ]
    },
    {
      title: 'Mai – Juin 2025',
      summary: 'Mi-2025 — Google I/O et Microsoft Build consacrent l\'IA comme couche fondamentale des systèmes d\'exploitation. L\'IoT industriel (IIoT) s\'impose dans les PME françaises avec des solutions clé-en-main.',
      articles: [
        {
          source: 'Frandroid',
          date: '14 mai 2025',
          title: 'Google I/O 2025 : l\'IA s\'intègre à tous les produits Google',
          desc: 'Google annonce Gemini dans Android, Chrome, Workspace et Google Cloud. L\'IA générative devient un composant natif de l\'écosystème Google, modifiant profondément l\'expérience utilisateur sur mobile et desktop.',
          url: 'https://www.frandroid.com/'
        },
        {
          source: 'Usine Digitale',
          date: '2 juin 2025',
          title: 'IIoT : les PME françaises se convertissent à la maintenance prédictive',
          desc: 'Une enquête auprès de 500 PME industrielles françaises montre que 38% ont déployé des capteurs IoT pour la maintenance prédictive. Les gains de productivité mesurés atteignent en moyenne 15%.',
          url: 'https://www.usine-digitale.fr/'
        }
      ]
    },
    {
      title: 'Juillet – Août 2025',
      summary: 'Été 2025 — la Commission Nationale du Numérique publie un rapport sur l\'impact environnemental de l\'IA. Les objets connectés pour la maison (smarthome) connaissent une croissance record.',
      articles: [
        {
          source: '01net',
          date: '10 juillet 2025',
          title: 'IA et environnement : l\'empreinte carbone des data centers explose',
          desc: 'L\'entraînement de modèles IA consomme autant d\'électricité que des petits pays. Un rapport alerte sur la nécessité d\'optimiser les infrastructures et de développer des IA plus frugales (edge computing, pruning).',
          url: 'https://www.01net.com/'
        },
        {
          source: 'Frandroid',
          date: '28 août 2025',
          title: 'Smarthome 2025 : le marché français franchit le cap du milliard d\'euros',
          desc: 'Le marché des objets connectés pour la maison dépasse 1 milliard d\'euros en France. Thermostats intelligents, ampoules connectées et assistants vocaux dominent, mais les questions de compatibilité et de sécurité restent vives.',
          url: 'https://www.frandroid.com/'
        }
      ]
    },
    {
      title: 'Septembre – Octobre 2025',
      summary: 'Automne 2025 — de nouveaux modèles IA open source rivalisent avec les modèles propriétaires. L\'ENISA publie ses recommandations pour sécuriser les déploiements IoT dans les entreprises.',
      articles: [
        {
          source: 'Numerama',
          date: '22 septembre 2025',
          title: 'LLaMA 4 et Mistral : l\'open source taille les croupières aux géants de l\'IA',
          desc: 'Meta et Mistral AI publient des modèles de langage open source comparables à GPT-4 en termes de performance. Ces modèles peuvent être déployés localement, sans envoyer de données vers des serveurs tiers.',
          url: 'https://www.numerama.com/'
        },
        {
          source: 'Silicon.fr',
          date: '14 octobre 2025',
          title: 'ENISA : guide de sécurité pour les déploiements IoT en entreprise',
          desc: 'L\'agence européenne de cybersécurité publie un framework complet pour sécuriser les parcs IoT : segmentation réseau, authentification par certificats, chiffrement des flux et gestion du cycle de vie des équipements.',
          url: 'https://www.silicon.fr/'
        }
      ]
    },
    {
      title: 'Novembre – Décembre 2025',
      summary: 'Fin 2025 — l\'IA générative s\'invite dans le développement logiciel : les outils type Copilot transforment les pratiques des développeurs. Les objets connectés de santé suscitent de nouvelles interrogations éthiques.',
      articles: [
        {
          source: 'Le Monde Informatique',
          date: '6 novembre 2025',
          title: 'GitHub Copilot et Cursor : l\'IA réécrit-elle les pratiques du développeur ?',
          desc: 'Une étude GitHub montre que les développeurs utilisant Copilot sont 55% plus rapides sur les tâches de codage répétitif. Mais le risque de code de mauvaise qualité ou de failles de sécurité non détectées augmente.',
          url: 'https://www.lemondeinformatique.fr/'
        },
        {
          source: 'CNIL',
          date: '3 décembre 2025',
          title: 'Objets connectés de santé : la CNIL renforce ses exigences',
          desc: 'Suite à plusieurs incidents de fuite de données médicales via des montres connectées, la CNIL renforce ses exigences sur le consentement explicite et le droit à l\'effacement pour les données de santé collectées par IoT.',
          url: 'https://www.cnil.fr/'
        }
      ]
    },
    {
      title: 'Janvier – Février 2026',
      summary: 'Début 2026 — le Parlement Européen vote le Cyber Resilience Act qui impose des standards de sécurité aux fabricants d\'objets connectés. L\'IA agentique émerge comme nouvelle tendance technologique.',
      articles: [
        {
          source: 'Silicon.fr',
          date: '21 janvier 2026',
          title: 'Cyber Resilience Act : les fabricants IoT face à de nouvelles obligations',
          desc: 'Le règlement européen sur la résilience cyber est adopté. Désormais, tout objet connecté vendu en Europe doit intégrer des mécanismes de sécurité dès la conception, avec des mises à jour garanties pendant toute la durée de vie du produit.',
          url: 'https://www.silicon.fr/'
        },
        {
          source: 'Numerama',
          date: '11 février 2026',
          title: 'IA agentique : quand l\'IA agit seule pour accomplir des tâches complexes',
          desc: 'Les agents IA capables de planifier et d\'exécuter des séquences d\'actions autonomes (réserver un voyage, analyser des données, écrire et déployer du code) se multiplient. OpenAI, Google et Anthropic rivalisent sur ce nouveau terrain.',
          url: 'https://www.numerama.com/'
        }
      ]
    },
    {
      title: 'Mars – Mai 2026',
      summary: 'Printemps 2026 — bilan : l\'IA est désormais présente dans tous les secteurs d\'activité. Les objets connectés se sécurisent sous la pression réglementaire. Les deux technologies convergent dans des systèmes hybrides IA+IoT.',
      articles: [
        {
          source: 'Usine Digitale',
          date: '17 mars 2026',
          title: 'IA + IoT = AIoT : la convergence redéfinit l\'industrie',
          desc: 'L\'AIoT (IA combinée à l\'IoT) devient le nouveau paradigme industriel : des capteurs analysent les données localement grâce à des modèles IA embarqués (edge AI), réduisant la latence et la dépendance au cloud.',
          url: 'https://www.usine-digitale.fr/'
        },
        {
          source: '01net',
          date: '5 mai 2026',
          title: 'Bilan 2026 : l\'IA générative a changé les métiers du numérique',
          desc: 'Deux ans après l\'explosion de ChatGPT, les métiers du développement, du design et du marketing ont profondément évolué. L\'IA n\'a pas supprimé les emplois, mais elle a transformé les compétences attendues.',
          url: 'https://www.01net.com/'
        }
      ]
    }
  ];

  let current = 0;

  const vtPrev = document.getElementById('vtPrev');
  const vtNext = document.getElementById('vtNext');
  const vtTrack = document.getElementById('vtTrack');
  const vcTag = document.getElementById('vcTag');
  const vcTitle = document.getElementById('vcTitle');
  const vcSummary = document.getElementById('vcSummary');
  const vcArticles = document.getElementById('vcArticles');
  const pills = document.querySelectorAll('.vt-pill');

  if (!vcArticles) return;

  const render = (idx) => {
    const d = data[idx];
    if (!d) return;

    vcTag.textContent = `Période ${idx + 1}`;
    vcTitle.textContent = d.title;
    vcSummary.textContent = d.summary;

    vcArticles.innerHTML = d.articles.map(a => `
      <div class="vc-article">
        <div class="vc-article-head">
          <span class="vc-source">${a.source}</span>
          <span class="vc-date">${a.date}</span>
        </div>
        <div class="vc-atitle">${a.title}</div>
        <div class="vc-adesc">${a.desc}</div>
        <a href="${a.url}" target="_blank" rel="noopener" class="vc-alink">
          Lire l'article
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M9 7h8v8"/></svg>
        </a>
      </div>
    `).join('');

    pills.forEach((p, i) => p.classList.toggle('active', i === idx));

    const activePill = vtTrack.querySelector('.vt-pill.active');
    if (activePill) activePill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });

    if (vtPrev) vtPrev.disabled = idx === 0;
    if (vtNext) vtNext.disabled = idx === data.length - 1;
  };

  pills.forEach((p, i) => p.addEventListener('click', () => { current = i; render(i); }));
  if (vtPrev) vtPrev.addEventListener('click', () => { if (current > 0) render(--current); });
  if (vtNext) vtNext.addEventListener('click', () => { if (current < data.length - 1) render(++current); });

  render(0);

})();
