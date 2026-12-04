/* ============================================================================
   核心修仙引擎 — 吐纳、手动破境特效、渡劫飞升、重生轮回、秘宝与音效
   ============================================================================ */
let audioCtx = null;

function playBreakthroughSound(type = 'minor') {
  if (!state.sfxEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const notes = type === 'fail'
      ? [220.0, 185.0, 146.83]
      : type === 'ascend'
        ? [261.63, 329.63, 392.0, 523.25, 659.25, 783.99]
        : type === 'major'
          ? [293.66, 440.0, 587.33, 880.0]
          : [392.0, 523.25, 659.25];

    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type === 'minor' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + (type === 'minor' ? 0.55 : 0.95));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 1.0);
    });
  } catch (_) {}
}

function playThunderTribulationSound(mode = 'strike', tapLevel = 1) {
  if (!state.sfxEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;

    if (mode === 'tap') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      const freq = 320 + Math.min(50, tapLevel) * 14;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.35, now + 0.09);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
      return;
    }

    // 雷劫轰鸣 + 高压电弧炸裂音效
    const bass = audioCtx.createOscillator();
    const bassGain = audioCtx.createGain();
    bass.type = 'sawtooth';
    bass.frequency.setValueAtTime(115, now);
    bass.frequency.exponentialRampToValueAtTime(38, now + 0.55);
    bassGain.gain.setValueAtTime(0.14, now);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    bass.connect(bassGain);
    bassGain.connect(audioCtx.destination);
    bass.start(now);
    bass.stop(now + 0.62);

    [880, 1240, 660, 1480].forEach((f, idx) => {
      const spark = audioCtx.createOscillator();
      const sg = audioCtx.createGain();
      spark.type = 'square';
      spark.frequency.setValueAtTime(f, now + idx * 0.045);
      sg.gain.setValueAtTime(0.045, now + idx * 0.045);
      sg.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.09);
      spark.connect(sg);
      sg.connect(audioCtx.destination);
      spark.start(now + idx * 0.045);
      spark.stop(now + idx * 0.045 + 0.10);
    });
  } catch (_) {}
}


// 9 大逆天体质专属觉醒音效（最后三大圣体自带史诗级交响和弦）
function playPhysiqueSound(phId) {
  if (!state.sfxEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;

    const presets = {
      ph_heart:    { wave: 'sine',     step: 0.07, dur: 0.8,  notes: [523.25, 659.25, 783.99, 1046.5, 1318.5] },
      ph_blood:    { wave: 'sawtooth', step: 0.08, dur: 0.9,  notes: [146.83, 174.61, 220.0, 293.66, 220.0, 349.23] },
      ph_bone:     { wave: 'triangle', step: 0.08, dur: 1.0,  notes: [261.63, 392.0, 523.25, 659.25, 783.99] },
      ph_eye:      { wave: 'sine',     step: 0.07, dur: 1.0,  notes: [329.63, 493.88, 659.25, 987.77, 1318.5] },
      ph_dao:      { wave: 'triangle', step: 0.09, dur: 1.1,  notes: [220.0, 329.63, 440.0, 554.37, 659.25, 880.0] },
      ph_ancient:  { wave: 'sawtooth', step: 0.08, dur: 1.1,  notes: [130.81, 196.0, 261.63, 329.63, 392.0, 523.25] },
      ph_eternal:  { wave: 'triangle', step: 0.07, dur: 1.5,  notes: [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5, 1318.5] },
      ph_chaos:    { wave: 'sawtooth', step: 0.08, dur: 1.6,  notes: [110.0, 164.81, 220.0, 261.63, 329.63, 440.0, 659.25, 880.0] },
      ph_hongmeng: { wave: 'triangle', step: 0.07, dur: 1.9,  notes: [130.81, 196.0, 261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5, 1567.98] }
    };
    const cfg = presets[phId] || presets.ph_eternal;

    cfg.notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = cfg.wave;
      osc.frequency.setValueAtTime(freq, now + i * cfg.step);
      gain.gain.setValueAtTime(0.001, now + i * cfg.step);
      const peak = cfg.wave === 'sawtooth' ? 0.065 : 0.11;
      gain.gain.exponentialRampToValueAtTime(peak, now + i * cfg.step + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * cfg.step + cfg.dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * cfg.step);
      osc.stop(now + i * cfg.step + cfg.dur + 0.05);
    });
  } catch (_) {}
}


// 宝物与先天至宝掉落判定（支持单次吐纳、离线批量与开秘宝加成）
function rollRelicDrops(trials = 1, silent = false, rateBoost = 1) {
  const n = Math.max(1, trials);
  const droppedSupreme = [];

  // 1. 最高境界 · 三大先天至宝（概率绝对恒定，不受气运及秘宝/飞升 rateBoost 增幅，单次总判定！）
  const unownedSupreme = RELICS.filter(r => r.unique && !(state.relics[r.id] > 0));
  if (unownedSupreme.length > 0) {
    const pSup = getRelicTierLiveRate('supreme');
    const chance = n === 1 ? pSup : (1 - Math.pow(1 - pSup, n));
    if (Math.random() < chance) {
      const sup = unownedSupreme[Math.floor(Math.random() * unownedSupreme.length)];
      state.relics[sup.id] = 1;
      state.totalRelicsFound = (state.totalRelicsFound || 0) + 1;
      droppedSupreme.push(sup);
    }
  }

  for (const sup of droppedSupreme) {
    addLog(`🌌 <span class="feed-fuchsia">【鸿蒙异象 · 逆天机缘！】</span>竟寻得唯一先天至宝 <span class="feed-amber">${sup.icon}「${sup.name}」</span>！`, 'major');
    playPhysiqueSound('ph_hongmeng');
    showBreakthroughAnimation({
      type: 'ascend',
      kicker: '鸿蒙降世 · 万古难遇 · 先天至宝',
      icon: sup.icon,
      title: `寻得先天至宝「${sup.name}」`,
      subtitle: sup.desc,
      rewards: ['唯一至宝 · 固定独立乘区', '轮回永久保留', '诸天顶级气运']
    });
  }

  // 2. 五品常规宝物（法器 -> 仙器/神器），重复获得自动升级
  const normalTiers = ['xianqi', 'lingbao', 'fabao', 'lingqi', 'faqi'];
  let foundAny = droppedSupreme.length > 0;

  for (const tid of normalTiers) {
    const p = Math.min(0.45, getRelicTierLiveRate(tid) * rateBoost);
    if (p <= 0) continue;
    let hits = 0;
    if (n === 1) {
      if (Math.random() < p) hits = 1;
    } else {
      const expected = n * p;
      hits = Math.floor(expected) + (Math.random() < (expected % 1) ? 1 : 0);
    }
    if (hits <= 0) continue;

    const pool = RELICS.filter(r => r.tier === tid);
    const tierObj = RELIC_TIERS.find(t => t.id === tid);
    for (let i = 0; i < hits; i++) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      state.relics[pick.id] = (state.relics[pick.id] || 0) + 1;
      state.totalRelicsFound = (state.totalRelicsFound || 0) + 1;
      foundAny = true;
      if (!silent) {
        const lv = state.relics[pick.id];
        const isHigh = tid === 'xianqi' || tid === 'lingbao';
        const tag = lv === 1 ? '新获得' : `重复强化 → Lv.${lv}`;
        addLog(`🏺 寻宝奇遇！获得【<span class="${isHigh ? 'feed-fuchsia' : 'feed-amber'}">${tierObj.name}</span>】<span class="feed-strong">${pick.icon} ${pick.name}</span>（${tag}）！`, isHigh ? 'major' : 'treasure');
        if (isHigh) {
          showToast(`🏺 鸿运当头！获得${tierObj.name}「${pick.name}」(${tag})`, 'fuchsia');
        } else if (lv === 1) {
          showToast(`🏺 获得${tierObj.name}「${pick.name}」`, 'amber');
        }
      }
    }
    // 单次吐纳最多掉落 1 件常规宝物（优先高品阶）
    if (n === 1 && hits > 0) break;
  }

  if (foundAny && activeTab === 'relics' && !silent) {
    renderActiveTab();
  }
}


// 上古灵宠随机结缘判定（与至宝相同：吐纳与开秘宝触发，重复结缘自动升级！）

// 仅出战灵宠随吐纳获得经验并自动升级（最高 250 级）
function grantPetExp(petId, amount, silent = false) {
  if (!petId || amount <= 0) return;
  const lv = state.pets[petId] || 0;
  if (lv <= 0 || lv >= PET_MAX_LEVEL) return;

  const pet = SPIRIT_PETS.find(x => x.id === petId);
  if (!pet) return;

  state.petExp[petId] = (state.petExp[petId] || 0) + amount;
  let leveledUp = 0;
  while (state.pets[petId] < PET_MAX_LEVEL) {
    const req = getPetExpRequired(petId, state.pets[petId]);
    if (req <= 0 || state.petExp[petId] < req) break;
    state.petExp[petId] -= req;
    state.pets[petId]++;
    leveledUp++;
  }
  if (state.pets[petId] >= PET_MAX_LEVEL) {
    state.pets[petId] = PET_MAX_LEVEL;
    state.petExp[petId] = 0;
  }

  if (leveledUp > 0 && !silent) {
    const newLv = state.pets[petId];
    const isMax = newLv >= PET_MAX_LEVEL;
    addLog(
      `🐉 <span class="${isMax ? 'feed-fuchsia' : 'feed-emerald'}">灵宠进阶！</span>出战神兽 <span class="feed-strong">${pet.icon} ${pet.name}</span> 升至 <span class="feed-amber">Lv.${newLv}${isMax ? '（满级大圆满！）' : ''}</span>！`,
      isMax ? 'major' : 'treasure'
    );
    if (isMax) {
      showToast(`🐉「${pet.name}」已臻至 Lv.${PET_MAX_LEVEL} 满级大圆满！`, 'fuchsia');
    } else {
      showToast(`🐉「${pet.name}」升级至 Lv.${newLv}！`, 'emerald');
    }
    if (activeTab === 'pets') renderActiveTab();
  }
}

function rollPetDrops(trials = 1, silent = false, rateBoost = 1) {
  const n = Math.max(1, trials);
  const tierOrder = ['honghuang', 'ruishou', 'sixiang', 'lingshou'];
  let foundAny = false;

  for (const tid of tierOrder) {
    const p = Math.min(0.45, getPetTierLiveRate(tid) * rateBoost);
    if (p <= 0) continue;
    let hits = 0;
    if (n === 1) {
      if (Math.random() < p) hits = 1;
    } else {
      const expected = n * p;
      hits = Math.floor(expected) + (Math.random() < (expected % 1) ? 1 : 0);
    }
    if (hits <= 0) continue;

    const pool = SPIRIT_PETS.filter(pet => pet.tierId === tid);
    const tierObj = PET_TIERS.find(t => t.id === tid);
    for (let i = 0; i < hits; i++) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      const prevLv = state.pets[pick.id] || 0;
      state.totalPetsFound = (state.totalPetsFound || 0) + 1;
      foundAny = true;

      if (prevLv === 0) {
        state.pets[pick.id] = 1;
        state.petExp[pick.id] = 0;
        if (!state.activePet) state.activePet = pick.id;
        if (!silent) {
          const isRare = tid === 'honghuang' || tid === 'ruishou';
          addLog(`🐉 灵兽奇遇！初次结缘【<span class="${isRare ? 'feed-fuchsia' : 'feed-emerald'}">${tierObj.name}</span>】<span class="feed-strong">${pick.icon} ${pick.name}</span>（Lv.1 认主，派遣出战即可随吐纳升级）！`, isRare ? 'major' : 'treasure');
          if (tid === 'honghuang') {
            playPhysiqueSound('ph_chaos');
            showBreakthroughAnimation({
              type: 'ascend',
              kicker: '太古异象 · 万兽朝拜 · 神兽认主',
              icon: pick.icon,
              title: `结缘「${pick.name}」`,
              subtitle: pick.desc,
              rewards: [tierObj.name, `出战随吐纳升级(上限${PET_MAX_LEVEL}级)`, '出战享双倍(2x)加持']
            });
          } else {
            showToast(`🐉 初次结缘${tierObj.name}「${pick.name}」！`, isRare ? 'fuchsia' : 'emerald');
          }
        }
      } else if (prevLv < PET_MAX_LEVEL) {
        // 重复结缘：转化为该灵宠当前等级 5% 经验（需出战吐纳为主力升级方式）
        const bonusExp = Math.max(25, Math.floor(getPetExpRequired(pick.id, prevLv) * 0.05));
        grantPetExp(pick.id, bonusExp, silent);
        if (!silent) {
          addLog(`🐉 灵兽重逢！再次遇见 <span class="feed-strong">${pick.icon} ${pick.name}</span>，转化为 <span class="feed-emerald">+${fmt(bonusExp)} 灵宠经验</span>！`, 'treasure');
        }
      } else {
        // 已满级 250 级：重复结缘化为仙玉馈赠
        const jadeGift = Math.max(1, Math.round((tierObj.maxJadeReward || 10) * getJadeMultiplier()));
        state.jade += jadeGift;
        if (!silent) {
          addLog(`🐉 满级灵兽馈赠！<span class="feed-strong">${pick.icon} ${pick.name}</span> 献上 <span class="feed-emerald">+${fmt(jadeGift)} 仙玉</span>！`, 'treasure');
        }
      }
    }
    if (n === 1 && hits > 0) break;
  }

  if (foundAny && activeTab === 'pets' && !silent) {
    renderActiveTab();
  }
}

function performMeditate(silent = false, batchScale = 1) {
  const scale = Math.max(1, batchScale);
  const world = getWorld();
  const realm = getRealm();
  const flat = getArtsFlatGains();
  const pill = getActivePill();

  // 丹药消耗
  if (pill) {
    const used = Math.min(state.pills[pill.id], Math.round(scale));
    state.pills[pill.id] = Math.max(0, state.pills[pill.id] - used);
    if (state.pills[pill.id] <= 0 && !silent) {
      addLog(`💊 <span class="feed-strong">${pill.name}</span> 已耗尽。`, 'treasure');
      showToast(`💊 ${pill.name} 已用完`, 'amber');
    }
  }

  // 逆天体质（血域魔体/混沌神体/鸿蒙至尊体）、灵宠与宝物暴击加成
  const hasBlood = state.physiques.includes('ph_blood');
  const phB = getPhysiqueBonuses();
  const petB = getPetBonuses();
  const relB = getRelicBonuses();
  const critChance = Math.min(0.95, (hasBlood ? 0.22 : 0.05) + phB.critAdd + petB.crit + relB.critAdd + getCurrentAscensionStats().critAdd);
  const isCrit = Math.random() < critChance;
  const critMult = isCrit ? ((hasBlood ? 2.1 : 1.8) + phB.critMultAdd + relB.critMultAdd + (petB.critMultAdd || 0)) : 1.0;

  const totalTicksBatch = Math.max(1, Math.round(scale));
  const stonePerTick = Math.max(1,
    (6 * world.stoneMult + flat.stoneAdd) * realm.stoneBonus * 0.35 * getStoneMultiplier() * critMult * (0.9 + Math.random() * 0.2)
  );
  const stoneGain = Math.max(1, Math.round(stonePerTick * totalTicksBatch));

  // 🔥 多档燃石修炼超载判定（支持后台/离线批量按实际可负担次数逐次结算，不再因整批买不起而全部跳过！）
  let activeBurnCfg = BURN_TIERS[0];
  let burnSpent = 0;
  let burnedTicks = 0;
  const reqBurnTier = state.burnTier || 0;
  if (reqBurnTier > 0) {
    const cfg = getBurnTierCfg(reqBurnTier);
    const baseTick = getBaseTickStone();
    const floorCost = Math.max(cfg.tier === 1 ? 80 : cfg.tier === 2 ? 400 : 1500, Math.round(baseTick * cfg.baseMult));
    if (totalTicksBatch === 1) {
      if (state.stones > 0) {
        const singleCost = getBurnStoneCost(reqBurnTier);
        if (state.stones >= singleCost) {
          state.stones -= singleCost;
          burnSpent = singleCost;
          burnedTicks = 1;
          activeBurnCfg = cfg;
        }
      }
      state.stones += stoneGain;
    } else {
      let simStones = state.stones;
      let rem = totalTicksBatch;
      // 1) 负债状态下先偿还债务
      if (simStones < 0 && stonePerTick > 0) {
        const payTicks = Math.min(rem, Math.ceil(-simStones / stonePerTick));
        simStones += payTicks * stonePerTick;
        rem -= payTicks;
      }
      // 2) 百分比消耗阶段（持有灵石 * pct > floorCost）
      if (cfg.pct > 0 && rem > 0 && simStones > 0) {
        let steps = 0;
        while (rem > 0 && Math.floor(simStones * cfg.pct) > floorCost && steps < 400) {
          const c = Math.floor(simStones * cfg.pct);
          simStones = simStones - c + stonePerTick;
          burnSpent += c;
          burnedTicks++;
          rem--;
          steps++;
        }
        if (rem > 0 && Math.floor(simStones * cfg.pct) > floorCost) {
          const r = 1 - cfg.pct;
          const rPow = Math.pow(r, rem);
          const sEnd = simStones * rPow + stonePerTick * (1 - rPow) / cfg.pct;
          const cTot = Math.max(0, Math.floor(simStones + rem * stonePerTick - sEnd));
          burnSpent += cTot;
          burnedTicks += rem;
          simStones = sEnd;
          rem = 0;
        }
      }
      // 3) 保底消耗阶段（攒够 floorCost 即自动烧 1 次）
      if (rem > 0) {
        const maxB = floorCost > 0 ? Math.floor((simStones + Math.max(0, rem - 1) * stonePerTick) / floorCost) : rem;
        const k = Math.max(0, Math.min(rem, maxB));
        const cTot = k * floorCost;
        burnSpent += cTot;
        burnedTicks += k;
        simStones = simStones + rem * stonePerTick - cTot;
      }
      state.stones = Math.round(simStones);
      if (burnedTicks > 0) activeBurnCfg = cfg;
    }
  } else {
    state.stones += stoneGain;
  }

  const burnedThisTick = burnedTicks > 0;
  const effectiveBurnQiMult = burnedThisTick
    ? ((totalTicksBatch - burnedTicks) + burnedTicks * activeBurnCfg.qiMult) / totalTicksBatch
    : 1.0;
  const effectiveBurnPetMult = burnedThisTick
    ? ((totalTicksBatch - burnedTicks) + burnedTicks * activeBurnCfg.petMult) / totalTicksBatch
    : 1.0;

  const qiGain = Math.max(1, Math.round(
    (world.qiBase + flat.qiAdd) * getQiMultiplier() * critMult * effectiveBurnQiMult * (0.92 + Math.random() * 0.16) * totalTicksBatch
  ));

  const reqQi = getQiRequired();
  const wasReady = state.qi >= reqQi;
  // 允许最多溢出至 125% 上限，避免挂机溢出浪费但必须手动破境
  state.qi = Math.min(Math.floor(reqQi * 1.25), state.qi + qiGain);
  if (state.stones > (state.peakStones || 0)) state.peakStones = state.stones;
  state.totalTicks += totalTicksBatch;

  if (!silent) {
    triggerMeditateAnim();
    if (typeof spawnCultivatePopup === 'function') spawnCultivatePopup(qiGain, stoneGain, isCrit);
    cooldownRemaining = getCooldownSeconds();
    const critTag = isCrit ? ' <span class="feed-amber">[顿悟暴击!]</span>' : '';
    const burnTag = burnedThisTick ? ` <span class="feed-fuchsia">[${activeBurnCfg.name} -${fmt(burnSpent)}]</span>` : '';
    addLog(`${world.icon} 在<span class="feed-strong">${world.name}</span>吐纳周天${critTag}${burnTag}：<span class="feed-strong">+${fmt(qiGain)} 修为</span>，<span class="feed-amber">+${fmt(stoneGain)} 灵石</span>。`);
    if (!wasReady && state.qi >= reqQi && !state.autoBreakthrough) {
      showToast('⚡ 灵气已圆满！点击「突破境界」破关晋阶！', 'amber');
    }
  }

  // 机缘秘宝掉落
  const chestOdds = Math.min(0.45, world.chestRate * getJadeMultiplier());
  const chestsFound = scale === 1
    ? (Math.random() < chestOdds ? 1 : 0)
    : Math.floor(scale * chestOdds + (Math.random() < ((scale * chestOdds) % 1) ? 1 : 0));

  if (chestsFound > 0) {
    state.chests += chestsFound;
    if (!silent) {
      addLog(`🎁 游历奇遇！发现 <span class="feed-emerald">${chestsFound} 个机缘秘宝</span>！`, 'treasure');
    }
  }

  // 出战与护法灵宠随吐纳获取经验（主战 100% 经验，护法副位 50% 经验，最高 250 级）
  const activeCanExp = state.activePet && (state.pets[state.activePet] || 0) > 0 && state.pets[state.activePet] < PET_MAX_LEVEL;
  const guardIdsForExp = (petB.activeGuardians || []).filter(gid => (state.pets[gid] || 0) > 0 && state.pets[gid] < PET_MAX_LEVEL);
  if (activeCanExp || guardIdsForExp.length > 0) {
    const veinPetMult = 1 + getVeinBonuses().petExp + getJadeSanctuaryBonuses().petExp;
    const burnPetMult = effectiveBurnPetMult;
    const petExpGain = Math.max(1, Math.round(
      (5 + state.realmIdx * 1.5) * (isCrit ? 1.35 : 1.0) * (pill ? 1.15 : 1.0) * (state.ascended ? 1.2 : 1.0) * veinPetMult * burnPetMult * (relB.petExpMult || 1) * (phB.petExpMult || 1) * scale
    ));
    if (activeCanExp) grantPetExp(state.activePet, petExpGain, silent);
    const guardExpGain = Math.max(1, Math.round(petExpGain * 0.50));
    for (const gid of guardIdsForExp) {
      grantPetExp(gid, guardExpGain, silent);
    }
  }

  // 宝物与三大先天至宝寻宝判定 + 上古灵宠结缘判定（三档「燃界」额外 +1 次判定）
  const extraTrials = (burnedTicks > 0 && activeBurnCfg.extraRoll > 0) ? Math.round(burnedTicks * activeBurnCfg.extraRoll) : 0;
  rollRelicDrops(scale + extraTrials, silent, 1);
  rollPetDrops(scale + extraTrials, silent, 1);

  // ⚡ 前台吐纳时低概率触发「天机异动（机缘与劫难）」
  if (!silent && scale === 1 && typeof trySpawnRandomEvent === 'function') {
    trySpawnRandomEvent();
  }

  // ⚡ 自动突破（涵盖小境界、大境界与渡劫飞升，支持前台与后台/离线闭关）
  if (state.autoBreakthrough && (canBreakthrough() || canAscendNow())) {
    let safety = 0;
    while (state.autoBreakthrough && safety < 24 && (canBreakthrough() || canAscendNow())) {
      safety++;
      if (canAscendNow()) {
        if (!attemptAscension(true, silent)) break;
      } else {
        if (!attemptBreakthrough(true, silent)) break;
      }
    }
  }

  hudDirty = true;
}

let tribulationInProgress = false;

// 突破境界（化神及以上的大境界突破必须渡过专属雷劫；手动画出渡劫雷电Pop-Out，连续3次失败触发10秒狂点抗劫！）
function attemptBreakthrough(isAuto = false, silent = false) {
  if (tribulationInProgress) return false;
  if (canAscendNow()) {
    return attemptAscension(isAuto, silent);
  }
  if (!canBreakthrough()) {
    if (!isAuto && !silent) showToast('修为尚未圆满，请继续打坐吐纳。', 'amber');
    return false;
  }

  const req = getQiRequired();
  const baseChance = getBreakthroughChance();
  const beforeRealmIdx = state.realmIdx;
  const beforeSubIdx = state.subIdx;
  const isNextMajor = state.subIdx === 3;
  const targetRealmIdx = isNextMajor ? (state.realmIdx + 1) : state.realmIdx;
  const isThunderTrib = isNextMajor && targetRealmIdx >= 4;
  const tribName = isThunderTrib ? getTribulationName(targetRealmIdx) : null;
  const skipTrib = isThunderTrib && Boolean(state.skipTribulationAnim);

  const finalizeBreakthrough = (bonusChance = 0, fromPopout = false) => {
    const chance = Math.min(1.0, baseChance + bonusChance);
    const bonusTag = bonusChance > 0 ? `（含狂点抗劫 +${(bonusChance * 100).toFixed(1)}%）` : '';

    // ⚡ 渡劫避雷阵判定（仅大境界雷劫生效；负债状态下禁止开启；成功不收费，仅失败时原价扣费并允许倒欠！）
    let usedArray = false;
    let arrayCost = 0;
    let arrayRatioPct = 0;
    if (isThunderTrib && state.useThunderArray) {
      if (state.stones >= 0) {
        arrayRatioPct = Math.round(getThunderArrayRatio(targetRealmIdx) * 100);
        arrayCost = getThunderArrayCost(targetRealmIdx);
        usedArray = true;
      } else {
        state.useThunderArray = false;
        if (!silent) showToast('⚠️ 当前处于灵石负债状态，避雷阵无法启动！', 'rose');
      }
    }

    // 破境 / 渡雷劫失败判定
    if (Math.random() >= chance) {
      if (usedArray) {
        state.stones -= arrayCost; // 仅失败扣费，允许倒欠灵石！
        if (state.stones < 0) {
          state.useThunderArray = false;
        }
      }
      const baseLossRatio = getBreakthroughFailLossRatio();
      const lossRatio = usedArray ? (baseLossRatio * 0.2) : baseLossRatio;
      const lostQi = Math.floor(req * lossRatio);
      state.qi = Math.max(0, state.qi - lostQi);

      if (isThunderTrib) {
        state.tribFailStreak = (state.tribFailStreak || 0) + 1;
      } else if (!isNextMajor) {
        state.minorFailStreak = (state.minorFailStreak || 0) + 1;
      }

      const streakNow = isThunderTrib ? (state.tribFailStreak || 0) : (state.minorFailStreak || 0);
      const nextQteCfg = isThunderTrib
        ? getTribulationQteConfig(targetRealmIdx, streakNow)
        : (!isNextMajor ? getTribulationQteConfig(Math.max(4, state.realmIdx), streakNow) : null);
      const rescueHint = isThunderTrib
        ? (streakNow >= 3
            ? `🔥 已连续 ${streakNow} 次渡劫失败！下次蓄满修为将弹出 10 秒狂点抗劫（当前最高 +${(nextQteCfg.maxBonus * 100).toFixed(1)}% / 本境封顶 +${(nextQteCfg.hardCap * 100).toFixed(1)}%，自动突破时若不按则默默关闭）！`
            : `九霄神雷轰落，肉身与元神受创！（连续失败 ${streakNow}/3 次，满 3 次将触发 10 秒狂点抗劫！）`)
        : (!isNextMajor
            ? (streakNow >= 3
                ? `✨ 小境界已连续失败 ${streakNow} 次！下次冲关自动附加 +${(nextQteCfg.maxBonus * 100).toFixed(1)}% 感悟加成（无需狂点，本境封顶 +${(nextQteCfg.hardCap * 100).toFixed(1)}%）！`
                : `心魔扰动，冲击小境界受阻！（连续失败 ${streakNow}/3 次，满 3 次将自动获得感悟概率加成，无需狂点！）`)
            : '大道无情，境界壁垒坚如磐石！唯有觉醒「🧬 逆天体质」方可提升破境成功率！');
      const failRewards = [
        `修为损耗 -${(lossRatio * 100).toFixed(1).replace(/\.0$/, '')}% (-${fmt(lostQi)})${usedArray ? ' [避雷阵减损80%]' : ''}`,
        ...(usedArray ? [`⚡ 避雷阵耗 -${fmt(arrayCost)} 灵石 (${arrayRatioPct}%)`] : []),
        `本次破境率：${(chance * 100).toFixed(1)}%${bonusTag}`,
        ...(isThunderTrib || !isNextMajor ? [`连续失败：${streakNow}/3`] : [])
      ];

      if (!silent) {
        if (!isAuto && !fromPopout && !skipTrib) {
          playBreakthroughSound('fail');
          showBreakthroughAnimation({
            type: 'fail',
            kicker: isThunderTrib ? `🌩️ 天劫降临 · 「${tribName}」渡劫失败 (${streakNow}/3)` : (state.realmIdx >= 9 ? '九霄仙劫反噬 · 破境受阻' : '心魔扰动 · 冲击瓶颈失败'),
            icon: '🌩️',
            title: isThunderTrib ? `未渡过「${tribName}」` : '破境失败 · 灵气溃散',
            subtitle: rescueHint,
            rewards: failRewards
          });
        } else if (skipTrib) {
          playBreakthroughSound('fail');
          showToast(`⚡ 硬闯「${tribName}」失败（${(chance * 100).toFixed(1)}%），修为 -${fmt(lostQi)}`, 'rose');
        } else if (isAuto) {
          showToast(isThunderTrib
            ? `🌩️ 自动渡「${tribName}」失败 (${streakNow}/3)，灵气溃散 -${fmt(lostQi)}`
            : `🌩️ 自动冲关失败（成功率 ${(chance * 100).toFixed(1)}%），灵气溃散 -${fmt(lostQi)}`, 'rose');
        }

        addLog(
          `🌩️ <span class="feed-strong">${isAuto ? '[自动] ' : ''}${isThunderTrib ? `渡「${tribName}」失败` : `冲击「${getNextRealmLabel()}」失败`}</span>（成功率 ${(chance * 100).toFixed(1)}%${bonusTag}）：灵气溃散 <span class="feed-amber">-${fmt(lostQi)}</span>！`,
          'break'
        );

        saveGame(false);
        hudDirty = true;
        flushHUD();
        renderActiveTab();
      } else {
        hudDirty = true;
      }
      return fromPopout ? { success: false, subtitle: rescueHint, rewards: failRewards } : false;
    }

    // 破境 / 渡雷劫成功！
    state.qi = Math.max(0, state.qi - req);
    state.btPity = 0;
  state.tribFailStreak = 0;
  state.minorFailStreak = 0;
    state.tribFailStreak = 0;
    state.minorFailStreak = 0;
    if (isThunderTrib) state.tribFailStreak = 0;

    let isMajor = false;
    let unlockedArtNames = [];

    if (state.subIdx < 3) {
      state.subIdx++;
    } else {
      state.realmIdx++;
      state.subIdx = 0;
      isMajor = true;
      if (state.realmIdx > state.maxRealmEver) {
        state.maxRealmEver = state.realmIdx;
      }
      const _newR = getRealmByIdx(state.realmIdx);
      if (_newR.arts && _newR.arts.length) {
        unlockedArtNames = _newR.arts.map(a => a.name);
      }
    }

    const r = getRealm();
    const fullRealmName = `${r.name} · ${SUB_REALMS[state.subIdx]}`;
    const jadeReward = Math.max(1, Math.round((isMajor ? (4 + state.realmIdx * 2) : (1 + Math.floor(state.realmIdx * 0.6))) * getJadeMultiplier()));

    state.jade += jadeReward;

    if (isMajor) {
      state.peakStones = Math.max(0, state.stones);
    }

    // 🌩️ 渡过化神及以上大境界雷劫：额外赠送新境界初期修为的 50% -> 10%（开启避雷阵再额外 +20%！）
    let tribBonusPct = 0;
    let tribBonusQi = 0;
    if (isThunderTrib) {
      tribBonusPct = Math.max(0.10, 0.50 - (state.realmIdx - 4) * 0.018) + (usedArray ? 0.20 : 0);
      const newReq = getQiRequired(state.realmIdx, 0);
      tribBonusQi = Math.floor(newReq * tribBonusPct);
      state.qi = Math.min(Math.floor(newReq * 1.25), state.qi + tribBonusQi);
    }

    if (!silent) {
      const rewards = [
        `+${fmt(jadeReward)} 💎 仙玉`,
        `寿元：${r.lifespan}`
      ];
      if (usedArray) {
        rewards.unshift(`⚡ 避雷阵护道免单 (额外+20%修为)`);
      }
      if (isThunderTrib) {
        rewards.unshift(`🌩️ 渡过「${tribName}」赠 +${(tribBonusPct * 100).toFixed(1)}% 修为`);
      }
      if (bonusChance > 0) {
        rewards.unshift(`⚡ 逆天抗劫助威 +${(bonusChance * 100).toFixed(1)}%`);
      }
      if (unlockedArtNames.length) {
        rewards.push(`领悟三功法：《${unlockedArtNames.join('》/《')}》`);
      }
      if (isMajor) {
        rewards.push(`⏳ 新境威压 · 吐纳重置为 ${getCooldownSeconds().toFixed(2)}s`);
      }
      if (isMajor && r.isEndless) {
        rewards.push(`♾️ 无尽升阶 · 第 ${r.ascStep} 阶`);
      }

      if ((!isAuto || isMajor) && !fromPopout && !skipTrib) {
        playBreakthroughSound(isMajor ? 'major' : 'minor');
        showBreakthroughAnimation({
          type: isMajor ? 'major' : 'minor',
          kicker: isThunderTrib
            ? `🌩️ 雷劫淬体 · 成功渡过「${tribName}」`
            : ((isMajor && r.isEndless) ? `♾️ 打破极限 · 无尽升阶第 ${r.ascStep} 阶` : (isMajor ? '紫气东来 · 法相蜕变 · 大道破境' : '气海圆满 · 境界精进')),
          icon: isThunderTrib ? '🌩️' : (isMajor ? '🌟' : '⚡'),
          customSvg: typeof getCultivatorAvatarSVG === 'function' ? getCultivatorAvatarSVG(state.realmIdx, 102, state.subIdx) : null,
          title: fullRealmName,
          subtitle: r.desc,
          rewards
        });
      } else if (skipTrib) {
        playBreakthroughSound('major');
        showToast(`🌟 硬闯「${tribName}」成功！踏入 ${fullRealmName} (+${fmt(jadeReward)}💎)`, 'amber');
      } else if (!fromPopout) {
        showToast(`⚡ 自动破境成功：${fullRealmName} (+${fmt(jadeReward)}💎)`, 'amber');
      }

      const tribLog = isThunderTrib ? `，成功渡过 <span class="feed-fuchsia">「${tribName}」</span>${bonusTag} 获雷劫淬体 <span class="feed-strong">+${fmt(tribBonusQi)} 修为(${(tribBonusPct * 100).toFixed(1)}%)</span>` : '';
      addLog(
        `${isMajor ? '🌟 <span class="feed-fuchsia">' + (isAuto ? '[自动] ' : '') + '大境界突破！</span>' : '⚡ <span class="feed-amber">' + (isAuto ? '[自动] ' : '') + '破境成功！</span>'}踏入 <span class="feed-strong">${fullRealmName}</span>${tribLog}，获 <span class="feed-emerald">+${fmt(jadeReward)} 仙玉</span>${unlockedArtNames.length ? `，领悟 <span class="feed-amber">《${unlockedArtNames[0]}》等三门功法</span>` : ''}！`,
        isMajor ? 'major' : 'break'
      );

      saveGame(false);
      hudDirty = true;
      flushHUD();
      renderActiveTab();
      if (fromPopout) return { success: true, newRealmTitle: fullRealmName, subtitle: r.desc, rewards };
    } else {
      hudDirty = true;
    }
    return true;
  };

  // 自动破境遇到雷劫（前台）：
  // 1) 若已连续失败满 3 次，弹出 10 秒狂点抗劫选项（不按则 10 秒后自动按原几率结算并默默关闭，不中断挂机）
  // 2) 未满 3 次，立即结算数值让修为继续正常增长，并将雷电 CG 加入队列依次弹出、手动点按钮关闭
  if (isThunderTrib && !skipTrib && isAuto && !silent && typeof enqueueAutoTribulationCG === 'function') {
    if ((state.tribFailStreak || 0) >= 3) {
      tribulationInProgress = true;
      enqueueAutoTribulationCG({
        tribName,
        baseChance,
        targetRealmIdx,
        isAscend: false,
        beforeRealmIdx,
        beforeSubIdx,
        isAutoQte: true,
        onResolve: (bonusChance) => {
          tribulationInProgress = false;
          return finalizeBreakthrough(bonusChance, true);
        }
      });
      return false;
    }
    const res = finalizeBreakthrough(0, true);
    enqueueAutoTribulationCG({
      tribName,
      baseChance,
      targetRealmIdx,
      isAscend: false,
      beforeRealmIdx,
      beforeSubIdx,
      afterRealmIdx: state.realmIdx,
      afterSubIdx: state.subIdx,
      preResolvedResult: res
    });
    return Boolean(res && res.success);
  }

  // 手动点击渡雷劫时弹出全屏雷电Pop-Out（连续失败满3次自动变为10秒狂点抗劫）
  if (isThunderTrib && !skipTrib && !isAuto && !silent && typeof showThunderTribulationPopout === 'function') {
    tribulationInProgress = true;
    showThunderTribulationPopout({
      tribName,
      baseChance,
      targetRealmIdx,
      isAscend: false,
      beforeRealmIdx,
      beforeSubIdx,
      onResolve: (bonusChance) => {
        tribulationInProgress = false;
        return finalizeBreakthrough(bonusChance, true);
      }
    });
    return true;
  }

  return finalizeBreakthrough(0);
}

// 三重飞升仪式（仙界 / 至高 / 超脱 — 每次飞升渡专属天劫，弹出雷电Pop-Out，连败3次触发10秒狂点抗劫！）
function attemptAscension(isAuto = false, silent = false) {
  if (tribulationInProgress) return false;
  const stage = getPendingAscensionStage();
  if (!stage || state.qi < getQiRequired()) {
    if (!isAuto && !silent) showToast('需达到对应大圆满境界且修为蓄满方可引动飞升天劫！', 'amber');
    return false;
  }
  const req = getQiRequired();
  const baseChance = getBreakthroughChance();
  const beforeRealmIdx = state.realmIdx;
  const beforeSubIdx = state.subIdx;
  const tribName = getTribulationName(stage.toRealmIdx);
  const skipTrib = Boolean(state.skipTribulationAnim);

  const finalizeAscension = (bonusChance = 0, fromPopout = false) => {
    const chance = Math.min(1.0, baseChance + bonusChance);
    const bonusTag = bonusChance > 0 ? `（含狂点抗劫 +${(bonusChance * 100).toFixed(1)}%）` : '';

    let usedArray = false;
    let arrayCost = 0;
    let arrayRatioPct = 0;
    if (state.useThunderArray) {
      if (state.stones >= 0) {
        arrayRatioPct = Math.round(getThunderArrayRatio(stage.toRealmIdx) * 100);
        arrayCost = getThunderArrayCost(stage.toRealmIdx);
        usedArray = true;
      } else {
        state.useThunderArray = false;
        if (!silent) showToast('⚠️ 当前处于灵石负债状态，避雷阵无法启动！', 'rose');
      }
    }

    if (Math.random() >= chance) {
      if (usedArray) {
        state.stones -= arrayCost; // 仅失败扣费，允许倒欠灵石！
        if (state.stones < 0) {
          state.useThunderArray = false;
        }
      }
      const baseLossRatio = getBreakthroughFailLossRatio();
      const lossRatio = usedArray ? (baseLossRatio * 0.2) : baseLossRatio;
      const lostQi = Math.floor(req * lossRatio);
      state.qi = Math.max(0, state.qi - lostQi);
      state.tribFailStreak = (state.tribFailStreak || 0) + 1;

      const streakNow = state.tribFailStreak || 0;
      const nextQteCfg = getTribulationQteConfig(stage.toRealmIdx, streakNow);
      const rescueHint = streakNow >= 3
        ? `🔥 已连续 ${streakNow} 次飞升渡劫失败！下次蓄满修为将弹出 10 秒狂点抗劫（当前最高 +${(nextQteCfg.maxBonus * 100).toFixed(1)}% / 本境封顶 +${(nextQteCfg.hardCap * 100).toFixed(1)}%，自动突破时若不按则默默关闭）！`
        : `天地法则威压无情，未能冲破界域壁垒！（连续失败 ${streakNow}/3 次，满 3 次将触发 10 秒狂点抗劫！）`;
      const failRewards = [
        `修为损耗 -${(lossRatio * 100).toFixed(1).replace(/\.0$/, '')}% (-${fmt(lostQi)})${usedArray ? ' [避雷阵减损80%]' : ''}`,
        ...(usedArray ? [`⚡ 避雷阵耗 -${fmt(arrayCost)} 灵石 (${arrayRatioPct}%)`] : []),
        `本次渡劫率：${(chance * 100).toFixed(1)}%${bonusTag}`,
        `连续失败：${streakNow}/3`
      ];
      if (!silent) {
        if (!isAuto && !fromPopout && !skipTrib) {
          playBreakthroughSound('fail');
          showBreakthroughAnimation({
            type: 'fail',
            kicker: `🌩️ ${stage.btnLabel}受阻 · 「${tribName}」 (${streakNow}/3)`,
            icon: '🌩️',
            title: `${stage.btnLabel}失败 · 灵气溃散`,
            subtitle: rescueHint,
            rewards: failRewards
          });
        } else if (skipTrib) {
          playBreakthroughSound('fail');
          showToast(`⚡ 硬闯「${tribName}」失败（${(chance * 100).toFixed(1)}%），修为 -${fmt(lostQi)}`, 'rose');
        } else if (isAuto) {
          showToast(`🌩️ 自动渡「${tribName}」失败 (${streakNow}/3)，灵气溃散 -${fmt(lostQi)}`, 'rose');
        }
        addLog(`🌩️ <span class="feed-strong">${isAuto ? '[自动] ' : ''}渡「${tribName}」失败</span>（成功率 ${(chance * 100).toFixed(1)}%${bonusTag}）：灵气溃散 <span class="feed-amber">-${fmt(lostQi)}</span>！`, 'break');
        saveGame(false);
        hudDirty = true;
        flushHUD();
        renderActiveTab();
      } else {
        hudDirty = true;
      }
      return fromPopout ? { success: false, subtitle: rescueHint, rewards: failRewards } : false;
    }

    // 飞升成功！
    state.qi = Math.max(0, state.qi - req);
    state.ascensionTier = stage.tier;
    state.ascended = state.ascensionTier >= 1;
    state.btPity = 0;
    state.tribFailStreak = 0;
    state.realmIdx = stage.toRealmIdx;
    state.subIdx = 0;
    if (state.realmIdx > state.maxRealmEver) state.maxRealmEver = state.realmIdx;

    state.peakStones = Math.max(0, state.stones);

    // 雷劫淬体修为馈赠 (50% -> 10% 递减；开启避雷阵再额外 +20%！)
    const tribBonusPct = Math.max(0.10, 0.50 - (stage.toRealmIdx - 4) * 0.018) + (usedArray ? 0.20 : 0);
    const newReq = getQiRequired(stage.toRealmIdx, 0);
    const tribBonusQi = Math.floor(newReq * tribBonusPct);
    state.qi = Math.min(Math.floor(newReq * 1.25), state.qi + tribBonusQi);

    // ========== 每次飞升触发专属【特别事件与奇遇馈赠】 ==========
    const jadeReward = Math.round(stage.baseJadeReward * getJadeMultiplier());
    state.jade += jadeReward;
    state.chests += stage.chestReward;
    if (stage.pillReward) {
      state.pills[stage.pillReward.id] = (state.pills[stage.pillReward.id] || 0) + stage.pillReward.count;
      if (!state.activePill) state.activePill = stage.pillReward.id;
    }
    addTimedBuff(`buff_asc_${stage.tier}`, stage.buffLabel, stage.buffMult, stage.buffSec, false);

    if (stage.relicBoost > 0) rollRelicDrops(2, silent, stage.relicBoost);
    if (stage.petBoost > 0) rollPetDrops(2, silent, stage.petBoost);

    if (!silent) {
      playBreakthroughSound('ascend');
      const rewards = [
        `✨ 特别事件：${stage.eventTitle}`,
        ...(usedArray ? [`⚡ 避雷阵护道免单 (额外+20%修为)`] : []),
        `🌩️ 渡劫淬体 +${(tribBonusPct * 100).toFixed(1)}% 新境修为`,
        `+${fmt(jadeReward)} 💎 仙玉`,
        `+${stage.chestReward} 🎁 机缘秘宝`,
        `${stage.buffLabel} (${Math.round(stage.buffSec / 60)}分钟)`
      ];
      if (bonusChance > 0) {
        rewards.unshift(`⚡ 逆天抗劫助威 +${(bonusChance * 100).toFixed(1)}%`);
      }
      if (stage.pillReward) {
        rewards.push(`+${stage.pillReward.count} 💊 ${stage.pillReward.name}`);
      }
      rewards.push(`永久 ${stage.qiMult}x 修为 / ${stage.stoneMult}x 灵石`);
      rewards.push(`⏳ 新境威压 · 吐纳重置为 ${getCooldownSeconds().toFixed(2)}s`);

      const newRealmName = getRealmByIdx(stage.toRealmIdx).name;
      if (!fromPopout && !skipTrib) {
        showBreakthroughAnimation({
          type: 'ascend',
          kicker: `🌩️ 成功渡过「${tribName}」 · ${stage.eventTitle}`,
          icon: stage.icon,
          customSvg: typeof getCultivatorAvatarSVG === 'function' ? getCultivatorAvatarSVG(stage.toRealmIdx, 108, 0) : null,
          title: stage.title,
          subtitle: stage.subtitle,
          rewards
        });
      } else if (skipTrib) {
        showToast(`${stage.icon} 硬闯飞升成功！踏入 ${newRealmName} · 初期 (+${fmt(jadeReward)}💎)`, 'fuchsia');
      }

      addLog(
        `${stage.icon} <span class="feed-fuchsia">${isAuto ? '[自动] ' : ''}${stage.title}！</span>成功渡过「${tribName}」${bonusTag}踏入 <span class="feed-strong">${newRealmName} · 初期</span>，触发特别异象 <span class="feed-amber">「${stage.eventTitle}」</span>：获 +${fmt(jadeReward)} 仙玉、+${stage.chestReward} 秘宝与 ${Math.round(stage.buffSec / 60)} 分钟修为狂飙！`,
        'major'
      );
      saveGame(false);
      hudDirty = true;
      flushHUD();
      renderActiveTab();
      if (fromPopout) return { success: true, newRealmTitle: `${stage.title}（${newRealmName} · 初期）`, subtitle: stage.subtitle, rewards };
    } else {
      hudDirty = true;
    }
    return true;
  };

  if (!skipTrib && isAuto && !silent && typeof enqueueAutoTribulationCG === 'function') {
    if ((state.tribFailStreak || 0) >= 3) {
      tribulationInProgress = true;
      enqueueAutoTribulationCG({
        tribName,
        baseChance,
        targetRealmIdx: stage.toRealmIdx,
        isAscend: true,
        beforeRealmIdx,
        beforeSubIdx,
        isAutoQte: true,
        onResolve: (bonusChance) => {
          tribulationInProgress = false;
          return finalizeAscension(bonusChance, true);
        }
      });
      return false;
    }
    const res = finalizeAscension(0, true);
    enqueueAutoTribulationCG({
      tribName,
      baseChance,
      targetRealmIdx: stage.toRealmIdx,
      isAscend: true,
      beforeRealmIdx,
      beforeSubIdx,
      afterRealmIdx: state.realmIdx,
      afterSubIdx: state.subIdx,
      preResolvedResult: res
    });
    return Boolean(res && res.success);
  }

  if (!skipTrib && !isAuto && !silent && typeof showThunderTribulationPopout === 'function') {
    tribulationInProgress = true;
    showThunderTribulationPopout({
      tribName,
      baseChance,
      targetRealmIdx: stage.toRealmIdx,
      isAscend: true,
      beforeRealmIdx,
      beforeSubIdx,
      onResolve: (bonusChance) => {
        tribulationInProgress = false;
        return finalizeAscension(bonusChance, true);
      }
    });
    return true;
  }

  return finalizeAscension(0);
}

// 重生轮回（Prestige — 动态阶梯门槛）
function doReincarnate() {
  if (state.stones < 0) {
    showToast(`⚠️ 你尚倒欠天地 ${fmt(-state.stones)} 灵石！必须先打坐还清债务（灵石 ≥ 0）方可轮回转世！`, 'rose');
    return;
  }
  const reqRealmIdx = getReincarnateReqRealm(state.prestige);
  const reqRealmObj = getRealmByIdx(reqRealmIdx);
  if (state.realmIdx < reqRealmIdx) {
    showToast(`第 ${state.prestige + 1} 次轮回需达到「${reqRealmObj.name}」方可开启！`, 'amber');
    return;
  }
  const gain = getKarmaOnReincarnate();
  if (!confirm(`确定兵解转世，开启第 ${state.prestige + 1} 世轮回，获取 +${fmt(gain)} 轮回道果？\n\n【本世门槛】：${reqRealmObj.name}\n【重置】：境界、修为、灵石、丹药、秘宝、法宝、境界功法、洞府灵脉、限时天机状态。\n【永久保留】：轮回世数、轮回道果、仙玉、轮回神通、逆天体质、上古灵宠、全部宝物与三大先天至宝。`)) {
    return;
  }

  state.prestige++;
  state.karma += gain;
  state.ascended = false;
  state.ascensionTier = 0;
  state.btPity = 0;
  state.realmIdx = 0;
  state.subIdx = 0;
  state.qi = 0;
  state.stones = 0;
  state.peakStones = 0;
  state.worldId = 'w_cangwu';
  state.unlockedWorlds = ['w_cangwu'];
  state.artifactId = 'art_0';
  state.ownedArtifacts = ['art_0'];
  state.activePill = null;
  state.pills = Object.fromEntries(PILLS.map(x => [x.id, x.id === 'p_qi' ? 5 : 0]));
  state.veins = { v_qi: 0, v_pet: 0, v_luck: 0, v_stone: 0 };
  state.burnStones = false;
  state.activeBuffs = [];
  state.chests = 0;
  REALMS.forEach(r => { (r.arts || []).forEach(a => { state.arts[a.id] = 0; }); });
  LUCK_UPGRADES.forEach(u => { if (u.resetOnPrestige) state.luckUpgrades[u.id] = 0; });
  PET_LUCK_UPGRADES.forEach(u => { if (u.resetOnPrestige) state.petLuckUpgrades[u.id] = 0; });

  playBreakthroughSound('ascend');
  showBreakthroughAnimation({
    type: 'ascend',
    kicker: '轮回转世 · 再入仙途',
    icon: '🔄',
    title: `第 ${state.prestige} 世轮回开启`,
    subtitle: state.prestige === 1 ? '已开启「🧬 逆天体质」洗髓池与灵器/四象圣兽池！'
      : state.prestige === 10 ? '✨ 满 10 世！已破开第一重终极圣体、仙器与洪荒神兽迷雾！'
      : state.prestige === 15 ? '🌌 满 15 世！已破开最高阶「先天至宝」混沌迷雾！'
      : state.prestige === 20 ? '✨ 满 20 世！已破开第二重终极圣体迷雾！'
      : state.prestige === 30 ? '👑 满 30 世！已破开最终极第九圣体混沌迷雾！'
      : '携宿慧重修大道，此世必将更进一步！',
    rewards: [`+${fmt(gain)} 🍑 轮回道果`, `永久 +${state.prestige * 20}% 修为`, `永久 +${state.prestige * 25}% 灵石`]
  });

  addLog(`🔄 <span class="feed-fuchsia">开启第 ${state.prestige} 世轮回！</span>获得 <span class="feed-amber">+${fmt(gain)} 轮回道果</span>！`, 'major');
  saveGame(false);
  hudDirty = true;
  flushHUD();
  renderActiveTab();
}

// 开启机缘秘宝
function openChests(count = 1) {
  const toOpen = Math.min(state.chests, count);
  if (toOpen <= 0) {
    showToast('当前没有待开启的机缘秘宝。', 'amber');
    return;
  }
  state.chests -= toOpen;
  const world = getWorld();
  const realm = getRealm();
  let totalStones = 0;
  let totalJade = 0;
  const petChestMult = getPetBonuses().chestMult || 1.0;
  for (let i = 0; i < toOpen; i++) {
    totalStones += Math.round(90 * world.stoneMult * realm.stoneBonus * 0.5 * getStoneMultiplier() * petChestMult * (0.8 + Math.random() * 0.5));
    totalJade += Math.max(1, Math.round((1 + Math.floor(state.realmIdx * 0.45) + Math.random() * 2) * getJadeMultiplier() * petChestMult));
  }
  state.stones += totalStones;
  if (state.stones > (state.peakStones || 0)) state.peakStones = state.stones;
  state.jade += totalJade;
  addLog(`🎁 开启 <span class="feed-strong">${toOpen} 个机缘秘宝</span> → <span class="feed-amber">+${fmt(totalStones)} 灵石</span>，<span class="feed-emerald">+${fmt(totalJade)} 仙玉</span>！`, 'treasure');
  showToast(`🎁 +${fmt(totalStones)} 灵石，+${fmt(totalJade)} 仙玉`, 'emerald');
  rollRelicDrops(toOpen, false, 3);
  rollPetDrops(toOpen, false, 3);
  hudDirty = true;
  flushHUD();
  renderActiveTab();
}


// ==================== ⚡ 天机异动 · 机缘与劫难（突发状况，绝不卡死挂机） ====================
let activeRandomEvent = null;
let randomEventTimer = null;
let nextRandomEventAt = Date.now() + 75000; // 开局 75 秒后开始可能触发

function getEstimatedQiPerMinute() {
  const world = getWorld();
  const flat = getArtsFlatGains();
  const cd = Math.max(0.20, getCooldownSeconds());
  const ticksPerMin = 60 / cd;
  const qiPerTick = (world.qiBase + flat.qiAdd) * getQiMultiplier();
  return Math.max(10, Math.round(qiPerTick * ticksPerMin));
}

function addTimedBuff(id, label, qiMult, durationSec, isDebuff = false) {
  const expiresAt = Date.now() + durationSec * 1000;
  if (!Array.isArray(state.activeBuffs)) state.activeBuffs = [];
  state.activeBuffs = state.activeBuffs.filter(b => b.id !== id);
  state.activeBuffs.push({ id, label, qiMult, expiresAt, isDebuff });
  hudDirty = true;
}

function trySpawnRandomEvent() {
  if (activeRandomEvent) return;
  const now = Date.now();
  if (now < nextRandomEventAt) return;
  // 每次前台吐纳约 2.8% 概率触发，平均间隔 2 ~ 3 分钟
  if (Math.random() > 0.028) return;

  const pool = ['ev_rift', 'ev_enlighten', 'ev_alchemist', 'ev_demon', 'ev_vein_drain'];
  const pickId = pool[Math.floor(Math.random() * pool.length)];
  const expiresAt = now + 25000; // 25 秒抉择倒计时

  if (pickId === 'ev_rift') {
    const cost = Math.max(50, Math.floor(Math.max(0, state.stones) * 0.10));
    activeRandomEvent = {
      id: 'ev_rift',
      kind: 'opportunity',
      icon: '🌌',
      title: '太古秘境裂缝',
      desc: '虚空撕开一道上古灵缝，深处隐约传来至宝气息！',
      cost,
      expiresAt,
      defaultIdx: 1,
      choices: [
        { label: `深入探宝 (-${fmt(cost)}灵石)`, hint: '70% 获大量仙玉+2秘宝+极低概率出至宝' },
        { label: '外围拾遗 (稳妥)', hint: '稳拿 1 秘宝 + 微弱概率拾得宝物' }
      ]
    };
  } else if (pickId === 'ev_enlighten') {
    activeRandomEvent = {
      id: 'ev_enlighten',
      kind: 'opportunity',
      icon: '📜',
      title: '仙人遗刻顿悟',
      desc: '山崖石壁显化上古剑仙留下的大道真意，灵光扑面！',
      expiresAt,
      defaultIdx: 1,
      choices: [
        { label: '潜心参悟 (45秒修为×2)', hint: '接下来 45 秒吐纳修为翻倍 (2x)' },
        { label: '直接炼化 (+15%修为)', hint: '立刻获得当前境界需求 15% 修为' }
      ]
    };
  } else if (pickId === 'ev_alchemist') {
    const unlockedPills = PILLS.filter(p => state.realmIdx >= p.reqRealm);
    const bestPill = unlockedPills[unlockedPills.length - 1] || PILLS[0];
    const cost = Math.min(Math.floor(Math.max(0, state.stones) * 0.30), Math.floor(bestPill.cost * 25));
    const finalCost = Math.max(bestPill.cost * 5, cost);
    activeRandomEvent = {
      id: 'ev_alchemist',
      kind: 'opportunity',
      icon: '🧙',
      title: '游方神秘丹师',
      desc: `一位白发丹尊路过洞府，愿以低价割爱 100 颗「${bestPill.name}」！`,
      pillId: bestPill.id,
      pillName: bestPill.name,
      cost: finalCost,
      expiresAt,
      defaultIdx: 1,
      choices: [
        { label: `重金求购 (-${fmt(finalCost)}灵石)`, hint: `直接获得「${bestPill.name}」×100 颗` },
        { label: '拱手相送 (免费)', hint: '获赠少量灵石，平安离去' }
      ]
    };
  } else if (pickId === 'ev_demon') {
    const ratio = 0.20 + Math.random() * 0.30; // 20% ~ 50% 灵石
    const cost = Math.floor(Math.max(0, state.stones) * ratio);
    const rewardMins = Math.min(5, 1 + Math.floor(state.realmIdx / 5)); // 1 ~ 5 分钟修为
    activeRandomEvent = {
      id: 'ev_demon',
      kind: 'calamity',
      icon: '😈',
      title: '域外心魔入侵',
      desc: `心魔趁吐纳之机潜入识海！散财镇压可反获 ${rewardMins} 分钟吐纳修为！`,
      cost,
      ratioPct: Math.round(ratio * 100),
      rewardMins,
      expiresAt,
      defaultIdx: 0,
      choices: [
        { label: `散财镇压 (-${Math.round(ratio * 100)}%灵石)`, hint: `花 ${fmt(cost)} 灵石，反获 ${rewardMins} 分钟修为` },
        { label: '硬扛心魔 (50%搏命)', hint: '胜 +15% 境界修为 / 败 -12% 当前修为' }
      ]
    };
  } else {
    const ratio = 0.20 + Math.random() * 0.30; // 20% ~ 50% 灵石
    const cost = Math.floor(Math.max(0, state.stones) * ratio);
    const debuffMins = Math.min(15, 1 + Math.floor(state.realmIdx * 0.6)); // 1 ~ 15 分钟
    activeRandomEvent = {
      id: 'ev_vein_drain',
      kind: 'calamity',
      icon: '🌪️',
      title: '灵脉反噬 · 天地枯竭',
      desc: `方圆千里灵脉震荡紊乱！若不及时布阵消除，修为产出将减半持续 ${debuffMins} 分钟！`,
      cost,
      ratioPct: Math.round(ratio * 100),
      debuffMins,
      expiresAt,
      defaultIdx: 1,
      choices: [
        { label: `布阵消除 (-${Math.round(ratio * 100)}%灵石)`, hint: `花 ${fmt(cost)} 灵石立即消除并获 1 秘宝` },
        { label: `静待平息 (${debuffMins}分修为减半)`, hint: `不花灵石，承受 ${debuffMins} 分钟修为 ×0.5` }
      ]
    };
  }

  if (typeof playBreakthroughSound === 'function') {
    playBreakthroughSound(activeRandomEvent.kind === 'calamity' ? 'fail' : 'major');
  }
  if (typeof renderRandomEventBanner === 'function') renderRandomEventBanner();
  clearTimeout(randomEventTimer);
  randomEventTimer = setTimeout(() => {
    if (activeRandomEvent) resolveRandomEvent(activeRandomEvent.defaultIdx, true);
  }, 25000);
}

function resolveRandomEvent(choiceIdx, isTimeout = false) {
  const ev = activeRandomEvent;
  if (!ev) return;
  activeRandomEvent = null;
  clearTimeout(randomEventTimer);
  // 下次事件冷却 110 ~ 170 秒
  nextRandomEventAt = Date.now() + 110000 + Math.floor(Math.random() * 60000);

  const reqQi = getQiRequired();
  const tag = isTimeout ? '[自动应对] ' : '';
  const changes = [];
  let resIcon = ev.icon;
  let resTitle = ev.title;
  let resSub = '';
  let outcomeTone = 'good';

  if (ev.id === 'ev_rift') {
    if (choiceIdx === 0 && state.stones >= ev.cost) {
      state.stones -= ev.cost;
      changes.push({ icon: '🪙', label: '消耗灵石', amountText: `-${fmt(ev.cost)}`, type: 'loss', hudTarget: 'stones' });
      if (Math.random() < 0.70) {
        const jadeGain = Math.max(3, Math.round((6 + state.realmIdx * 2) * getJadeMultiplier()));
        state.jade += jadeGain;
        state.chests += 2;
        changes.push({ icon: '💎', label: '仙玉', amountText: `+${fmt(jadeGain)}`, type: 'gain', hudTarget: 'jade' });
        changes.push({ icon: '🎁', label: '机缘秘宝', amountText: '+2 个', type: 'gain', hudTarget: 'chests' });
        resTitle = '深入秘境 · 满载而归';
        resSub = '破开上古禁制，搜刮到海量仙玉与机缘秘宝！';
        outcomeTone = 'good';
        addLog(`🌌 ${tag}<span class="feed-emerald">深入太古秘境满载而归！</span>消耗 -${fmt(ev.cost)} 灵石，获 <span class="feed-emerald">+${fmt(jadeGain)} 仙玉</span> 与 <span class="feed-amber">+2 机缘秘宝</span>！`, 'treasure');
        if (Math.random() < 0.012) {
          rollRelicDrops(1, false, 2.5);
        } else if (state.prestige >= 15 && Math.random() < getRelicTierLiveRate('supreme')) {
          const unownedSup = RELICS.filter(r => r.unique && !(state.relics[r.id] > 0));
          if (unownedSup.length > 0) {
            const sup = unownedSup[Math.floor(Math.random() * unownedSup.length)];
            state.relics[sup.id] = 1;
            state.totalRelicsFound = (state.totalRelicsFound || 0) + 1;
            changes.push({ icon: sup.icon, label: `先天至宝·${sup.name}`, amountText: '+1 唯一', type: 'buff' });
            addLog(`🌌 <span class="feed-fuchsia">【秘境惊世奇遇！】</span>竟在太古裂缝深处寻得先天至宝 <span class="feed-amber">${sup.icon}「${sup.name}」</span>！`, 'major');
            playPhysiqueSound('ph_hongmeng');
          }
        }
      } else {
        const backStone = Math.max(20, Math.round(ev.cost * 0.4));
        state.stones += backStone;
        changes.push({ icon: '🪙', label: '残阵寻回灵石', amountText: `+${fmt(backStone)}`, type: 'gain', hudTarget: 'stones' });
        resTitle = '遭遇禁制 · 折损灵石';
        resSub = `秘境古阵反噬，净损失 ${fmt(Math.max(0, ev.cost - backStone))} 灵石后撤离。`;
        outcomeTone = 'bad';
        addLog(`🌌 ${tag}深入秘境遭遇禁制，消耗 -${fmt(ev.cost)} 灵石，仅寻回 <span class="feed-amber">+${fmt(backStone)} 灵石</span>。`, 'default');
      }
    } else {
      state.chests += 1;
      changes.push({ icon: '🎁', label: '机缘秘宝', amountText: '+1 个', type: 'gain', hudTarget: 'chests' });
      resTitle = '外围拾遗 · 稳获机缘';
      resSub = '稳妥探索秘境外围，平安拾得 1 个机缘秘宝。';
      outcomeTone = 'good';
      addLog(`🌌 ${tag}在太古秘境外围拾遗，稳获 <span class="feed-emerald">+1 机缘秘宝</span>。`, 'treasure');
      if (Math.random() < 0.003) rollRelicDrops(1, false, 1.5);
    }
  } else if (ev.id === 'ev_enlighten') {
    if (choiceIdx === 0) {
      addTimedBuff('buff_enlighten', '📜 仙人顿悟 ×2修为', 2.0, 45, false);
      changes.push({ icon: '📜', label: '仙人顿悟状态', amountText: '修为 ×2 (45秒)', type: 'buff', hudTarget: 'buffs' });
      resTitle = '参悟真意 · 修为翻倍';
      resSub = '剑仙大道真意入体，接下来 45 秒吐纳修为直接翻倍！';
      outcomeTone = 'good';
      addLog(`📜 ${tag}<span class="feed-fuchsia">潜心参悟仙人遗刻！</span>接下来 <strong>45 秒</strong>吐纳修为 <strong>×2</strong>！`, 'major');
    } else {
      const qiAdd = Math.max(10, Math.floor(reqQi * 0.15));
      state.qi = Math.min(Math.floor(reqQi * 1.25), state.qi + qiAdd);
      changes.push({ icon: '⚡', label: '修为暴涨', amountText: `+${fmt(qiAdd)} (15%)`, type: 'gain', hudTarget: 'qi' });
      resTitle = '炼化遗刻 · 修为大进';
      resSub = '直接吸纳石壁残余仙气，修为瞬间精进 15%！';
      outcomeTone = 'good';
      addLog(`📜 ${tag}直接炼化仙人遗刻，立获 <span class="feed-strong">+${fmt(qiAdd)} 修为 (15%)</span>！`, 'break');
    }
  } else if (ev.id === 'ev_alchemist') {
    if (choiceIdx === 0 && state.stones >= ev.cost) {
      state.stones -= ev.cost;
      state.pills[ev.pillId] = (state.pills[ev.pillId] || 0) + 100;
      if (!state.activePill) state.activePill = ev.pillId;
      changes.push({ icon: '🪙', label: '支付灵石', amountText: `-${fmt(ev.cost)}`, type: 'loss', hudTarget: 'stones' });
      changes.push({ icon: '💊', label: ev.pillName, amountText: '+100 颗', type: 'gain', hudTarget: 'pills' });
      resTitle = '丹师割爱 · 喜获仙丹';
      resSub = `以优惠价格购入 100 颗「${ev.pillName}」，已存入丹药阁！`;
      outcomeTone = 'trade';
      addLog(`🧙 ${tag}耗费 -${fmt(ev.cost)} 灵石向神秘丹师购得 <span class="feed-emerald">${ev.pillName} ×100 颗</span>！`, 'treasure');
    } else {
      const gift = Math.max(50, Math.round(getBaseTickStone() * 5));
      state.stones += gift;
      changes.push({ icon: '🪙', label: '丹师赠礼灵石', amountText: `+${fmt(gift)}`, type: 'gain', hudTarget: 'stones' });
      resTitle = '拱手相送 · 丹师赠礼';
      resSub = '丹尊感念道友礼遇，临行前赠予一袋灵石。';
      outcomeTone = 'good';
      addLog(`🧙 ${tag}拱手相送丹师，获赠 <span class="feed-amber">+${fmt(gift)} 灵石</span>。`, 'default');
    }
  } else if (ev.id === 'ev_demon') {
    if (choiceIdx === 0) {
      const spent = Math.min(Math.max(0, state.stones), ev.cost);
      state.stones -= spent;
      const qiAdd = Math.max(20, Math.round(getEstimatedQiPerMinute() * ev.rewardMins));
      state.qi = Math.min(Math.floor(reqQi * 1.25), state.qi + qiAdd);
      if (spent > 0) changes.push({ icon: '🪙', label: '散财镇魔', amountText: `-${fmt(spent)}`, type: 'loss', hudTarget: 'stones' });
      changes.push({ icon: '⚡', label: `反获 ${ev.rewardMins} 分钟修为`, amountText: `+${fmt(qiAdd)}`, type: 'gain', hudTarget: 'qi' });
      resTitle = '散财镇魔 · 道心大进';
      resSub = `以灵石布阵炼化心魔，反哺 ${ev.rewardMins} 分钟吐纳修为！`;
      outcomeTone = 'trade';
      addLog(`😈 ${tag}散财 <span class="feed-amber">-${fmt(spent)} 灵石</span> 镇压域外心魔，道心大进，获 <span class="feed-strong">+${fmt(qiAdd)} 修为 (${ev.rewardMins}分钟)</span>！`, 'break');
    } else {
      if (Math.random() < 0.50) {
        const qiAdd = Math.max(10, Math.floor(reqQi * 0.15));
        state.qi = Math.min(Math.floor(reqQi * 1.25), state.qi + qiAdd);
        changes.push({ icon: '⚡', label: '斩魔顿悟修为', amountText: `+${fmt(qiAdd)} (15%)`, type: 'gain', hudTarget: 'qi' });
        resTitle = '硬扛心魔 · 斩魔大胜';
        resSub = '道心坚如磐石，一举斩灭心魔，修为逆势暴涨！';
        outcomeTone = 'good';
        addLog(`😈 ${tag}<span class="feed-emerald">硬扛心魔大胜！</span>斩灭心魔，顿悟 <span class="feed-strong">+${fmt(qiAdd)} 修为 (15%)</span>！`, 'major');
      } else {
        const qiLoss = Math.floor(state.qi * 0.12);
        state.qi = Math.max(0, state.qi - qiLoss);
        changes.push({ icon: '⚡', label: '心魔反噬修为', amountText: `-${fmt(qiLoss)}`, type: 'loss', hudTarget: 'qi' });
        resTitle = '心魔反噬 · 灵气溃散';
        resSub = '识海受创，当前修为溃散了 12%！';
        outcomeTone = 'bad';
        addLog(`😈 ${tag}硬扛心魔受挫，灵气溃散 <span class="feed-amber">-${fmt(qiLoss)} 修为</span>！`, 'break');
      }
    }
  } else if (ev.id === 'ev_vein_drain') {
    if (choiceIdx === 0 && state.stones >= ev.cost) {
      state.stones -= ev.cost;
      state.chests += 1;
      changes.push({ icon: '🪙', label: '布阵消耗灵石', amountText: `-${fmt(ev.cost)}`, type: 'loss', hudTarget: 'stones' });
      changes.push({ icon: '🎁', label: '稳脉秘宝', amountText: '+1 个', type: 'gain', hudTarget: 'chests' });
      resTitle = '布阵稳脉 · 化险为夷';
      resSub = '成功平息千里灵脉震荡，并在地脉中掘出 1 个机缘秘宝！';
      outcomeTone = 'trade';
      addLog(`🌪️ ${tag}消耗 <span class="feed-amber">-${fmt(ev.cost)} 灵石</span> 布阵修复灵脉，反获 <span class="feed-emerald">+1 机缘秘宝</span>！`, 'treasure');
    } else {
      addTimedBuff('debuff_vein', `🌪️ 灵脉枯竭 ×0.5修为`, 0.5, ev.debuffMins * 60, true);
      changes.push({ icon: '🌪️', label: '灵脉枯竭减益', amountText: `修为 ×0.5 (${ev.debuffMins}分钟)`, type: 'debuff', hudTarget: 'buffs' });
      resTitle = '灵脉枯竭 · 吐纳减半';
      resSub = `未及时布阵平息，接下来 ${ev.debuffMins} 分钟内吐纳修为减半！`;
      outcomeTone = 'bad';
      addLog(`🌪️ ${tag}灵脉反噬未除，接下来 <strong>${ev.debuffMins} 分钟</strong>内吐纳修为减半！`, 'break');
    }
  }

  hudDirty = true;
  flushHUD();
  if (typeof showRandomEventResult === 'function') {
    showRandomEventResult({
      icon: resIcon,
      title: resTitle,
      subtitle: resSub,
      outcomeTone,
      changes,
      isTimeout
    });
  } else if (typeof renderRandomEventBanner === 'function') {
    renderRandomEventBanner();
  }
}
