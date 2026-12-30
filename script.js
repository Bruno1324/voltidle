/**
 * CONFIGURAÇÃO RÁPIDA DE LINKS DA SUA LANDING PAGE
 * Quando hospedar o site, basta colocar aqui o link do seu VoltIdle-Setup-1.3.0.exe
 * e o link do seu WhatsApp / Discord / Kiwify para o Pix de R$ 5,00!
 */
const SITE_CONFIG = {
  downloadInstallerUrl: 'https://github.com/Bruno1324/voltidle/releases/latest/download/VoltIdle-Setup.exe',
  buyLicenseUrl: 'https://discord.gg/hQgp8JrQTw'
};

// Conecta os botões de download e compra
['navDownloadBtn', 'heroDownloadBtn', 'downloadFreeBtn'].forEach((id) => {
  const el = document.getElementById(id);
  if (el && SITE_CONFIG.downloadInstallerUrl) {
    el.setAttribute('href', SITE_CONFIG.downloadInstallerUrl);
  }
});

const buyBtn = document.getElementById('buyProBtn');
if (buyBtn && SITE_CONFIG.buyLicenseUrl) {
  buyBtn.setAttribute('href', SITE_CONFIG.buyLicenseUrl);
  buyBtn.setAttribute('target', '_blank');
  buyBtn.setAttribute('rel', 'noopener noreferrer');
}

// 1. SIMULADOR INTERATIVO DE CONSUMO (HERO MOCKUP)
const SIM_MODES = {
  eco: {
    ramTop: '790 MB',
    gpuTop: '0%',
    gpuTopColor: '#34d399',
    slot1Badge: '🌱 Eco Ativo',
    slot1Class: 'slot-status eco',
    slot1Desc: 'GPU pausada • WebSocket conectado • Auto-Farm rodando liso em 2º plano.',
    slot1Lock: '🔒 SSID Criptografado no Windows',
    slot2Badge: '🌱 Eco Ativo',
    slot2Class: 'slot-status eco',
    slot2Desc: '0% de placa de vídeo • Pronta para ir pro 2º Monitor ou Mini-PiP com 1 clique.',
    ramText: '790 MB (-70% de economia vs navegador)',
    ramColor: '#34d399',
    ramWidth: '28%',
    ramBg: 'linear-gradient(90deg, #3b82f6, #10b981)',
    gpuText: '0% GPU (Renderização Suspensa • Farm Ativo)',
    gpuColor: '#34d399',
    gpuWidth: '2%',
    gpuBg: '#10b981'
  },
  normal: {
    ramTop: '1.180 MB',
    gpuTop: '14%',
    gpuTopColor: '#38bdf8',
    slot1Badge: '⚡ 30 FPS',
    slot1Class: 'slot-status',
    slot1Desc: 'Visível em 1x2 Lado a Lado com limitador inteligente de 30 FPS.',
    slot1Lock: '🔒 SSID Criptografado no Windows',
    slot2Badge: '⚡ 30 FPS',
    slot2Class: 'slot-status',
    slot2Desc: 'Partição 100% isolada sem peso de extensões ou abas extras.',
    ramText: '1.180 MB (-56% mais leve que navegador comum)',
    ramColor: '#60a5fa',
    ramWidth: '43%',
    ramBg: 'linear-gradient(90deg, #2563eb, #06b6d4)',
    gpuText: '14% GPU (Metade da carga de 60 FPS)',
    gpuColor: '#38bdf8',
    gpuWidth: '24%',
    gpuBg: '#06b6d4'
  },
  browser: {
    ramTop: '2.680 MB',
    gpuTop: '48%',
    gpuTopColor: '#f87171',
    slot1Badge: '🔥 60+ FPS',
    slot1Class: 'slot-status heavy',
    slot1Desc: 'Aba normal carregando dezenas de processos, histórico e extensões.',
    slot1Lock: '⚠️ Alto consumo contínuo de RAM',
    slot2Badge: '🕵️ Anônima',
    slot2Class: 'slot-status heavy',
    slot2Desc: 'Guia anônima perde o login toda vez que fecha e gasta GPU dobrada.',
    ramText: '2.680 MB (Acumula vazamento após horas)',
    ramColor: '#f87171',
    ramWidth: '92%',
    ramBg: 'linear-gradient(90deg, #f59e0b, #ef4444)',
    gpuText: '48% GPU (Esquentando o PC e tirando FPS de outros jogos)',
    gpuColor: '#f87171',
    gpuWidth: '78%',
    gpuBg: '#ef4444'
  }
};

document.querySelectorAll('.sim-btn[data-sim]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-sim');
    const cfg = SIM_MODES[key];
    if (!cfg) return;

    document.querySelectorAll('.sim-btn[data-sim]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    document.getElementById('simRamTop').textContent = cfg.ramTop;
    const gpuTopEl = document.getElementById('simGpuTop');
    gpuTopEl.textContent = cfg.gpuTop;
    gpuTopEl.style.color = cfg.gpuTopColor;

    const s1b = document.getElementById('simSlot1Badge');
    s1b.textContent = cfg.slot1Badge;
    s1b.className = cfg.slot1Class;
    document.getElementById('simSlot1Desc').textContent = cfg.slot1Desc;
    document.getElementById('simSlot1Lock').textContent = cfg.slot1Lock;

    const s2b = document.getElementById('simSlot2Badge');
    s2b.textContent = cfg.slot2Badge;
    s2b.className = cfg.slot2Class;
    document.getElementById('simSlot2Desc').textContent = cfg.slot2Desc;

    const ramTextEl = document.getElementById('simRamText');
    ramTextEl.textContent = cfg.ramText;
    ramTextEl.style.color = cfg.ramColor;
    const ramBar = document.getElementById('simRamBar');
    ramBar.style.width = cfg.ramWidth;
    ramBar.style.background = cfg.ramBg;

    const gpuTextEl = document.getElementById('simGpuText');
    gpuTextEl.textContent = cfg.gpuText;
    gpuTextEl.style.color = cfg.gpuColor;
    const gpuBar = document.getElementById('simGpuBar');
    gpuBar.style.width = cfg.gpuWidth;
    gpuBar.style.background = cfg.gpuBg;
  });
});

// 2. CALCULADORA DE VALOR DOS R$ 5 EM 30 DIAS
const rangeEl = document.getElementById('calcHoursRange');
function updateValueCalculator() {
  if (!rangeEl) return;
  const hoursPerDay = Number(rangeEl.value) || 10;
  const monthHours = hoursPerDay * 30;
  const costPerHour = 5 / monthHours;

  document.getElementById('calcHoursLabel').textContent = `${hoursPerDay} horas / dia`;
  document.getElementById('calcTotalMonthHours').textContent = `${monthHours}h`;
  document.getElementById('calcCostPerHour').textContent =
    'R$ ' + costPerHour.toFixed(3).replace('.', ',');

  // Estimativa conservadora de economia elétrica poupando ~45W de GPU/CPU em Modo Eco (tarifa média ~R$ 0,85/kWh)
  const kwhLow = (0.035 * monthHours * 0.85).toFixed(0);
  const kwhHigh = (0.055 * monthHours * 0.85).toFixed(0);
  document.getElementById('calcPowerSaved').textContent = `~R$ ${Math.max(2, kwhLow)} a R$ ${Math.max(4, kwhHigh)}`;

  const savedHours = Math.max(3, Math.round(hoursPerDay * 0.55));
  document.getElementById('calcTimeSaved').textContent = `+${savedHours} horas`;
}

if (rangeEl) {
  rangeEl.addEventListener('input', updateValueCalculator);
  updateValueCalculator();
}

// 3. ALTERNADOR DE PRINTS REAIS (MODO ECO 1.9% CPU vs ARENA 1x2)
const REAL_SHOTS = {
  eco: {
    src: 'assets/real-eco.jpg',
    alt: 'Print real do VoltIdle v1.3.5 rodando 2 contas em Modo Eco a 1,9% de CPU',
    caption:
      '<span>🌱 <strong>CPU Total:</strong> <strong style="color:#34d399;">1,9%</strong> (0,3% + 0,7% por conta!)</span>' +
      '<span>❄️ <strong>GPU:</strong> <strong style="color:#34d399;">0% (Renderização Pausada)</strong></span>' +
      '<span>⚡ <strong>WebSockets e Farm:</strong> 100% ativos em segundo plano</span>'
  },
  arena: {
    src: 'assets/real-arena.jpg',
    alt: 'Print real do VoltIdle v1.3.5 rodando 2 contas lado a lado a 30 FPS',
    caption:
      '<span>⚡ <strong>Modo Arena 1x2:</strong> 2 contas visíveis simultaneamente a 30 FPS</span>' +
      '<span>📊 <strong>Consumo real:</strong> 4% e 3,7% de CPU por conta (18,6% total)</span>' +
      '<span>📌 <strong>Pronto para 2º Monitor ou Mini-PiP</strong> com 1 clique</span>'
  }
};

document.querySelectorAll('.showcase-tab[data-shot]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-shot');
    const item = REAL_SHOTS[key];
    if (!item) return;
    document.querySelectorAll('.showcase-tab[data-shot]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const img = document.getElementById('realShowcaseImg');
    const cap = document.getElementById('realShowcaseCaption');
    if (img) {
      img.src = item.src;
      img.alt = item.alt;
    }
    if (cap) cap.innerHTML = item.caption;
  });
});
