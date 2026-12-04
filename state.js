/* ============================================================================
   状态管理、NaN 防护清洗 & 平衡数值公式（4x 血脉排斥 + 线性轮回）
   ============================================================================ */
function defaultState() {
  const arts = {};
  REALMS.forEach(r => { (r.arts || []).forEach(a => { arts[a.id] = 0; }); });
  const pArts = {};
  PHYSIQUES.forEach(p => { pArts[p.art.id] = 0; });
  const pets = {};
  const petExp = {};
  SPIRIT_PETS.forEach(p => { pets[p.id] = 0; petExp[p.id] = 0; });
  const relics = {};
  RELICS.forEach(r => { relics[r.id] = 0; });
  return {
    displayName: '青云散修',
    stones: 0,
    jade: 0,
    karma: 0,
    prestige: 0,
    ascended: false,
    ascensionTier: 0,   // 0=人界, 1=仙界, 2=至高, 3=超脱
    realmIdx: 0,        // 0..20
    subIdx: 0,          // 0..3 (初期/中期/后期/大圆满)
    maxRealmEver: 0,    // 历史最高境界索引（用于混沌迷雾解锁记忆）
    qi: 0,
    totalTicks: 0,
    worldId: 'w_cangwu',
    unlockedWorlds: ['w_cangwu'],
    artifactId: 'art_0',
    ownedArtifacts: ['art_0'],
    activePill: null,
    pills: { p_qi: 5 },
    chests: 1,
    arts,
    physiques: [],      // 已觉醒逆天体质 ID 列表
    physiqueArts: pArts,
    pets,               // 上古灵宠等级 (0 = 未结缘, 最高 250 级)
    petExp,             // 上古灵宠当前等级经验
    activePet: null,    // 当前出战灵宠 ID (效果翻倍 + 100% 独立乘区与经验)
    guardianPets: [],   // 护法副位灵宠 ID 列表 (5世/15世各开1位：1.5x 线性 + 40% 独立乘区 + 50% 经验)
    relics,             // 宝物等级 (重复获得自动升级；先天至宝最高1级)
    luckUpgrades: { lu_compass: 0, lu_eye: 0, lu_array: 0 },
    petLuckUpgrades: { plu_incense: 0, plu_bell: 0, plu_altar: 0 },
    veins: { v_qi: 0, v_pet: 0, v_luck: 0, v_stone: 0 },
    jadeSanctuaries: { js_qi: 0, js_pet: 0, js_luck: 0, js_karma: 0 },
    burnStones: false,
    burnTier: 0,        // 0=关, 1=燃石, 2=焚脉, 3=燃界
    useThunderArray: false, // 渡劫避雷阵（允许透支灵石倒欠）
    peakStones: 0,      // 本大境界周期内历史最高灵石峰值（防先烧光再开阵逃债）
    totalRelicsFound: 0,
    totalPetsFound: 0,
    karmaPerks: { k_qi: 0, k_stone: 0, k_speed: 0, k_jade: 0, k_luck: 0, k_karma: 0 },
    activeBuffs: [],
    btPity: 0,          // 当前瓶颈破境感悟保底（失败累积，成功后清零）
    tribFailStreak: 0,  // 连续渡雷劫失败次数（满3次触发10秒狂点抗劫）
    minorFailStreak: 0, // 连续突破小境界失败次数（满3次自动附加感悟加成，无需狂点）
    useJadeGuard: false,// 是否启用仙玉护道
    autoMeditate: false,
    autoBreakthrough: false,
    skipTribulationAnim: false,
    hideMaxedArts: false,
    hideMaxedPhysiqueArts: false,
    sfxEnabled: true,
    lastActiveAt: Date.now()
  };
}

let state = defaultState();
let activeTab = 'arts';
let buyMode = '1'; // '1' | '10' | 'max'
let cooldownRemaining = 0;
let hudDirty = true;
let hudFlushAccum = 0;
let lastCdReady = null;
let spriteTimeout = null;

function safeNum(v, fallback = 0, min = 0) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, n);
}

function sanitizeMap(obj, defaults) {
  const out = {};
  for (const k of Object.keys(defaults)) {
    out[k] = safeNum(obj && obj[k], defaults[k], 0);
  }
  return out;
}

function mergeState(parsed) {
  const def = defaultState();
  const p = parsed && typeof parsed === 'object' ? parsed : {};
  state = {
    ...def,
    ...p,
    stones: safeNum(p.stones, 0, -1e300),
    jade: safeNum(p.jade, 0, 0),
    karma: safeNum(p.karma, 0, 0),
    prestige: Math.floor(safeNum(p.prestige, 0, 0)),
    ascended: Boolean(p.ascended),
    ascensionTier: Math.min(3, Math.floor(safeNum(p.ascensionTier, 0, 0))),
    realmIdx: Math.floor(safeNum(p.realmIdx, 0, 0)),
    subIdx: Math.min(3, Math.floor(safeNum(p.subIdx, 0, 0))),
    maxRealmEver: Math.floor(safeNum(p.maxRealmEver, safeNum(p.realmIdx, 0, 0), 0)),
    qi: safeNum(p.qi, 0, 0),
    totalTicks: Math.floor(safeNum(p.totalTicks, 0, 0)),
    chests: Math.floor(safeNum(p.chests, 0, 0)),
    ownedArtifacts: Array.isArray(p.ownedArtifacts) && p.ownedArtifacts.length ? p.ownedArtifacts : ['art_0'],
    physiques: Array.isArray(p.physiques) ? p.physiques.filter(id => PHYSIQUES.some(x => x.id === id)) : [],
    arts: sanitizeMap(p.arts, def.arts),
    physiqueArts: sanitizeMap(p.physiqueArts, def.physiqueArts),
    pets: sanitizeMap(p.pets, def.pets),
    petExp: sanitizeMap(p.petExp, def.petExp),
    activePet: (p.activePet && SPIRIT_PETS.some(x => x.id === p.activePet)) ? p.activePet : null,
    relics: sanitizeMap(p.relics, def.relics),
    luckUpgrades: sanitizeMap(p.luckUpgrades, def.luckUpgrades),
    petLuckUpgrades: sanitizeMap(p.petLuckUpgrades, def.petLuckUpgrades),
    veins: sanitizeMap(p.veins, def.veins),
    jadeSanctuaries: sanitizeMap(p.jadeSanctuaries, def.jadeSanctuaries),
    burnTier: Math.min(3, Math.floor(safeNum(p.burnTier, p.burnStones ? 1 : 0, 0))),
    burnStones: (Math.min(3, Math.floor(safeNum(p.burnTier, p.burnStones ? 1 : 0, 0))) > 0),
    useThunderArray: Boolean(p.useThunderArray),
    peakStones: safeNum(p.peakStones, Math.max(0, safeNum(p.stones, 0, -1e300)), 0),
    totalRelicsFound: Math.floor(safeNum(p.totalRelicsFound, 0, 0)),
    totalPetsFound: Math.floor(safeNum(p.totalPetsFound, 0, 0)),
    karmaPerks: sanitizeMap(p.karmaPerks, def.karmaPerks),
    btPity: safeNum(p.btPity, 0, 0),
    tribFailStreak: Math.floor(safeNum(p.tribFailStreak, 0, 0)),
    minorFailStreak: Math.floor(safeNum(p.minorFailStreak, 0, 0)),
    useJadeGuard: Boolean(p.useJadeGuard),
    autoBreakthrough: Boolean(p.autoBreakthrough),
    skipTribulationAnim: Boolean(p.skipTribulationAnim),
    hideMaxedArts: Boolean(p.hideMaxedArts),
    hideMaxedPhysiqueArts: Boolean(p.hideMaxedPhysiqueArts),
    pills: sanitizeMap(p.pills, Object.fromEntries(PILLS.map(x => [x.id, x.id === 'p_qi' ? 5 : 0]))),
    lastActiveAt: safeNum(p.lastActiveAt, Date.now(), 0)
  };
  // 兼容旧存档：将旧单本境界功法 (a_X) 自动迁移至拆分后的双功法 (a_X_1 / a_X_2)
  if (p.arts && typeof p.arts === 'object') {
    REALMS.forEach(r => {
      const oldKey = `a_${r.idx}`;
      const oldLv = safeNum(p.arts[oldKey], 0, 0);
      if (oldLv > 0 && r.arts && r.arts.length === 2) {
        const k1 = r.arts[0].id;
        const k2 = r.arts[1].id;
        if (!(p.arts[k1] > 0) && !(p.arts[k2] > 0)) {
          state.arts[k1] = Math.min(r.arts[0].maxLv, oldLv);
          state.arts[k2] = Math.min(r.arts[1].maxLv, oldLv);
        }
      }
    });
  }
  const nowTs = Date.now();
  state.activeBuffs = Array.isArray(p.activeBuffs)
    ? p.activeBuffs.filter(b => b && typeof b === 'object' && Number(b.expiresAt) > nowTs)
    : [];
  // 兼容旧存档：根据当前境界或旧 ascended 标记自动补齐飞升重数与已解锁界域
  const inferredTier = state.realmIdx >= 21 ? 3 : (state.realmIdx >= 17 ? 2 : ((state.ascended || state.realmIdx >= 9) ? 1 : 0));
  if (state.ascensionTier < inferredTier) state.ascensionTier = inferredTier;
  state.ascended = state.ascensionTier >= 1;
  const uw = Array.isArray(p.unlockedWorlds) ? p.unlockedWorlds.filter(id => WORLDS.some(w => w.id === id)) : [];
  if (!uw.includes('w_cangwu')) uw.unshift('w_cangwu');
  if (state.worldId && !uw.includes(state.worldId)) uw.push(state.worldId);
  state.unlockedWorlds = uw;
  if (state.realmIdx > state.maxRealmEver) state.maxRealmEver = state.realmIdx;
  SPIRIT_PETS.forEach(pet => {
    state.pets[pet.id] = Math.min(PET_MAX_LEVEL, Math.floor(safeNum(state.pets[pet.id], 0, 0)));
    if (state.pets[pet.id] >= PET_MAX_LEVEL) state.petExp[pet.id] = 0;
  });
  if (state.activePet && !(state.pets[state.activePet] > 0)) state.activePet = null;
  const maxGSlots = getMaxGuardianSlots(state.prestige);
  const rawGuards = Array.isArray(p.guardianPets) ? p.guardianPets : [];
  const cleanGuards = [];
  for (const gid of rawGuards) {
    if (cleanGuards.length >= maxGSlots) break;
    if (gid && gid !== state.activePet && (state.pets[gid] || 0) > 0 && SPIRIT_PETS.some(x => x.id === gid) && !cleanGuards.includes(gid)) {
      cleanGuards.push(gid);
    }
  }
  state.guardianPets = cleanGuards;
}

function saveGame(notify = false) {
  state.lastActiveAt = Date.now();
  try {
    localStorage.setItem(LOCAL_SAVE_KEY, JSON.stringify(state));
    if (notify) showToast('💾 修行玉简已保存至本地！', 'emerald');
  } catch (_) {}
}

function loadGame() {
  try {
    const raw = localStorage.getItem(LOCAL_SAVE_KEY);
    if (raw) mergeState(JSON.parse(raw));
  } catch (_) {}
}

function fmt(n) {
  if (typeof n !== 'number' || Number.isNaN(n)) return '0';
  if (!Number.isFinite(n)) return n < 0 ? '-∞' : '∞';
  if (n < 0) return '-' + fmt(-n);
  if (n < 10000) return Math.floor(n).toLocaleString();
  const units = ['万', '亿', '兆', '京', '垓', '秭', '穰', '沟', '涧', '正', '载', '极', '恒沙', '阿僧', '那由', '不可', '无量', '大数'];
  let val = n;
  let idx = -1;
  while (val >= 10000 && idx < units.length - 1) {
    val /= 10000;
    idx++;
  }
  if (val >= 10000) return n.toExponential(2);
  return val.toFixed(val >= 100 ? 1 : 2) + units[idx];
}

// 根据索引获取大境界（第 27 境之后进入无限制升阶：每一阶等同于一个完整大境界，含初期/中期/后期/大圆满，无上限！）
function getRealmByIdx(idx) {
  const i = Math.max(0, Math.floor(idx || 0));
  if (i < REALMS.length) return REALMS[i];
  const ascStep = i - REALMS.length + 1; // 1, 2, 3, ... 无上限
  const lastFixed = REALMS[REALMS.length - 1];
  return {
    idx: i,
    ascStep,
    isEndless: true,
    tier: '无尽',
    name: `创世大天尊 · 第${ascStep}阶`,
    lifespan: `超脱第${ascStep}纪`,
    baseQi: Math.min(1e303, lastFixed.baseQi * Math.pow(60, ascStep)),
    baseRate: 0.001,
    stoneBonus: Math.min(1e280, lastFixed.stoneBonus * Math.pow(5, ascStep)),
    desc: `已凌驾一切概念之上，步入无尽升阶第 ${ascStep} 阶！每破一阶皆如重开大境，先天至宝、逆天圣体与灵石收益持续无上限共鸣暴涨！`,
    art: null
  };
}

function getRealm(idx = state.realmIdx) { return getRealmByIdx(idx); }
function getWorld() { return WORLDS.find(w => w.id === state.worldId) || WORLDS[0]; }
function getArtifact() { return ARTIFACTS.find(a => a.id === state.artifactId) || ARTIFACTS[0]; }
function getActivePill() {
  if (!state.activePill || (state.pills[state.activePill] || 0) <= 0) return null;
  return PILLS.find(p => p.id === state.activePill) || null;
}

// 动态重生门槛：随已轮回世数递增，杜绝前期无限刷轮回！
function getReincarnateReqRealm(prestige = state.prestige) {
  const p = Math.max(0, Math.floor(prestige || 0));
  if (p < 1) return 4;   // 第1次：化神期
  if (p < 3) return 5;   // 第2~3次：炼虚期
  if (p < 5) return 6;   // 第4~5次：合体期
  if (p < 8) return 7;   // 第6~8次：大乘期
  if (p < 10) return 8;  // 第9~10次：渡劫期
  if (p < 13) return 9;  // 第11~13次：人仙
  if (p < 16) return 11; // 第14~16次：天仙
  if (p < 20) return 14; // 第17~20次：金仙
  if (p < 25) return 16; // 第21~25次：大罗金仙
  if (p < 30) return 18; // 第26~30次：圣人
  return Math.min(26, 20 + Math.floor((p - 30) / 5)); // 第31次+：界尊起每5世+1境
}

const HIGH_REALM_DIFF_MULT = {
  17: 55000.0, // 准圣
  18: 38000.0, // 圣人
  19: 12000.0, // 道祖
  20: 6200.0,  // 界尊
  21: 2300.0,  // 宙尊（9体质正常挂机约1天）
  22: 630.0,   // 祭道境（约1.1天）
  23: 100.0,   // 无极境（约1.2天）
  24: 24.5,    // 彼岸境（约1.4天）
  25: 4.2,     // 万古唯一（约1.7天）
  26: 1.4      // 创世大天尊（约2.1天）
};

function getQiRealmDifficultyMult(r) {
  if (r <= 3)  return 0.35 * Math.pow(1.55, r);      // 炼气~元婴：前期平滑但每破大境均有明显跃升
  if (r <= 8)  return 2.20 * Math.pow(1.90, r - 4);  // 化神~渡劫：每破大境修为门槛大幅拔高
  if (r <= 16) return 65.0 * Math.pow(2.15, r - 9);  // 仙界：境境如天堑
  if (HIGH_REALM_DIFF_MULT[r] !== undefined) return HIGH_REALM_DIFF_MULT[r];
  // 无尽升阶（第27境起）：baseQi每阶60x，平滑衔接至约15x/阶净增幅
  return Math.max(1e-12, 1.4 * Math.pow(0.25, Math.min(40, r - 26)));
}

// 当前小境界所需修为：前期轻快，至高/超脱段按9体质约1天一境平滑递进
function getQiRequired(realmIdx = state.realmIdx, subIdx = state.subIdx) {
  const r = getRealmByIdx(realmIdx);
  let subScales = [1.0, 2.5, 5.5, 12.0];   // 人界后期（化神~渡劫）
  if (realmIdx <= 3) {
    subScales = [1.0, 2.0, 4.0, 8.0];      // 人界前期（炼气~元婴）：小境跨度放缓
  } else if (realmIdx >= 21) {
    subScales = [1.0, 4.0, 12.0, 35.0];    // 超脱/终极/无尽
  } else if (realmIdx >= 17) {
    subScales = [1.0, 3.5, 10.0, 28.0];    // 至高
  } else if (realmIdx >= 9) {
    subScales = [1.0, 3.2, 8.5, 20.0];     // 仙界
  }
  const subScale = subScales[subIdx] || subScales[3];
  const diffMult = getQiRealmDifficultyMult(realmIdx);
  const rawQi = r.baseQi * subScale * diffMult;
  return Math.max(1, Math.floor(Math.min(1e305, Number.isFinite(rawQi) ? rawQi : 1e305)));
}

// 仙玉护道已移除（保留函数名防外部引用报错）
function getJadeGuardCost() { return 0; }

// 破境/渡劫失败修为损耗比例（至高 60%，超脱 68%）
function getBreakthroughFailLossRatio() {
  if (state.realmIdx >= 21) return 0.68;
  if (state.realmIdx >= 17) return 0.60;
  if (state.realmIdx >= 9)  return 0.45;
  return 0.30;
}

// 天机异动限时 Buff / Debuff 倍率汇总
function getActiveEventQiMult() {
  if (!Array.isArray(state.activeBuffs) || state.activeBuffs.length === 0) return 1.0;
  const now = Date.now();
  let mult = 1.0;
  let dirty = false;
  for (let i = state.activeBuffs.length - 1; i >= 0; i--) {
    const b = state.activeBuffs[i];
    if (!b || b.expiresAt <= now) {
      state.activeBuffs.splice(i, 1);
      dirty = true;
    } else if (typeof b.qiMult === 'number') {
      mult *= b.qiMult;
    }
  }
  if (dirty) hudDirty = true;
  return mult;
}

// 破境失败后获得的道心感悟保底增量
function getBreakthroughPityStep() {
  if (state.realmIdx >= 17) return 0.04; // 至高 +4%
  if (state.realmIdx >= 9) return 0.06;  // 仙界 +6%
  return 0.10;                           // 人界 +10%
}

// 综合破境成功率（仅受境界基础率、大境界瓶颈与【逆天体质】影响，已移除其他一切概率加成）
function getBreakthroughChance() {
  const r = getRealm();
  let chance = r.baseRate ?? 1.0;

  // 大境界突破（大圆满 -> 下一大境）难度骤增！
  if (state.subIdx === 3 && !isAtMortalPeak()) {
    if (state.realmIdx >= 9) {
      chance *= 0.80; // 仙界大境界瓶颈
    } else if (state.realmIdx >= 1) {
      chance = Math.max(0.05, chance - 0.10);
    }
  }

  // 逆天体质破境概率加成（前六体小幅提升，最后三大终极圣体提升较多）
  chance += getPhysiqueBonuses().btAdd;

  // 小境界连败感悟加成（连败 ≥ 3 次自动生效，数值曲线同狂点抗劫且随境界衰减，无需狂点）
  if (state.subIdx < 3) {
    chance += getMinorBreakthroughFailBonus();
  }

  return Math.max(0.001, Math.min(1.0, chance));
}

function getMinorBreakthroughFailBonus(realmIdx = state.realmIdx, streak = state.minorFailStreak) {
  const s = Math.floor(streak || 0);
  if (s < 3) return 0;
  return getTribulationQteConfig(Math.max(4, realmIdx || 0), s).maxBonus;
}

function getPendingAscensionStage() {
  if (state.subIdx !== 3) return null;
  const curTier = state.ascensionTier || 0;
  return ASCENSION_STAGES.find(st => st.tier === curTier + 1 && st.fromRealmIdx === state.realmIdx) || null;
}

function getCurrentAscensionStats() {
  const tier = state.ascensionTier || 0;
  if (tier <= 0) return { qiMult: 1.0, stoneMult: 1.0, jadeMult: 1.0, critAdd: 0, karmaMult: 1.0 };
  return ASCENSION_STAGES.find(st => st.tier === tier) || ASCENSION_STAGES[ASCENSION_STAGES.length - 1];
}

function isAtMortalPeak() {
  return Boolean(getPendingAscensionStage());
}

function isAtSupremePeak() {
  return false; // 创世大天尊境之后开启无尽升阶，永无止境！
}

function canBreakthrough() {
  if (isAtSupremePeak()) return false;
  if (getPendingAscensionStage()) return false; // 渡劫/大罗/界尊大圆满需触发对应飞升仪式
  return state.qi >= getQiRequired();
}

function canAscendNow() {
  return Boolean(getPendingAscensionStage()) && state.qi >= getQiRequired();
}

function getCurrentRealmSpeedArtCut() {
  const r = REALMS[Math.min(REALMS.length - 1, Math.max(0, state.realmIdx || 0))];
  if (!r || !r.arts) return 0;
  let cut = 0;
  for (const a of r.arts) {
    if (a.cdCutPerLv > 0) {
      const lv = Math.min(a.maxLv || 10, state.arts[a.id] || 0);
      cut += lv * a.cdCutPerLv;
    }
  }
  return Math.min(2.50, cut);
}

function getCooldownSeconds() {
  const base = 5.00; // 每次突破大境界重置至最高 5.00s（仅当前大境的提速功法生效，最高 -2.50s）
  const speedArtCut = getCurrentRealmSpeedArtCut();
  const karmaSpeedCut = (state.karmaPerks.k_speed || 0) * 0.20;
  const artCut = getArtifact().cdCut;
  const daoCut = getPhysiqueBonuses().cdCut;
  const extraCut = getPetBonuses().cdCut + getRelicBonuses().cdCut;
  const hardFloor = Math.max(0.20, 0.60 - (state.karmaPerks.k_speed || 0) * 0.04);
  const raw = base - speedArtCut - karmaSpeedCut - artCut - daoCut - extraCut;
  return Math.min(5.00, Math.max(hardFloor, raw));
}

// 血脉排斥递增公式：仙玉 4^(已觉醒体质数)，前六体道果 2.4^(已觉醒体质数)，三大终极圣体采用专属高阶道果门槛
function getPhysiqueCostMultiplier() {
  return Math.pow(4, state.physiques.length);
}

function getPhysiqueKarmaMultiplier() {
  return Math.pow(2.4, state.physiques.length);
}

function getPhysiqueActualCost(ph) {
  const jadeMult = getPhysiqueCostMultiplier();
  const karmaMult = getPhysiqueKarmaMultiplier();
  return {
    karma: ph.fixedKarma ? ph.fixedKarma : Math.max(1, Math.floor(ph.baseKarma * karmaMult)),
    jade: Math.floor(ph.baseJade * jadeMult)
  };
}

// 前六大基础逆天体质 ID
const BASE_PHYSIQUE_IDS = ['ph_heart', 'ph_blood', 'ph_bone', 'ph_eye', 'ph_dao', 'ph_ancient'];

function getUnlockedBasePhysiqueCount() {
  return BASE_PHYSIQUE_IDS.filter(id => state.physiques.includes(id)).length;
}

// 计算逆天圣体价值权重（按 PHYSIQUES 顺序，越靠后/越贵的圣体权重越高，用于同数量时精准排序）
function getPhysiqueRankScore(physiquesList = state.physiques) {
  if (!Array.isArray(physiquesList) || physiquesList.length === 0) return 0;
  let score = 0;
  for (let i = 0; i < PHYSIQUES.length; i++) {
    if (physiquesList.includes(PHYSIQUES[i].id)) {
      score += (1 << i);
    }
  }
  return score;
}

// 检查最后三大至高体质的严格前置顺序 + 轮回世数硬门槛（10 / 20 / 30 世，未解封前不剧透名称）
function getPhysiqueLockReason(ph) {
  if (!ph) return '未知体质';
  if (state.physiques.includes(ph.id)) return null;
  const baseCnt = getUnlockedBasePhysiqueCount();
  if (ph.reqPrestige && state.prestige < ph.reqPrestige) {
    return `需完成第 ${ph.reqPrestige} 次重生轮回方可破雾解封（当前 ${state.prestige}/${ph.reqPrestige} 世）`;
  }
  if (ph.id === 'ph_eternal') {
    if (baseCnt < BASE_PHYSIQUE_IDS.length) {
      return `需先集齐全部前六大逆天体质 (${baseCnt}/6)`;
    }
    return null;
  }
  if (ph.id === 'ph_chaos') {
    if (baseCnt < BASE_PHYSIQUE_IDS.length) {
      return `需先集齐前六大体质并觉醒前一重终极圣体 (${baseCnt}/6)`;
    }
    if (!state.physiques.includes('ph_eternal')) {
      return '需先觉醒第一重终极圣体方可破雾解封';
    }
    return null;
  }
  if (ph.id === 'ph_hongmeng') {
    if (baseCnt < BASE_PHYSIQUE_IDS.length) {
      return `需先集齐前六大体质并按序觉醒前两重终极圣体 (${baseCnt}/6)`;
    }
    if (!state.physiques.includes('ph_eternal') || !state.physiques.includes('ph_chaos')) {
      return '需按序先觉醒前两重终极圣体方可破雾解封';
    }
    return null;
  }
  return null;
}

// 计算单个逆天体质随当前大境界（realmIdx 0..26）自动成长后的实时属性
function getPhysiqueLiveStats(ph, realmIdx = state.realmIdx) {
  const r = Math.max(0, Math.floor(realmIdx || 0));
  const scale = Math.min(1e150, Math.pow(ph.realmGrowth || 1.12, r));
  const btRaw = (ph.btBase || 0) + r * (ph.btPerRealm || 0);
  const critRaw = (ph.critBase || 0) + r * (ph.critPerRealm || 0);
  return {
    stone: ph.stoneBonus * scale,
    jade: ph.jadeBonus * scale,
    karma: ph.karmaBonus * (1 + r * 0.15),
    qi: ph.qiBonus * scale,
    qiMult: ph.qiMultBase ? Math.min(1e150, ph.qiMultBase * Math.pow(ph.qiMultGrowth || 1, r)) : 1,
    stoneMult: ph.stoneMultBase ? Math.min(1e150, ph.stoneMultBase * Math.pow(ph.stoneMultGrowth || 1, r)) : 1,
    jadeMult: ph.jadeMultBase ? ph.jadeMultBase + r * (ph.jadeMultPerRealm || 0) : 1,
    karmaMult: ph.karmaMultBase ? ph.karmaMultBase + r * (ph.karmaMultPerRealm || 0) : 1,
    petExpMult: ph.petExpMultBase ? ph.petExpMultBase + r * (ph.petExpPerRealm || 0) : 1,
    btAdd: ph.btCap ? Math.min(ph.btCap, btRaw) : btRaw,
    critAdd: ph.critCap ? Math.min(ph.critCap, critRaw) : critRaw,
    critMultAdd: (ph.critMultBase || 0) + r * (ph.critMultPerRealm || 0),
    luckAdd: (ph.luckBase || 0) + r * (ph.luckPerRealm || 0),
    cdCut: ph.cdCut || 0
  };
}

// 汇总所有已觉醒体质与专属功法的实时加成（基础圣体随境界成长 + 终极三圣体享独立史诗乘区！）
function getPhysiqueBonuses() {
  let stone = 0, jade = 0, karma = 0, qi = 0;
  let btAdd = 0, critAdd = 0, critMultAdd = 0, luckAdd = 0, cdCut = 0;
  let qiMult = 1, stoneMult = 1, jadeMult = 1, karmaMult = 1, petExpMult = 1;
  const r = Math.max(0, Math.floor(state.realmIdx || 0));
  const artRealmBoost = 1 + r * 0.25;

  for (const pid of state.physiques) {
    const ph = PHYSIQUES.find(x => x.id === pid);
    if (!ph) continue;
    const st = getPhysiqueLiveStats(ph, r);
    stone += st.stone;
    jade += st.jade;
    karma += st.karma;
    qi += st.qi;
    btAdd += st.btAdd;
    critAdd += st.critAdd;
    critMultAdd += st.critMultAdd;
    luckAdd += st.luckAdd;
    cdCut += st.cdCut;
    qiMult *= st.qiMult;
    stoneMult *= st.stoneMult;
    jadeMult *= st.jadeMult;
    karmaMult *= st.karmaMult;
    petExpMult *= st.petExpMult;

    const artLv = state.physiqueArts[ph.art.id] || 0;
    if (artLv > 0) {
      stone += artLv * ph.art.stonePerLv * artRealmBoost;
      qi += artLv * ph.art.qiPerLv * artRealmBoost;
    }
  }
  return { stone, jade, karma, qi, btAdd, critAdd, critMultAdd, luckAdd, cdCut, qiMult, stoneMult, jadeMult, karmaMult, petExpMult };
}

function getArtsFlatGains() {
  let qiAdd = 0, stoneAdd = 0;
  for (const r of REALMS) {
    for (const a of (r.arts || [])) {
      const lv = state.arts[a.id] || 0;
      if (lv > 0) {
        qiAdd += lv * a.qiAdd;
        stoneAdd += lv * a.stoneAdd;
      }
    }
  }
  return { qiAdd, stoneAdd };
}


// 汇总所有上古灵宠加成（出战灵宠效果翻倍！）

// 灵宠升级所需经验（最高 250 级，后期极难升级；越稀有的神兽所需经验越多）
function getPetExpRequired(petId, lv) {
  const curLv = Math.max(1, Math.floor(lv || 1));
  if (curLv >= PET_MAX_LEVEL) return 0;
  const pet = SPIRIT_PETS.find(x => x.id === petId);
  const tier = pet ? PET_TIERS.find(t => t.id === pet.tierId) : null;
  const tierMult = tier ? (tier.expMult || 1.0) : 1.0;
  return Math.max(500, Math.floor(750 * tierMult * Math.pow(1.060, curLv - 1) * (1 + (curLv - 1) * 0.20)));
}

function getMaxGuardianSlots(prestige = state.prestige) {
  const p = Math.max(0, Math.floor(prestige || 0));
  let slots = 0;
  for (const req of PET_GUARDIAN_UNLOCK_PRESTIGE) {
    if (p >= req) slots++;
  }
  return slots;
}

// 计算单只灵宠在当前等级下的主战独立乘区（Lv.1 -> Lv.250 线性成长）
function getSinglePetIndMult(petId, lv = (state.pets && state.pets[petId]) || 0) {
  const pet = SPIRIT_PETS.find(x => x.id === petId);
  if (!pet || lv <= 0) return { qiMult: 1, stoneMult: 1, jadeMult: 1 };
  const cfg = PET_TIER_IND_MULT[pet.tierId] || PET_TIER_IND_MULT.lingshou;
  const t = Math.max(0, Math.min(1, (lv - 1) / Math.max(1, PET_MAX_LEVEL - 1)));
  return {
    qiMult: cfg.qiMin + (cfg.qiMax - cfg.qiMin) * t,
    stoneMult: cfg.stoneMin + (cfg.stoneMax - cfg.stoneMin) * t,
    jadeMult: cfg.jadeMin + (cfg.jadeMax - cfg.jadeMin) * t
  };
}

// 获取全部灵宠品阶羁绊状态
function getPetBondStatuses() {
  return PET_BONDS.map(bond => {
    const reqPets = SPIRIT_PETS.filter(p => p.tierId === bond.tierId);
    const ownedCount = reqPets.filter(p => (state.pets[p.id] || 0) > 0).length;
    return {
      bond,
      ownedCount,
      totalCount: reqPets.length,
      active: reqPets.length > 0 && ownedCount >= reqPets.length
    };
  });
}

function getPetBonuses() {
  let qi = 0, stone = 0, jade = 0, luck = 0, crit = 0, bt = 0, cdCut = 0;
  const maxG = getMaxGuardianSlots(state.prestige);
  const guards = (Array.isArray(state.guardianPets) ? state.guardianPets : [])
    .filter(gid => gid && gid !== state.activePet && (state.pets[gid] || 0) > 0)
    .slice(0, maxG);

  for (const pet of SPIRIT_PETS) {
    const lv = state.pets[pet.id] || 0;
    if (lv <= 0) continue;
    const isAct = state.activePet === pet.id;
    const isGuard = !isAct && guards.includes(pet.id);
    const mult = isAct ? 2.0 : (isGuard ? 1.5 : 1.0);
    qi += lv * pet.qiPerLv * mult;
    stone += lv * pet.stonePerLv * mult;
    jade += lv * pet.jadePerLv * mult;
    luck += lv * pet.luckPerLv * mult;
    crit += (pet.critAdd || 0) * mult;
    bt += 0;
    cdCut += (pet.cdCut || 0) * mult;
  }

  // 方案一：主战位 + 护法副位独立乘区（护法位按超出 1.0x 部分的 40% 叠加，严格控制上限）
  let lineupQi = 1, lineupStone = 1, lineupJade = 1;
  if (state.activePet && (state.pets[state.activePet] || 0) > 0) {
    const actM = getSinglePetIndMult(state.activePet, state.pets[state.activePet]);
    lineupQi = actM.qiMult;
    lineupStone = actM.stoneMult;
    lineupJade = actM.jadeMult;
  }
  for (const gid of guards) {
    const gM = getSinglePetIndMult(gid, state.pets[gid]);
    lineupQi += (gM.qiMult - 1) * 0.40;
    lineupStone += (gM.stoneMult - 1) * 0.40;
    lineupJade += (gM.jadeMult - 1) * 0.40;
  }

  // 方案三：品阶羁绊共鸣独立乘区
  let bondQiMult = 1, bondStoneMult = 1, bondJadeMult = 1, bondKarmaMult = 1;
  let critMultAdd = 0, chestMult = 1;
  for (const st of getPetBondStatuses()) {
    if (!st.active) continue;
    bondQiMult *= st.bond.qiMult;
    bondStoneMult *= st.bond.stoneMult;
    bondJadeMult *= st.bond.jadeMult;
    bondKarmaMult *= st.bond.karmaMult;
    critMultAdd += st.bond.critMultAdd || 0;
    chestMult *= st.bond.chestMult || 1;
  }

  return {
    qi, stone, jade, luck, crit, bt, cdCut,
    lineupQi, lineupStone, lineupJade,
    bondQiMult, bondStoneMult, bondJadeMult, bondKarmaMult,
    qiMult: lineupQi * bondQiMult,
    stoneMult: lineupStone * bondStoneMult,
    jadeMult: lineupJade * bondJadeMult,
    karmaMult: bondKarmaMult,
    critMultAdd,
    chestMult,
    activeGuardians: guards
  };
}

// 计算先天至宝随当前大境界（realmIdx 0..26）自动成长后的实时属性
function getSupremeRelicStats(rel, realmIdx = state.realmIdx) {
  const r = Math.max(0, Math.floor(realmIdx || 0));
  return {
    qiMult: Math.min(1e150, (rel.qiMult || 1) * Math.pow(rel.qiGrowth || 1, r)),
    stoneMult: Math.min(1e150, (rel.stoneMult || 1) * Math.pow(rel.stoneGrowth || 1, r)),
    jadeMult: (rel.jadeMult || 1) + r * (rel.jadePerRealm || 0),
    karmaAdd: (rel.karmaAdd || 0) + r * (rel.karmaPerRealm || 0),
    luckAdd: (rel.luckAdd || 0) + r * (rel.luckPerRealm || 0),
    btAdd: 0,
    critAdd: rel.critCap ? Math.min(rel.critCap, (rel.critAdd || 0) + r * (rel.critPerRealm || 0)) : ((rel.critAdd || 0) + r * (rel.critPerRealm || 0)),
    critMultAdd: (rel.critMultAdd || 0) + r * (rel.critMultPerRealm || 0),
    cdCut: rel.cdCap ? Math.min(rel.cdCap, (rel.cdCut || 0) + r * (rel.cdPerRealm || 0)) : ((rel.cdCut || 0) + r * (rel.cdPerRealm || 0)),
    petExpMult: (rel.petExpMult || 1) + r * (rel.petExpPerRealm || 0)
  };
}

// 汇总所有已获得宝物与三大先天至宝加成
function getRelicBonuses() {
  let qiAdd = 0, stoneAdd = 0, jadeAdd = 0, luckAdd = 0, btAdd = 0, critAdd = 0, karmaAdd = 0, critMultAdd = 0, cdCut = 0;
  let qiMult = 1, stoneMult = 1, jadeMult = 1, petExpMult = 1;
  for (const rel of RELICS) {
    const lv = state.relics[rel.id] || 0;
    if (lv <= 0) continue;
    if (rel.unique) {
      const st = getSupremeRelicStats(rel, state.realmIdx);
      qiMult *= st.qiMult;
      stoneMult *= st.stoneMult;
      jadeMult *= st.jadeMult;
      petExpMult *= st.petExpMult;
      karmaAdd += st.karmaAdd;
      luckAdd += st.luckAdd;
      btAdd += st.btAdd;
      critAdd += st.critAdd;
      critMultAdd += st.critMultAdd;
      cdCut += st.cdCut;
    } else {
      qiAdd += lv * (rel.qiPerLv || 0);
      stoneAdd += lv * (rel.stonePerLv || 0);
      jadeAdd += lv * (rel.jadePerLv || 0);
      luckAdd += lv * (rel.luckPerLv || 0);
      btAdd += 0;
      critAdd += Math.min(0.15, lv * (rel.critPerLv || 0));
      karmaAdd += lv * (rel.karmaPerLv || 0);
    }
  }
  return { qiAdd, stoneAdd, jadeAdd, luckAdd, btAdd, critAdd, karmaAdd, critMultAdd, cdCut, qiMult, stoneMult, jadeMult, petExpMult };
}

// 综合宝物掉落概率倍率
function getTreasureLuckMultiplier() {
  let upgLuck = 0;
  for (const u of LUCK_UPGRADES) {
    upgLuck += (state.luckUpgrades[u.id] || 0) * u.luckPerLv;
  }
  const pb = getPetBonuses();
  const rb = getRelicBonuses();
  const karmaLuck = (state.karmaPerks.k_luck || 0) * 0.30;
  return 1 + upgLuck + pb.luck + rb.luckAdd + karmaLuck + getVeinBonuses().luck + getJadeSanctuaryBonuses().luck + getPhysiqueBonuses().luckAdd;
}

// 获取某个品阶当前的实时掉率
function getRelicTierLiveRate(tierId) {
  const tier = RELIC_TIERS.find(t => t.id === tierId);
  if (!tier) return 0;
  if (tier.reqPrestige && state.prestige < tier.reqPrestige) return 0;
  const luck = getTreasureLuckMultiplier();
  if (tierId === 'supreme') {
    // 先天至宝概率绝对恒定，不受任何气运倍率增幅
    return tier.baseRate;
  }
  const caps = { faqi: 0.35, lingqi: 0.15, fabao: 0.05, lingbao: 0.015, xianqi: 0.003 };
  return Math.min(caps[tierId] || 0.25, tier.baseRate * luck);
}

// 综合灵宠结缘概率倍率
function getPetLuckMultiplier() {
  let upgLuck = 0;
  for (const u of PET_LUCK_UPGRADES) {
    upgLuck += (state.petLuckUpgrades[u.id] || 0) * u.luckPerLv;
  }
  const pb = getPetBonuses();
  const karmaLuck = (state.karmaPerks.k_luck || 0) * 0.30;
  return 1 + upgLuck + pb.luck * 0.5 + karmaLuck + getVeinBonuses().luck + getJadeSanctuaryBonuses().luck + getPhysiqueBonuses().luckAdd * 0.6;
}

// 获取某个灵宠品阶的实时结缘概率
function getPetTierLiveRate(tierId) {
  const tier = PET_TIERS.find(t => t.id === tierId);
  if (!tier) return 0;
  if (tier.reqPrestige && state.prestige < tier.reqPrestige) return 0;
  const luck = getPetLuckMultiplier();
  const caps = { lingshou: 0.30, sixiang: 0.10, ruishou: 0.025, honghuang: 0.004 };
  return Math.min(caps[tierId] || 0.25, tier.baseRate * luck);
}



// 汇总洞府灵脉建筑加成（灵石扩建，轮回重置）
function getVeinBonuses() {
  const v = state.veins || {};
  return {
    qi: (v.v_qi || 0) * 0.35,
    petExp: (v.v_pet || 0) * 0.12,
    luck: (v.v_luck || 0) * 0.08,
    stone: (v.v_stone || 0) * 0.40
  };
}

// 汇总仙玉永久圣殿加成（仙玉扩建，轮回永久保留）
function getJadeSanctuaryBonuses() {
  const js = state.jadeSanctuaries || {};
  return {
    qi: (js.js_qi || 0) * 0.15,
    petExp: (js.js_pet || 0) * 0.12,
    luck: (js.js_luck || 0) * 0.10,
    karma: (js.js_karma || 0) * 0.08
  };
}

function getBaseTickStone() {
  const world = getWorld();
  const realm = getRealm();
  const flat = getArtsFlatGains();
  return Math.max(1, (6 * world.stoneMult + flat.stoneAdd) * realm.stoneBonus * 0.35 * getStoneMultiplier());
}

// 多档燃石修炼配置（二/三档带保底消耗，彻底堵死 1 灵石白嫖）
const BURN_TIERS = [
  { tier: 0, name: '关',   short: '关',   qiMult: 1.0, petMult: 1.0, extraRoll: 0, baseMult: 0,   pct: 0,    desc: '关闭燃石修炼' },
  { tier: 1, name: '燃石', short: '燃石', qiMult: 2.5, petMult: 1.6, extraRoll: 0, baseMult: 2.5, pct: 0,    desc: '2.5x 修为、1.6x 灵宠经验（消耗 2.5x 基础单次灵石）' },
  { tier: 2, name: '焚脉', short: '焚脉', qiMult: 5.0, petMult: 2.5, extraRoll: 0, baseMult: 8.0, pct: 0.05, desc: '5.0x 修为、2.5x 灵宠经验（消耗 max(8x基础, 持有5%)）' },
  { tier: 3, name: '燃界', short: '燃界', qiMult: 9.0, petMult: 4.0, extraRoll: 1, baseMult: 20.0,pct: 0.15, desc: '9.0x 修为、4.0x 灵宠经验、+1次寻宝/结缘（消耗 max(20x基础, 持有15%)）' }
];

function getBurnTierCfg(tier = state.burnTier) {
  const t = Math.min(3, Math.max(0, Math.floor(tier || 0)));
  return BURN_TIERS[t] || BURN_TIERS[0];
}

function getBurnStoneCost(tier = state.burnTier) {
  const cfg = getBurnTierCfg(tier);
  if (cfg.tier <= 0) return 0;
  const baseTick = getBaseTickStone();
  const floorCost = Math.max(cfg.tier === 1 ? 80 : cfg.tier === 2 ? 400 : 1500, Math.round(baseTick * cfg.baseMult));
  const pctCost = cfg.pct > 0 ? Math.floor(Math.max(0, state.stones) * cfg.pct) : 0;
  return Math.max(floorCost, pctCost);
}

// 渡劫避雷阵：全境界统一消耗 80% 巅峰（峰值）灵石（带 50x 基础单次灵石保底，仅失败扣费、允许倒欠！）
function getThunderArrayRatio(targetRealmIdx = state.realmIdx + 1) {
  return 0.80; // 全境界统一 80% 巅峰灵石
}

function getThunderArrayCost(targetRealmIdx = state.realmIdx + 1) {
  const ratio = getThunderArrayRatio(targetRealmIdx);
  const peak = Math.max(0, state.stones, state.peakStones || 0);
  const floorCost = Math.max(5000, Math.round(getBaseTickStone() * 50));
  const pctCost = Math.floor(peak * ratio);
  // 全境界统一按 80% 巅峰灵石计费（仅渡劫失败时扣费，成功不收费）
  return Math.max(5000, Math.max(floorCost, pctCost));
}

// 狂点抗劫 QTE 参数（随目标大境界提升逐步衰减；大后期含连败叠加最高封顶 10.0%！）
function getTribulationQteConfig(targetRealmIdx = state.realmIdx + 1, streak = state.tribFailStreak) {
  const r = Math.max(4, Math.floor(targetRealmIdx || 4));
  const extraSteps = Math.max(0, Math.floor(streak || 0) - 3);
  let baseCap, failStep, hardCap, perTap;

  if (r <= 8) {
    // 人界（化神 ~ 渡劫）：基础 25% -> 20%，每次连败 +5%，最高 50%，单次点击 +0.50%
    baseCap = 0.25 - (r - 4) * 0.0125;
    failStep = 0.05;
    hardCap = 0.50;
    perTap = 0.005;
  } else if (r <= 16) {
    // 仙界（人仙 ~ 大罗金仙）：基础 16% -> 10%，每次连败 +2.5%，硬上限 28% -> 18%，单次点击 +0.30%
    const t = (r - 9) / 7;
    baseCap = 0.16 - t * 0.06;
    failStep = 0.025;
    hardCap = 0.28 - t * 0.10;
    perTap = 0.003;
  } else if (r <= 20) {
    // 至高（准圣 ~ 界尊）：基础 8.0% -> 6.0%，每次连败 +1.5%，硬上限 14.0% -> 11.0%，单次点击 +0.20%
    const t = (r - 17) / 3;
    baseCap = 0.08 - t * 0.02;
    failStep = 0.015;
    hardCap = 0.14 - t * 0.03;
    perTap = 0.002;
  } else {
    // 大后期 · 超脱 / 终极 / 无尽（宙尊 ~ 创世大天尊及无尽升阶）：基础 5% -> 4%，每次连败 +1%，绝对死锁最高 10.0%！
    baseCap = r >= 25 ? 0.04 : 0.05;
    failStep = 0.01;
    hardCap = 0.10;
    perTap = r >= 25 ? 0.001 : 0.0015;
  }

  const maxBonus = Math.min(hardCap, baseCap + extraSteps * failStep);
  return {
    baseCap,
    failStep,
    hardCap,
    maxBonus,
    perTap
  };
}

function getQiMultiplier() {
  const art = getArtifact();
  const pill = getActivePill();
  const pb = getPhysiqueBonuses();
  const petB = getPetBonuses();
  const relB = getRelicBonuses();
  const kQiLv = state.karmaPerks.k_qi || 0;
  const karmaQiMult = 1 + kQiLv * 0.03;
  const linearPerm = 1 + state.prestige * 0.20 + kQiLv * 0.35 + pb.qi + petB.qi + relB.qiAdd + getVeinBonuses().qi + getJadeSanctuaryBonuses().qi;
  const ascendMult = getCurrentAscensionStats().qiMult;
  return art.qiMult * (pill ? pill.qiMult : 1) * linearPerm * karmaQiMult * ascendMult * relB.qiMult * pb.qiMult * (petB.qiMult || 1) * getActiveEventQiMult();
}

function getStoneMultiplier() {
  const art = getArtifact();
  const pill = getActivePill();
  const pb = getPhysiqueBonuses();
  const petB = getPetBonuses();
  const relB = getRelicBonuses();
  const kStoneLv = state.karmaPerks.k_stone || 0;
  const karmaStoneMult = 1 + kStoneLv * 0.10;
  const linearPerm = 1 + state.prestige * 0.25 + kStoneLv * 0.50 + pb.stone + petB.stone + relB.stoneAdd + getVeinBonuses().stone;
  const ascendMult = getCurrentAscensionStats().stoneMult;
  return art.stoneMult * (pill ? pill.stoneMult : 1) * linearPerm * karmaStoneMult * ascendMult * relB.stoneMult * pb.stoneMult * (petB.stoneMult || 1);
}

function getJadeMultiplier() {
  const pb = getPhysiqueBonuses();
  const petB = getPetBonuses();
  const relB = getRelicBonuses();
  return (1 + state.karmaPerks.k_jade * 0.25 + pb.jade + petB.jade + relB.jadeAdd) * relB.jadeMult * pb.jadeMult * (petB.jadeMult || 1) * getCurrentAscensionStats().jadeMult;
}

function getKarmaOnReincarnate(includePreview = false) {
  if (state.realmIdx < 4) return 0;
  const reqR = getReincarnateReqRealm(state.prestige);
  if (!includePreview && state.realmIdx < reqR) return 0;
  const pb = getPhysiqueBonuses();
  const petB = getPetBonuses();
  const relB = getRelicBonuses();
  const ascMult = getCurrentAscensionStats().karmaMult;
  const subMult = 1 + state.subIdx * 0.20;
  const rawBase = 4 * Math.pow(1.52, Math.max(0, state.realmIdx - 4)) * subMult * ascMult;
  const base = Math.floor(Math.min(1e280, Number.isFinite(rawBase) ? rawBase : 1e280));
  const perkKarmaMult = 1 + (state.karmaPerks.k_karma || 0) * 0.15;
  const total = base * (1 + pb.karma + relB.karmaAdd + getJadeSanctuaryBonuses().karma) * pb.karmaMult * (petB.karmaMult || 1) * perkKarmaMult;
  return Math.max(1, Math.floor(Math.min(1e300, Number.isFinite(total) ? total : 1e300)));
}

function getNextRealmLabel() {
  const pend = getPendingAscensionStage();
  if (pend) return `${pend.icon} 待${pend.btnLabel}`;
  if (state.subIdx < 3) return `${getRealm().name} · ${SUB_REALMS[state.subIdx + 1]}`;
  const next = getRealmByIdx(state.realmIdx + 1);
  return `${next.name} · 初期`;
}
