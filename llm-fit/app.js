// 2 - 8 Bit UD-IQ, IQ, and Standard Q database (bpw = effective bits per weight)
const QUANT_DB = [
  // 2-Bit
  {
    name: "UD-IQ2_XXS",
    bit: 2,
    family: "UD-IQ",
    bpw: 2.35,
    quality: 22,
    desc: "Unsloth Dynamic 2-Bit; smallest footprint while preserving router and attention precision.",
  },
  {
    name: "UD-IQ2_M",
    bit: 2,
    family: "UD-IQ",
    bpw: 2.75,
    quality: 32,
    desc: "Unsloth Dynamic 2-Bit Medium; ideal for fitting large MoE models into tight RAM.",
  },
  {
    name: "IQ2_XXS",
    bit: 2,
    family: "IQ",
    bpw: 2.2,
    quality: 18,
    desc: "Ultra-compressed 2-Bit Importance Matrix.",
  },
  {
    name: "IQ2_XS",
    bit: 2,
    family: "IQ",
    bpw: 2.45,
    quality: 24,
    desc: "Balanced 2-Bit Importance Matrix.",
  },
  {
    name: "IQ2_M",
    bit: 2,
    family: "IQ",
    bpw: 2.7,
    quality: 30,
    desc: "Highest quality standard 2-Bit I-Matrix variant.",
  },
  {
    name: "Q2_K",
    bit: 2,
    family: "Q",
    bpw: 2.65,
    quality: 25,
    desc: "Standard 2-Bit K-Quant.",
  },

  // 3-Bit
  {
    name: "UD-IQ3_XXS",
    bit: 3,
    family: "UD-IQ",
    bpw: 3.15,
    quality: 44,
    desc: "Unsloth Dynamic 3-Bit; significantly stronger reasoning than 2-Bit.",
  },
  {
    name: "UD-IQ3_S",
    bit: 3,
    family: "UD-IQ",
    bpw: 3.5,
    quality: 54,
    desc: "Unsloth Dynamic 3-Bit Small; approaches 4-Bit accuracy.",
  },
  {
    name: "IQ3_XXS",
    bit: 3,
    family: "IQ",
    bpw: 3.1,
    quality: 42,
    desc: "Compact 3-Bit I-Matrix.",
  },
  {
    name: "IQ3_XS",
    bit: 3,
    family: "IQ",
    bpw: 3.35,
    quality: 48,
    desc: "Popular 3-Bit quantization with low perplexity loss.",
  },
  {
    name: "IQ3_M",
    bit: 3,
    family: "IQ",
    bpw: 3.65,
    quality: 56,
    desc: "Highest quality 3-Bit I-Matrix.",
  },
  {
    name: "Q3_K_S",
    bit: 3,
    family: "Q",
    bpw: 3.45,
    quality: 46,
    desc: "Standard small 3-Bit K-Quant.",
  },
  {
    name: "Q3_K_M",
    bit: 3,
    family: "Q",
    bpw: 3.85,
    quality: 58,
    desc: "Balanced classic 3-Bit K-Quant.",
  },
  {
    name: "Q3_K_L",
    bit: 3,
    family: "Q",
    bpw: 4.1,
    quality: 62,
    desc: "Large-block 3-Bit K-Quant.",
  },

  // 4-Bit
  {
    name: "UD-IQ4_XS",
    bit: 4,
    family: "UD-IQ",
    bpw: 4.35,
    quality: 75,
    desc: "Unsloth Dynamic 4-Bit; preserves router and shared expert layers.",
  },
  {
    name: "UD-Q4_K_XL",
    bit: 4,
    family: "UD-IQ",
    bpw: 4.65,
    quality: 81,
    desc: "Unsloth Dynamic 4-Bit XL; superior accuracy at 4-Bit size.",
  },
  {
    name: "IQ4_XS",
    bit: 4,
    family: "IQ",
    bpw: 4.25,
    quality: 72,
    desc: "Best efficiency-to-size ratio in the 4-Bit tier.",
  },
  {
    name: "IQ4_NL",
    bit: 4,
    family: "IQ",
    bpw: 4.5,
    quality: 76,
    desc: "Non-linear 4-Bit I-Matrix.",
  },
  {
    name: "Q4_0",
    bit: 4,
    family: "Q",
    bpw: 4.5,
    quality: 70,
    desc: "Legacy flat 4-Bit quantization.",
  },
  {
    name: "Q4_K_S",
    bit: 4,
    family: "Q",
    bpw: 4.6,
    quality: 75,
    desc: "Fast and compact 4-Bit K-Quant.",
  },
  {
    name: "Q4_K_M",
    bit: 4,
    family: "Q",
    bpw: 4.85,
    quality: 80,
    desc: "Gold standard 4-Bit; best balance of speed and quality.",
  },

  // 5-Bit
  {
    name: "UD-Q5_K_XL",
    bit: 5,
    family: "UD-IQ",
    bpw: 5.65,
    quality: 91,
    desc: "Unsloth Dynamic 5-Bit; virtually indistinguishable from FP16.",
  },
  {
    name: "Q5_0",
    bit: 5,
    family: "Q",
    bpw: 5.5,
    quality: 86,
    desc: "Legacy flat 5-Bit quantization.",
  },
  {
    name: "Q5_K_S",
    bit: 5,
    family: "Q",
    bpw: 5.55,
    quality: 88,
    desc: "Compact 5-Bit K-Quant.",
  },
  {
    name: "Q5_K_M",
    bit: 5,
    family: "Q",
    bpw: 5.7,
    quality: 90,
    desc: "Very close to original FP16 quality; strong coding performance.",
  },

  // 6-Bit
  {
    name: "UD-Q6_K_XL",
    bit: 6,
    family: "UD-IQ",
    bpw: 6.65,
    quality: 96,
    desc: "Unsloth Dynamic 6-Bit; near-reference precision.",
  },
  {
    name: "Q6_K",
    bit: 6,
    family: "Q",
    bpw: 6.57,
    quality: 95,
    desc: "Indistinguishable from unquantized weights.",
  },

  // 7-Bit
  {
    name: "IQ7_XXS",
    bit: 7,
    family: "IQ",
    bpw: 7.25,
    quality: 98,
    desc: "7-Bit mixed-precision high-accuracy profile.",
  },
  {
    name: "Q7_0",
    bit: 7,
    family: "Q",
    bpw: 7.5,
    quality: 98,
    desc: "7-Bit high-precision quantization.",
  },

  // 8-Bit
  {
    name: "UD-Q8_K_XL",
    bit: 8,
    family: "UD-IQ",
    bpw: 8.55,
    quality: 100,
    desc: "Unsloth Dynamic 8-Bit; full reference fidelity.",
  },
  {
    name: "Q8_0",
    bit: 8,
    family: "Q",
    bpw: 8.5,
    quality: 99,
    desc: "Lossless standard 8-Bit quantization.",
  },
];

// Common real-world MoE & Dense parameter profiles
const MODEL_CATALOG = [
  { label: "3B Dense", arch: "dense", total: 3, active: 3 },
  { label: "4B Dense", arch: "dense", total: 4, active: 4 },
  { label: "7B / 8B Dense", arch: "dense", total: 8, active: 8 },
  { label: "9B Dense", arch: "dense", total: 9, active: 9 },
  { label: "12B Dense", arch: "dense", total: 12, active: 12 },
  { label: "14B Dense", arch: "dense", total: 14, active: 14 },
  { label: "15B-A2.5B (MoE)", arch: "moe", total: 15, active: 2.5 },
  { label: "16B-A2.4B (MoE)", arch: "moe", total: 16, active: 2.4 },
  { label: "22B / 24B Dense", arch: "dense", total: 24, active: 24 },
  { label: "24B-A2B (MoE)", arch: "moe", total: 24, active: 2 },
  { label: "30B-A3B (MoE)", arch: "moe", total: 30, active: 3 },
  { label: "32B Dense", arch: "dense", total: 32, active: 32 },
  { label: "35B-A3B (MoE)", arch: "moe", total: 35, active: 3 },
  { label: "8x7B / 47B-A13B (MoE)", arch: "moe", total: 47, active: 13 },
  { label: "70B / 72B Dense", arch: "dense", total: 70, active: 70 },
  { label: "80B-A3B (MoE)", arch: "moe", total: 80, active: 3 },
  { label: "105B-A6B (MoE)", arch: "moe", total: 105, active: 6 },
  { label: "120B-A5.1B (MoE)", arch: "moe", total: 120, active: 5.1 },
  { label: "8x22B / 141B-A39B (MoE)", arch: "moe", total: 141, active: 39 },
  { label: "235B-A22B (MoE)", arch: "moe", total: 235, active: 22 },
];

let state = {
  activeTab: "check",
  arch: "moe",
  isAutoQuant: true,
  recFilter: "all",
};

const els = {
  vram: document.getElementById("vramInput"),
  ram: document.getElementById("ramInput"),
  ramFieldGroup: document.getElementById("ramFieldGroup"),
  ramFieldHint: document.getElementById("ramFieldHint"),
  context: document.getElementById("contextSelect"),
  kvCache: document.getElementById("kvCacheSelect"),

  tabCheckBtn: document.getElementById("tabCheckBtn"),
  tabRecommendBtn: document.getElementById("tabRecommendBtn"),
  viewCheck: document.getElementById("viewCheck"),
  viewRecommend: document.getElementById("viewRecommend"),

  archMoeBtn: document.getElementById("archMoeBtn"),
  archDenseBtn: document.getElementById("archDenseBtn"),
  archInfoNote: document.getElementById("archInfoNote"),
  totalParams: document.getElementById("totalParams"),
  activeParams: document.getElementById("activeParams"),
  activeParamsGroup: document.getElementById("activeParamsGroup"),

  modeAutoBtn: document.getElementById("modeAutoBtn"),
  modeManualBtn: document.getElementById("modeManualBtn"),
  manualBox: document.getElementById("manualQuantBox"),
  bitSelect: document.getElementById("bitSelect"),
  familySelect: document.getElementById("familySelect"),
  variantSelect: document.getElementById("variantSelect"),

  statusBadge: document.getElementById("statusBadge"),
  quantModeLabel: document.getElementById("quantModeLabel"),
  selectedQuantTitle: document.getElementById("selectedQuantTitle"),
  modelWeightSize: document.getElementById("modelWeightSize"),
  quantDescription: document.getElementById("quantDescription"),
  budgetLabelText: document.getElementById("budgetLabelText"),
  totalBudgetText: document.getElementById("totalBudgetText"),
  totalRequiredText: document.getElementById("totalRequiredText"),
  barKv: document.getElementById("barKv"),
  barVram: document.getElementById("barVram"),
  barRam: document.getElementById("barRam"),
  barOverflow: document.getElementById("barOverflow"),
  kvVal: document.getElementById("kvVal"),
  vramUsedVal: document.getElementById("vramUsedVal"),
  ramLegendItem: document.getElementById("ramLegendItem"),
  ramUsedVal: document.getElementById("ramUsedVal"),
  vramPercentText: document.getElementById("vramPercentText"),
  speedEstText: document.getElementById("speedEstText"),
  metricThreeLabel: document.getElementById("metricThreeLabel"),
  ramReadPerToken: document.getElementById("ramReadPerToken"),
  metricFourLabel: document.getElementById("metricFourLabel"),
  ramFreeText: document.getElementById("ramFreeText"),
  cliCommand: document.getElementById("cliCommand"),
  copyCmdBtn: document.getElementById("copyCmdBtn"),
  allQuantsTable: document.getElementById("allQuantsTable"),

  recSummaryText: document.getElementById("recSummaryText"),
  recommendTableBody: document.getElementById("recommendTableBody"),
};

function getAllocatedBudget() {
  const vramAlloc = Math.max(0, parseFloat(els.vram.value) || 0);
  const ramAlloc = Math.max(0, parseFloat(els.ram.value) || 0);
  const ctx = parseInt(els.context.value, 10);
  const kvMult = parseFloat(els.kvCache.value);
  return { vramAlloc, ramAlloc, totalAlloc: vramAlloc + ramAlloc, ctx, kvMult };
}

function estimateProfile(budget, arch, totalB, activeB, quant) {
  const isDense = arch === "dense";
  const effectiveActiveB = isDense ? totalB : Math.min(totalB, activeB);

  // Dense models are evaluated strictly against allocated VRAM (no System RAM offload)
  const effectiveRamBudget = isDense ? 0 : budget.ramAlloc;
  const effectiveTotalBudget = budget.vramAlloc + effectiveRamBudget;

  const runtimeOverhead =
    budget.vramAlloc > 0 ? 0.42 + (budget.ctx / 131072) * 0.12 : 0.18;

  // Modern GQA KV cache (FP16 baseline per 1K tokens, scaled by kvMult)
  const kvPer1kTokens = isDense
    ? Math.min(0.065, Math.max(0.016, totalB * 0.0032))
    : Math.min(0.045, Math.max(0.016, effectiveActiveB * 0.0055));

  const kvAndRuntimeGB =
    runtimeOverhead + (budget.ctx / 1024) * kvPer1kTokens * budget.kvMult;
  const modelSizeGB = (totalB * quant.bpw) / 8;
  const totalRequiredGB = kvAndRuntimeGB + modelSizeGB;

  if (isDense) {
    const vramUsed = Math.min(budget.vramAlloc, totalRequiredGB);
    const vramForWeights = Math.max(
      0,
      Math.min(modelSizeGB, budget.vramAlloc - kvAndRuntimeGB),
    );
    const overflowGB = Math.max(0, totalRequiredGB - budget.vramAlloc);

    const activeDataGB = (totalB * quant.bpw) / 8;
    const gpuTimeSec = activeDataGB / 260;
    const estTps = 1 / Math.max(0.007, gpuTimeSec + 0.009);

    return {
      isDense: true,
      effectiveTotalBudget: budget.vramAlloc,
      kvAndRuntimeGB,
      modelSizeGB,
      totalRequiredGB,
      vramForWeights,
      ramForWeights: 0,
      totalVramUsed: vramUsed,
      totalRamUsed: 0,
      overflowGB,
      vramRatio: 1,
      ramRatio: 0,
      ramDataReadPerToken: 0,
      estTps,
    };
  }

  // MoE: Allocate KV + runtime to VRAM first if VRAM can hold it, else spill to allocated RAM
  const vramForKv = Math.min(budget.vramAlloc, kvAndRuntimeGB);
  const ramForKv = Math.max(0, kvAndRuntimeGB - vramForKv);

  const freeVramForWeights = Math.max(0, budget.vramAlloc - vramForKv);
  const vramForWeights = Math.min(modelSizeGB, freeVramForWeights);
  const ramForWeights = Math.max(0, modelSizeGB - vramForWeights);

  const totalVramUsed = vramForKv + vramForWeights;
  const totalRamUsed = ramForKv + ramForWeights;
  const overflowGB = Math.max(0, totalRequiredGB - effectiveTotalBudget);

  const vramRatio =
    modelSizeGB > 0 ? Math.min(1, vramForWeights / modelSizeGB) : 1;
  const ramRatio = 1 - vramRatio;
  const activeDataGB = (effectiveActiveB * quant.bpw) / 8;
  const ramDataReadPerToken = activeDataGB * Math.pow(ramRatio, 1.12);

  const gpuTimeSec = (activeDataGB - ramDataReadPerToken) / 260;
  const cpuRamTimeSec = ramDataReadPerToken / 34;
  let estTps = 1 / Math.max(0.007, gpuTimeSec + cpuRamTimeSec + 0.011);
  if (overflowGB > 0) estTps = Math.min(estTps, 2.5);

  return {
    isDense: false,
    effectiveTotalBudget,
    kvAndRuntimeGB,
    modelSizeGB,
    totalRequiredGB,
    vramForWeights,
    ramForWeights,
    totalVramUsed,
    totalRamUsed,
    overflowGB,
    vramRatio,
    ramRatio,
    ramDataReadPerToken,
    estTps,
  };
}

function findBestQuantForBudget(budget, arch, totalB, activeB) {
  const fitting = QUANT_DB.map((q) => ({
    q,
    est: estimateProfile(budget, arch, totalB, activeB, q),
  }))
    .filter((item) => item.est.overflowGB === 0)
    .sort((a, b) => b.q.quality - a.q.quality);

  return fitting.length > 0 ? fitting[0] : null;
}

function populateVariants() {
  const bit = parseInt(els.bitSelect.value, 10);
  const fam = els.familySelect.value;
  let matches = QUANT_DB.filter((q) => q.bit === bit && q.family === fam);
  if (matches.length === 0) {
    matches = QUANT_DB.filter((q) => q.bit === bit);
  }
  els.variantSelect.innerHTML = matches
    .map((q) => `<option value="${q.name}">${q.name} (~${q.bpw} bpw)</option>`)
    .join("");
}

function syncRamInputState() {
  const isDenseInCheckTab =
    state.activeTab === "check" && state.arch === "dense";
  els.ram.disabled = isDenseInCheckTab;
  els.ramFieldGroup.classList.toggle("dimmed", isDenseInCheckTab);
  els.ramFieldHint.textContent = isDenseInCheckTab
    ? "Ignored for Dense models (VRAM only)"
    : "Used for MoE expert offload";
}

function setArchitecture(arch) {
  state.arch = arch;
  els.archMoeBtn.classList.toggle("active", arch === "moe");
  els.archDenseBtn.classList.toggle("active", arch === "dense");

  if (arch === "dense") {
    els.activeParamsGroup.classList.add("hidden");
    els.activeParams.value = els.totalParams.value;
    els.archInfoNote.textContent =
      "Dense models evaluate every parameter per token. System RAM offload is too slow, so fit is calculated strictly against allocated VRAM.";
  } else {
    els.activeParamsGroup.classList.remove("hidden");
    if (
      parseFloat(els.activeParams.value) >= parseFloat(els.totalParams.value)
    ) {
      els.activeParams.value = Math.max(
        0.5,
        +(parseFloat(els.totalParams.value) * 0.15).toFixed(1),
      );
    }
    els.archInfoNote.textContent =
      "MoE models keep attention, router, and shared layers in VRAM while offloading inactive experts to allocated System RAM.";
  }
  syncRamInputState();
}

function renderCheckView() {
  const budget = getAllocatedBudget();
  const isDense = state.arch === "dense";
  const totalB = Math.max(0.5, parseFloat(els.totalParams.value) || 15);
  const activeB = isDense
    ? totalB
    : Math.min(
        totalB,
        Math.max(0.5, parseFloat(els.activeParams.value) || 2.5),
      );

  let chosenQuant;
  if (state.isAutoQuant) {
    els.quantModeLabel.textContent = isDense
      ? "Recommended Quant (Fits VRAM)"
      : "Recommended Highest Quality Quant";
    const best = findBestQuantForBudget(budget, state.arch, totalB, activeB);
    chosenQuant = best ? best.q : QUANT_DB[2];
  } else {
    els.quantModeLabel.textContent = "Selected Quantization Format";
    chosenQuant =
      QUANT_DB.find((q) => q.name === els.variantSelect.value) || QUANT_DB[0];
  }

  const est = estimateProfile(budget, state.arch, totalB, activeB, chosenQuant);

  els.selectedQuantTitle.textContent = `${chosenQuant.name} (${chosenQuant.bit}-Bit)`;
  els.modelWeightSize.textContent = `${est.modelSizeGB.toFixed(2)} GB`;
  els.quantDescription.textContent = chosenQuant.desc;

  // Status badge & headroom
  const headroomGB = est.effectiveTotalBudget - est.totalRequiredGB;
  if (est.overflowGB > 0) {
    els.statusBadge.className = "badge badge-err";
    els.statusBadge.textContent = isDense
      ? `+${est.overflowGB.toFixed(2)} GB Over VRAM`
      : `+${est.overflowGB.toFixed(2)} GB Over Budget`;
  } else if (headroomGB < 0.45) {
    els.statusBadge.className = "badge badge-warn";
    els.statusBadge.textContent = "Tight Fit";
  } else if (isDense || (est.ramForWeights === 0 && budget.vramAlloc > 0)) {
    els.statusBadge.className = "badge badge-ok";
    els.statusBadge.textContent = "Fits in Allocated VRAM";
  } else {
    els.statusBadge.className = "badge badge-ok";
    els.statusBadge.textContent = "Fits Cleanly (Hybrid)";
  }

  // Memory bar
  const scaleMax = Math.max(0.1, est.effectiveTotalBudget, est.totalRequiredGB);
  els.budgetLabelText.innerHTML = isDense
    ? `Allocated VRAM: <strong id="totalBudgetText">${est.effectiveTotalBudget.toFixed(2)} GB</strong>`
    : `Allocated Total: <strong id="totalBudgetText">${est.effectiveTotalBudget.toFixed(2)} GB</strong>`;
  els.totalRequiredText.textContent = `${est.totalRequiredGB.toFixed(2)} GB`;

  els.barKv.style.width = `${(est.kvAndRuntimeGB / scaleMax) * 100}%`;
  els.barVram.style.width = `${(est.vramForWeights / scaleMax) * 100}%`;
  els.barRam.style.width = `${(est.ramForWeights / scaleMax) * 100}%`;
  els.barOverflow.style.width = `${(est.overflowGB / scaleMax) * 100}%`;

  els.kvVal.textContent = `${est.kvAndRuntimeGB.toFixed(2)} GB`;
  els.vramUsedVal.textContent = `${est.vramForWeights.toFixed(2)} GB`;
  els.ramUsedVal.textContent = `${est.ramForWeights.toFixed(2)} GB`;
  els.ramLegendItem.classList.toggle("hidden", isDense);

  // Metrics
  if (isDense) {
    els.vramPercentText.textContent = "100% GPU VRAM (Strict)";
    els.metricThreeLabel.textContent = "VRAM Bandwidth Read / Token";
    els.ramReadPerToken.textContent = `${est.modelSizeGB.toFixed(2)} GB / token`;
    els.metricFourLabel.textContent = "Unallocated VRAM Left";
    els.ramFreeText.textContent = `${Math.max(0, headroomGB).toFixed(2)} GB`;
    els.speedEstText.textContent =
      est.overflowGB > 0
        ? "Does not fit in VRAM"
        : `~${Math.round(est.estTps * 0.85)} - ${Math.round(est.estTps * 1.15)} tok/s`;
  } else {
    els.vramPercentText.textContent = `${(est.vramRatio * 100).toFixed(1)}% VRAM / ${(est.ramRatio * 100).toFixed(1)}% RAM`;
    els.metricThreeLabel.textContent = "RAM Read / Token";
    els.ramReadPerToken.textContent = `${est.ramDataReadPerToken.toFixed(2)} GB / token`;
    els.metricFourLabel.textContent = "Unallocated RAM Left";
    els.ramFreeText.textContent = `${Math.max(0, budget.ramAlloc - est.totalRamUsed).toFixed(2)} GB`;
    els.speedEstText.textContent =
      est.overflowGB > 0
        ? "Exceeds allocated memory"
        : `~${Math.max(2, Math.round(est.estTps * 0.85))} - ${Math.round(est.estTps * 1.15)} tok/s`;
  }

  // Command builder
  const kvFlags =
    els.kvCache.value === "1.0"
      ? ""
      : ` -ctk ${els.kvCache.value === "0.53" ? "q8_0" : "q4_0"} -ctv ${els.kvCache.value === "0.53" ? "q8_0" : "q4_0"}`;

  let offloadFlag = "";
  if (isDense) {
    offloadFlag = " -ngl 99";
  } else if (budget.vramAlloc <= 0 || est.vramForWeights <= 0) {
    offloadFlag = " -ngl 0";
  } else if (est.ramForWeights === 0) {
    offloadFlag = " -ngl 99";
  } else {
    offloadFlag = ' -ngl 99 -ot "ffn_.*_exps=CPU"';
  }

  els.cliCommand.textContent = `llama-server -m model-${chosenQuant.name}.gguf -c ${budget.ctx}${kvFlags}${offloadFlag} -fa`;

  // Quant comparison table
  els.allQuantsTable.innerHTML = QUANT_DB.map((q) => {
    const qEst = estimateProfile(budget, state.arch, totalB, activeB, q);
    const fits = qEst.overflowGB === 0;
    return `
      <tr>
        <td><strong>${q.name}</strong></td>
        <td>${q.bit}-Bit</td>
        <td>${qEst.modelSizeGB.toFixed(2)} GB</td>
        <td>${qEst.totalRequiredGB.toFixed(2)} GB</td>
        <td>${
          fits
            ? '<span style="color:#57e389;font-weight:600;">Fits</span>'
            : '<span style="color:#ff7b63;">Overflows</span>'
        }</td>
      </tr>
    `;
  }).join("");
}

function renderRecommendView() {
  const budget = getAllocatedBudget();

  const ctxLabel =
    budget.ctx >= 1048576
      ? `${budget.ctx / 1048576}M`
      : `${budget.ctx / 1024}K`;
  els.recSummaryText.textContent = `MoE models use up to ${budget.totalAlloc.toFixed(2)} GB (${budget.vramAlloc.toFixed(1)} GB VRAM + ${budget.ramAlloc.toFixed(1)} GB RAM); Dense models fit strictly inside ${budget.vramAlloc.toFixed(1)} GB VRAM at ${ctxLabel} context.`;

  const matches = [];
  for (const item of MODEL_CATALOG) {
    if (state.recFilter === "moe" && item.arch !== "moe") continue;
    if (state.recFilter === "dense" && item.arch !== "dense") continue;

    const best = findBestQuantForBudget(
      budget,
      item.arch,
      item.total,
      item.active,
    );
    if (!best) continue;

    matches.push({ item, best });
  }

  if (matches.length === 0) {
    els.recommendTableBody.innerHTML = `
        <tr>
          <td colspan="9" style="text-align:center; color: var(--text-muted); padding: 24px;">
            No catalog models fit within your current allocated VRAM/RAM budget. Try increasing allocation or lowering context size.
          </td>
        </tr>
      `;
    return;
  }

  els.recommendTableBody.innerHTML = matches
    .map(({ item, best }) => {
      const isFullVram =
        item.arch === "dense" ||
        (best.est.ramForWeights === 0 && budget.vramAlloc > 0);
      const placementBadge = isFullVram
        ? `<span class="badge badge-ok">100% VRAM</span>`
        : `<span class="badge badge-tag">${Math.round(best.est.vramRatio * 100)}% VRAM / ${Math.round(best.est.ramRatio * 100)}% RAM</span>`;

      const archBadge =
        item.arch === "moe"
          ? `<span class="badge badge-tag">MoE</span>`
          : `<span class="badge badge-dense">Dense</span>`;

      const speedLow = Math.max(2, Math.round(best.est.estTps * 0.85));
      const speedHigh = Math.round(best.est.estTps * 1.15);

      return `
        <tr>
          <td><strong>${item.label}</strong></td>
          <td>${archBadge}</td>
          <td><strong>${best.q.name}</strong> <span style="color:var(--text-muted);font-size:0.78rem;">(${best.q.bit}b)</span></td>
          <td>${best.est.modelSizeGB.toFixed(2)} GB</td>
          <td>${best.est.kvAndRuntimeGB.toFixed(2)} GB</td>
          <td><strong>${best.est.totalRequiredGB.toFixed(2)} GB</strong></td>
          <td>${placementBadge}</td>
          <td>~${speedLow}-${speedHigh} t/s</td>
          <td style="text-align:right;">
            <button type="button" class="use-btn" data-load-arch="${item.arch}" data-load-total="${item.total}" data-load-active="${item.active}">
              Inspect
            </button>
          </td>
        </tr>
      `;
    })
    .join("");

  document.querySelectorAll("[data-load-arch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setArchitecture(btn.dataset.loadArch);
      els.totalParams.value = btn.dataset.loadTotal;
      els.activeParams.value = btn.dataset.loadActive;
      state.isAutoQuant = true;
      els.modeAutoBtn.classList.add("active");
      els.modeManualBtn.classList.remove("active");
      els.manualBox.classList.add("hidden");
      switchTab("check");
    });
  });
}

function updateAll() {
  if (state.arch === "dense") {
    els.activeParams.value = els.totalParams.value;
  }
  syncRamInputState();
  renderCheckView();
  renderRecommendView();
}

function switchTab(tab) {
  state.activeTab = tab;
  const isCheck = tab === "check";
  els.tabCheckBtn.classList.toggle("active", isCheck);
  els.tabCheckBtn.setAttribute("aria-selected", String(isCheck));
  els.tabRecommendBtn.classList.toggle("active", !isCheck);
  els.tabRecommendBtn.setAttribute("aria-selected", String(!isCheck));

  els.viewCheck.classList.toggle("hidden", !isCheck);
  els.viewRecommend.classList.toggle("hidden", isCheck);
  updateAll();
}

// Event Listeners
[
  els.vram,
  els.ram,
  els.context,
  els.kvCache,
  els.totalParams,
  els.activeParams,
  els.variantSelect,
].forEach((el) => el.addEventListener("input", updateAll));

els.tabCheckBtn.addEventListener("click", () => switchTab("check"));
els.tabRecommendBtn.addEventListener("click", () => switchTab("recommend"));

els.archMoeBtn.addEventListener("click", () => {
  setArchitecture("moe");
  updateAll();
});
els.archDenseBtn.addEventListener("click", () => {
  setArchitecture("dense");
  updateAll();
});

els.bitSelect.addEventListener("change", () => {
  populateVariants();
  updateAll();
});
els.familySelect.addEventListener("change", () => {
  populateVariants();
  updateAll();
});

els.modeAutoBtn.addEventListener("click", () => {
  state.isAutoQuant = true;
  els.modeAutoBtn.classList.add("active");
  els.modeManualBtn.classList.remove("active");
  els.manualBox.classList.add("hidden");
  updateAll();
});

els.modeManualBtn.addEventListener("click", () => {
  state.isAutoQuant = false;
  els.modeManualBtn.classList.add("active");
  els.modeAutoBtn.classList.remove("active");
  els.manualBox.classList.remove("hidden");
  populateVariants();
  updateAll();
});

document.querySelectorAll("#presetPills [data-arch]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setArchitecture(btn.dataset.arch);
    els.totalParams.value = btn.dataset.total;
    els.activeParams.value = btn.dataset.active;
    updateAll();
  });
});

document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.recFilter = btn.dataset.filter;
    document
      .querySelectorAll("[data-filter]")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderRecommendView();
  });
});

els.copyCmdBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(els.cliCommand.textContent);
    els.copyCmdBtn.textContent = "Copied!";
    setTimeout(() => {
      els.copyCmdBtn.textContent = "Copy";
    }, 1400);
  } catch {
    els.copyCmdBtn.textContent = "Failed";
  }
});

// Init
populateVariants();
updateAll();
