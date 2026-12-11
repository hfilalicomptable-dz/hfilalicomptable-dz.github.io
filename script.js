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

  /* ---------- Compteurs ---------- */
  var counters = $$(".counter");
  var numberFormat = new Intl.NumberFormat("fr-FR");

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    if (reduceMotion) {
      el.textContent = numberFormat.format(target);
      return;
    }
    var duration = 1500;
    var start = null;

    function tick(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = numberFormat.format(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }

  if (counters.length) {
    if ("IntersectionObserver" in window) {
      var counterObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach(function (counter) {
        counterObserver.observe(counter);
      });
    } else {
      counters.forEach(animateCounter);
    }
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
      kicker: "Analyse fiscale",
      title: "Analyse fiscale des plans financiers",
      desc: "Avant d'investir, d'emprunter ou de vous développer, nous passons vos scénarios au crible fiscal. L'objectif : éviter les mauvaises surprises et saisir les bonnes opportunités.",
      points: [
        "Scénarios chiffrés et comparés (statuts, régimes, financements)",
        "Optimisation dans le strict respect de la réglementation",
        "Veille sur les dispositifs fiscaux en vigueur"
      ]
    },
    audit: {
      kicker: "Audit comptable",
      title: "Audits comptables",
      desc: "Un regard indépendant sur vos comptes, pour rassurer vos partenaires et sécuriser vos décisions. Nous vérifions, documentons et expliquons, sans jargon inutile.",
      points: [
        "Audit des comptes annuels et des processus",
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
      kicker: "Comptabilité",
      title: "Comptabilité générale",
      desc: "Tenue, révision, bilans : des comptes impeccables, prêts pour vos banques, vos financeurs et vos investisseurs. Vous gardez une vision claire, mois après mois.",
      points: [
        "Tenue et révision de la comptabilité",
        "Établissement des états financiers",
        "Tableaux de bord et reporting périodique"
      ]
    },
    planification: {
      kicker: "Pilotage",
      title: "Planification financière",
      desc: "Budget, trésorerie, prévisionnel : nous transformons vos chiffres en feuille de route. Vous voyez loin et gardez le cap, même quand l'activité s'accélère.",
      points: [
        "Prévisionnel de trésorerie et budget",
        "Scénarios de croissance et de financement",
        "Indicateurs de pilotage sur mesure"
      ]
    },
    administratif: {
      kicker: "Support",
      title: "Services administratifs",
      desc: "Facturation, relances, formalités : nous prenons en charge les tâches qui vous éloignent de votre métier. Vous récupérez du temps, nous tenons la cadence.",
      points: [
        "Facturation et suivi des règlements",
        "Relances clients et gestion des échéances",
        "Formalités administratives et juridiques courantes"
      ]
    },
    commissariat: {
      kicker: "Audit légal",
      title: "Commissariat aux comptes",
      desc: "Une certification rigoureuse et indépendante de vos comptes : le socle de confiance de vos actionnaires, financeurs et partenaires.",
      points: [
        "Mission légale de certification des comptes",
        "Vérification des procédures et du contrôle interne",
        "Rapports clairs, conformes aux obligations"
      ]
    }
  };

  var servicesAr = {
    fiscal: {
      kicker: "التحليل الجبائي",
      title: "التحليل الجبائي للمخططات المالية",
      desc: "قبل الاستثمار أو الاقتراض أو التوسع، ندرس سيناريوهاتكم من زاوية جبائية. الهدف: تجنب المفاجآت غير السارة واغتنام الفرص المناسبة.",
      points: [
        "سيناريوهات مرقّمة ومقارنة (الأشكال القانونية، الأنظمة، التمويل)",
        "تحسين جبائي في احترام تام للتشريع",
        "متابعة الأنظمة الجبائية السارية"
      ]
    },
    audit: {
      kicker: "تدقيق الحسابات",
      title: "تدقيق الحسابات",
      desc: "نظرة مستقلة إلى حساباتكم، لطمأنة شركائكم وتأمين قراراتكم. نتحقق ونوثق ونشرح، دون تعقيد غير ضروري.",
      points: [
        "تدقيق القوائم المالية السنوية والإجراءات",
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
      kicker: "المحاسبة",
      title: "المحاسبة العامة",
      desc: "المسك، المراجعة، الميزانيات: حسابات دقيقة وجاهزة لبنوككم ومموّليكم ومستثمريكم. تحافظون على رؤية واضحة شهراً بعد شهر.",
      points: [
        "مسك ومراجعة المحاسبة",
        "إعداد القوائم المالية",
        "لوحات متابعة وتقارير دورية"
      ]
    },
    planification: {
      kicker: "القيادة المالية",
      title: "التخطيط المالي",
      desc: "الميزانية، الخزينة، التوقعات: نحوّل أرقامكم إلى خارطة طريق. ترون بعيداً وتحافظون على الاتجاه حتى عند تسارع النشاط.",
      points: [
        "توقعات الخزينة والميزانية",
        "سيناريوهات النمو والتمويل",
        "مؤشرات قيادة حسب المقاس"
      ]
    },
    administratif: {
      kicker: "الدعم",
      title: "الخدمات الإدارية",
      desc: "الفوترة، المتابعات، الإجراءات: نتكفل بالمهام التي تبعدكم عن مهنتكم. تستعيدون وقتكم ونحن نحافظ على الإيقاع.",
      points: [
        "الفوترة ومتابعة التسديدات",
        "متابعة الزبائن وإدارة الآجال",
        "الإجراءات الإدارية والقانونية الجارية"
      ]
    },
    commissariat: {
      kicker: "التدقيق القانوني",
      title: "مهام محافظ الحسابات",
      desc: "شهادة دقيقة ومستقلة على حساباتكم: أساس الثقة لمساهميكم ومموّليكم وشركائكم.",
      points: [
        "المهمة القانونية لشهادة الحسابات",
        "التحقق من الإجراءات والرقابة الداخلية",
        "تقارير واضحة مطابقة للالتزامات"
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
