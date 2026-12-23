/* =========================================================
   ARQUIVO DE CONFIGURAÇÃO E FUNCIONAMENTO DO SITE
   Você só precisa mexer nos blocos 1 a 11 (CONFIGURAÇÕES).
   NÃO mexa na parte "NÃO ALTERE DAQUI PARA BAIXO".
   Caminhos de imagem diferenciam MAIÚSCULA/minúscula.
   Use nomes simples e sem espaço: foto1.jpg, capa1.jpg
   ========================================================= */

// =========================================================
// 1) COLOQUE SEU NÚMERO DO WHATSAPP AQUI
// Formato: 55 + DDD + número, só números. Ex: 5511999999999
// =========================================================
const WHATSAPP = "5547992479380";

// =========================================================
// 2) DADOS DO PERFIL
// TROQUE A FOTO DE PERFIL AQUI: coloque o arquivo em img/perfil.jpg
// TROQUE A FOTO DE CAPA AQUI: coloque o arquivo em img/capa.jpg
// =========================================================
const PERFIL = {
  nome: "Fernanda",
  bio: "Conteúdos exclusivos, grupos VIP e chamadas privadas 💖",
  foto: "img/perfil.jpeg",
  capa: "img/capa.jpeg",
};

// =========================================================
// 3) CONFIGURAÇÃO DO PIX  –  ALTERE SEUS DADOS AQUI
// =========================================================
const configuracaoPix = {
  nomeRecebedor: "LAIS LAURA FONTOURA ISRAEL", // nome da conta (sem acentos)
  chavePix: "f7f134c0-041a-4088-af38-f0dfb0d1a471", // sua chave PIX
  cidade: "SAO PAULO", // cidade da conta, sem acentos, até 15 letras

  // "automatico" = o site gera um QR novo para CADA valor (precisa de internet). RECOMENDADO.
  // "imagem"     = usa sempre a imagem fixa abaixo (valor não vem preenchido).
  modoQr: "automatico",

  // Usada no modo "imagem" ou se o automático falhar.
  // Salve o QR recortado em: img/pix/qrcode.png
  qrCode: "img/pix/qrcode.png",

  // Opcional: copia e cola fixo. Deixe vazio ("") para gerar com o valor de cada produto.
  codigoPix: "",
};

// =========================================================
// 4) STATUS AO VIVO  (você controla manualmente)
// true = AO VIVO (luz piscando) | false = offline
// =========================================================
const AO_VIVO = true;
const TEXTO_AO_VIVO = "AO VIVO AGORA";
const TEXTO_OFFLINE = "Offline no momento";

// =========================================================
// 5) ALTERE O PREÇO AQUI – PACOTES
// destaque: true mostra a etiqueta "MAIS VENDIDO"
// =========================================================
const PACOTES = [
  {
    id: "pac1",
    nome: "Pacote Básico",
    preco: 20,
    itens: ["Fotos exclusivas", "Acesso por 7 dias"],
    destaque: false,
  },
  {
    id: "pac2",
    nome: "Pacote HOT VIP",
    preco: 35,
    itens: ["Fotos + vídeos", "Grupo VIP", "Acesso por 30 dias"],
    destaque: true,
  },
  {
    id: "pac3",
    nome: "Pacote Completo",
    preco: 50,
    itens: ["Tudo liberado", "Grupo VIP", "Conteúdo novo toda semana"],
    destaque: false,
  },
];

// =========================================================
// 6) ADICIONE FOTOS NOVAS AQUI (BLOQUEADAS, com blur e cadeado)
// Coloque o arquivo em img/fotos/
// =========================================================
const FOTOS = [
  {
    id: "foto1",
    nome: "Pacote de fotos 1",
    preco: 10,
    imagem: "img/foto1.jpeg",
    descricao: "10 fotos exclusivas",
  },
  {
    id: "foto2",
    nome: "Pacote de fotos 2",
    preco: 15,
    imagem: "img/foto1.jpeg",
    descricao: "15 fotos exclusivas",
  },
  {
    id: "foto3",
    nome: "Pacote de fotos 3",
    preco: 20,
    imagem: "img/fotos/foto3.jpg",
    descricao: "20 fotos exclusivas",
  },
  {
    id: "foto4",
    nome: "Pacote de fotos 4",
    preco: 25,
    imagem: "img/fotos/foto4.jpg",
    descricao: "25 fotos exclusivas",
  },
  // ADICIONE FOTOS NOVAS AQUI (lembre da vírgula na linha de cima)
];

// =========================================================
// 7) ADICIONE CAPAS DE VÍDEOS AQUI (com botão ▶ transparente)
// Use só uma FOTO de capa em img/capas/. Não coloque vídeo no site.
// Ao tocar no card, abre direto o PIX com QR Code.
// =========================================================
const VIDEOS = [
  {
    id: "vid1",
    nome: "Vídeo exclusivo 1",
    preco: 20,
    imagem: "img/foto2 (2).jpeg",
    descricao: "Vídeo completo",
  },
  {
    id: "vid2",
    nome: "Vídeo exclusivo 2",
    preco: 30,
    imagem: "img/foto2 (1).jpeg",
    descricao: "Vídeo completo",
  },
  {
    id: "vid3",
    nome: "Pacote de vídeos",
    preco: 45,
    imagem: "img/foto(2).jpeg",
    descricao: "3 vídeos",
  },
  {
    id: "vid4",
    nome: "Vídeo especial",
    preco: 35,
    imagem: "img/foto03.jpeg",
    descricao: "Oferta especial",
  },
  // ADICIONE CAPAS DE VÍDEOS AQUI
];

// =========================================================
// 8) ADICIONE IMAGENS DOS GRUPOS VIP AQUI (img/grupos/)
// =========================================================
const GRUPOS_VIP = [
  {
    id: "vip1",
    nome: "Grupo VIP",
    preco: 35,
    imagem: "img/grupos/vip1.jpg",
    descricao: "Conteúdo diário",
  },
  {
    id: "vip2",
    nome: "Grupo VIP Premium",
    preco: 50,
    imagem: "img/grupos/vip2.jpg",
    descricao: "Conteúdo + bastidores",
  },
  // ADICIONE GRUPOS VIP AQUI
];

// =========================================================
// 9) GRUPOS DE MENTORIA (img/grupos/)
// =========================================================
const MENTORIA = [
  {
    id: "men1",
    nome: "Grupo de mentoria",
    preco: 40,
    imagem: "img/video1.jpeg",
    descricao: "Orientação e dicas",
  },
  // ADICIONE GRUPOS DE MENTORIA AQUI
];

// =========================================================
// 10) CHAMADAS PRIVADAS – ALTERE O PREÇO AQUI
// =========================================================
const CHAMADAS = [
  {
    id: "cham1",
    nome: "Chamada 10 minutos",
    preco: 60,
    itens: ["Chamada de vídeo privada", "Horário combinado no WhatsApp"],
  },
  {
    id: "cham2",
    nome: "Chamada 20 minutos",
    preco: 100,
    itens: ["Chamada de vídeo privada", "Horário combinado no WhatsApp"],
    destaque: true,
  },
  {
    id: "cham3",
    nome: "Chamada 30 minutos",
    preco: 140,
    itens: ["Chamada de vídeo privada", "Horário combinado no WhatsApp"],
  },
];

// =========================================================
// 11) FOTOS GRÁTIS (SEM blur, SEM cadeado)
// Coloque os arquivos em img/gratis/
// onde: "topo" = faixa depois do perfil
//       "meio" = faixa entre fotos e vídeos
//       "fim"  = faixa antes das chamadas privadas
// ADICIONE FOTOS GRÁTIS NOVAS AQUI (copie uma linha e troque)
// Para REMOVER uma foto grátis, apague a linha dela.
// =========================================================
const FOTOS_GRATIS = [
  { nome: "Presente 1", imagem: "img/ggrc.jpeg", onde: "topo" },
  { nome: "Presente 2", imagem: "img/grc2.jpeg", onde: "topo" },
  { nome: "Presente 3", imagem: "img/gcr.jpeg", onde: "meio" },
  { nome: "Presente 4", imagem: "img/foto (1).jpeg", onde: "meio" },
  { nome: "Presente 5", imagem: "img/gratis/gratis5.jpg", onde: "fim" },
  { nome: "Presente 6", imagem: "img/gratis/gratis6.jpg", onde: "fim" },
  // ADICIONE FOTOS GRÁTIS AQUI
];

/* =========================================================
   >>> NÃO ALTERE DAQUI PARA BAIXO <<<
   ========================================================= */

const $ = (id) => document.getElementById(id);
let produtoAtual = null;

/* ---------- utilidades ---------- */
function moeda(v) {
  return "R$ " + Number(v).toFixed(2).replace(".", ",");
}
function link(msg) {
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
}
function toast(t) {
  const el = $("toast");
  el.textContent = t;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}
function semAcento(s) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();
}

/* ---------- PIX copia e cola (padrão BR Code do Banco Central) ---------- */
function campo(id, valor) {
  return id + String(valor.length).padStart(2, "0") + valor;
}
function crc16(str) {
  let crc = 0xffff;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}
function gerarPix(valor) {
  const c = configuracaoPix;
  const conta = campo("00", "br.gov.bcb.pix") + campo("01", c.chavePix);
  let p =
    campo("00", "01") +
    campo("01", "11") +
    campo("26", conta) +
    campo("52", "0000") +
    campo("53", "986") +
    campo("54", Number(valor).toFixed(2)) +
    campo("58", "BR") +
    campo("59", semAcento(c.nomeRecebedor).slice(0, 25)) +
    campo("60", semAcento(c.cidade).slice(0, 15)) +
    campo("62", campo("05", "***")) +
    "6304";
  return p + crc16(p);
}

/* ---------- abrir / fechar tela PIX ---------- */
function abrirContratacao(item, categoria) {
  produtoAtual = { nome: item.nome, preco: item.preco, categoria: categoria };
  const codigo = configuracaoPix.codigoPix || gerarPix(item.preco);

  $("pixProduto").textContent = item.nome + " (" + categoria + ")";
  $("pixValor").textContent = moeda(item.preco);
  $("pixChave").value = configuracaoPix.chavePix;
  $("pixCodigo").value = codigo;
  $("pixRecebedor").textContent = configuracaoPix.nomeRecebedor;

  const qr = $("pixQr");
  $("pixQrAviso").textContent = "";
  const imagemFixa = () => {
    qr.onerror = () => {
      $("pixQrAviso").textContent =
        "QR Code indisponível. Use o copia e cola abaixo.";
    };
    qr.src = configuracaoPix.qrCode;
  };
  if (configuracaoPix.modoQr === "automatico") {
    qr.onerror = imagemFixa;
    qr.src =
      "https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=0&data=" +
      encodeURIComponent(codigo);
  } else {
    imagemFixa();
  }

  $("pixModal").classList.add("open");
  $("pixModal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function fecharPix() {
  $("pixModal").classList.remove("open");
  $("pixModal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function copiar(texto, aviso) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(texto)
      .then(() => toast(aviso))
      .catch(() => copiarAntigo(texto, aviso));
  } else copiarAntigo(texto, aviso);
}
function copiarAntigo(texto, aviso) {
  const t = document.createElement("textarea");
  t.value = texto;
  document.body.appendChild(t);
  t.select();
  try {
    document.execCommand("copy");
    toast(aviso);
  } catch (e) {
    toast("Selecione e copie manualmente");
  }
  document.body.removeChild(t);
}

/* ---------- criação dos cartões ---------- */
// Cartão com BLUR + CADEADO
function cartaoCadeado(item, categoria, tipoEtiqueta) {
  const d = document.createElement("div");
  d.className = "lock-card";
  d.innerHTML =
    '<div class="lock-img">' +
    '<img src="' +
    item.imagem +
    '" alt="" loading="lazy" onerror="this.style.display=\'none\'">' +
    '<span class="lock-tipo">' +
    tipoEtiqueta +
    "<​/span>" +
    '<div class="lock-cover"><div class="lock-icon">🔒</div><div class="lock-label">BLOQUEADO</div></div>' +
    "<​/div>" +
    '<div class="lock-info">' +
    '<div class="lock-nome">' +
    item.nome +
    "<​/div>" +
    '<div class="lock-desc">' +
    (item.descricao || "") +
    "<​/div>" +
    '<div class="lock-preco">' +
    moeda(item.preco) +
    "<​/div>" +
    '<button class="btn btn-main">🔓 CONTRATAR</button>' +
    "<​/div>";
  d.querySelector("button").addEventListener("click", () =>
    abrirContratacao(item, categoria),
  );
  return d;
}

// Cartão de VÍDEO com botão PLAY transparente (clicou = abre PIX/QR Code)
function cartaoVideo(item, categoria) {
  const d = document.createElement("div");
  d.className = "lock-card video-card";
  d.innerHTML =
    '<div class="lock-img">' +
    '<img src="' +
    item.imagem +
    '" alt="" loading="lazy" onerror="this.style.display=\'none\'">' +
    '<span class="lock-tipo">VÍDEO</span>' +
    '<div class="play-cover"><div class="play-btn">▶</div></div>' +
    '<span class="play-mini-lock">🔒 PAGAR PARA ASSISTIR</span>' +
    "<​/div>" +
    '<div class="lock-info">' +
    '<div class="lock-nome">' +
    item.nome +
    "<​/div>" +
    '<div class="lock-desc">' +
    (item.descricao || "") +
    "<​/div>" +
    '<div class="lock-preco">' +
    moeda(item.preco) +
    "<​/div>" +
    '<button class="btn btn-main">▶ ASSISTIR</button>' +
    "<​/div>";
  // o card INTEIRO (imagem, play ou botão) abre o PIX
  d.addEventListener("click", () => abrirContratacao(item, categoria));
  return d;
}

// Cartão de foto GRÁTIS (sem blur, sem cadeado)
function cartaoGratis(item) {
  const d = document.createElement("div");
  d.className = "gratis-card";
  d.innerHTML =
    '<img src="' +
    item.imagem +
    '" alt="" loading="lazy" onerror="this.style.opacity=.2">' +
    '<span class="gratis-tag">🎁 GRÁTIS</span>' +
    '<div class="gratis-nome">' +
    item.nome +
    "<​/div>";
  return d;
}

function cartaoPreco(item, categoria) {
  const d = document.createElement("div");
  d.className = "card" + (item.destaque ? " destaque" : "");
  d.innerHTML =
    (item.destaque ? '<span class="tag">MAIS VENDIDO</span>' : "") +
    "<​h3>" +
    item.nome +
    '</h3><div class="preco">' +
    moeda(item.preco) +
    "<​/div>" +
    "<​ul>" +
    item.itens.map((i) => "<li>✔ " + i + "<​/li>").join("") +
    "<​/ul>" +
    '<button class="btn btn-main">CONTRATAR</button>';
  d.querySelector("button").addEventListener("click", () =>
    abrirContratacao(item, categoria),
  );
  return d;
}
function preencher(idLista, itens, fn) {
  const box = $(idLista);
  box.innerHTML = "";
  itens.forEach((i) => box.appendChild(fn(i)));
}
function preencherGratis(idLista, onde) {
  const lista = FOTOS_GRATIS.filter((f) => f.onde === onde);
  const box = $(idLista);
  box.innerHTML = "";
  lista.forEach((f) => box.appendChild(cartaoGratis(f)));
  // se não tiver foto grátis nessa faixa, esconde a faixa inteira
  box.parentElement.style.display = lista.length ? "" : "none";
}

/* ---------- inicialização ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // idade
  if (localStorage.getItem("maior18") === "sim")
    $("ageGate").classList.add("hide");
  $("ageYes").addEventListener("click", () => {
    localStorage.setItem("maior18", "sim");
    $("ageGate").classList.add("hide");
  });
  $("ageNo").addEventListener("click", () => {
    window.location.href = "https://www.google.com";
  });

  // perfil
  $("fotoPerfil").src = PERFIL.foto;
  $("fotoPerfil").onerror = function () {
    this.style.background = "linear-gradient(135deg,#ff4fa3,#7b3fe4)";
    this.removeAttribute("src");
  };
  $("nomePerfil").textContent = PERFIL.nome;
  $("nomeRodape").textContent = PERFIL.nome;
  $("bioPerfil").textContent = PERFIL.bio;
  $("ano").textContent = new Date().getFullYear();
  const img = new Image();
  img.onload = () => {
    $("hero").style.backgroundImage = "url('" + PERFIL.capa + "')";
  };
  img.src = PERFIL.capa;

  // ao vivo
  const live = $("statusLive");
  live.className = "live-badge" + (AO_VIVO ? " on" : "");
  live.innerHTML =
    '<span class="dot"></span>' + (AO_VIVO ? TEXTO_AO_VIVO : TEXTO_OFFLINE);
  if (AO_VIVO) {
    live.style.cursor = "pointer";
    live.onclick = () =>
      window.open(link("Olá! Quero entrar na live agora 💖"), "_blank");
  }

  // listas
  preencher("listaPacotes", PACOTES, (p) => cartaoPreco(p, "Pacote"));
  preencher("listaFotos", FOTOS, (f) =>
    cartaoCadeado(f, "Pacote de fotos", "FOTOS"),
  );
  preencher("listaVideos", VIDEOS, (v) => cartaoVideo(v, "Pacote de vídeos"));
  preencher("listaGrupos", GRUPOS_VIP, (g) =>
    cartaoCadeado(g, "Grupo VIP", "GRUPO VIP"),
  );
  preencher("listaMentoria", MENTORIA, (m) =>
    cartaoCadeado(m, "Grupo de mentoria", "MENTORIA"),
  );
  preencher("listaChamadas", CHAMADAS, (c) =>
    cartaoPreco(c, "Chamada privada"),
  );

  // fotos grátis (3 faixas)
  preencherGratis("listaGratisTopo", "topo");
  preencherGratis("listaGratisMeio", "meio");
  preencherGratis("listaGratisFim", "fim");

  // WhatsApp flutuante
  const z = $("btnZapFlutuante");
  z.href = link("Olá! Vim pelo site e quero mais informações 💖");

  // modal PIX
  $("pixFechar").addEventListener("click", fecharPix);
  $("pixModal").addEventListener("click", (e) => {
    if (e.target.id === "pixModal") fecharPix();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharPix();
  });
  $("btnCopiarChave").addEventListener("click", () =>
    copiar($("pixChave").value, "Chave PIX copiada!"),
  );
  $("btnCopiarCodigo").addEventListener("click", () =>
    copiar($("pixCodigo").value, "Código PIX copiado!"),
  );
  $("btnJaPaguei").addEventListener("click", () => {
    if (!produtoAtual) return;
    const msg =
      "Olá! Acabei de pagar via PIX.\n" +
      "Produto: " +
      produtoAtual.nome +
      " (" +
      produtoAtual.categoria +
      ")\n" +
      "Valor: " +
      moeda(produtoAtual.preco) +
      "\n" +
      "Segue o comprovante em anexo.";
    window.open(link(msg), "_blank");
  });
});
