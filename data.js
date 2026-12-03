/* ============================================================================
   修仙数据层 — 21大境界(84小境)、21境界专属功法、9大逆天体质、12界域、法宝丹药
   ============================================================================ */
const LOCAL_SAVE_KEY = 'xiuxian_jiuxiao_v1';

const SUB_REALMS = ['初期', '中期', '后期', '大圆满'];

// 21 大境界：人界9境 (0~8) + 仙界及至高12境 (9~20)
// 深度慢节奏修真曲线：每破一大境界难度巨幅攀升，必须投入灵石炼制法宝、参悟新功法与丹药方能破关！
const REALMS = [
  // 人界 / 下界
  { idx: 0,  tier: '人界', name: '炼气期',   lifespan: '100载',   baseQi: 850,    baseRate: 1.00,  stoneBonus: 1,       desc: '引气入体，开启气海，寿元接近凡人，尚未脱离凡俗。', arts: [{ id: 'a_0_1', name: '基础聚灵诀', baseCost: 60, scale: 1.58, maxLv: 15, qiAdd: 2, stoneAdd: 1 }, { id: 'a_0_2', name: '蛮牛淬骨功', baseCost: 67, scale: 1.58, maxLv: 15, qiAdd: 2, stoneAdd: 2 }, { id: 'a_0_3', name: '引气疾行步', baseCost: 97, scale: 1.8, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 1,  tier: '人界', name: '筑基期',   lifespan: '300载',   baseQi: 18000,  baseRate: 0.95,  stoneBonus: 2.5,     desc: '凝气成液，铸就道台，可辟谷、御剑飞行、催生神识。', arts: [{ id: 'a_1_1', name: '青元筑基诀', baseCost: 647, scale: 1.56, maxLv: 15, qiAdd: 10, stoneAdd: 4 }, { id: 'a_1_2', name: '玄铁锻体术', baseCost: 725, scale: 1.56, maxLv: 15, qiAdd: 6, stoneAdd: 7 }, { id: 'a_1_3', name: '御风轻身诀', baseCost: 1051, scale: 1.78, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 2,  tier: '人界', name: '金丹期',   lifespan: '550载',   baseQi: 2.6e5,  baseRate: 0.85,  stoneBonus: 6.0,     desc: '气液化固凝成金丹，法力大增，拥有本命法宝与威压。', arts: [{ id: 'a_2_1', name: '九转金丹录', baseCost: 6447, scale: 1.55, maxLv: 15, qiAdd: 39, stoneAdd: 17 }, { id: 'a_2_2', name: '赤阳金刚身', baseCost: 7221, scale: 1.55, maxLv: 15, qiAdd: 26, stoneAdd: 25 }, { id: 'a_2_3', name: '金丹周天遁', baseCost: 10470, scale: 1.77, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 3,  tier: '人界', name: '元婴期',   lifespan: '1000载',  baseQi: 3.2e6,  baseRate: 0.75,  stoneBonus: 15,      desc: '破丹成婴，元神与肉身联系更深，可重塑躯体、神识外放。', arts: [{ id: 'a_3_1', name: '紫府元婴经', baseCost: 62400, scale: 1.54, maxLv: 16, qiAdd: 156, stoneAdd: 66 }, { id: 'a_3_2', name: '龙象镇狱体', baseCost: 69888, scale: 1.54, maxLv: 16, qiAdd: 104, stoneAdd: 99 }, { id: 'a_3_3', name: '紫府瞬息步', baseCost: 101338, scale: 1.76, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 4,  tier: '人界', name: '化神期',   lifespan: '2500载',  baseQi: 3.6e7,  baseRate: 0.62,  stoneBonus: 38,      desc: '元神蜕变，感悟天地法则初成，寿元大幅跃升。（开启重生轮回）', arts: [{ id: 'a_4_1', name: '太虚化神典', baseCost: 630000, scale: 1.54, maxLv: 16, qiAdd: 600, stoneAdd: 260 }, { id: 'a_4_2', name: '天罡炼煞诀', baseCost: 705600, scale: 1.54, maxLv: 16, qiAdd: 400, stoneAdd: 390 }, { id: 'a_4_3', name: '太虚缩地行', baseCost: 1.02e+06, scale: 1.76, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 5,  tier: '人界', name: '炼虚期',   lifespan: '5000载',  baseQi: 4.2e8,  baseRate: 0.50,  stoneBonus: 95,      desc: '体悟虚空与天地法则，精气神向更高层次融合，破境凶险倍增。', arts: [{ id: 'a_5_1', name: '虚空炼道诀', baseCost: 6.56e06, scale: 1.54, maxLv: 16, qiAdd: 2400, stoneAdd: 1000 }, { id: 'a_5_2', name: '星陨霸王体', baseCost: 7.35e06, scale: 1.54, maxLv: 16, qiAdd: 1600, stoneAdd: 1500 }, { id: 'a_5_3', name: '虚空挪移诀', baseCost: 1.07e+07, scale: 1.76, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 6,  tier: '人界', name: '合体期',   lifespan: '1万载',   baseQi: 5.2e9,  baseRate: 0.40,  stoneBonus: 240,     desc: '神识、元神与天地之力合一，心魔劫频现，逼近飞升门槛。', arts: [{ id: 'a_6_1', name: '天人合体真经', baseCost: 6.16e07, scale: 1.54, maxLv: 18, qiAdd: 9600, stoneAdd: 3920 }, { id: 'a_6_2', name: '神魔九变锻身录', baseCost: 6.9e07, scale: 1.54, maxLv: 18, qiAdd: 6400, stoneAdd: 5880 }, { id: 'a_6_3', name: '天人疾风步', baseCost: 1.00e+08, scale: 1.76, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 7,  tier: '人界', name: '大乘期',   lifespan: '3万载',   baseQi: 6.8e10, baseRate: 0.30,  stoneBonus: 620,     desc: '修为圆满、万法归一，站在飞升边缘，每破一小境皆如逆天改命。', arts: [{ id: 'a_7_1', name: '大乘万法归宗', baseCost: 6.86e08, scale: 1.54, maxLv: 18, qiAdd: 39000, stoneAdd: 16000 }, { id: 'a_7_2', name: '不灭战神真躯', baseCost: 7.69e08, scale: 1.54, maxLv: 18, qiAdd: 26000, stoneAdd: 24000 }, { id: 'a_7_3', name: '流光逐影遁', baseCost: 1.12e+09, scale: 1.76, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 8,  tier: '人界', name: '渡劫期',   lifespan: '10万载',  baseQi: 9.5e11, baseRate: 0.22,  stoneBonus: 1600,    desc: '引动九重天劫洗礼，渡劫大圆满即可白日飞升仙界！', arts: [{ id: 'a_8_1', name: '九霄渡劫雷经', baseCost: 7.44e09, scale: 1.54, maxLv: 20, qiAdd: 156000, stoneAdd: 64000 }, { id: 'a_8_2', name: '雷火淬仙骨', baseCost: 8.33e09, scale: 1.54, maxLv: 20, qiAdd: 104000, stoneAdd: 96000 }, { id: 'a_8_3', name: '九霄雷闪步', baseCost: 1.21e+10, scale: 1.76, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  // 仙界（断崖式难度跃升：人仙直接飙升近 80 倍，小境跨度高达 20 倍！）
  { idx: 9,  tier: '仙界', name: '人仙',     lifespan: '50万载',  baseQi: 7.5e13, baseRate: 0.22,  stoneBonus: 4500,    desc: '褪去凡胎，初凝仙元。仙界法则压制极强，每一步皆是天堑！', arts: [{ id: 'a_9_1', name: '长生人仙诀', baseCost: 9.9e10, scale: 1.56, maxLv: 20, qiAdd: 660000, stoneAdd: 272000 }, { id: 'a_9_2', name: '玉清仙体锻造法', baseCost: 1.11e11, scale: 1.56, maxLv: 20, qiAdd: 440000, stoneAdd: 408000 }, { id: 'a_9_3', name: '仙鹤凌云步', baseCost: 1.61e+11, scale: 1.78, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 10, tier: '仙界', name: '地仙',     lifespan: '200万载', baseQi: 1.2e15, baseRate: 0.19,  stoneBonus: 13000,   desc: '与山川地脉相合，仙元浑厚绵长，非积年苦修与轮回底蕴难成。', arts: [{ id: 'a_10_1', name: '厚土载物仙经', baseCost: 1.21e12, scale: 1.56, maxLv: 20, qiAdd: 2.88e06, stoneAdd: 1.2e06 }, { id: 'a_10_2', name: '山岳镇世玄身', baseCost: 1.35e12, scale: 1.56, maxLv: 20, qiAdd: 1.92e06, stoneAdd: 1.8e06 }, { id: 'a_10_3', name: '地脉缩寸诀', baseCost: 1.96e+12, scale: 1.78, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 11, tier: '仙界', name: '天仙',     lifespan: '1000万载',baseQi: 2.0e16, baseRate: 0.16,  stoneBonus: 38000,   desc: '御风凌霄，执掌一方天穹灵韵，破境需抵御九霄仙雷。', arts: [{ id: 'a_11_1', name: '九天清微仙典', baseCost: 1.47e13, scale: 1.56, maxLv: 20, qiAdd: 1.26e07, stoneAdd: 5.2e06 }, { id: 'a_11_2', name: '凌霄金光战体', baseCost: 1.65e13, scale: 1.56, maxLv: 20, qiAdd: 8.4e06, stoneAdd: 7.8e06 }, { id: 'a_11_3', name: '九天御风遁', baseCost: 2.39e+13, scale: 1.78, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 12, tier: '仙界', name: '真仙',     lifespan: '1纪元',   baseQi: 3.6e17, baseRate: 0.14,  stoneBonus: 110000,  desc: '真灵不昧，跳出五行束缚，无逆天圣体护道极难寸进。', arts: [{ id: 'a_12_1', name: '太上真仙录', baseCost: 1.96e14, scale: 1.56, maxLv: 20, qiAdd: 5.7e07, stoneAdd: 2.4e07 }, { id: 'a_12_2', name: '五行不坏真身', baseCost: 2.2e14, scale: 1.56, maxLv: 20, qiAdd: 3.8e07, stoneAdd: 3.6e07 }, { id: 'a_12_3', name: '太上流光步', baseCost: 3.19e+14, scale: 1.78, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 13, tier: '仙界', name: '玄仙',     lifespan: '10纪元',  baseQi: 6.8e18, baseRate: 0.12, stoneBonus: 340000,  desc: '参悟玄妙大道，神通自生异象，一境之隔宛若天壤。', arts: [{ id: 'a_13_1', name: '玄元洞天经', baseCost: 2.59e15, scale: 1.56, maxLv: 20, qiAdd: 2.64e08, stoneAdd: 1.12e08 }, { id: 'a_13_2', name: '玄冥神魔炼体诀', baseCost: 2.9e15, scale: 1.56, maxLv: 20, qiAdd: 1.76e08, stoneAdd: 1.68e08 }, { id: 'a_13_3', name: '玄元星移诀', baseCost: 4.20e+15, scale: 1.78, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 14, tier: '仙界', name: '金仙',     lifespan: '百纪元',  baseQi: 1.4e20, baseRate: 0.10,  stoneBonus: 1.0e6,   desc: '凝练不朽金性，万劫不磨，仙界中坚巨头。', arts: [{ id: 'a_14_1', name: '不朽金仙宝典', baseCost: 3.65e16, scale: 1.56, maxLv: 20, qiAdd: 1.26e09, stoneAdd: 5.2e08 }, { id: 'a_14_2', name: '万劫不磨金身', baseCost: 4.09e16, scale: 1.56, maxLv: 20, qiAdd: 8.4e08, stoneAdd: 7.8e08 }, { id: 'a_14_3', name: '金光纵地法', baseCost: 5.93e+16, scale: 1.78, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 15, tier: '仙界', name: '太乙金仙', lifespan: '千纪元',  baseQi: 3.0e21, baseRate: 0.085,  stoneBonus: 3.2e6,   desc: '执掌一丝时光长河，因果难缠，破境成功率百不存四。', arts: [{ id: 'a_15_1', name: '太乙衍道真诀', baseCost: 5.34e17, scale: 1.56, maxLv: 20, qiAdd: 6e09, stoneAdd: 2.56e09 }, { id: 'a_15_2', name: '时光淬体神功', baseCost: 5.98e17, scale: 1.56, maxLv: 20, qiAdd: 4e09, stoneAdd: 3.84e09 }, { id: 'a_15_3', name: '太乙光阴步', baseCost: 8.67e+17, scale: 1.78, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 16, tier: '仙界', name: '大罗金仙', lifespan: '永恒初成',baseQi: 7.0e22, baseRate: 0.07,  stoneBonus: 1.0e7,   desc: '超脱时间线，过去未来唯一真身，仙界绝巅！', arts: [{ id: 'a_16_1', name: '大罗无极仙经', baseCost: 8.15e18, scale: 1.56, maxLv: 20, qiAdd: 3e10, stoneAdd: 1.28e10 }, { id: 'a_16_2', name: '永恒大罗法躯', baseCost: 9.12e18, scale: 1.56, maxLv: 20, qiAdd: 2e10, stoneAdd: 1.92e10 }, { id: 'a_16_3', name: '大罗咫尺天涯', baseCost: 1.32e+19, scale: 1.78, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  // 至高（鸿蒙天堑：小境跨度 30 倍，基础成功率不足 2.5%）
  { idx: 17, tier: '至高', name: '准圣',     lifespan: '与界同寿',baseQi: 2.0e24, baseRate: 0.05, stoneBonus: 3.5e7,   desc: '斩去三尸执念，半步踏入圣人果位，万古难出一位。', arts: [{ id: 'a_17_1', name: '斩三尸证道诀', baseCost: 1.32e20, scale: 1.58, maxLv: 20, qiAdd: 1.56e11, stoneAdd: 6.4e10 }, { id: 'a_17_2', name: '巫祖九转玄功', baseCost: 1.48e20, scale: 1.58, maxLv: 20, qiAdd: 1.04e11, stoneAdd: 9.6e10 }, { id: 'a_17_3', name: '斩尸瞬空遁', baseCost: 2.15e+20, scale: 1.8, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 18, tier: '至高', name: '圣人',     lifespan: '万劫不灭',baseQi: 6.5e25, baseRate: 0.016, stoneBonus: 1.2e8,   desc: '元神寄托天道，言出法随，镇压诸天万界。', arts: [{ id: 'a_18_1', name: '混元圣道真经', baseCost: 2.39e21, scale: 1.58, maxLv: 20, qiAdd: 8.4e11, stoneAdd: 3.52e11 }, { id: 'a_18_2', name: '盘古开天锻体录', baseCost: 2.68e21, scale: 1.58, maxLv: 20, qiAdd: 5.6e11, stoneAdd: 5.28e11 }, { id: 'a_18_3', name: '混元一步万里', baseCost: 3.89e+21, scale: 1.8, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 19, tier: '至高', name: '道祖',     lifespan: '超脱纪元',baseQi: 2.4e27, baseRate: 0.012, stoneBonus: 4.2e8,   desc: '以身合道，传法万界，为诸圣之师。', arts: [{ id: 'a_19_1', name: '造化玉碟总纲', baseCost: 4.33e22, scale: 1.58, maxLv: 20, qiAdd: 4.5e12, stoneAdd: 1.92e12 }, { id: 'a_19_2', name: '鸿蒙道躯铸炼法', baseCost: 4.84e22, scale: 1.58, maxLv: 20, qiAdd: 3e12, stoneAdd: 2.88e12 }, { id: 'a_19_3', name: '造化时空步', baseCost: 7.02e+22, scale: 1.8, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 20, tier: '至高', name: '界尊',     lifespan: '无量永恒',baseQi: 9.5e28, baseRate: 0.008, stoneBonus: 1.6e9,   desc: '执掌诸天万界生灭，俯瞰混沌海的无上至尊。', arts: [{ id: 'a_20_1', name: '诸天界尊创世录', baseCost: 8.3e23, scale: 1.58, maxLv: 25, qiAdd: 2.52e13, stoneAdd: 1.04e13 }, { id: 'a_20_2', name: '万界星骸不灭身', baseCost: 9.3e23, scale: 1.58, maxLv: 25, qiAdd: 1.68e13, stoneAdd: 1.56e13 }, { id: 'a_20_3', name: '跨界星穹遁', baseCost: 1.35e+24, scale: 1.8, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  // 超脱（界尊之上：宙尊 -> 祭道境 -> 无极境 -> 彼岸境 -> 万古唯一）
  { idx: 21, tier: '超脱', name: '宙尊',     lifespan: '时空不朽',baseQi: 4.5e30, baseRate: 0.006, stoneBonus: 6.5e9,   desc: '界尊之上，不再局限于诸天万界，而是执掌整片时空宇宙海。', arts: [{ id: 'a_21_1', name: '宙海时空真经', baseCost: 1.65e25, scale: 1.58, maxLv: 25, qiAdd: 1.5e14, stoneAdd: 6e13 }, { id: 'a_21_2', name: '宙宇霸体镇渊诀', baseCost: 1.85e25, scale: 1.58, maxLv: 25, qiAdd: 1e14, stoneAdd: 9e13 }, { id: 'a_21_3', name: '宙海跃迁诀', baseCost: 2.68e+25, scale: 1.8, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 22, tier: '超脱', name: '祭道境',   lifespan: '焚道永存',baseQi: 2.4e32, baseRate: 0.005, stoneBonus: 2.8e10,  desc: '祭掉自身一切大道与过往，破而后立，凌驾于所有已知法则之上。', arts: [{ id: 'a_22_1', name: '焚天祭道秘典', baseCost: 3.93e26, scale: 1.58, maxLv: 25, qiAdd: 9.6e14, stoneAdd: 3.8e14 }, { id: 'a_22_2', name: '血祭荒古神躯', baseCost: 4.4e26, scale: 1.58, maxLv: 25, qiAdd: 6.4e14, stoneAdd: 5.7e14 }, { id: 'a_22_3', name: '焚空极速步', baseCost: 6.38e+26, scale: 1.8, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 23, tier: '超脱', name: '无极境',   lifespan: '无始无终',baseQi: 1.4e34, baseRate: 0.004, stoneBonus: 1.2e11,  desc: '返璞归真，无形无象，一念衍化太极与万千混沌大道。', arts: [{ id: 'a_23_1', name: '混元无极宝录', baseCost: 1.02e28, scale: 1.58, maxLv: 25, qiAdd: 6.6e15, stoneAdd: 2.6e15 }, { id: 'a_23_2', name: '太初无相道体', baseCost: 1.15e28, scale: 1.58, maxLv: 25, qiAdd: 4.4e15, stoneAdd: 3.9e15 }, { id: 'a_23_3', name: '无极瞬息真意', baseCost: 1.67e+28, scale: 1.8, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 24, tier: '超脱', name: '彼岸境',   lifespan: '超脱苦海',baseQi: 9.0e35, baseRate: 0.003, stoneBonus: 5.5e11,  desc: '渡过无尽时光苦海，登临传说中万劫不侵的永恒彼岸。', arts: [{ id: 'a_24_1', name: '永恒彼岸渡世经', baseCost: 2.9e29, scale: 1.58, maxLv: 25, qiAdd: 4.5e16, stoneAdd: 1.8e16 }, { id: 'a_24_2', name: '苦海不沉圣躯', baseCost: 3.25e29, scale: 1.58, maxLv: 25, qiAdd: 3e16, stoneAdd: 2.7e16 }, { id: 'a_24_3', name: '渡海一瞬步', baseCost: 4.71e+29, scale: 1.8, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  { idx: 25, tier: '超脱', name: '万古唯一', lifespan: '唯一真我',baseQi: 6.5e37, baseRate: 0.002, stoneBonus: 2.6e12,  desc: '过去现在未来诸天万界唯一真我，彻底超脱维度、命运与生灭。', arts: [{ id: 'a_25_1', name: '万古唯一真我诀', baseCost: 8.64e30, scale: 1.60, maxLv: 28, qiAdd: 3.3e17, stoneAdd: 1.32e17 }, { id: 'a_25_2', name: '诸天独尊战皇体', baseCost: 9.68e30, scale: 1.60, maxLv: 28, qiAdd: 2.2e17, stoneAdd: 1.98e17 }, { id: 'a_25_3', name: '万古超光步', baseCost: 1.40e+31, scale: 1.82, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] },
  // 终极（60字满配浮夸终极境界）
  { idx: 26, tier: '终极', name: '太初鸿蒙混元无极太上造化九霄之上因果之外横推古今未来弹指寂灭亿万宇宙超越一切维度逻辑轮回唯我独尊万劫不磨创世大天尊境', lifespan: '凌驾一切概念', baseQi: 5.5e39, baseRate: 0.001, stoneBonus: 1.5e13, desc: '融太初鸿蒙、道祖圣号与创世伟力于一身的终极绝巅，言出即创世，念动即归墟！', arts: [{ id: 'a_26_1', name: '创世大天尊无上总纲', baseCost: 3.06e32, scale: 1.62, maxLv: 35, qiAdd: 2.7e18, stoneAdd: 1.12e18 }, { id: 'a_26_2', name: '鸿蒙创世不灭神躯', baseCost: 3.43e32, scale: 1.62, maxLv: 35, qiAdd: 1.8e18, stoneAdd: 1.68e18 }, { id: 'a_26_3', name: '创世念动即至诀', baseCost: 4.97e+32, scale: 1.84, maxLv: 10, qiAdd: 0, stoneAdd: 0, cdCutPerLv: 0.25 }] }
];

// 9 大逆天体质（首次重生后开放，每觉醒一种，其余体质消耗 x4 血脉排斥递增！）
// 逆天级资源与破境加成，完全配得上天价消耗；每种体质皆有专属异象觉醒动画！
const PHYSIQUES = [
  {
    id: 'ph_heart', name: '七窍玲珑心', icon: '💠', tierTag: '绝世灵体',
    baseKarma: 7, baseJade: 110,
    stoneBonus: 1.50, jadeBonus: 2.00, karmaBonus: 0.30, qiBonus: 1.20,
    realmGrowth: 1.0,
    qiMultBase: 1.25, qiMultGrowth: 1.0,
    stoneMultBase: 1.25, stoneMultGrowth: 1.0,
    jadeMultBase: 1.30, jadeMultPerRealm: 0,
    luckBase: 0.40, luckPerRealm: 0,
    btBase: 0.010,
    desc: '天生七窍通明，洞察天机！固定独立 1.25x 修为/灵石、1.30x 仙玉，气运 +40%，破境成功率 +1.0%！',
    art: { id: 'pa_heart', name: '玲珑天心诀', baseCost: 15, scale: 1.55, maxLv: 20, currency: 'jade', stonePerLv: 0.30, qiPerLv: 0.25, desc: '每级 +30% 灵石产出、+25% 修为感悟（消耗仙玉）。' }
  },
  {
    id: 'ph_blood', name: '血域魔体', icon: '🩸', tierTag: '太古魔体',
    baseKarma: 10, baseJade: 160,
    stoneBonus: 2.50, jadeBonus: 1.00, karmaBonus: 0.35, qiBonus: 1.50,
    realmGrowth: 1.0,
    qiMultBase: 1.30, qiMultGrowth: 1.0,
    stoneMultBase: 1.45, stoneMultGrowth: 1.0,
    critBase: 0.05, critPerRealm: 0, critCap: 0.22,
    critMultBase: 0.40, critMultPerRealm: 0,
    btBase: 0.010,
    desc: '以战养道，掠夺八荒灵脉！固定独立 1.30x 修为 / 1.45x 灵石，暴击率 +5%、暴击倍率 +0.4x，破境成功率 +1.0%！',
    art: { id: 'pa_blood', name: '修罗血神经', baseCost: 20, scale: 1.55, maxLv: 20, currency: 'jade', stonePerLv: 0.40, qiPerLv: 0.30, desc: '每级 +40% 灵石产出、+30% 修为感悟（消耗仙玉）。' }
  },
  {
    id: 'ph_bone', name: '至尊骨', icon: '🦴', tierTag: '天生至尊',
    baseKarma: 15, baseJade: 240,
    stoneBonus: 2.40, jadeBonus: 1.80, karmaBonus: 0.45, qiBonus: 1.80,
    realmGrowth: 1.0,
    qiMultBase: 1.40, qiMultGrowth: 1.0,
    stoneMultBase: 1.40, stoneMultGrowth: 1.0,
    jadeMultBase: 1.25, jadeMultPerRealm: 0,
    petExpMultBase: 1.25, petExpPerRealm: 0,
    btBase: 0.012,
    desc: '胸生至尊宝骨，铭刻上古劫光宝术！固定独立 1.40x 修为/灵石、1.25x 仙玉与灵宠经验，破境成功率 +1.2%！',
    art: { id: 'pa_bone', name: '至尊劫光经', baseCost: 25, scale: 1.58, maxLv: 20, currency: 'jade', stonePerLv: 0.38, qiPerLv: 0.32, desc: '每级 +38% 灵石产出、+32% 修为感悟（消耗仙玉）。' }
  },
  {
    id: 'ph_eye', name: '重瞳', icon: '👁️', tierTag: '无敌重瞳',
    baseKarma: 22, baseJade: 320,
    stoneBonus: 2.60, jadeBonus: 3.00, karmaBonus: 0.55, qiBonus: 2.00,
    realmGrowth: 1.0,
    qiMultBase: 1.45, qiMultGrowth: 1.0,
    stoneMultBase: 1.45, stoneMultGrowth: 1.0,
    jadeMultBase: 1.45, jadeMultPerRealm: 0,
    luckBase: 0.60, luckPerRealm: 0,
    btBase: 0.012,
    desc: '重瞳本是无敌路，一眼勘破虚妄洞府！固定独立 1.45x 修为/灵石/仙玉，气运 +60%，破境成功率 +1.2%！',
    art: { id: 'pa_eye', name: '重瞳开天诀', baseCost: 32, scale: 1.58, maxLv: 20, currency: 'jade', stonePerLv: 0.42, qiPerLv: 0.35, desc: '每级 +42% 灵石产出、+35% 修为感悟（消耗仙玉）。' }
  },
  {
    id: 'ph_dao', name: '先天道胎', icon: '☯️', tierTag: '近道圣躯',
    baseKarma: 30, baseJade: 420,
    stoneBonus: 3.20, jadeBonus: 2.40, karmaBonus: 0.65, qiBonus: 2.80,
    realmGrowth: 1.0,
    qiMultBase: 1.60, qiMultGrowth: 1.0,
    stoneMultBase: 1.55, stoneMultGrowth: 1.0,
    jadeMultBase: 1.35, jadeMultPerRealm: 0,
    petExpMultBase: 1.35, petExpPerRealm: 0,
    btBase: 0.015, cdCut: 0.25,
    desc: '先天近道之躯，天然契合天地法则！固定独立 1.60x 修为 / 1.55x 灵石 / 1.35x 仙玉与灵宠经验，调息 -0.25s，破境成功率 +1.5%！',
    art: { id: 'pa_dao', name: '先天大道经', baseCost: 40, scale: 1.60, maxLv: 20, currency: 'jade', stonePerLv: 0.50, qiPerLv: 0.42, desc: '每级 +50% 灵石产出、+42% 修为感悟（消耗仙玉）。' }
  },
  {
    id: 'ph_ancient', name: '荒古圣体', icon: '⚜️', tierTag: '万古圣体',
    baseKarma: 42, baseJade: 600,
    stoneBonus: 5.00, jadeBonus: 2.60, karmaBonus: 0.80, qiBonus: 3.20,
    realmGrowth: 1.0,
    qiMultBase: 1.75, qiMultGrowth: 1.0,
    stoneMultBase: 1.85, stoneMultGrowth: 1.0,
    jadeMultBase: 1.40, jadeMultPerRealm: 0,
    critBase: 0.06, critMultBase: 0.50, critMultPerRealm: 0,
    btBase: 0.018,
    desc: '黄金气血冲霄，大成圣体可叫板古之大帝！固定独立 1.75x 修为 / 1.85x 灵石 / 1.40x 仙玉，暴击 +6%、暴伤 +0.5x，破境成功率 +1.8%！',
    art: { id: 'pa_ancient', name: '荒古镇世诀', baseCost: 50, scale: 1.60, maxLv: 20, currency: 'jade', stonePerLv: 0.65, qiPerLv: 0.50, desc: '每级 +65% 灵石产出、+50% 修为感悟（消耗仙玉）。' }
  },
  // ==================== 三大至高终极圣体（需轮回 10 / 20 / 30 世解封！） ====================
  {
    id: 'ph_eternal', name: '永恒仙体', icon: '🌟', tierTag: '至高仙体 · 阶一',
    isSupreme: true, reqPrestige: 10,
    fixedKarma: 100000, baseKarma: 55, baseJade: 2500,
    stoneBonus: 60.00, jadeBonus: 45.00, karmaBonus: 2.50, qiBonus: 35.00,
    realmGrowth: 1.0,
    qiMultBase: 3.0, qiMultGrowth: 1.0,
    stoneMultBase: 3.0, stoneMultGrowth: 1.0,
    jadeMultBase: 2.5, jadeMultPerRealm: 0,
    karmaMultBase: 1.6, karmaMultPerRealm: 0,
    btBase: 0.045,
    luckBase: 2.00, luckPerRealm: 0,
    petExpMultBase: 2.0, petExpPerRealm: 0,
    desc: '【需集齐前六圣体且轮回 ≥ 10 世】固定独立 3.0x 修为/灵石、2.5x 仙玉、2.0x 灵宠经验，气运 +200%，破境成功率 +4.5%！',
    art: { id: 'pa_eternal', name: '永恒不朽经', baseCost: 65, scale: 1.62, maxLv: 25, currency: 'jade', stonePerLv: 3.00, qiPerLv: 2.20, desc: '每级 +300% 灵石产出、+220% 修为感悟（消耗仙玉）。' }
  },
  {
    id: 'ph_chaos', name: '混沌神体', icon: '🌌', tierTag: '太初神体 · 阶二',
    isSupreme: true, reqPrestige: 20,
    fixedKarma: 2000000, baseKarma: 85, baseJade: 6000,
    stoneBonus: 180.00, jadeBonus: 110.00, karmaBonus: 4.50, qiBonus: 100.00,
    realmGrowth: 1.0,
    qiMultBase: 5.0, qiMultGrowth: 1.0,
    stoneMultBase: 5.0, stoneMultGrowth: 1.0,
    jadeMultBase: 3.5, jadeMultPerRealm: 0,
    karmaMultBase: 2.0, karmaMultPerRealm: 0,
    btBase: 0.075,
    critBase: 0.15, critMultBase: 2.0, critMultPerRealm: 0,
    luckBase: 3.50, luckPerRealm: 0,
    petExpMultBase: 3.0, petExpPerRealm: 0,
    desc: '【需觉醒永恒仙体且轮回 ≥ 20 世】固定独立 5.0x 修为/灵石、3.5x 仙玉、3.0x 灵宠经验，暴击 +15%/暴伤 +2.0x，破境成功率 +7.5%！',
    art: { id: 'pa_chaos', name: '混沌神诀', baseCost: 85, scale: 1.62, maxLv: 25, currency: 'jade', stonePerLv: 6.50, qiPerLv: 5.00, desc: '混沌神体专属至高神诀，每级 +650% 灵石、+500% 修为（消耗仙玉）。' }
  },
  {
    id: 'ph_hongmeng', name: '鸿蒙至尊体', icon: '👑', tierTag: '万界第一 · 终极',
    isSupreme: true, reqPrestige: 30,
    fixedKarma: 35000000, baseKarma: 140, baseJade: 15000,
    stoneBonus: 500.00, jadeBonus: 260.00, karmaBonus: 8.00, qiBonus: 300.00,
    realmGrowth: 1.0,
    qiMultBase: 8.0, qiMultGrowth: 1.0,
    stoneMultBase: 8.0, stoneMultGrowth: 1.0,
    jadeMultBase: 5.0, jadeMultPerRealm: 0,
    karmaMultBase: 2.5, karmaMultPerRealm: 0,
    btBase: 0.120,
    critBase: 0.20, critMultBase: 3.5, critMultPerRealm: 0,
    cdCut: 0.30,
    luckBase: 5.00, luckPerRealm: 0,
    petExpMultBase: 4.5, petExpPerRealm: 0,
    desc: '【需觉醒混沌神体且轮回 ≥ 30 世】固定独立 8.0x 修为/灵石、5.0x 仙玉、4.5x 灵宠经验，调息 -0.30s，破境成功率 +12.0%！',
    art: { id: 'pa_hongmeng', name: '鸿蒙造化经', baseCost: 110, scale: 1.65, maxLv: 30, currency: 'jade', stonePerLv: 14.00, qiPerLv: 11.00, desc: '鸿蒙至尊体专属无上圣法，每级 +1400% 灵石、+1100% 修为（消耗仙玉）。' }
  }
];

// 15 大游历界域（人界6域 + 仙界6域 + 超脱3域 — 每两个大境界必开新界域！）
const WORLDS = [
  // 人界六域 (reqAscendTier: 0；前3域保持亲民，后3域起传送阵大提价 100x 且灵气/秘宝产出同步提升)
  { id: 'w_cangwu',   tier: '人界', name: '苍梧大陆', icon: '⛰️', reqRealm: 0,  reqAscendTier: 0, travelCost: 0,       stoneMult: 1,       qiBase: 8,       chestRate: 0.04,  gradient: 'linear-gradient(135deg, #0f766e, #0f172a)', desc: '灵脉初显的人界古陆，山川秀丽，最宜初入仙途者引气入体。' },
  { id: 'w_yunmeng',  tier: '人界', name: '云梦泽',   icon: '🌫️', reqRealm: 1,  reqAscendTier: 0, travelCost: 8000,    stoneMult: 3.5,     qiBase: 18,      chestRate: 0.045, gradient: 'linear-gradient(135deg, #0284c7, #1e1b4b)', desc: '烟波浩渺的灵雾大泽，灵石矿脉丰饶，筑基修士趋之若鹜。' },
  { id: 'w_qingqiu',  tier: '人界', name: '青丘仙境', icon: '🌸', reqRealm: 2,  reqAscendTier: 0, travelCost: 90000,   stoneMult: 13,      qiBase: 42,      chestRate: 0.05,  gradient: 'linear-gradient(135deg, #be185d, #1e1b4b)', desc: '桃花漫天的上古妖灵福地，藏有无数金丹灵果与秘宝。' },
  { id: 'w_qixia',    tier: '人界', name: '栖霞大陆', icon: '🌅', reqRealm: 4,  reqAscendTier: 0, travelCost: 8.5e8,   stoneMult: 75,      qiBase: 340,     chestRate: 0.065, gradient: 'linear-gradient(135deg, #c2410c, #1c1917)', desc: '晚霞长明、紫气东来，化神大能在此感悟法则、开宗立派。' },
  { id: 'w_kunlun',   tier: '人界', name: '昆仑神州', icon: '🏔️', reqRealm: 6,  reqAscendTier: 0, travelCost: 3.2e10,  stoneMult: 360,     qiBase: 2000,    chestRate: 0.07,  gradient: 'linear-gradient(135deg, #1d4ed8, #090d16)', desc: '人界万山之祖，龙脉汇聚之地，乃合体大乘修士闭关圣地。' },
  { id: 'w_guixu',    tier: '人界', name: '归墟大陆', icon: '🌊', reqRealm: 8,  reqAscendTier: 0, travelCost: 1.5e12,  stoneMult: 2000,    qiBase: 12500,   chestRate: 0.075, gradient: 'linear-gradient(135deg, #4338ca, #09090b)', desc: '四海尽头、天劫汇聚之地，渡劫强者于此静候天门大开。' },
  // 仙界四域 (reqAscendTier: 1 — 需一重飞升仙界)
  { id: 'w_penglai',  tier: '仙界', name: '蓬莱仙域', icon: '🏝️', reqRealm: 9,  reqAscendTier: 1, travelCost: 1.8e13,  stoneMult: 11500,   qiBase: 65000,   chestRate: 0.08,  gradient: 'linear-gradient(135deg, #0d9488, #312e81)', desc: '仙界初入之境，仙鹤齐鸣，仙灵之气浓稠如雾。' },
  { id: 'w_qionghua', tier: '仙界', name: '琼华仙域', icon: '🏯', reqRealm: 11, reqAscendTier: 1, travelCost: 6.5e14,  stoneMult: 70000,   qiBase: 410000,  chestRate: 0.085, gradient: 'linear-gradient(135deg, #7c3aed, #1e1b4b)', desc: '琼楼玉宇悬浮九霄，天仙真仙云集论道之所。' },
  { id: 'w_ziwei',    tier: '仙界', name: '紫微星域', icon: '✨', reqRealm: 13, reqAscendTier: 1, travelCost: 2.6e16,  stoneMult: 4.5e5,   qiBase: 2.7e6,   chestRate: 0.09,  gradient: 'linear-gradient(135deg, #6d28d9, #09090b)', desc: '群星拱卫帝星，玄仙金仙汲取星辰本源之地。' },
  { id: 'w_honghuang',tier: '仙界', name: '洪荒古陆', icon: '🐉', reqRealm: 15, reqAscendTier: 1, travelCost: 1.1e18,  stoneMult: 3.1e6,   qiBase: 1.85e7,  chestRate: 0.095, gradient: 'linear-gradient(135deg, #b45309, #1c1917)', desc: '上古神兽遗迹遍布，太乙与大罗金仙争锋之古陆。' },
  // 至高二域 (reqAscendTier: 2 — 需二重飞升至高界)
  { id: 'w_xiuluo',   tier: '至高', name: '修罗血域', icon: '🔥', reqRealm: 17, reqAscendTier: 2, travelCost: 6.8e19,  stoneMult: 2.4e7,   qiBase: 1.35e8,  chestRate: 0.105, gradient: 'linear-gradient(135deg, #991b1b, #09090b)', desc: '杀伐法则弥漫的至高凶域，唯准圣圣人可在此掠夺无尽资源。' },
  { id: 'w_taichu',   tier: '至高', name: '太初界域', icon: '🌀', reqRealm: 19, reqAscendTier: 2, travelCost: 4.5e21,  stoneMult: 2.0e8,   qiBase: 1.05e9,  chestRate: 0.115, gradient: 'linear-gradient(135deg, #9333ea, #0284c7, #09090b)', desc: '混沌初开之地，鸿蒙紫气升腾，道祖与界尊俯瞰诸天之巅。' },
  // 超脱三域 (reqAscendTier: 3 — 需三重飞升超脱诸天)
  { id: 'w_zhouhai',  tier: '超脱', name: '宙海星渊', icon: '🌌', reqRealm: 21, reqAscendTier: 3, travelCost: 4.5e23,  stoneMult: 2.1e9,   qiBase: 1.0e10,  chestRate: 0.125, gradient: 'linear-gradient(135deg, #1d4ed8, #7e22ce, #09090b)', desc: '亿万宇宙生灭沉浮的无垠宙海，宙尊与祭道强者纵横之所。' },
  { id: 'w_wuji',     tier: '超脱', name: '无极虚空', icon: '☯️', reqRealm: 23, reqAscendTier: 3, travelCost: 5.3e25,  stoneMult: 2.5e10,  qiBase: 1.15e11, chestRate: 0.135, gradient: 'linear-gradient(135deg, #0f766e, #a21caf, #09090b)', desc: '太极未分、无形无象之虚空，无极与彼岸大能于此重演大道。' },
  { id: 'w_wangu',    tier: '终极', name: '万古彼岸', icon: '👑', reqRealm: 25, reqAscendTier: 3, travelCost: 7.0e27,  stoneMult: 3.3e11,  qiBase: 1.55e12, chestRate: 0.16,  gradient: 'linear-gradient(135deg, #d97706, #9333ea, #0284c7)', desc: '时光尽头、因果之外的终极圣土，唯万古唯一与创世大天尊可踏足！' }
];

// ==================== 三重飞升配置（仙界 -> 至高 -> 超脱，每重飞升均有专属特别事件与永久蜕变！） ====================
const ASCENSION_STAGES = [
  {
    tier: 1,
    badge: '仙界',
    badgeCls: 'bg-amber-500/20 border-amber-400/50 text-amber-200',
    fromRealmIdx: 8,
    toRealmIdx: 9,
    icon: '⛩️',
    btnLabel: '渡劫飞升仙界',
    title: '白日飞升 · 步入仙界',
    eventTitle: '仙光洗髓 · 天门赐福',
    subtitle: '褪去凡胎，初凝仙元！触发「仙门赐福」异象：永久享 5.0x 修为 / 5.0x 灵石，获 3 秘宝与 5 分钟仙气灌顶 (×2 修为)，并解锁仙界四域传送权限！',
    qiMult: 5.00,
    stoneMult: 5.00,
    jadeMult: 1.00,
    critAdd: 0,
    karmaMult: 1.45,
    baseJadeReward: 35,
    chestReward: 3,
    pillReward: null,
    buffLabel: '⛩️ 仙气灌顶 ×2修为',
    buffMult: 2.0,
    buffSec: 300,
    relicBoost: 0,
    petBoost: 0
  },
  {
    tier: 2,
    badge: '至高',
    badgeCls: 'bg-fuchsia-500/25 border-fuchsia-400/60 text-fuchsia-200',
    fromRealmIdx: 16,
    toRealmIdx: 17,
    icon: '🌌',
    btnLabel: '证道飞升至高',
    title: '斩尸证道 · 踏入至高',
    eventTitle: '三尸归一 · 鸿蒙降世',
    subtitle: '斩去三尸执念，踏入至高圣域！触发「三尸馈赠」异象：永久跃升至 12.0x 修为 / 12.0x 灵石 / 1.35x 仙玉 / +4% 暴击，赠 5 秘宝 + 100 颗斩尸圣元丹 + 1 次高阶寻宝 + 8 分钟圣道共鸣 (×2.5 修为)！',
    qiMult: 12.00,
    stoneMult: 12.00,
    jadeMult: 1.35,
    critAdd: 0.04,
    karmaMult: 1.90,
    baseJadeReward: 120,
    chestReward: 5,
    pillReward: { id: 'p_zhunsheng', name: '斩尸圣元丹', count: 100 },
    buffLabel: '🌌 圣道共鸣 ×2.5修为',
    buffMult: 2.5,
    buffSec: 480,
    relicBoost: 4,
    petBoost: 0
  },
  {
    tier: 3,
    badge: '超脱',
    badgeCls: 'bg-gradient-to-r from-amber-400/30 via-fuchsia-500/30 to-cyan-400/30 border-amber-300/70 text-amber-100',
    fromRealmIdx: 20,
    toRealmIdx: 21,
    icon: '👑',
    btnLabel: '破界超脱诸天',
    title: '超脱诸天 · 执掌宙海',
    eventTitle: '诸天崩灭 · 宙海重演',
    subtitle: '踏碎诸天万界，超脱时空宇宙海！触发「宙海创世礼」终极异象：永久跃升至 30.0x 修为 / 30.0x 灵石 / 1.8x 仙玉 / +10% 暴击，赠 10 秘宝 + 100 颗宙海永恒丹 + 至宝灵宠双重高阶寻缘 + 10 分钟超脱真意 (×3 修为)！',
    qiMult: 30.00,
    stoneMult: 30.00,
    jadeMult: 1.80,
    critAdd: 0.10,
    karmaMult: 2.60,
    baseJadeReward: 350,
    chestReward: 10,
    pillReward: { id: 'p_zhouzun', name: '宙海永恒丹', count: 100 },
    buffLabel: '👑 超脱真意 ×3修为',
    buffMult: 3.0,
    buffSec: 600,
    relicBoost: 5,
    petBoost: 5
  }
];

// 本命法宝（17阶 — 前期至终极每两个大境界必有强力新法宝！）
const ARTIFACTS = [
  { id: 'art_0',   name: '木灵剑',         reqRealm: 0,  cost: 0,      qiMult: 1.0,    stoneMult: 1.0,    cdCut: 0 },
  { id: 'art_1',   name: '青锋灵剑',       reqRealm: 0,  cost: 550,    qiMult: 1.45,   stoneMult: 1.4,    cdCut: 0.05 },
  { id: 'art_2',   name: '玄铁飞剑',       reqRealm: 1,  cost: 5500,   qiMult: 2.3,    stoneMult: 2.2,    cdCut: 0.12 },
  { id: 'art_3',   name: '赤炎金丹炉',     reqRealm: 2,  cost: 48000,  qiMult: 3.8,    stoneMult: 3.5,    cdCut: 0.18 },
  { id: 'art_4',   name: '紫金葫芦',       reqRealm: 3,  cost: 4.5e5,  qiMult: 6.2,    stoneMult: 5.8,    cdCut: 0.24 },
  { id: 'art_5',   name: '乾坤阴阳镜',     reqRealm: 4,  cost: 4.2e6,  qiMult: 10.0,   stoneMult: 9.5,    cdCut: 0.30 },
  { id: 'art_6',   name: '九霄雷神戟',     reqRealm: 6,  cost: 1.4e8,  qiMult: 18.0,   stoneMult: 17.0,   cdCut: 0.38 },
  { id: 'art_7',   name: '诛仙古剑',       reqRealm: 8,  cost: 5.5e9,  qiMult: 34.0,   stoneMult: 32.0,   cdCut: 0.46 },
  { id: 'art_8',   name: '太极仙图',       reqRealm: 10, cost: 2.8e13, qiMult: 68.0,   stoneMult: 64.0,   cdCut: 0.54 },
  { id: 'art_8b',  name: '紫微星辰剑',     reqRealm: 12, cost: 9.5e14, qiMult: 115.0,  stoneMult: 108.0,  cdCut: 0.58 },
  { id: 'art_9',   name: '东皇混沌钟',     reqRealm: 14, cost: 3.1e16, qiMult: 200.0,  stoneMult: 185.0,  cdCut: 0.63 },
  { id: 'art_10',  name: '开天盘古斧',     reqRealm: 16, cost: 1.1e18, qiMult: 380.0,  stoneMult: 350.0,  cdCut: 0.70 },
  { id: 'art_10b', name: '混元灭世枪',     reqRealm: 18, cost: 4.5e19, qiMult: 720.0,  stoneMult: 660.0,  cdCut: 0.76 },
  { id: 'art_11',  name: '鸿蒙造化玉',     reqRealm: 20, cost: 2.0e21, qiMult: 1400.0, stoneMult: 1280.0, cdCut: 0.82 },
  { id: 'art_12',  name: '祭道斩天刃',     reqRealm: 22, cost: 1.15e23,qiMult: 2800.0, stoneMult: 2500.0, cdCut: 0.88 },
  { id: 'art_13',  name: '彼岸渡世舟',     reqRealm: 24, cost: 8.5e24, qiMult: 5800.0, stoneMult: 5200.0, cdCut: 0.94 },
  { id: 'art_14',  name: '创世大天尊神印', reqRealm: 26, cost: 8.0e26, qiMult: 12500.0,stoneMult: 11000.0,cdCut: 1.00 }
];

// 辅助丹药（15阶 — 每两个大境界必有专属新丹药，消耗品，轮回时重置）
const PILLS = [
  { id: 'p_qi',       name: '聚气丹',     reqRealm: 0,  cost: 45,       qiMult: 1.40, stoneMult: 1.15, desc: '1.40x 吐纳修为，+15% 灵石（每颗消耗 1 次吐纳）。' },
  { id: 'p_zhuji',    name: '筑基灵液',   reqRealm: 1,  cost: 324,      qiMult: 1.75, stoneMult: 1.30, desc: '1.75x 吐纳修为，1.30x 灵石。' },
  { id: 'p_jindan',   name: '凝金丹',     reqRealm: 2,  cost: 2310,     qiMult: 2.15, stoneMult: 1.55, desc: '2.15x 吐纳修为，1.55x 灵石。' },
  { id: 'p_yuanying', name: '蕴婴仙丹',   reqRealm: 4,  cost: 45000,    qiMult: 2.70, stoneMult: 1.95, desc: '2.70x 吐纳修为，1.95x 灵石。' },
  { id: 'p_heti',     name: '天人合体丹', reqRealm: 6,  cost: 535824,    qiMult: 3.10, stoneMult: 2.25, desc: '3.10x 吐纳修为，2.25x 灵石。' },
  { id: 'p_dujie',    name: '九霄渡劫丹', reqRealm: 8,  cost: 6.31e06,    qiMult: 3.45, stoneMult: 2.50, desc: '3.45x 吐纳修为，2.50x 灵石。' },
  { id: 'p_xian',     name: '九转金丹',   reqRealm: 9,  cost: 4.05e09,    qiMult: 3.85, stoneMult: 2.80, desc: '3.85x 仙灵修为，2.80x 灵石。' },
  { id: 'p_tianxian', name: '凌霄仙露',   reqRealm: 11, cost: 4.20e10,    qiMult: 4.30, stoneMult: 3.15, desc: '4.30x 仙灵修为，3.15x 灵石。' },
  { id: 'p_xuanxian', name: '玄元星辰丹', reqRealm: 13, cost: 4.50e11,    qiMult: 4.80, stoneMult: 3.50, desc: '4.80x 仙灵修为，3.50x 灵石。' },
  { id: 'p_hong',     name: '鸿蒙道丹',   reqRealm: 15, cost: 5.00e12,    qiMult: 5.40, stoneMult: 3.95, desc: '5.40x 至高修为，3.95x 灵石。' },
  { id: 'p_zhunsheng',name: '斩尸圣元丹', reqRealm: 17, cost: 6.10e13,    qiMult: 6.20, stoneMult: 4.50, desc: '6.20x 至高修为，4.50x 灵石。' },
  { id: 'p_daozu',    name: '造化圣道丹', reqRealm: 19, cost: 8.60e14,    qiMult: 7.20, stoneMult: 5.20, desc: '7.20x 至高修为，5.20x 灵石。' },
  { id: 'p_zhouzun',  name: '宙海永恒丹', reqRealm: 21, cost: 1.25e16,    qiMult: 8.50, stoneMult: 6.20, desc: '8.50x 超脱修为，6.20x 灵石。' },
  { id: 'p_wuji',     name: '无极大道丹', reqRealm: 23, cost: 1.95e17,    qiMult: 10.2, stoneMult: 7.50, desc: '10.2x 超脱修为，7.50x 灵石。' },
  { id: 'p_wangu',    name: '万古超脱神丹',reqRealm: 25,cost: 3.22e18,    qiMult: 12.8, stoneMult: 9.20, desc: '12.8x 终极修为，9.20x 灵石。' }
];

// 轮回神通（消耗轮回道果，永久保留；宿慧觉醒与聚宝仙瞳享独立乘区！）
const KARMA_PERKS = [
  { id: 'k_qi',    name: '宿慧觉醒', baseCost: 1, scale: 1.20, maxLv: 100, desc: '每级永久 +35% 基础修为，并额外提供 +3% 独立修为乘区（最高 100 级，满级 4.0x 独立乘区）。' },
  { id: 'k_stone', name: '聚宝仙瞳', baseCost: 1, scale: 1.20, maxLv: 100, desc: '每级永久 +50% 基础灵石，并额外提供 +10% 独立灵石乘区（最高 100 级，满级 11x 独立乘区！）。' },
  { id: 'k_speed', name: '缩地成寸', baseCost: 15, scale: 2.85, maxLv: 10, desc: '永久缩减吐纳调息 -0.20s，并降低调息下限 -0.04s（满级共减 2.00s，最低 0.20s）。' },
  { id: 'k_jade',  name: '仙缘庇佑', baseCost: 2, scale: 1.32, maxLv: 60,  desc: '永久 +25% 仙玉获取与机缘秘宝掉率（最高 60 级）。' },
  { id: 'k_luck',  name: '天道气运', baseCost: 2, scale: 1.34, maxLv: 60,  desc: '永久 +30% 宝物与灵宠掉落概率（最高 60 级）。' },
  { id: 'k_karma', name: '轮回印记', baseCost: 5, scale: 1.45, maxLv: 40,  desc: '永久 +15% 重生轮回道果获取（最高 40 级 / +600%）。' }
];

// ==================== 12 大上古灵宠（与至宝相同：吐纳与开秘宝随机结缘，重复结缘自动升级，不可购买！） ====================
const PET_MAX_LEVEL = 250;

const PET_TIERS = [
  { id: 'lingshou',  name: '灵兽',           reqPrestige: 0,           baseRate: 0.011,    expMult: 1.0, maxJadeReward: 5,  badgeCls: 'bg-slate-500/25 text-slate-200 border-slate-400/40',     cardCls: 'border-slate-700 bg-xian-850', desc: '山林灵脉孕育的通灵异兽，初入仙途便有缘遇见。' },
  { id: 'sixiang',   name: '四象圣兽',       reqPrestige: 1,       baseRate: 0.0024,   expMult: 1.6, maxJadeReward: 15, badgeCls: 'bg-teal-500/25 text-teal-200 border-teal-400/50',        cardCls: 'border-teal-500/45 bg-teal-950/25', desc: '镇守四极的青龙、白虎、朱雀、玄龟圣兽，机缘难得。' },
  { id: 'ruishou',   name: '上古瑞兽 / 凶兽', reqPrestige: 5, baseRate: 0.00045,  expMult: 2.4, maxJadeReward: 35, badgeCls: 'bg-amber-500/25 text-amber-200 border-amber-400/50',     cardCls: 'border-amber-500/50 bg-amber-950/25', desc: '太古传说的祥瑞与凶兽，结缘后带来惊人气运与资源掠夺！' },
  { id: 'honghuang', name: '洪荒 / 太初神兽', reqPrestige: 10, baseRate: 0.000045, expMult: 3.5, maxJadeReward: 80, badgeCls: 'bg-fuchsia-500/25 text-fuchsia-200 border-fuchsia-400/60', cardCls: 'border-fuchsia-400/60 bg-gradient-to-br from-fuchsia-950/55 via-amber-950/35 to-indigo-950/55', desc: '开天时代的无上神兽，全境全图极低概率结缘认主！' }
];

const SPIRIT_PETS = [
  // 灵兽
  { id: 'pet_fox',      tierId: 'lingshou',  tier: '灵兽',     name: '青丘灵狐', icon: '🦊', qiPerLv: 0.04, stonePerLv: 0.08, jadePerLv: 0.04, luckPerLv: 0.06, critAdd: 0,     cdCut: 0,    desc: '通灵白狐，嗅觉敏锐，最擅寻觅遗落法器与灵石矿脉。' },
  { id: 'pet_lion',     tierId: 'lingshou',  tier: '灵兽',     name: '烈焰金狮', icon: '🦁', qiPerLv: 0.08, stonePerLv: 0.07, jadePerLv: 0.02, luckPerLv: 0.03, critAdd: 0.01,  cdCut: 0,    desc: '身披阳火的威猛妖兽，咆哮间可震散灵气杂质，加速修为吐纳。' },
  { id: 'pet_jiaolong', tierId: 'lingshou',  tier: '灵兽',     name: '碧水蛟龙', icon: '🐍', qiPerLv: 0.10, stonePerLv: 0.09, jadePerLv: 0.07, luckPerLv: 0.05, critAdd: 0,     cdCut: 0,    desc: '潜渊化蛟，身怀一丝真龙血脉，聚水行灵气滋养丹田。' },
  // 四象圣兽
  { id: 'pet_xuangui',  tierId: 'sixiang',   tier: '四象圣兽', name: '北方玄龟', icon: '🐢', qiPerLv: 0.10, stonePerLv: 0.16, jadePerLv: 0.09, luckPerLv: 0.07, critAdd: 0,     cdCut: 0,    desc: '玄武圣兽，负碑镇海，稳固灵脉根基，大幅提升灵石与仙玉产出。' },
  { id: 'pet_baihu',    tierId: 'sixiang',   tier: '四象圣兽', name: '西方白虎', icon: '🐯', qiPerLv: 0.14, stonePerLv: 0.12, jadePerLv: 0.06, luckPerLv: 0.06, critAdd: 0.03,  cdCut: 0,    desc: '主掌庚金杀伐，助修士斩破心魔，显著提升顿悟暴击率。' },
  { id: 'pet_zhuque',   tierId: 'sixiang',   tier: '四象圣兽', name: '南方朱雀', icon: '🐦‍🔥', qiPerLv: 0.16, stonePerLv: 0.14, jadePerLv: 0.15, luckPerLv: 0.08, critAdd: 0.015, cdCut: 0,    desc: '浴火重生的离火圣禽，仙焰淬炼神魂，大幅提升修为与仙玉。' },
  { id: 'pet_qinglong', tierId: 'sixiang',   tier: '四象圣兽', name: '东方青龙', icon: '🐉', qiPerLv: 0.20, stonePerLv: 0.18, jadePerLv: 0.16, luckPerLv: 0.12, critAdd: 0.01,  cdCut: 0.03, desc: '青龙行云布雨，生机盎然，全面强化修为、灵石、仙玉与寻宝气运！' },
  // 上古瑞兽 / 凶兽
  { id: 'pet_ninefox',  tierId: 'ruishou',   tier: '上古瑞兽', name: '九尾天狐', icon: '🦊', qiPerLv: 0.15, stonePerLv: 0.16, jadePerLv: 0.24, luckPerLv: 0.22, critAdd: 0.015, cdCut: 0,    desc: '九尾通天，天生大气运傍身，大幅提高各类古宝与仙器掉率！' },
  { id: 'pet_qilin',    tierId: 'ruishou',   tier: '上古瑞兽', name: '祥瑞麒麟', icon: '🦌', qiPerLv: 0.24, stonePerLv: 0.24, jadePerLv: 0.24, luckPerLv: 0.28, critAdd: 0,     cdCut: 0,    desc: '万兽祥瑞之主，踏云而来，极大幅度增幅寻宝气运与全资源产出。' },
  { id: 'pet_taotie',   tierId: 'ruishou',   tier: '上古凶兽', name: '上古饕餮', icon: '👹', qiPerLv: 0.25, stonePerLv: 0.42, jadePerLv: 0.26, luckPerLv: 0.18, critAdd: 0.025, cdCut: 0,    desc: '吞噬天地灵脉的太古凶兽，为主人疯狂掠夺海量灵石与秘宝！' },
  // 洪荒 / 太初神兽
  { id: 'pet_kunpeng',  tierId: 'honghuang', tier: '洪荒神兽', name: '扶摇鲲鹏', icon: '🦅', qiPerLv: 0.36, stonePerLv: 0.32, jadePerLv: 0.28, luckPerLv: 0.24, critAdd: 0.02,  cdCut: 0.08, desc: '扶摇直上九万里，缩减调息时间并带来惊人的修为与气运加成。' },
  { id: 'pet_zulong',   tierId: 'honghuang', tier: '太初祖兽', name: '太初祖龙', icon: '🐲', qiPerLv: 0.58, stonePerLv: 0.58, jadePerLv: 0.48, luckPerLv: 0.38, critAdd: 0.03,  cdCut: 0.10, desc: '万龙之祖，洪荒霸主！全维度逆天加持，修为、灵石与寻宝皆如天助！' },
  { id: 'pet_yuanfeng', tierId: 'honghuang', tier: '太初祖兽', name: '太初元凤', icon: '🦚', qiPerLv: 0.56, stonePerLv: 0.44, jadePerLv: 0.62, luckPerLv: 0.34, critAdd: 0.025, cdCut: 0.08, desc: '飞禽之祖，涅槃真火燃尽九霄！大幅暴涨仙玉、修为与顿悟暴击，并缩减调息。' },
  { id: 'pet_baize',    tierId: 'honghuang', tier: '太初神兽', name: '太初白泽', icon: '🦄', qiPerLv: 0.48, stonePerLv: 0.52, jadePerLv: 0.50, luckPerLv: 0.52, critAdd: 0.02,  cdCut: 0.09, desc: '通晓万物之情、洞悉诸天秘藏的太初瑞祖！极大幅度提升寻宝气运与全资源产出。' }
];

// 灵宠品阶独立乘区（主战位享 100%，每个护法副位贡献其超出 1.0x 部分的 40%，随等级 Lv.1 -> Lv.250 线性成长，总乘区严格低于终极三圣体！）
const PET_TIER_IND_MULT = {
  lingshou:  { qiMin: 1.05, qiMax: 1.50, stoneMin: 1.05, stoneMax: 1.50, jadeMin: 1.02, jadeMax: 1.25 },
  sixiang:   { qiMin: 1.15, qiMax: 2.00, stoneMin: 1.15, stoneMax: 2.00, jadeMin: 1.05, jadeMax: 1.50 },
  ruishou:   { qiMin: 1.25, qiMax: 2.80, stoneMin: 1.25, stoneMax: 2.80, jadeMin: 1.10, jadeMax: 1.80 },
  honghuang: { qiMin: 1.40, qiMax: 3.80, stoneMin: 1.40, stoneMax: 3.80, jadeMin: 1.15, jadeMax: 2.20 }
};

// 灵宠护法副位解锁世数（5世解锁第1位，15世解锁第2位；护法位享 1.5x 线性属性、40% 独立乘区增益与 50% 吐纳经验）
const PET_GUARDIAN_UNLOCK_PRESTIGE = [5, 15];

// 灵宠品阶羁绊共鸣（集齐同品阶全部灵宠永久激活独立乘区！）
const PET_BONDS = [
  { id: 'bond_lingshou',  tierId: 'lingshou',  name: '山林灵兽同心', icon: '🌿', qiMult: 1.15, stoneMult: 1.15, jadeMult: 1.00, karmaMult: 1.00, critMultAdd: 0,    chestMult: 1.00, desc: '集齐全部 3 只灵兽：独立 1.15x 修为与灵石。' },
  { id: 'bond_sixiang',   tierId: 'sixiang',   name: '四象归元大阵', icon: '☯️', qiMult: 1.45, stoneMult: 1.45, jadeMult: 1.00, karmaMult: 1.00, critMultAdd: 0.50, chestMult: 1.00, desc: '集齐全部 4 只四象圣兽：独立 1.45x 修为与灵石，顿悟暴击伤害 +0.5x！' },
  { id: 'bond_ruishou',   tierId: 'ruishou',   name: '太古瑞凶共鸣', icon: '🔥', qiMult: 1.00, stoneMult: 1.60, jadeMult: 1.35, karmaMult: 1.00, critMultAdd: 0,    chestMult: 1.30, desc: '集齐全部 3 只上古瑞/凶兽：独立 1.60x 灵石、1.35x 仙玉，开启机缘秘宝收益 +30%！' },
  { id: 'bond_honghuang', tierId: 'honghuang', name: '洪荒太初四尊', icon: '👑', qiMult: 2.20, stoneMult: 2.20, jadeMult: 1.65, karmaMult: 1.35, critMultAdd: 0,    chestMult: 1.00, desc: '集齐全部 4 只洪荒/太初神兽：独立 2.20x 修为与灵石、1.65x 仙玉、1.35x 轮回道果！' }
];

// 提升灵宠结缘概率的奇物（不直接买灵宠，只提高遇见上古神兽的机缘）
const PET_LUCK_UPGRADES = [
  { id: 'plu_incense', name: '聚灵引兽香', currency: 'stones', baseCost: 1200,   scale: 1.88, maxLv: 30, luckPerLv: 0.12, resetOnPrestige: true,  desc: '燃起灵兽喜爱的奇香，每级 +12% 灵宠结缘概率（消耗灵石，轮回重置）。' },
  { id: 'plu_bell',    name: '上古驭兽铃', currency: 'jade',   baseCost: 14,     scale: 1.72, maxLv: 25, luckPerLv: 0.22, resetOnPrestige: false, desc: '摇动仙铃呼唤异兽，每级永久 +22% 灵宠结缘概率（消耗仙玉，轮回永久保留）。' },
  { id: 'plu_altar',   name: '万兽招灵坛', currency: 'stones', baseCost: 280000, scale: 2.05, maxLv: 20, luckPerLv: 0.25, resetOnPrestige: true,  desc: '筑起招灵古坛，每级 +25% 灵宠结缘概率（消耗灵石，轮回重置）。' }
];

// ==================== 宝物品阶划分（含三大先天至宝） ====================
// 重复获得自动升级（三大先天至宝唯一获取无需升级，全境界全界域极低概率掉落）
const RELIC_TIERS = [
  { id: 'faqi',    name: '法器',           reqPrestige: 0,           baseRate: 0.014,    badgeCls: 'bg-slate-500/25 text-slate-200 border-slate-400/40',     cardCls: 'border-slate-700 bg-xian-850', desc: '最低阶修炼辅助工具，蕴含微弱灵气，多为炼气期修士使用。' },
  { id: 'lingqi',  name: '灵器 / 宝器',    reqPrestige: 1,    baseRate: 0.0042,   badgeCls: 'bg-sky-500/25 text-sky-200 border-sky-400/45',           cardCls: 'border-sky-500/40 bg-sky-950/25', desc: '具备一定灵性，刻有阵法禁制，筑基至金丹期主力灵物。' },
  { id: 'fabao',   name: '法宝',           reqPrestige: 3,           baseRate: 0.0011,   badgeCls: 'bg-violet-500/25 text-violet-200 border-violet-400/45',  cardCls: 'border-violet-500/45 bg-violet-950/25', desc: '可收入体内温养，威力巨大，元婴及以上方能发挥威能。' },
  { id: 'lingbao', name: '通天灵宝 / 古宝', reqPrestige: 6, baseRate: 0.00022,  badgeCls: 'bg-amber-500/25 text-amber-200 border-amber-400/50',     cardCls: 'border-amber-500/50 bg-amber-950/25', desc: '蕴含法则之力与器灵，足以成为宗门镇派之宝。' },
  { id: 'xianqi',  name: '仙器 / 神器',    reqPrestige: 10,    baseRate: 0.000035, badgeCls: 'bg-rose-500/25 text-rose-200 border-rose-400/60',        cardCls: 'border-rose-500/55 bg-rose-950/30', desc: '超越凡俗界限，具备毁天灭地之能，掉率极其稀少！' },
  { id: 'supreme', name: '先天至宝',       reqPrestige: 15,       baseRate: 0.0000005, badgeCls: 'bg-gradient-to-r from-amber-400/35 to-fuchsia-500/35 text-amber-100 border-amber-300', cardCls: 'border-amber-300/80 bg-gradient-to-br from-fuchsia-950/60 via-amber-950/40 to-indigo-950/60', desc: '开天辟地孕育的无上至宝，掉率绝对恒定、不受任何气运与秘宝增幅，唯一获取无需升级！' }
];

const RELICS = [
  // 法器（低阶）
  { id: 'r_fq_1', tier: 'faqi',    name: '聚灵玉佩',     icon: '📿', qiPerLv: 0.03, stonePerLv: 0,    jadePerLv: 0,    luckPerLv: 0,    critPerLv: 0,     desc: '温润灵玉佩，每级 +3% 吐纳修为。' },
  { id: 'r_fq_2', tier: 'faqi',    name: '纳石乾坤袋',   icon: '👝', qiPerLv: 0,    stonePerLv: 0.05, jadePerLv: 0,    luckPerLv: 0,    critPerLv: 0,     desc: '简易储物袋，每级 +5% 灵石产出。' },
  { id: 'r_fq_3', tier: 'faqi',    name: '寻灵罗盘残片', icon: '🧭', qiPerLv: 0,    stonePerLv: 0,    jadePerLv: 0,    luckPerLv: 0.04, critPerLv: 0,     desc: '指引微弱灵机，每级 +4% 宝物掉率。' },
  // 灵器 / 宝器
  { id: 'r_lq_1', tier: 'lingqi',  name: '碧玉净瓶',     icon: '🏺', qiPerLv: 0.07, stonePerLv: 0,    jadePerLv: 0.06, luckPerLv: 0,    critPerLv: 0,     desc: '蕴藏甘露灵液，每级 +7% 修为、+6% 仙玉。' },
  { id: 'r_lq_2', tier: 'lingqi',  name: '离火灵幡',     icon: '🚩', qiPerLv: 0,    stonePerLv: 0.10, jadePerLv: 0,    luckPerLv: 0,    critPerLv: 0.004, desc: '铭刻离火禁制，每级 +10% 灵石、+0.4% 顿悟暴击率。' },
  { id: 'r_lq_3', tier: 'lingqi',  name: '玄冰明镜',     icon: '🪞', qiPerLv: 0.05, stonePerLv: 0,    jadePerLv: 0,    luckPerLv: 0.09, critPerLv: 0,     desc: '照见隐秘灵物，每级 +9% 宝物掉率、+5% 修为。' },
  // 法宝
  { id: 'r_fb_1', tier: 'fabao',   name: '混元金斗',     icon: '⚱️', qiPerLv: 0,    stonePerLv: 0.18, jadePerLv: 0.14, luckPerLv: 0,    critPerLv: 0,     desc: '收纳天地灵财，每级 +18% 灵石、+14% 仙玉。' },
  { id: 'r_fb_2', tier: 'fabao',   name: '番天宝印',     icon: '🗿', qiPerLv: 0.18, stonePerLv: 0.08, jadePerLv: 0,    luckPerLv: 0,    critPerLv: 0,     desc: '重若不周山，每级 +18% 修为、+8% 灵石。' },
  { id: 'r_fb_3', tier: 'fabao',   name: '山河社稷残卷', icon: '📜', qiPerLv: 0.08, stonePerLv: 0.10, jadePerLv: 0,    luckPerLv: 0.16, critPerLv: 0,     desc: '内蕴山河气运，每级 +16% 宝物掉率、+8% 修为、+10% 灵石。' },
  // 通天灵宝 / 古宝
  { id: 'r_lb_1', tier: 'lingbao', name: '乾坤造化鼎',   icon: '🫕', qiPerLv: 0.30, stonePerLv: 0.32, jadePerLv: 0.25, luckPerLv: 0,    critPerLv: 0,     desc: '器灵自生，炼化万物，每级 +30% 修为、+32% 灵石、+25% 仙玉。' },
  { id: 'r_lb_2', tier: 'lingbao', name: '诛仙剑阵图',   icon: '⚔️', qiPerLv: 0.38, stonePerLv: 0.20, jadePerLv: 0,    luckPerLv: 0,    critPerLv: 0.01,  desc: '非四圣不可破，每级 +38% 修为、+20% 灵石、+1% 暴击率。' },
  { id: 'r_lb_3', tier: 'lingbao', name: '太极两仪图',   icon: '☯️', qiPerLv: 0.24, stonePerLv: 0,    jadePerLv: 0.20, luckPerLv: 0.32, critPerLv: 0,     desc: '定地水火风，每级 +32% 宝物掉率、+24% 修为、+20% 仙玉。' },
  // 仙器 / 神器
  { id: 'r_xq_1', tier: 'xianqi',  name: '炼妖仙壶',     icon: '🫖', qiPerLv: 0.45, stonePerLv: 0.70, jadePerLv: 0.55, luckPerLv: 0.40, critPerLv: 0,     desc: '仙界神器，吞纳妖灵化为无尽资粮，每级 +70% 灵石、+55% 仙玉、+40% 宝物掉率！' },
  { id: 'r_xq_2', tier: 'xianqi',  name: '昊天仙塔',     icon: '🗼', qiPerLv: 0.90, stonePerLv: 0.50, jadePerLv: 0.38, luckPerLv: 0,    critPerLv: 0,     desc: '镇压九霄仙气，每级 +90% 修为、+50% 灵石、+38% 仙玉！' },
  { id: 'r_xq_3', tier: 'xianqi',  name: '东皇太一铃',   icon: '🎐', qiPerLv: 0.65, stonePerLv: 0.65, jadePerLv: 0.65, luckPerLv: 0.45, critPerLv: 0.015, desc: '铃音震碎诸天因果，全属性暴增并额外增幅轮回道果！', karmaPerLv: 0.18 },
  // 最高境界 · 三大先天至宝（唯一获取，固定独立乘区不随境界膨胀，掉率恒定不受气运增幅！）
  {
    id: 'rel_yudie', tier: 'supreme', unique: true, name: '造化玉碟', icon: '💠',
    qiMult: 4.5, qiGrowth: 1.0,
    stoneMult: 1.5, stoneGrowth: 1.0,
    jadeMult: 2.0, jadePerRealm: 0,
    karmaAdd: 1.50, karmaPerRealm: 0,
    luckAdd: 1.50, luckPerRealm: 0,
    critAdd: 0, critPerRealm: 0, critCap: 0,
    critMultAdd: 0, critMultPerRealm: 0,
    cdCut: 0, cdPerRealm: 0, cdCap: 0,
    petExpMult: 1.0, petExpPerRealm: 0,
    desc: '【唯一先天至宝 · 固定独立乘区】铭刻三千大道法则！永久提供独立 4.5x 修为、1.5x 灵石、2.0x 仙玉，气运 +150%，轮回道果 +150%！'
  },
  {
    id: 'rel_hundun', tier: 'supreme', unique: true, name: '混沌钟', icon: '🔔',
    qiMult: 2.5, qiGrowth: 1.0,
    stoneMult: 5.0, stoneGrowth: 1.0,
    jadeMult: 2.5, jadePerRealm: 0,
    karmaAdd: 2.00, karmaPerRealm: 0,
    luckAdd: 1.20, luckPerRealm: 0,
    critAdd: 0, critPerRealm: 0, critCap: 0,
    critMultAdd: 0, critMultPerRealm: 0,
    cdCut: 0.35, cdPerRealm: 0, cdCap: 0.35,
    petExpMult: 1.0, petExpPerRealm: 0,
    desc: '【唯一先天至宝 · 固定独立乘区】镇压鸿蒙气运！永久提供独立 2.5x 修为、5.0x 灵石、2.5x 仙玉，调息 -0.35s，道果 +200%，气运 +120%！'
  },
  {
    id: 'rel_kaitian', tier: 'supreme', unique: true, name: '开天斧', icon: '🪓',
    qiMult: 3.5, qiGrowth: 1.0,
    stoneMult: 3.5, stoneGrowth: 1.0,
    jadeMult: 1.8, jadePerRealm: 0,
    karmaAdd: 1.20, karmaPerRealm: 0,
    luckAdd: 1.00, luckPerRealm: 0,
    critAdd: 0.20, critPerRealm: 0, critCap: 0.20,
    critMultAdd: 2.5, critMultPerRealm: 0,
    cdCut: 0, cdPerRealm: 0, cdCap: 0,
    petExpMult: 3.0, petExpPerRealm: 0,
    desc: '【唯一先天至宝 · 固定独立乘区】盘古开天无上杀伐至宝！永久提供独立 3.5x 修为/灵石、1.8x 仙玉、3.0x 灵宠经验，暴击 +20%，暴伤 +2.5x，道果 +120%！'
  }
];

// 提升获取宝物概率的专属升级
const LUCK_UPGRADES = [
  { id: 'lu_compass', name: '天机寻宝盘', currency: 'stones', baseCost: 1500,   scale: 1.88, maxLv: 30, luckPerLv: 0.12, resetOnPrestige: true,  desc: '每级 +12% 宝物掉落概率（消耗灵石，轮回重置）。' },
  { id: 'lu_eye',     name: '破妄寻宝瞳', currency: 'jade',   baseCost: 16,     scale: 1.72, maxLv: 25, luckPerLv: 0.22, resetOnPrestige: false, desc: '每级永久 +22% 宝物掉落概率（消耗仙玉，轮回永久保留）。' },
  { id: 'lu_array',   name: '聚运招宝阵', currency: 'stones', baseCost: 350000, scale: 2.05, maxLv: 20, luckPerLv: 0.25, resetOnPrestige: true,  desc: '布下聚运大阵，每级 +25% 宝物掉落概率（消耗灵石，轮回重置）。' }
];


// ==================== 洞府灵脉建设（修为/灵石无上限大幅降价；御兽/至宝保留上限与高门槛，轮回重置） ====================
const VEIN_BUILDINGS = [
  { id: 'v_qi',   name: '聚灵神塔', icon: '🗼', baseCost: 500,  scale: 1.18, maxLv: Infinity, qiPerLv: 0.35, petExpPerLv: 0,    luckPerLv: 0,    btPerLv: 0,     desc: '汇聚八荒灵气，每级 +35% 吐纳修为（无等级上限，轮回重置）。' },
  { id: 'v_pet',  name: '御兽仙殿', icon: '🏛️', baseCost: 2800, scale: 1.42, maxLv: 999,      qiPerLv: 0,    petExpPerLv: 0.12, luckPerLv: 0,    btPerLv: 0,     desc: '滋养出战神兽，每级 +12% 出战灵宠经验获取（最高 999 级，轮回重置）。' },
  { id: 'v_luck', name: '炼宝灵阁', icon: '🏯', baseCost: 4000, scale: 1.46, maxLv: 999,      qiPerLv: 0,    petExpPerLv: 0,    luckPerLv: 0.08, btPerLv: 0,     desc: '聚运纳宝，每级 +8% 至宝掉落与灵宠结缘概率（最高 999 级，轮回重置）。' },
  { id: 'v_stone',name: '聚宝灵矿', icon: '⛏️', baseCost: 600,  scale: 1.18, maxLv: Infinity, qiPerLv: 0,    petExpPerLv: 0,    luckPerLv: 0,    stonePerLv: 0.40, desc: '开采上古仙矿，每级 +40% 灵石产出（无等级上限，轮回重置）。' }
];

// ==================== 仙玉永久圣殿（消耗溢出的仙玉，轮回永久保留！） ====================
const JADE_SANCTUARIES = [
  { id: 'js_qi',    name: '仙元道塔', icon: '🛕', baseCost: 50,  scale: 1.28, maxLv: 200, qiPerLv: 0.15,    petExpPerLv: 0,    luckPerLv: 0,    karmaPerLv: 0,    desc: '以仙玉铸就永恒道塔，每级永久 +15% 吐纳修为（最高 200 级，轮回保留）。' },
  { id: 'js_pet',   name: '鸿蒙灵池', icon: '🌊', baseCost: 60,  scale: 1.28, maxLv: 200, qiPerLv: 0,       petExpPerLv: 0.12, luckPerLv: 0,    karmaPerLv: 0,    desc: '引仙玉灵泉温养灵宠，每级永久 +12% 出战灵宠经验（最高 200 级，轮回保留）。' },
  { id: 'js_luck',  name: '天机星台', icon: '🔭', baseCost: 80,  scale: 1.32, maxLv: 150, qiPerLv: 0,       petExpPerLv: 0,    luckPerLv: 0.10, karmaPerLv: 0,    desc: '观星卜卦汇聚诸天气运，每级永久 +10% 至宝与灵宠掉率（最高 150 级，轮回保留）。' },
  { id: 'js_karma', name: '道果仙树', icon: '🌳', baseCost: 250, scale: 1.45, maxLv: 100, qiPerLv: 0,       petExpPerLv: 0,    luckPerLv: 0,    karmaPerLv: 0.08, desc: '以海量仙玉浇灌轮回神树，每级永久 +8% 轮回道果获取（最高 100 级，轮回保留）。' }
];


// ==================== 化神及以上各大境界专属雷劫名称（突破大境界时必渡雷劫！） ====================
const THUNDER_TRIBULATIONS = {
  4:  '四九化神心雷劫',
  5:  '六九太虚罡雷劫',
  6:  '九霄天人合一雷劫',
  7:  '紫霄大乘灭世雷劫',
  8:  '九九重玄渡劫神雷',
  9:  '九重飞升天门仙劫',
  10: '厚土坤元仙雷劫',
  11: '凌霄清微神雷劫',
  12: '太上真灵寂灭劫',
  13: '玄元星穹紫雷劫',
  14: '不朽金身焚天劫',
  15: '太乙时光因果雷劫',
  16: '大罗永恒虚空神劫',
  17: '斩尸证道混元雷劫',
  18: '天道降罚圣人灭世劫',
  19: '鸿蒙紫霄道祖天劫',
  20: '诸天万界归墟神劫',
  21: '宙海时空崩灭大劫',
  22: '焚道绝灭纪元雷劫',
  23: '无极太初混沌神劫',
  24: '苦海彼岸永恒天劫',
  25: '万古唯我独尊神雷劫',
  26: '太初鸿蒙创世终极天劫'
};

function getTribulationName(targetRealmIdx) {
  if (THUNDER_TRIBULATIONS[targetRealmIdx]) return THUNDER_TRIBULATIONS[targetRealmIdx];
  if (targetRealmIdx >= REALMS.length) {
    const ascStep = targetRealmIdx - REALMS.length + 1;
    return `无尽超脱第${ascStep}纪创世神劫`;
  }
  return '九霄破境雷劫';
}
