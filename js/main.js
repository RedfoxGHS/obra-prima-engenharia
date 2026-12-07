/* Comportamento compartilhado pelas páginas (Obra Prima e Ferreira & Ferreira).
   O conteúdo vem de dados/perfil.json, dados/projetos.json e dados/depoimentos.json
   (relativos à página), editados pelo painel do Pages CMS. */
(async () => {
  "use strict";

  const carregar = async (arquivo, padrao) => {
    try {
      const r = await fetch(`dados/${arquivo}`, { cache: "no-cache" });
      if (!r.ok) throw new Error(r.status);
      return await r.json();
    } catch (e) {
      console.warn(`Não consegui carregar dados/${arquivo}:`, e);
      return padrao;
    }
  };
  const [PERFIL, dadosProjetos, dadosDepoimentos] = await Promise.all([
    carregar("perfil.json", {}),
    carregar("projetos.json", { projetos: [] }),
    carregar("depoimentos.json", { depoimentos: [] }),
  ]);
  const PROJETOS = (dadosProjetos.projetos || []).filter((p) => p && p.titulo);
  const DEPOIMENTOS = (dadosDepoimentos.depoimentos || []).filter((d) => d && d.texto);

  const STATUS = {
    concluido: "Concluída",
    andamento: "Em andamento",
    futuro: "Próxima",
    ...(typeof ROTULOS_STATUS !== "undefined" ? ROTULOS_STATUS : {}),
  };
  const VAZIO = typeof MENSAGENS_VAZIO !== "undefined" ? MENSAGENS_VAZIO : {};

  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Dados do perfil ---------- */
  const tel = String(PERFIL.whatsapp || "").replace(/\D/g, "");
  const insta = String(PERFIL.instagram || "").replace(/^@/, "");
  const local = tel.replace(/^55/, "");
  const perfil = {
    ...PERFIL,
    whatsappFormatado:
      local.length >= 10 ? `(${local.slice(0, 2)}) ${local.slice(2, -4)}-${local.slice(-4)}` : PERFIL.whatsapp,
    instagramArroba: insta ? "@" + insta : "",
  };
  document.querySelectorAll("[data-perfil]").forEach((el) => {
    const v = perfil[el.dataset.perfil];
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-hide-empty]").forEach((el) => {
    if (!PERFIL[el.dataset.hideEmpty]) el.hidden = true;
  });

  const links = {
    whatsapp: `https://wa.me/${tel}`,
    instagram: `https://www.instagram.com/${insta}/`,
    email: `mailto:${PERFIL.email}`,
  };
  document.querySelectorAll("[data-link]").forEach((a) => (a.href = links[a.dataset.link]));
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- Ilustração técnica (quando a obra não tem foto) ---------- */
  const range = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join("");
  const DESENHOS = {
    deck: `<rect x="60" y="40" width="280" height="170"/>${range(13, (k) => `<line x1="${80 + k * 20}" y1="40" x2="${80 + k * 20}" y2="210"/>`)}<rect x="130" y="80" width="140" height="90" style="fill:var(--ilu-bg)"/><path d="M145 115q15-10 30 0t30 0 30 0 25 0M145 140q15-10 30 0t30 0 30 0 25 0"/>`,
    viaria: `<line x1="40" y1="70" x2="360" y2="70"/><line x1="40" y1="180" x2="360" y2="180"/><line x1="40" y1="125" x2="360" y2="125" stroke-dasharray="18 14"/>${range(6, (k) => `<rect x="170" y="${78 + k * 17}" width="60" height="9"/>`)}${range(5, (k) => `<line x1="${60 + k * 22}" y1="180" x2="${60 + k * 22}" y2="225"/>`)}<path d="M280 100h40l-10-10M320 100l-10 10"/>`,
    inspecao: `<rect x="50" y="50" width="300" height="160" stroke-dasharray="6 6"/>${[[90, 90], [200, 90], [310, 90], [200, 170], [90, 170]].map(([x, y]) => `<rect x="${x - 14}" y="${y - 14}" width="28" height="28"/><circle cx="${x}" cy="${y}" r="6"/>`).join("")}<path d="M104 90h82M214 90h82M200 104v52M186 170h-82"/>`,
    reforma: `<rect x="70" y="45" width="260" height="165"/><line x1="200" y1="45" x2="200" y2="210"/><line x1="200" y1="130" x2="330" y2="130"/>${range(6, (k) => `<line x1="70" y1="${70 + k * 25}" x2="200" y2="${70 + k * 25}" stroke-opacity=".35"/>`)}${range(5, (k) => `<line x1="${95 + k * 25}" y1="45" x2="${95 + k * 25}" y2="210" stroke-opacity=".35"/>`)}`,
    fachada: `<rect x="120" y="30" width="160" height="190"/>${range(4, (k) => `<line x1="120" y1="${70 + k * 38}" x2="280" y2="${70 + k * 38}"/>`)}${range(3, (c) => range(5, (r) => `<rect x="${140 + c * 48}" y="${42 + r * 38}" width="24" height="16"/>`))}<line x1="230" y1="20" x2="230" y2="120"/><line x1="270" y1="20" x2="270" y2="120"/><rect x="224" y="120" width="52" height="10"/>`,
  };
  function ilustracao(p, id) {
    const desenho = DESENHOS[p.desenho] || DESENHOS.reforma;
    return `
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><pattern id="g${id}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,.05)"/></pattern></defs>
        <rect width="400" height="300" style="fill:var(--ilu-bg)"/>
        <rect width="400" height="300" fill="url(#g${id})"/>
        <g transform="translate(0 25)" fill="none" style="stroke:var(--ilu-linha)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${desenho}</g>
      </svg>`;
  }
  const fotosDe = (p) => {
    const f = (Array.isArray(p.fotos) ? p.fotos : [p.fotos, p.imagem]).filter(Boolean);
    return f;
  };
  const capa = (p, id) => {
    const f = fotosDe(p);
    return f.length ? `<img src="${esc(f[0])}" alt="${esc(p.titulo)}" loading="lazy" />` : ilustracao(p, id);
  };

  /* ---------- Lista de obras ---------- */
  const lista = document.getElementById("listaProjetos");
  const ICONE_FOTOS = `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>`;

  function render(filtro = "todos") {
    if (!lista) return;
    const itens = PROJETOS.map((p, i) => ({ p, i })).filter(({ p }) => filtro === "todos" || p.status === filtro);
    if (!itens.length) {
      const msg = VAZIO[filtro] || "Nenhuma obra nesta categoria ainda.";
      lista.innerHTML = `<p class="projetos__vazio">${msg}<br><a href="#contato" class="btn btn--sm">Pedir orçamento</a></p>`;
      return;
    }
    lista.innerHTML = itens
      .map(({ p, i }, n) => {
        const nFotos = fotosDe(p).length;
        return `
      <button class="projeto" data-index="${i}" style="animation-delay:${n * 60}ms">
        <div class="projeto__img">
          ${capa(p, i)}
          <span class="status status--${esc(p.status)}">${esc(STATUS[p.status] || "")}</span>
          ${nFotos > 1 ? `<span class="projeto__fotos">${ICONE_FOTOS}${nFotos} fotos</span>` : ""}
        </div>
        <div class="projeto__body">
          <span class="projeto__cat">${esc(p.categoria)}</span>
          <h3>${esc(p.titulo)}</h3>
          ${
            p.status === "andamento" && p.progresso != null
              ? `<div class="progresso">
                  <div class="progresso__label"><span>Andamento da obra</span><span>${p.progresso}%</span></div>
                  <div class="progresso__bar"><span style="width:${p.progresso}%"></span></div>
                </div>`
              : ""
          }
          <div class="projeto__meta">
            ${p.local ? `<span>📍 ${esc(p.local)}</span>` : ""}
            ${p.ano ? `<span>📅 ${esc(p.ano)}</span>` : ""}
          </div>
        </div>
      </button>`;
      })
      .join("");
  }

  document.querySelectorAll("[data-count-for]").forEach((el) => {
    const f = el.dataset.countFor;
    el.textContent = f === "todos" ? PROJETOS.length : PROJETOS.filter((p) => p.status === f).length;
  });
  document.querySelectorAll(".filtro").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filtro").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn);
      });
      render(btn.dataset.filtro);
    })
  );
  render();

  /* ---------- Modal com galeria ---------- */
  const modal = document.getElementById("modal");
  let ultimoFoco = null;
  let galeria = { fotos: [], atual: 0, p: null, i: 0 };

  function mostrarFoto(k) {
    const { fotos, p, i } = galeria;
    const box = document.getElementById("modalImg");
    if (!fotos.length) {
      box.innerHTML = `<div class="galeria__principal">${ilustracao(p, "m" + i)}</div>`;
      return;
    }
    galeria.atual = (k + fotos.length) % fotos.length;
    const multi = fotos.length > 1;
    box.innerHTML = `
      <div class="galeria__principal">
        <img src="${esc(fotos[galeria.atual])}" alt="${esc(p.titulo)} — foto ${galeria.atual + 1}" />
        ${multi ? `<span class="galeria__contador">${galeria.atual + 1}/${fotos.length}</span>
        <button class="galeria__nav galeria__nav--prev" data-nav="-1" aria-label="Foto anterior">‹</button>
        <button class="galeria__nav galeria__nav--next" data-nav="1" aria-label="Próxima foto">›</button>` : ""}
      </div>
      ${multi ? `<div class="galeria__thumbs">${fotos
        .map((f, n) => `<button data-foto="${n}" class="${n === galeria.atual ? "is-active" : ""}" aria-label="Foto ${n + 1}"><img src="${esc(f)}" alt="" loading="lazy" /></button>`)
        .join("")}</div>` : ""}`;
    box.querySelector(".galeria__thumbs .is-active")?.scrollIntoView({ block: "nearest", inline: "center" });
  }

  function abrir(i) {
    const p = PROJETOS[i];
    galeria = { fotos: fotosDe(p), atual: 0, p, i };
    mostrarFoto(0);
    const st = document.getElementById("modalStatus");
    st.className = `status status--${p.status}`;
    st.textContent = (STATUS[p.status] || "") + (p.status === "andamento" && p.progresso != null ? ` · ${p.progresso}%` : "");
    document.getElementById("modalTitulo").textContent = p.titulo;
    document.getElementById("modalDescricao").textContent = p.descricao || "";
    document.getElementById("modalFicha").innerHTML = [
      ["Categoria", p.categoria],
      ["Local", p.local],
      ["Ano", p.ano],
    ]
      .filter(([, v]) => v)
      .map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`)
      .join("");
    const insta = document.getElementById("modalInsta");
    if (insta) {
      insta.hidden = !p.instagram;
      if (p.instagram) insta.href = p.instagram;
    }
    ultimoFoco = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal__close").focus();
  }
  function fechar() {
    modal.hidden = true;
    document.body.style.overflow = "";
    ultimoFoco?.focus();
  }
  lista?.addEventListener("click", (e) => {
    const card = e.target.closest(".projeto");
    if (card) abrir(+card.dataset.index);
  });
  modal?.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) return mostrarFoto(galeria.atual + +nav.dataset.nav);
    const th = e.target.closest("[data-foto]");
    if (th) return mostrarFoto(+th.dataset.foto);
    if (e.target.closest("[data-close]")) fechar();
  });
  document.addEventListener("keydown", (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === "Escape") fechar();
    if (e.key === "ArrowRight") mostrarFoto(galeria.atual + 1);
    if (e.key === "ArrowLeft") mostrarFoto(galeria.atual - 1);
  });
  // deslizar o dedo na foto (celular)
  let x0 = null;
  modal?.addEventListener("touchstart", (e) => { if (e.target.closest(".galeria__principal")) x0 = e.touches[0].clientX; }, { passive: true });
  modal?.addEventListener("touchend", (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) mostrarFoto(galeria.atual + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  /* ---------- Depoimentos ---------- */
  const secDep = document.getElementById("depoimentos");
  if (secDep) {
    secDep.hidden = !DEPOIMENTOS.length;
    document.getElementById("listaDepoimentos").innerHTML = DEPOIMENTOS.map(
      (d) => `
      <figure class="depoimento reveal">
        <blockquote>${esc(d.texto)}</blockquote>
        <figcaption><strong>${esc(d.autor)}</strong><span>${esc(d.projeto)}</span></figcaption>
      </figure>`
    ).join("");
  }

  /* ---------- Header e menu mobile ---------- */
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 20);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  toggle.addEventListener("click", () => {
    const aberto = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", aberto);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Formulário -> WhatsApp ---------- */
  document.getElementById("formContato")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const msg =
      `Olá! Me chamo ${f.get("nome")}` +
      (f.get("cidade") ? `, de ${f.get("cidade")}` : "") +
      (f.get("perfil") ? ` (${f.get("perfil")})` : "") +
      `.\nTenho interesse em: ${f.get("servico")}.` +
      (f.get("mensagem") ? `\n\n${f.get("mensagem")}` : "");
    window.open(`https://wa.me/${tel}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  /* ---------- Revelar ao rolar ---------- */
  document
    .querySelectorAll(".section__head, .servico, .etapa, .sobre__foto, .sobre__texto, .contato__info, .form, .reveal-auto")
    .forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-visible");
        io.unobserve(en.target);
      }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
