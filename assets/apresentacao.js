// Controle da apresentacao: todos os slides ficam no mesmo arquivo.
// Teclas: setas/espaco avancam e voltam, Home/End, F (tela cheia), N (notas), G (indice).
(function () {
  const quadro = document.getElementById("quadro");
  const slides = Array.from(quadro.querySelectorAll(".slide"));
  const notas = document.getElementById("notas");
  const indice = document.getElementById("indice");
  const equipe = window.EQUIPE || [];
  let atual = 0;
  let passo = 0;

  document.querySelectorAll("[data-nome]").forEach((el) => {
    el.textContent = equipe[el.dataset.nome - 1] || "";
  });

  // entrada escalonada dos blocos e varredura das linhas destacadas
  slides.forEach((s) => {
    let d = 0;
    s.querySelectorAll(".duas > *, .pontos li, .grade3 > div, .grade2 > div, .faixa, .fim, .barra, .destaque, .capa .nomes, .capa .sub").forEach((e) => {
      if (e.hasAttribute("data-passo")) return;
      e.classList.add("entra");
      e.style.setProperty("--d", d++);
    });
    s.querySelectorAll("pre .m").forEach((m, i) => m.style.setProperty("--i", i));
  });

  document.querySelectorAll(".sim").forEach((e) => (e._sim = new window.Simulador(e)));

  // cabecalho e rodape iguais em todos os slides (menos na capa)
  slides.forEach((s, i) => {
    if (i === 0) return;
    const parte = Number(s.dataset.parte);
    const quem = parte ? equipe[parte - 1] : equipe.join(" e ");
    s.insertAdjacentHTML("afterbegin",
      `<div class="topo"><span class="luzes"><i></i><i></i><i></i></span><span>OSTEP · Capítulo 31 · Semáforos</span><span class="quem">${quem}</span></div>`);
    const trilho = slides.map((_, j) => `<i class="${j <= i ? "feito" : ""}${j === i ? " atual" : ""}"></i>`).join("");
    s.insertAdjacentHTML("beforeend",
      `<div class="rodape"><div class="trilho">${trilho}</div><span>${i + 1} / ${slides.length}</span></div>`);
  });

  const totalPassos = (s) =>
    Math.max(Number(s.dataset.passos || 0),
      ...Array.from(s.querySelectorAll("[data-passo]"), (e) => Number(e.dataset.passo)),
      ...Array.from(s.querySelectorAll("pre[data-foco]"), (p) => p.dataset.foco.split("|").length));

  function mostrar(i, p) {
    atual = Math.max(0, Math.min(slides.length - 1, i));
    const s = slides[atual];
    passo = Math.max(0, Math.min(totalPassos(s), p));
    slides.forEach((x) => x.classList.toggle("ativo", x === s));
    s.dataset.atual = passo;
    s.querySelectorAll("[data-passo]").forEach((e) => e.classList.toggle("visivel", Number(e.dataset.passo) <= passo));
    // foco no codigo: a cada passo, so as linhas do trecho em discussao ficam acesas
    s.querySelectorAll("pre[data-foco]").forEach((pre) => {
      const spec = pre.dataset.foco.split("|")[passo - 1];
      pre.classList.toggle("focado", Boolean(spec));
      pre.querySelectorAll(".l").forEach((l, i) => {
        const aceso = !spec || spec.split(",").some((r) => { const [a, b] = r.split("-").map(Number); return i + 1 >= a && i + 1 <= (b || a); });
        l.classList.toggle("apagado", !aceso);
      });
    });
    s.querySelectorAll(".sim").forEach((e) => e._sim && e._sim.passo(passo));
    s.querySelectorAll(".contador").forEach((c) => {
      const v = c.dataset.valores.split(",")[Math.min(passo, c.dataset.valores.split(",").length - 1)];
      const b = c.querySelector("b");
      b.textContent = v;
      c.classList.toggle("neg", Number(v) < 0);
      b.classList.remove("pulo"); void b.offsetWidth; b.classList.add("pulo");
    });
    notas.textContent = s.querySelector("template.fala")?.content.textContent || "";
    indice.querySelectorAll("button").forEach((b, j) => b.classList.toggle("aqui", j === atual));
    history.replaceState(null, "", "#" + (atual + 1));
  }

  function avancar() {
    if (passo < totalPassos(slides[atual])) mostrar(atual, passo + 1);
    else if (atual < slides.length - 1) mostrar(atual + 1, 0);
  }

  function voltar() {
    if (passo > 0) mostrar(atual, passo - 1);
    else if (atual > 0) mostrar(atual - 1, Infinity);
  }

  slides.forEach((s, i) => {
    const b = document.createElement("button");
    b.textContent = `${i + 1}. ${s.dataset.titulo}`;
    b.addEventListener("click", () => { indice.classList.remove("aberto"); mostrar(i, 0); });
    indice.appendChild(b);
  });

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (e.target.closest && e.target.closest("button") && [" ", "enter"].includes(k)) return;
    if (["arrowright", " ", "pagedown", "enter"].includes(k)) { e.preventDefault(); avancar(); }
    else if (["arrowleft", "backspace", "pageup"].includes(k)) { e.preventDefault(); voltar(); }
    else if (k === "home") mostrar(0, 0);
    else if (k === "end") mostrar(slides.length - 1, 0);
    else if (k === "n") notas.classList.toggle("aberto");
    else if (k === "g") indice.classList.toggle("aberto");
    else if (k === "escape") { notas.classList.remove("aberto"); indice.classList.remove("aberto"); }
    else if (k === "f") {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
    }
  });

  quadro.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    const r = quadro.getBoundingClientRect();
    if (e.clientX - r.left < r.width * 0.25) voltar();
    else avancar();
  });

  function ajustar() {
    quadro.style.setProperty("--escala", Math.min(innerWidth / 1280, innerHeight / 720));
  }
  addEventListener("resize", ajustar);
  addEventListener("hashchange", () => {
    const n = (parseInt(location.hash.slice(1), 10) || 1) - 1;
    if (n !== atual) mostrar(n, 0);
  });
  ajustar();
  mostrar((parseInt(location.hash.slice(1), 10) || 1) - 1, 0);
})();
