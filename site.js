const D = window.DADOS;
const $ = s => document.querySelector(s);
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

document.querySelectorAll("[data-campo]").forEach(e => e.textContent = D[e.dataset.campo]);
$("[data-foto]").src = D.foto;
$("#ano").textContent = new Date().getFullYear();
$("#l-email").href = "mailto:" + D.email;
$("#l-linkedin").href = D.linkedin;
$("#copiar").onclick = async e => {
  try { await navigator.clipboard.writeText(D.email); e.target.textContent = "E-mail copiado"; }
  catch { e.target.textContent = "Copie o endereço abaixo"; }
};

D.sobre.forEach(t => $("#texto-sobre").append(el("p", "", t)));
D.formacao.forEach(f => { const li = el("li"); li.append(el("strong", "", f.curso), el("small", "", f.status)); $("#formacao").append(li); });
D.qualidades.forEach(q => $("#qualidades").append(el("span", "", q)));
D.experiencia.forEach(x => {
  const a = el("article", "painel card"), ul = el("ul");
  x.itens.forEach(i => ul.append(el("li", "", i)));
  a.append(el("h3", "", x.area), ul); $("#lista-exp").append(a);
});
D.ferramentas.forEach(g => {
  const a = el("article", "painel card");
  a.append(el("h4", "", g.grupo));
  g.itens.forEach(i => { const d = el("div", "ferr"); d.style.width = "100%"; d.append(el("span", "", i.nome)); if (i.nivel) d.append(el("em", "", i.nivel)); a.append(d); });
  $("#lista-ferramentas").append(a);
});

function mostrarProjetos(filtro) {
  const box = $("#lista-projetos"); box.textContent = "";
  D.projetos.filter(p => filtro === "todos" || p.tipo === filtro).forEach(p => {
    const a = el("article", "painel card"), chips = el("div", "chips");
    p.tags.forEach(t => chips.append(el("span", "", t)));
    a.append(el("span", "selo " + p.tipo, p.tipo === "real" ? "Projeto real" : "Estudo demonstrativo"), el("h3", "", p.titulo), el("p", "", p.resumo), chips);
    if (p.link) { const l = el("a", "btn", "Ver projeto"); l.href = p.link; if (!p.link.startsWith("#")) { l.target = "_blank"; l.rel = "noopener"; } a.append(l); }
    box.append(a);
  });
}
mostrarProjetos("todos");
$("#filtro").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  [...e.currentTarget.children].forEach(x => x.setAttribute("aria-pressed", x === b));
  mostrarProjetos(b.dataset.f);
};

/* Projeto 01: prévia com números FICTÍCIOS */
const MESES = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
const QTD = [6,4,9,7,8,5,11,6,10,8,7,9];
const real = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
MESES.forEach((m, i) => $("#corte").add(new Option(m, i)));
$("#corte").value = 5;
function painel() {
  const custo = Math.max(0, +$("#custo").value || 0), corte = +$("#corte").value;
  const soma = a => a.reduce((s, n) => s + n, 0);
  const total = soma(QTD), conf = soma(QTD.slice(0, corte + 1));
  $("#kpis").textContent = "";
  [[total, "aniversariantes no ano"], [real(total * custo), "custo anual previsto"], [real(conf * custo), "valor confirmado"], [real((total - conf) * custo), "valor projetado"]]
    .forEach(([v, t]) => { const a = el("article", "painel"); a.append(el("strong", "", v), el("span", "", t)); $("#kpis").append(a); });
  const max = Math.max(...QTD);
  $("#graf-meses").innerHTML = '<svg viewBox="0 0 360 190" role="group" aria-label="Aniversariantes por mês, dados fictícios">' + QTD.map((q, i) => {
    const h = q / max * 140, x = i * 30 + 4, y = 165 - h, ok = i <= corte;
    return `<g class="barra" tabindex="0" data-i="${i}" role="button" aria-label="${MESES[i]}: ${q}"><rect x="${x}" y="${y}" width="22" height="${h}" rx="5" ${ok ? 'fill="#8b3dff"' : 'fill="#2ee9f522" stroke="#2ee9f5" stroke-dasharray="4 3"'}/><text x="${x+11}" y="${y-5}" text-anchor="middle" font-size="11">${q}</text><text x="${x+11}" y="182" text-anchor="middle" font-size="10">${MESES[i]}</text></g>`;
  }).join("") + "</svg>";
  document.querySelectorAll(".barra").forEach(g => g.onclick = g.onkeydown = e => {
    if (e.key && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    const i = +g.dataset.i;
    $("#detalhe").textContent = `${MESES[i]}: ${QTD[i]} aniversariantes · ${real(QTD[i] * custo)} · ${i <= corte ? "confirmado" : "projetado"}`;
  });
}
$("#custo").oninput = painel; $("#corte").onchange = painel; painel();

/* Projeto 02: indicadores com valores FICTÍCIOS */
const KPI = [
  ["Turnover","Mede a rotatividade de pessoas em um período.","((admissões + desligamentos) ÷ 2) ÷ total de colaboradores × 100","3,2%",[5,4.4,4.8,3.9,3.5,3.2]],
  ["Absenteísmo","Acompanha ausências em relação às horas previstas.","horas de ausência ÷ horas previstas × 100","2,8%",[3.6,3.1,3.4,3,2.9,2.8]],
  ["Recrutamento","Observa o funil da seleção, da inscrição à contratação.","contratados ÷ candidatos inscritos × 100","4%",[2,3,2.5,3.5,3,4]],
  ["Tempo de contratação","Dias entre a abertura da vaga e o aceite.","soma dos dias até o aceite ÷ vagas preenchidas","27 dias",[38,35,33,30,31,27]],
  ["Treinamentos","Participação nas capacitações planejadas.","participantes presentes ÷ convocados × 100","86%",[70,74,72,80,83,86]],
  ["Desempenho","Alcance das metas definidas com cada equipe.","metas atingidas ÷ metas definidas × 100","78%",[65,68,72,70,75,78]],
  ["Engajamento","Percepção das pessoas em pesquisas internas.","respostas favoráveis ÷ total de respostas × 100","74%",[62,66,65,70,72,74]]
];
const linha = v => {
  const max = Math.max(...v), min = Math.min(...v);
  const p = v.map((n, i) => `${10 + i * 56},${90 - (n - min) / (max - min || 1) * 70}`);
  return `<svg viewBox="0 0 300 115" aria-hidden="true"><polygon points="10,100 ${p.join(" ")} 290,100" fill="#8b3dff44"/><polyline points="${p.join(" ")}" fill="none" stroke="#2ee9f5" stroke-width="3" stroke-linejoin="round"/>${p.map(c => `<circle cx="${c.split(",")[0]}" cy="${c.split(",")[1]}" r="4" fill="#cbb5ff"/>`).join("")}${v.map((_, i) => `<text x="${10 + i * 56}" y="113" text-anchor="middle" font-size="9">P${i+1}</text>`).join("")}</svg>`;
};
function indicador(i) {
  const [n, d, f, v, s] = KPI[i];
  $("#kpi-nome").textContent = n; $("#kpi-desc").textContent = d; $("#kpi-formula").textContent = "Cálculo: " + f;
  $("#kpi-valor").textContent = v; $("#kpi-graf").innerHTML = linha(s);
  [...$("#abas-rh").children].forEach((b, j) => b.setAttribute("aria-pressed", i === j));
}
KPI.forEach((k, i) => { const b = el("button", "", k[0]); b.onclick = () => indicador(i); $("#abas-rh").append(b); });
indicador(0);
$("#m1").innerHTML = linha([2,4,3,5,4,6]); $("#m2").innerHTML = linha([3,3,5,4,6,7]); $("#m3").innerHTML = linha([4,3,4,6,5,7]);

/* menu no celular e animação de entrada */
const botao = $(".abrir"), menu = $("#menu");
const fechar = () => { menu.classList.remove("aberto"); botao.setAttribute("aria-expanded", false); };
botao.onclick = () => botao.setAttribute("aria-expanded", menu.classList.toggle("aberto"));
menu.onclick = e => { if (e.target.tagName === "A") fechar(); };
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); } }), { threshold: 0.05 });
  document.querySelectorAll("h2, .painel, .processo").forEach(e => { e.classList.add("surge"); obs.observe(e); });
}
