/* =========================================================
   CFCC — interactions
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Langue de la page ---------- */
  var LANG = document.documentElement.lang === "ar" ? "ar" : "fr";
  var UI = {
    fr: {
      themeToLight: "Activer le mode clair",
      themeToDark: "Activer le mode sombre",
      themeTitleLight: "Mode clair",
      themeTitleDark: "Mode sombre",
      menuOpen: "Ouvrir le menu",
      menuClose: "Fermer le menu",
      required: "Merci de compléter les champs obligatoires.",
      mailOpening: "Ouverture de votre messagerie… Si rien ne s'ouvre, écrivez-nous à h.filali.comptable@gmail.com.",
      mailSubject: "Demande via le site CFCC",
      currency: " DA",
      labels: { name: "Nom", email: "Email", company: "Entreprise / association", subject: "Sujet" }
    },
    ar: {
      themeToLight: "تفعيل الوضع الفاتح",
      themeToDark: "تفعيل الوضع الداكن",
      themeTitleLight: "الوضع الفاتح",
      themeTitleDark: "الوضع الداكن",
      menuOpen: "فتح القائمة",
      menuClose: "إغلاق القائمة",
      required: "يرجى إكمال الحقول الإلزامية.",
      mailOpening: "يتم فتح تطبيق البريد… إن لم يُفتح، راسلونا على h.filali.comptable@gmail.com.",
      mailSubject: "طلب عبر موقع CFCC",
      currency: "\u00A0دج",
      labels: { name: "الاسم", email: "البريد الإلكتروني", company: "المؤسسة / الجمعية", subject: "الموضوع" }
    }
  }[LANG];

  document.documentElement.classList.add("js");

  var $ = function (selector, scope) {
    return (scope || document).querySelector(selector);
  };
  var $$ = function (selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Année ---------- */
  var year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Thème clair / sombre ---------- */
  var root = document.documentElement;
  var themeToggle = $("#themeToggle");
  var themeMeta = $('meta[name="theme-color"]');
  var THEME_KEY = "cfcc-theme";
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function readStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    var dark = theme === "dark";

    if (dark) root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");

    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(dark));
      themeToggle.setAttribute("aria-label", dark ? UI.themeToLight : UI.themeToDark);
      themeToggle.setAttribute("title", dark ? UI.themeTitleLight : UI.themeTitleDark);
    }

    if (themeMeta) themeMeta.setAttribute("content", dark ? "#071722" : "#0A2233");

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (e) {}
    }
  }

  if (themeToggle) {
    applyTheme(currentTheme(), false);

    themeToggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  function onSystemThemeChange(event) {
    if (readStoredTheme()) return;
    applyTheme(event.matches ? "dark" : "light", false);
  }

  if (systemDark.addEventListener) systemDark.addEventListener("change", onSystemThemeChange);
  else if (systemDark.addListener) systemDark.addListener(onSystemThemeChange);

  /* ---------- Header, progression, retour en haut ---------- */
  var header = $("#header");
  var progressBar = $("#progressBar");
  var toTop = $("#toTop");

  function onScroll() {
    var top = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", top > 12);
    if (toTop) toTop.classList.toggle("show", top > 700);

    if (progressBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(top / max, 1) : 0;
      progressBar.style.transform = "scaleX(" + ratio + ")";
    }

    updateActiveNav(top);
  }

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Menu mobile ---------- */
  var menuToggle = $("#menuToggle");
  var nav = $("#nav");

  function closeMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove("is-open");
    menuToggle.classList.remove("is-active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", UI.menuOpen);
    if (header) header.classList.remove("menu-open");
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      menuToggle.classList.toggle("is-active", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? UI.menuClose : UI.menuOpen);
      if (header) header.classList.toggle("menu-open", open);
    });

    $$("a", nav).forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (header && header.contains(event.target)) return;
      closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  /* ---------- Navigation active ---------- */
  var navLinks = $$('#nav > a[href^="#"]');
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  function updateActiveNav(scrollTop) {
    var current = "";
    sections.forEach(function (section) {
      if (section.offsetTop - 150 <= scrollTop) current = section.id;
    });
    navLinks.forEach(function (link) {
      var active = link.getAttribute("href") === "#" + current;
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  /* ---------- Apparitions au scroll ---------- */
  var revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------- Simulateur de coût employeur ---------- */
  var salary = $("#salary");
  if (salary) {
    var salaryOut = $("#salaryOut");
    var totalOut = $("#totalOut");
    var chargesOut = $("#chargesOut");
    var annualOut = $("#annualOut");
    var dailyOut = $("#dailyOut");
    var RATE = 0.26;
    var WORK_DAYS = 218;

    function formatDA(value) {
      return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Math.round(value)) + UI.currency;
    }

    function updateSimulator() {
      var gross = parseInt(salary.value, 10) || 0;
      var charges = gross * RATE;
      var total = gross + charges;
      var annual = total * 12;
      var daily = annual / WORK_DAYS;

      salaryOut.textContent = formatDA(gross);
      chargesOut.textContent = formatDA(charges);
      totalOut.textContent = formatDA(total);
      annualOut.textContent = formatDA(annual);
      dailyOut.textContent = formatDA(daily);

      var fill = ((gross - salary.min) / (salary.max - salary.min)) * 100;
      salary.style.setProperty("--fill", fill + "%");
    }

    salary.addEventListener("input", updateSimulator);
    updateSimulator();
  }

  /* ---------- Fiches services ---------- */
  var dialog = $("#serviceDialog");
  var servicesFr = {
    fiscal: {
      kicker: "Fiscalité",
      title: "Fiscalité & optimisation",
      desc: "Nous sécurisons votre situation fiscale au quotidien et vous accompagnons lors des contrôles. L'objectif : payer ce qui est dû, ni plus ni moins, dans le strict respect de la réglementation.",
      points: [
        "Conseil en optimisation fiscale et gestion des charges",
        "Documents fiscaux : bilans fiscaux, annexes et liasse fiscale",
        "Assistance lors des contrôles fiscaux",
        "Veille sur les dispositifs fiscaux en vigueur"
      ]
    },
    audit: {
      kicker: "Audit & contrôle",
      title: "Audit interne & contrôle de gestion",
      desc: "Nous examinons vos processus et votre contrôle interne pour identifier les points faibles et renforcer vos procédures.",
      points: [
        "Audit interne et contrôle de gestion",
        "Analyse des processus et des procédures internes",
        "Diagnostic des risques et du contrôle interne",
        "Recommandations concrètes et priorisées"
      ]
    },
    paie: {
      kicker: "Social & paie",
      title: "Comptabilité des salaires",
      desc: "Bulletins, cotisations, déclarations : vos équipes sont payées à temps, chaque mois, et vous restez en conformité avec les obligations sociales.",
      points: [
        "Établissement des bulletins de paie",
        "Déclarations sociales mensuelles et annuelles",
        "Conseil sur les contrats et la gestion sociale"
      ]
    },
    generale: {
      kicker: "Expertise comptable",
      title: "Expertise comptable",
      desc: "De la tenue quotidienne à l'arrêté des comptes, nous produisons des états financiers fiables ainsi que les documents fiscaux attendus : bilans fiscaux, annexes et liasse fiscale.",
      points: [
        "Tenue, arrêté et révision des comptes",
        "Établissement des états financiers",
        "Bilans fiscaux, annexes et liasse fiscale",
        "Tableaux de bord et reporting périodique"
      ]
    },
    planification: {
      kicker: "Stratégie & études",
      title: "Conseil stratégique & études",
      desc: "Nous vous accompagnons dans vos décisions de croissance, de restructuration ou de financement, avec des études chiffrées et des scénarios clairs.",
      points: [
        "Conseil stratégique : croissance, restructuration, fusion, partenariat",
        "Études de marché et business plan",
        "Étude technico-économique pour vos dossiers de crédit et de financement",
        "Scénarios de croissance et de financement"
      ]
    },
    administratif: {
      kicker: "Support",
      title: "Services administratifs",
      desc: "Facturation, relances, formalités : nous prenons en charge les tâches qui vous éloignent de votre métier, y compris la rédaction de vos rapports de gestion et d'activité.",
      points: [
        "Facturation et suivi des règlements",
        "Relances clients et gestion des échéances",
        "Formalités administratives et juridiques courantes",
        "Rédaction des rapports de gestion et d'activité"
      ]
    },
    commissariat: {
      kicker: "Audit légal",
      title: "Commissariat aux comptes",
      desc: "Notre mission légale consiste à vérifier la conformité et la sincérité des états financiers. Nous produisons les rapports d'audit et d'observation attendus et vous assistons dans le cadre de vos obligations légales.",
      points: [
        "Vérification de la conformité et de la sincérité des états financiers",
        "Rapports d'audit et d'observation",
        "Assistance dans le cadre des obligations légales"
      ]
    },
    formation: {
      kicker: "Formation",
      title: "Formation",
      desc: "Nous sensibilisons vos équipes aux nouvelles réglementations comptables, avec des exemples concrets et des réponses à vos questions pratiques.",
      points: [
        "Sensibilisation aux nouvelles réglementations comptables",
        "Sessions adaptées à vos équipes",
        "Échanges pratiques autour de vos cas concrets"
      ]
    }
  };

  var servicesAr = {
    fiscal: {
      kicker: "الجباية",
      title: "الجباية والتحسين الجبائي",
      desc: "نؤمّن وضعيتكم الجبائية ونرافقكم عند المراقبات. الهدف: دفع ما هو مستحق، لا أكثر ولا أقل، في احترام تام للتشريع.",
      points: [
        "استشارة في التحسين الجبائي وإدارة الأعباء",
        "الوثائق الجبائية: الميزانيات الجبائية والملاحق واللزمة الجبائية",
        "المساعدة عند المراقبات الجبائية",
        "متابعة الأنظمة الجبائية السارية"
      ]
    },
    audit: {
      kicker: "التدقيق الداخلي",
      title: "التدقيق الداخلي ومراقبة التسيير",
      desc: "نفحص عملياتكم ورقابتكم الداخلية لتحديد نقاط الضعف وتعزيز إجراءاتكم.",
      points: [
        "التدقيق الداخلي ومراقبة التسيير",
        "تحليل العمليات والإجراءات الداخلية",
        "تشخيص المخاطر والرقابة الداخلية",
        "توصيات عملية مرتبة حسب الأولوية"
      ]
    },
    paie: {
      kicker: "الشؤون الاجتماعية والأجور",
      title: "محاسبة الأجور",
      desc: "كشوف الأجور، الاشتراكات، التصريحات: فريقكم يتقاضى أجره في الوقت المحدد كل شهر، وتبقون مطابقين للالتزامات الاجتماعية.",
      points: [
        "إعداد كشوف الأجور",
        "التصريحات الاجتماعية الشهرية والسنوية",
        "استشارة حول العقود وإدارة الموارد البشرية"
      ]
    },
    generale: {
      kicker: "الخبرة المحاسبية",
      title: "الخبرة المحاسبية",
      desc: "من المسك اليومي إلى إقفال الحسابات، نُعدّ قوائم مالية موثوقة والوثائق الجبائية المطلوبة: الميزانيات الجبائية والملاحق واللزمة الجبائية.",
      points: [
        "مسك وإقفال ومراجعة الحسابات",
        "إعداد القوائم المالية",
        "الميزانيات الجبائية والملاحق واللزمة الجبائية",
        "لوحات متابعة وتقارير دورية"
      ]
    },
    planification: {
      kicker: "الاستراتيجية والدراسات",
      title: "الاستشارة الاستراتيجية والدراسات",
      desc: "نرافقكم في قرارات النمو وإعادة الهيكلة والتمويل، بدراسات مرقّمة وسيناريوهات واضحة.",
      points: [
        "استشارة استراتيجية: النمو، إعادة الهيكلة، الاندماج، الشراكة",
        "دراسات السوق ومخطط الأعمال",
        "دراسة تقنية-اقتصادية لملفات القرض والتمويل",
        "سيناريوهات النمو والتمويل"
      ]
    },
    administratif: {
      kicker: "الدعم",
      title: "الخدمات الإدارية",
      desc: "الفوترة، المتابعات، الإجراءات: نتكفل بالمهام التي تبعدكم عن مهنتكم، بما في ذلك كتابة تقارير التسيير والنشاط.",
      points: [
        "الفوترة ومتابعة التسديدات",
        "متابعة الزبائن وإدارة الآجال",
        "الإجراءات الإدارية والقانونية الجارية",
        "كتابة تقارير التسيير والنشاط"
      ]
    },
    commissariat: {
      kicker: "التدقيق القانوني",
      title: "مهام محافظ الحسابات",
      desc: "مهمتنا القانونية: التحقق من مطابقة وصحة القوائم المالية. نُعدّ تقارير التدقيق والملاحظات ونرافقكم في إطار التزاماتكم القانونية.",
      points: [
        "التحقق من مطابقة وصحة القوائم المالية",
        "تقارير التدقيق والملاحظات",
        "المساعدة في إطار الالتزامات القانونية"
      ]
    },
    formation: {
      kicker: "التكوين",
      title: "التكوين",
      desc: "نُحسّس فرقكم بالتنظيمات المحاسبية الجديدة، بأمثلة ملموسة وأجوبة عن أسئلتكم العملية.",
      points: [
        "التحسيس بالتنظيمات المحاسبية الجديدة",
        "جلسات مكيّفة مع فرقكم",
        "نقاشات عملية حول حالاتكم الملموسة"
      ]
    }
  };

  var services = LANG === "ar" ? servicesAr : servicesFr;

  if (dialog && typeof dialog.showModal === "function") {
    var dialogKicker = $("#dialogKicker");
    var dialogTitle = $("#dialogTitle");
    var dialogDesc = $("#dialogDesc");
    var dialogPoints = $("#dialogPoints");
    var dialogClose = $("#dialogClose");
    var dialogCta = $("#dialogCta");

    $$("[data-service]").forEach(function (button) {
      button.addEventListener("click", function () {
        var data = services[button.getAttribute("data-service")];
        if (!data) return;

        dialogKicker.textContent = data.kicker;
        dialogTitle.textContent = data.title;
        dialogDesc.textContent = data.desc;
        dialogPoints.innerHTML = "";
        data.points.forEach(function (point) {
          var li = document.createElement("li");
          li.textContent = point;
          dialogPoints.appendChild(li);
        });

        dialog.showModal();
      });
    });

    if (dialogClose) {
      dialogClose.addEventListener("click", function () {
        dialog.close();
      });
    }

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });

    if (dialogCta) {
      dialogCta.addEventListener("click", function () {
        dialog.close();
      });
    }
  }

  /* ---------- FAQ : un seul volet ouvert ---------- */
  var faqItems = $$('details[name="faq"]');
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- Formulaire ---------- */
  var form = $("#contactForm");
  if (form) {
    var status = $("#formStatus");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.reportValidity()) {
        if (status) {
          status.textContent = UI.required;
          status.classList.add("error");
        }
        return;
      }

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var company = String(data.get("company") || "").trim();
      var service = String(data.get("service") || "").trim();
      var message = String(data.get("message") || "").trim();

      var subject = UI.mailSubject + (service ? " — " + service : "");
      var body = [
        UI.labels.name + " : " + name,
        UI.labels.email + " : " + email,
        company ? UI.labels.company + " : " + company : "",
        service ? UI.labels.subject + " : " + service : "",
        "",
        message
      ]
        .filter(Boolean)
        .join("\n");

      var mailto =
        "mailto:h.filali.comptable@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      if (status) {
        status.classList.remove("error");
        status.textContent = UI.mailOpening;
      }

      window.location.href = mailto;
    });
  }

  /* ---------- Scroll listener ---------- */
  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        onScroll();
        ticking = false;
      });
    },
    { passive: true }
  );

  onScroll();
})();
