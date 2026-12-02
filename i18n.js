// EN / ES language switch.
//
// English is the text written in index.html. On load the English of every
// marked element is recorded, so switching back to EN restores it exactly.
// Spanish lives in the ES table below. Markup hooks:
//   data-i18n="key"             replaces the element's text
//   data-i18n-html="key"        replaces its inner HTML (for headings with markup)
//   data-i18n-attr="attr:key"   replaces an attribute; separate several with ";"
// A key missing from ES keeps the English, so nothing ever goes blank.
(() => {
  "use strict";

  const ES = {
    "meta.title": "Alejandro Montas — Diseñador UX/UI y gráfico",
    "meta.description": "Diseñador UX/UI y gráfico. Interfaces de producto en Figma y Framer, identidades de marca en Illustrator y Photoshop.",

    "nav.home": "Alejandro Montas, inicio",
    "nav.label": "Principal",
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.work": "Proyectos",
    "nav.process": "Proceso",
    "nav.cv": "CV",
    "nav.contact": "Contacto",
    "nav.menu": "Abrir o cerrar el menú",
    "lang.label": "Idioma",
    "theme.toDark": "Cambiar a modo oscuro",
    "theme.toLight": "Cambiar a modo claro",

    "hero.eyebrow": "Diseño UX/UI y gráfico",
    "hero.name": "Soy <strong>Alejandro Montas</strong><span class=\"visually-hidden\">, diseñador UX/UI</span>",
    "hero.portraitAlt": "Retrato de Alejandro Montas",
    "hero.role": "Diseñador UX/UI",
    "hero.copy": "Diseño productos digitales y las marcas que los acompañan: flujos claros e interfaces tranquilas en Figma y Framer, e identidades coherentes desde el logo hasta el empaque.",
    "hero.viewProjects": "Ver proyectos",

    "about.eyebrow": "Sobre mí",
    "about.title": "Interfaces e identidades, diseñadas con el mismo cuidado",
    "about.p1": "La mayor parte de mi trabajo de producto es en banca y fintech: onboarding, transferencias, dashboards, la letra pequeña. Es el tipo de diseño donde una etiqueta mal puesta le cuesta dinero real a alguien, así que dedico la mayor parte de mi tiempo a la claridad: qué dice la pantalla, en qué orden y qué pasa después.",
    "about.p2": "Tengo un título técnico en diseño y formación en diseño gráfico. Construyo interfaces en Figma y Framer, desde los flujos hasta un sistema de diseño en el que el equipo de desarrollo pueda confiar, y diseño identidades de marca en Illustrator y Photoshop: logos, paletas y las aplicaciones que las llevan.",
    "about.focusLabel": "Enfoque",
    "about.focus": "UX/UI e identidad de marca",
    "about.industryLabel": "Industria",
    "about.industry": "Banca y fintech",
    "about.languagesLabel": "Idiomas de trabajo",

    "skills.eyebrow": "Habilidades y herramientas",
    "skills.title": "Lo que realmente hago a diario",
    "skills.ux": "Diseño UX/UI",
    "skills.graphic": "Diseño gráfico",
    "skills.tools": "Herramientas",

    "tag.userFlows": "Flujos de usuario",
    "tag.wireframing": "Wireframes",
    "tag.uiDesign": "Diseño de interfaces",
    "tag.apps": "Apps móviles y web",
    "tag.designSystems": "Sistemas de diseño",
    "tag.prototyping": "Prototipado",
    "tag.usability": "Pruebas de usabilidad",
    "tag.accessibility": "Accesibilidad",
    "tag.handoff": "Entrega a desarrollo",
    "tag.brandIdentity": "Identidad de marca",
    "tag.logoDesign": "Diseño de logos",
    "tag.palettes": "Paletas de color",
    "tag.typography": "Tipografía",
    "tag.packaging": "Empaque",
    "tag.stationery": "Papelería",
    "tag.monogram": "Monograma",
    "tag.webDesign": "Diseño web",
    "tag.productDesign": "Diseño de producto",
    "tag.branding": "Branding",
    "tag.mobileApp": "App móvil",
    "tag.webApp": "App web",

    "work.eyebrow": "Trabajo seleccionado",
    "work.title": "Proyectos",
    "work.filterLabel": "Filtrar proyectos por categoría",
    "work.all": "Todos",
    "work.inProgress": "En progreso",
    "work.liveSite": "Sitio en vivo",

    "peak.alt": "Logo de PEAK FIT junto a pantallas de la app: comunidad, planificador diario, lista de ejercicios y seguimiento de carrera",
    "peak.desc": "Un proyecto personal: una app de gimnasio para planificar la semana, registrar series y pesos, y seguir el cardio, con un feed de comunidad para que la gente vuelva. Logo e interfaz diseñados en Figma.",
    "classily.alt": "Logo de Classily: un ícono morado de un libro abierto, con el nombre Classily debajo",
    "classily.desc": "Un gestor de clases para academias de idiomas: asistencia en pocos toques, un libro de calificaciones ponderado que hace las cuentas y reportes de fin de ciclo redactados con los datos de cada estudiante para que el personal los apruebe. Web y móvil, en modo claro y oscuro.",
    "adexsus.alt": "Logo de Adexsus: el nombre adexsus con tres barras ascendentes en verde azulado y verde",
    "adexsus.desc": "Un sitio de presentación para una empresa de ciberseguridad, diseñado y construido en Framer. Estructura, jerarquía del contenido y animación, publicado como sitio en vivo.",
    "laguneros.alt": "Logo de Los Laguneros Golf Club sobre un guante, una gorra, un palo y tees de golf en el césped",
    "laguneros.desc": "Identidad para una comunidad de golf que reúne a jugadores de todos los niveles: logo, paleta de color y la marca aplicada en gorras, polos y papelería.",
    "rosario.alt": "Monograma de Rosario Pantaleón en bajorrelieve sobre papel texturizado gris azulado",
    "rosario.desc": "Identidad para un taller de bordado fino: un monograma, una paleta azul marino y arcilla, y el sistema aplicado en etiquetas, tarjetas de presentación, empaque y señalización.",

    "process.eyebrow": "Cómo trabajo",
    "process.title": "Cuatro pasos, sin misterio",
    "process.s1": "Entender",
    "process.s1copy": "Hablar con quienes lo usan y con quienes lo construyen. Dejar por escrito lo que el producto tiene que resolver bien.",
    "process.s2": "Estructurar",
    "process.s2copy": "Primero flujos y wireframes. Son baratos de discutir y de descartar, y resuelven temprano las decisiones difíciles.",
    "process.s3": "Diseñar",
    "process.s3copy": "Interfaz, estados, casos límite y un set de componentes, para que la décima pantalla cueste menos que la primera.",
    "process.s4": "Lanzar y validar",
    "process.s4copy": "Entregar, acompañar el desarrollo y luego probar con usuarios reales para corregir lo que los mockups no pudieron prever.",

    "contact.eyebrow": "Disponible para nuevos proyectos",
    "contact.title": "¿Tienes una idea que necesita diseño?",
    "contact.copy": "Cuéntame qué estás construyendo y dónde se vuelve confuso. Respondo en inglés o en español, normalmente en menos de un día.",
    "contact.email": "Escríbeme",
    "contact.mailto": "mailto:alexmontasp@gmail.com?subject=Consulta%20de%20proyecto",
    "contact.copyLabel": "Copiar correo electrónico",
    "contact.copied": "Correo copiado",
    "contact.linkedin": "O escríbeme por LinkedIn",
    "contact.cv": "Descargar CV",
  };

  const STORAGE_KEY = "lang";
  const english = new Map(); // "kind|key|element index" -> original English
  const metaDescription = document.querySelector('meta[name="description"]');

  const textEls = [...document.querySelectorAll("[data-i18n]")];
  const htmlEls = [...document.querySelectorAll("[data-i18n-html]")];
  const attrEls = [...document.querySelectorAll("[data-i18n-attr]")];
  const parseAttrs = (el) =>
    el.getAttribute("data-i18n-attr").split(";").map((pair) => {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      return { attr, key };
    });

  // Record the English once, before anything is translated.
  textEls.forEach((el, i) => english.set("t" + i, el.textContent));
  htmlEls.forEach((el, i) => english.set("h" + i, el.innerHTML));
  attrEls.forEach((el, i) =>
    parseAttrs(el).forEach(({ attr }) => english.set("a" + i + attr, el.getAttribute(attr)))
  );
  english.set("title", document.title);
  if (metaDescription) english.set("description", metaDescription.content);

  const pick = (lang, key, fallbackId) =>
    lang === "es" && key in ES ? ES[key] : english.get(fallbackId);

  const applyLanguage = (lang) => {
    textEls.forEach((el, i) => { el.textContent = pick(lang, el.dataset.i18n, "t" + i); });
    htmlEls.forEach((el, i) => { el.innerHTML = pick(lang, el.dataset.i18nHtml, "h" + i); });
    attrEls.forEach((el, i) =>
      parseAttrs(el).forEach(({ attr, key }) => el.setAttribute(attr, pick(lang, key, "a" + i + attr)))
    );
    document.title = pick(lang, "meta.title", "title");
    if (metaDescription) metaDescription.content = pick(lang, "meta.description", "description");
    document.documentElement.lang = lang;

    document.querySelectorAll(".lang-option").forEach((btn) => {
      const on = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  };

  const saved = (() => {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  })();
  if (saved === "es") applyLanguage("es");

  document.querySelectorAll(".lang-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      applyLanguage(lang);
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable: switch still works for this visit */ }
    });
  });
})();
