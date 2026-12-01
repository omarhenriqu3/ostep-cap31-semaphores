// Simulador animado de semaforo: valor, fila de espera e regiao protegida.
// Modo "dijkstra": valor negativo conta quem espera. Modo "zem": valor nunca fica negativo (mutex + variavel de condicao).
(function () {
  const COR = { A: "#2d5f9a", B: "#b97700", C: "#1d7a4c" };
  const POS = {
    livre: (i) => ({ x: 63, y: 20 + i * 106 }),
    dentro: (k) => ({ x: 270 + k * 110, y: 232 }),
    dormindo: (k) => ({ x: 656 + k * 126, y: 56 }),
  };

  class Sim {
    constructor(el) {
      this.el = el;
      const cfg = JSON.parse(el.dataset.config);
      this.modo = cfg.modo;
      this.nomes = cfg.threads;
      this.cen = cfg.cenarios;
      this.i = 0;
      this.p = 0;
      el.innerHTML = `
        <div class="sim-cena">
          <div class="zona z-livre"><span>threads</span></div>
          <div class="zona z-dial"><span>semáforo</span><div class="dial"><b></b><small></small></div></div>
          <div class="zona z-regiao"><span>passaram do wait (usando o recurso)</span></div>
          <div class="zona z-fila"><span>${this.modo === "zem" ? "dormindo na variável de condição" : "fila de espera (dormindo)"}</span></div>
          <div class="zona z-log"><span>eventos</span><pre></pre></div>
          ${this.nomes.map((n) => `<div class="th" data-t="${n}" style="--cor:${COR[n]}"><b>${n}</b><small></small></div>`).join("")}
        </div>
        <div class="sim-narra"></div>
        <div class="sim-ctl">
          <div class="grupo cenas">${this.cen.map((c, k) => `<button data-c="${k}">${c.nome}</button>`).join("")}</div>
          <div class="grupo acoes">${this.nomes.map((n) => `<button data-t="${n}" data-op="wait" style="--cor:${COR[n]}">${n}: wait()</button><button data-t="${n}" data-op="post" style="--cor:${COR[n]}">${n}: post()</button>`).join("")}</div>
          <div class="grupo"><button data-reset>reiniciar</button></div>
        </div>`;
      this.cards = {};
      el.querySelectorAll(".th").forEach((c) => (this.cards[c.dataset.t] = c));
      el.querySelector(".sim-ctl").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        e.stopPropagation();
        b.blur();
        if (b.dataset.c !== undefined) { this.i = Number(b.dataset.c); this.passo(this.p); }
        else if (b.hasAttribute("data-reset")) this.passo(this.p);
        else { this.apply(b.dataset.t, b.dataset.op); this.narra = "<code>" + this.log[this.log.length - 1] + "</code>"; this.render(); }
      });
      this.passo(0);
    }

    reset() {
      const c = this.cen[this.i];
      this.valor = c.inicial;
      this.est = {};
      this.nomes.forEach((n) => (this.est[n] = "livre"));
      this.dentro = [];
      this.fila = [];
      this.log = [];
    }

    entrar(t) { this.est[t] = "ddentro".slice(1); this.dentro.push(t); }

    apply(t, op) {
      if (this.est[t] === "dormindo") return;
      const antes = this.valor;
      if (op === "wait") {
        if (this.modo === "zem") {
          if (this.valor <= 0) { this.est[t] = "dormindo"; this.fila.push(t); this.log.push(`${t}: wait() valor ${this.valor}: while segue, cond_wait dorme`); }
          else { this.valor--; this.entrar(t); this.log.push(`${t}: wait() valor ${antes} → ${this.valor}: entra`); }
        } else {
          this.valor--;
          if (this.valor < 0) { this.est[t] = "dormindo"; this.fila.push(t); this.log.push(`${t}: wait() valor ${antes} → ${this.valor}: dorme`); }
          else { this.entrar(t); this.log.push(`${t}: wait() valor ${antes} → ${this.valor}: entra`); }
        }
      } else {
        this.valor++;
        const k = this.dentro.indexOf(t);
        if (k >= 0) this.dentro.splice(k, 1);
        this.est[t] = "livre";
        let msg = `${t}: post() valor ${antes} → ${this.valor}`;
        if (this.fila.length) {
          const w = this.fila.shift();
          if (this.modo === "zem") { this.valor--; msg += `; signal acorda ${w}, que revê o while e faz valor-- → ${this.valor}`; }
          else msg += `; acorda ${w}`;
          this.entrar(w);
        }
        this.log.push(msg);
      }
    }

    passo(p) {
      this.p = p;
      this.reset();
      const c = this.cen[this.i];
      const n = Math.min(p, c.passos.length);
      for (let k = 0; k < n; k++) if (c.passos[k].t) this.apply(c.passos[k].t, c.passos[k].op);
      this.narra = n === 0 ? c.intro : c.passos[n - 1].texto;
      this.render();
    }

    render() {
      const c = this.cen[this.i];
      const dial = this.el.querySelector(".dial");
      dial.querySelector("b").textContent = this.valor;
      dial.classList.toggle("neg", this.valor < 0);
      dial.classList.remove("bate"); void dial.offsetWidth; dial.classList.add("bate");
      dial.querySelector("small").textContent = this.modo === "zem"
        ? `${this.fila.length} dormindo na condição`
        : this.valor < 0 ? `${-this.valor} thread(s) esperando` : "ninguém esperando";
      this.nomes.forEach((n, idx) => {
        const card = this.cards[n];
        const s = this.est[n];
        const pos = s === "livre" ? POS.livre(idx) : s === "dentro" ? POS.dentro(this.dentro.indexOf(n)) : POS.dormindo(this.fila.indexOf(n));
        card.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
        card.dataset.estado = s;
        card.querySelector("small").textContent = (c.labels && c.labels[n] ? c.labels[n] + " · " : "") + (s === "dormindo" ? "dormindo" : s === "dentro" ? "usando" : "livre");
      });
      this.el.querySelectorAll(".acoes button").forEach((b) => (b.disabled = this.est[b.dataset.t] === "dormindo"));
      this.el.querySelectorAll(".cenas button").forEach((b, k) => b.classList.toggle("on", k === this.i));
      this.el.querySelector(".z-log pre").textContent = this.log.slice(-4).join("\n");
      this.el.querySelector(".sim-narra").innerHTML = this.narra;
    }
  }
  window.Simulador = Sim;
})();
