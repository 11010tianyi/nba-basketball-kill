const roster = [
  {
    id: "lebron",
    name: "LeBron James",
    cn: "勒布朗",
    team: "LAL",
    no: 23,
    pos: "前锋",
    hp: 5,
    tags: ["核心", "组织", "冲筐"],
    color: "#552583",
    skin: "#9b623e",
    hair: "#171717",
    beard: 1,
    skill: "王者推进：突破造成伤害后摸 1 张。",
    photoFile: "LeBron James Layup (Cleveland vs Brooklyn 2018).jpg",
  },
  {
    id: "curry",
    name: "Stephen Curry",
    cn: "库里",
    team: "GSW",
    no: 30,
    pos: "后卫",
    hp: 3,
    tags: ["射手", "跑位", "三分"],
    color: "#1d428a",
    skin: "#b8794f",
    hair: "#211915",
    beard: 0.72,
    skill: "无球引力：三分距离 +2；三分被防守或盖帽抵消后摸 1 张。",
    photoFile: "Stephen Curry Shooting.jpg",
  },
  {
    id: "jokic",
    name: "Nikola Jokic",
    cn: "约基奇",
    team: "DEN",
    no: 15,
    pos: "中锋",
    hp: 4,
    tags: ["策应", "内线", "传球"],
    color: "#0e2240",
    skin: "#f0b17f",
    hair: "#6b402a",
    beard: 0.55,
    skill: "中轴策应：助攻额外令目标摸 1 张。",
    photoFile: "Nikola Jokic (40980299891).jpg",
  },
  {
    id: "giannis",
    name: "Giannis Antetokounmpo",
    cn: "字母哥",
    team: "MIL",
    no: 34,
    pos: "前锋",
    hp: 5,
    tags: ["冲击", "防守", "长臂"],
    color: "#00471b",
    skin: "#5f3828",
    hair: "#111111",
    beard: 0.45,
    skill: "禁区碾压：突破命中时额外弃目标 1 张。",
    photoFile: "Giannis Antetokounmpo (24845003687).jpg",
  },
  {
    id: "doncic",
    name: "Luka Doncic",
    cn: "东契奇",
    team: "LAL",
    no: 77,
    pos: "后卫",
    hp: 4,
    tags: ["持球", "节奏", "单打"],
    color: "#fdb927",
    skin: "#efb17f",
    hair: "#5b3524",
    beard: 0.62,
    skill: "节奏大师：每回合第一张战术牌结算后摸 1 张。",
    photoFile: "Luka Doncic (51177393625).jpg",
  },
  {
    id: "shai",
    name: "Shai Gilgeous-Alexander",
    cn: "亚历山大",
    team: "OKC",
    no: 2,
    pos: "后卫",
    hp: 4,
    tags: ["突破", "罚球", "冷静"],
    color: "#007ac1",
    skin: "#6f442f",
    hair: "#151515",
    beard: 0.28,
    skill: "丝滑变向：你的进攻被防守或盖帽抵消后，令目标弃 1 张。",
    photoFile: "Shai Gilgeous-Alexander (51815871018) (cropped).jpg",
  },
  {
    id: "tatum",
    name: "Jayson Tatum",
    cn: "塔图姆",
    team: "BOS",
    no: 0,
    pos: "前锋",
    hp: 4,
    tags: ["单打", "锋线", "终结"],
    color: "#007a33",
    skin: "#8b5638",
    hair: "#151515",
    beard: 0.5,
    skill: "侧翼单打：手牌少于体能时，突破距离 +1。",
    photoFile: "Jayson Tatum (40666256774).jpg",
  },
  {
    id: "edwards",
    name: "Anthony Edwards",
    cn: "爱德华兹",
    team: "MIN",
    no: 5,
    pos: "后卫",
    hp: 4,
    tags: ["爆发", "扣篮", "压迫"],
    color: "#0c2340",
    skin: "#6a3f2d",
    hair: "#111111",
    beard: 0.35,
    skill: "起飞隔扣：快攻造成首次伤害后摸 1 张。",
    photoFile: "Anthony Edwards (cropped).jpg",
  },
  {
    id: "wemby",
    name: "Victor Wembanyama",
    cn: "文班亚马",
    team: "SAS",
    no: 1,
    pos: "中锋",
    hp: 4,
    tags: ["护框", "封盖", "空间"],
    color: "#8a8d8f",
    skin: "#7f4d34",
    hair: "#20130f",
    beard: 0.12,
    skill: "遮天蔽日：每轮第一次受到进攻可自动防守。",
    photoFile: "Victor Wembanyama.jpg",
  },
  {
    id: "brunson",
    name: "Jalen Brunson",
    cn: "布伦森",
    team: "NYK",
    no: 11,
    pos: "后卫",
    hp: 4,
    tags: ["背身", "控场", "坚韧"],
    color: "#f58426",
    skin: "#6c402e",
    hair: "#111111",
    beard: 0.62,
    skill: "低位控卫：体能首次降至 1 时摸 2 张。",
    photoFile: "Jalen Brunson.jpg",
  },
  {
    id: "yao",
    name: "Yao Ming",
    cn: "姚明",
    team: "HOU",
    no: 11,
    pos: "中锋",
    hp: 5,
    tags: ["中国", "内线", "护框"],
    color: "#ce1141",
    skin: "#d09261",
    hair: "#15110f",
    beard: 0.08,
    skill: "长城护框：每轮首次用盖帽成功响应后，摸 1 张。",
    photoFile: "Yao Ming in 2014 (cropped).jpg",
  },
  {
    id: "jordan",
    name: "Michael Jordan",
    cn: "乔丹",
    team: "CHI",
    no: 23,
    pos: "后卫",
    hp: 5,
    tags: ["历史", "终结", "防守"],
    color: "#ce1141",
    skin: "#7a4932",
    hair: "#0b0b0b",
    beard: 0.18,
    skill: "最后一投：你体能为 1 时，进攻命中后额外摸 1 张。",
    photoFile: "Michael Jordan.jpg",
  },
  {
    id: "kobe",
    name: "Kobe Bryant",
    cn: "科比",
    team: "LAL",
    no: 24,
    pos: "后卫",
    hp: 4,
    tags: ["历史", "单打", "关键球"],
    color: "#552583",
    skin: "#8a5639",
    hair: "#111111",
    beard: 0.28,
    skill: "曼巴强投：你可额外使用 1 张进攻牌，但第二张命中后不加分。",
    photoFile: "Kobe Bryant 2014.jpg",
  },
  {
    id: "shaq",
    name: "Shaquille O'Neal",
    cn: "奥尼尔",
    team: "LAL",
    no: 34,
    pos: "中锋",
    hp: 5,
    tags: ["历史", "力量", "禁区"],
    color: "#fdb927",
    skin: "#6a3f2d",
    hair: "#080808",
    beard: 0.22,
    skill: "篮下暴扣：距离 1 的突破需要 2 张防守或盖帽响应。",
    photoFile: "Shaquille O'Neal1.jpg",
  },
  {
    id: "iverson",
    name: "Allen Iverson",
    cn: "艾弗森",
    team: "PHI",
    no: 3,
    pos: "后卫",
    hp: 3,
    tags: ["历史", "变向", "抢断"],
    color: "#006bb6",
    skin: "#70432f",
    hair: "#121212",
    beard: 0.36,
    skill: "交叉步：突破距离 +1；距离 1 的突破需 2 张防守或 1 张盖帽化解。",
    photoFile: "Allen Iverson Lipofsky.jpg",
    photoPosition: "50% 18%",
  },
  {
    id: "duncan",
    name: "Tim Duncan",
    cn: "邓肯",
    team: "SAS",
    no: 21,
    pos: "大前",
    hp: 5,
    tags: ["历史", "稳定", "护筐"],
    color: "#8a8d8f",
    skin: "#6f422d",
    hair: "#111111",
    beard: 0.26,
    skill: "基本功：你每轮第一次受到伤害 -1。",
    photoFile: "Tim Duncan.jpg",
  },
  {
    id: "nash",
    name: "Steve Nash",
    cn: "纳什",
    team: "PHX",
    no: 13,
    pos: "后卫",
    hp: 3,
    tags: ["历史", "组织", "传球"],
    color: "#e56020",
    skin: "#e4a06f",
    hair: "#9b6a38",
    beard: 0.28,
    skill: "太阳快传：你使用助攻后，自己也摸 1 张。",
    photoFile: "Steve Nash 00054544.jpg",
  },
  {
    id: "yi",
    name: "Yi Jianlian",
    cn: "易建联",
    team: "CHN",
    no: 11,
    pos: "大前",
    hp: 4,
    tags: ["中国", "空间", "篮板"],
    color: "#d71920",
    skin: "#d39462",
    hair: "#14110f",
    beard: 0.08,
    skill: "空间四号位：三分距离 +1；罚球红色时额外摸 1 张。",
    photoFile: "Yi Chan Lian - Team China Bball (2752816350).jpg",
    photoPosition: "50% 12%",
  },
  {
    id: "wang",
    name: "Wang Zhizhi",
    cn: "王治郅",
    team: "CHN",
    no: 14,
    pos: "中锋",
    hp: 4,
    tags: ["中国", "投射", "内线"],
    color: "#b91c1c",
    skin: "#d59461",
    hair: "#15110f",
    beard: 0.05,
    skill: "内外摇摆：三分被防守或盖帽抵消后，可弃目标 1 张牌。",
    photoFile: "Wang ZhiZhi.jpg",
  },
  {
    id: "guo",
    name: "Guo Ailun",
    cn: "郭艾伦",
    team: "CHN",
    no: 6,
    pos: "后卫",
    hp: 4,
    tags: ["中国", "突破", "控球"],
    color: "#c8102e",
    skin: "#d28f5e",
    hair: "#15110f",
    beard: 0.05,
    skill: "亚洲第一步：你使用突破时，进攻距离 +1。",
    photoFile: "Guo Ailun 2012.jpg",
  },
];

const cardCatalog = {
  breakthrough: {
    name: "突破",
    type: "进攻",
    icon: "↯",
    color: "#e24d3c",
    desc: "攻击距离内一名角色需防守，否则 -1 体能。",
    target: "enemy",
    offensive: true,
    range: 1,
  },
  three: {
    name: "三分",
    type: "进攻",
    icon: "3",
    color: "#2c86ff",
    desc: "距 3 远投，命中记 3 分，未防住则 -1 体能。",
    target: "enemy",
    offensive: true,
    range: 3,
  },
  defense: {
    name: "防守",
    type: "反应",
    icon: "⌂",
    color: "#13a66f",
    desc: "抵消一次突破或三分。",
    target: "none",
    reactive: true,
  },
  timeout: {
    name: "暂停",
    type: "治疗",
    icon: "+",
    color: "#efb832",
    desc: "回复 1 点体能，或救回受伤队友。",
    target: "self",
  },
  assist: {
    name: "助攻",
    type: "战术",
    icon: "→",
    color: "#22c2b4",
    desc: "令一名角色摸 2 张。",
    target: "any",
    tactic: true,
  },
  steal: {
    name: "抢断",
    type: "战术",
    icon: "!",
    color: "#ac5cff",
    desc: "距 1 抢断，弃置目标 1 张手牌或装备。",
    target: "enemy",
    tactic: true,
  },
  block: {
    name: "盖帽",
    type: "反应",
    icon: "×",
    color: "#5cc8ff",
    desc: "抵消一次战术或进攻。",
    target: "none",
    reactive: true,
  },
  challenge: {
    name: "教练挑战",
    type: "反应",
    icon: "?",
    color: "#f97316",
    desc: "响应链中抵消一张战术牌。",
    target: "none",
    reactive: true,
  },
  fastbreak: {
    name: "快攻",
    type: "战术",
    icon: "»",
    color: "#ff7b29",
    desc: "无视距离，连续冲击最多 2 名目标。",
    target: "none",
    tactic: true,
  },
  double: {
    name: "包夹",
    type: "战术",
    icon: "Ⅱ",
    color: "#b52736",
    desc: "距 1 包夹，目标弃 2 张，不足则 -1 体能。",
    target: "enemy",
    tactic: true,
  },
  penalty: {
    name: "罚球",
    type: "治疗",
    icon: "1",
    color: "#f5c542",
    desc: "判定：红色回复 1 点，黑色摸 1 张。",
    target: "self",
    judge: true,
  },
  screen: {
    name: "挡拆",
    type: "战术",
    icon: "⊢",
    color: "#14b8a6",
    desc: "本回合下一次进攻距离无限。",
    target: "self",
    tactic: true,
  },
  foul: {
    name: "战术犯规",
    type: "战术",
    icon: "!",
    color: "#7f1d1d",
    desc: "距 1 犯规，封锁目标下回合进攻牌。",
    target: "enemy",
    tactic: true,
    hostile: true,
  },
  momentum: {
    name: "更衣室鼓舞",
    type: "战术",
    icon: "★",
    color: "#facc15",
    desc: "你与一名角色各摸 1 张。",
    target: "any",
    tactic: true,
  },
  shoes: {
    name: "球鞋",
    type: "装备",
    icon: "⌁",
    color: "#ffffff",
    desc: "进攻距离 +1。",
    target: "self",
    equip: "shoes",
  },
  sleeve: {
    name: "护臂",
    type: "装备",
    icon: "▣",
    color: "#cbd5e1",
    desc: "每轮第一次受伤 -1。",
    target: "self",
    equip: "sleeve",
  },
  board: {
    name: "战术板",
    type: "装备",
    icon: "▤",
    color: "#94a3b8",
    desc: "手牌上限 +1。",
    target: "self",
    equip: "board",
  },
  ring: {
    name: "冠军戒指",
    type: "装备",
    icon: "◇",
    color: "#fde68a",
    desc: "濒死时自动回复 1 点并弃置。",
    target: "self",
    equip: "ring",
  },
};

const deckRecipe = [
  ["breakthrough", 26],
  ["defense", 22],
  ["timeout", 10],
  ["three", 12],
  ["penalty", 8],
  ["assist", 10],
  ["steal", 8],
  ["block", 8],
  ["challenge", 5],
  ["fastbreak", 5],
  ["double", 6],
  ["screen", 6],
  ["foul", 5],
  ["momentum", 4],
  ["shoes", 5],
  ["sleeve", 5],
  ["board", 4],
  ["ring", 3],
];

function makeId(prefix = "id") {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  const bytes = new Uint8Array(16);
  if (globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${prefix}-${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function getClientId() {
  let id = localStorage.getItem("nbaKillClientId");
  if (!id) {
    id = makeId("client");
    localStorage.setItem("nbaKillClientId", id);
  }
  return id;
}

const state = {
  players: [],
  deck: [],
  discard: [],
  selectedRosterId: "lebron",
  playerCount: Number(localStorage.getItem("nbaKillPlayerCount")) || 4,
  playMode: localStorage.getItem("nbaKillPlayMode") || "solo",
  clientId: getClientId(),
  roomCode: "",
  roomPlayers: [],
  roomStarted: false,
  roomReady: false,
  avatarStyle: localStorage.getItem("nbaKillAvatarStyle") || "portrait",
  soundPack: localStorage.getItem("nbaKillSoundPack") || "live",
  cardPack: localStorage.getItem("nbaKillCardPack") || "css",
  cardPacks: [],
  cardPacksLoaded: false,
  aiSpeed: localStorage.getItem("nbaKillAiSpeed") || "broadcast",
  aiLevel: localStorage.getItem("nbaKillAiLevel") || "pro",
  courtStyle: localStorage.getItem("nbaKillCourtStyle") || "nba-hardwood",
  logEntries: [],
  current: 0,
  phase: "setup",
  selectedCardIndex: null,
  awaitingTarget: null,
  pendingResponse: null,
  discardRequest: null,
  offensiveUsed: false,
  turnNumber: 1,
  clock: 720,
  countdownLabel: "",
  countdownLeft: 0,
  homeScore: 0,
  awayScore: 0,
  gameOver: false,
  finishMessage: "",
  tipoffText: "",
  sound: true,
  audioReady: false,
  chatMessages: [],
};

const seatLayouts = {
  4: ["bottom", "left", "top", "right"],
  5: ["bottom", "left", "top", "right", "top-left"],
  6: ["bottom", "left", "top", "right", "top-left", "top-right"],
  7: ["bottom", "left", "top", "right", "top-left", "top-right", "left-low"],
  8: ["bottom", "left", "top", "right", "top-left", "top-right", "left-low", "right-low"],
};
const identityLayouts = {
  4: ["挑战者", "队友", "独狼"],
  5: ["挑战者", "挑战者", "队友", "独狼"],
  6: ["挑战者", "挑战者", "队友", "队友", "独狼"],
  7: ["挑战者", "挑战者", "挑战者", "队友", "队友", "独狼"],
  8: ["挑战者", "挑战者", "挑战者", "队友", "队友", "队友", "独狼"],
};
const suits = ["♠", "♥", "♣", "♦"];
const cardSortOrder = {
  breakthrough: 1,
  three: 2,
  defense: 3,
  block: 4,
  challenge: 5,
  timeout: 6,
  penalty: 7,
  assist: 8,
  steal: 9,
  double: 10,
  fastbreak: 11,
  screen: 12,
  foul: 13,
  momentum: 14,
  shoes: 15,
  sleeve: 16,
  board: 17,
  ring: 18,
};
const aiSpeedProfiles = {
  broadcast: { actionDelay: 1150, nextTurnDelay: 1200, responseDelay: 900 },
  quick: { actionDelay: 520, nextTurnDelay: 860, responseDelay: 650 },
  instant: { actionDelay: 80, nextTurnDelay: 520, responseDelay: 320 },
};
const aiLevelProfiles = {
  rookie: { maxActions: 2, identityWeight: 0.25, tacticWeight: 0.7, randomness: 36 },
  pro: { maxActions: 3, identityWeight: 1, tacticWeight: 1, randomness: 16 },
  legend: { maxActions: 4, identityWeight: 1.35, tacticWeight: 1.25, randomness: 7 },
};
const courtStyles = ["nba-hardwood", "classic-garden", "concrete-park", "rubber-training", "graffiti-street"];
const cardPackKinds = ["offense", "reactive", "tactic", "heal", "equip", "utility"];
const cardPackKindLabels = {
  offense: "进攻",
  reactive: "反应",
  tactic: "战术",
  heal: "治疗",
  equip: "装备",
  utility: "通用",
};
const builtInCardPack = {
  id: "css",
  name: "默认图形",
  description: "内置 CSS 篮球图形背景；缺图时也会自动回退到这一套。",
  files: {},
};
const emojiQuickChat = ["🏀", "🔥", "👑", "💍", "😤", "😂", "🤝", "🧊", "👀", "👏", "💪", "⏱️"];
const cultureQuickChat = [
  "这球合理", "杀疯了", "不讲理三分", "这也能进？", "防守强度拉满", "别急还有暂停",
  "今天手感滚烫", "把球给核心", "这波要包夹", "上身体了", "裁判看一下", "教练挑战！",
  "这就是季后赛", "关键球来了", "老大尽力了", "年轻人不讲武德", "这波血赚", "我先发育",
  "稳住别浪", "这牌有说法", "兄弟们保核心", "独狼在笑", "队友别演", "先拆装备",
  "别给他三分空间", "篮板保护一下", "今天是主场哨", "这回合有杀气", "别问，问就是天赋",
  "球给到最会打的人", "这牌堆有毒", "让我看看谁是内鬼", "我赌你没防守", "这把要封神",
  "人情世故球", "该我表演了", "你最好包夹我", "暂停回来见", "这回合我来背锅", "打到最后一分钟",
];
const roleQuickChat = {
  lebron: ["克利夫兰，这是给你的！", "Taco Tuesday!", "我看到了全部传球路线", "关键时刻把球给国王"],
  curry: ["晚安，别让库里抬手", "三分线外一步也是机会", "这个球馆该安静了", "无球跑动也能杀人"],
  jokic: ["慢一点，我已经算完了", "传球比得分更舒服", "这球不用跳也能解决", "中轴上线，全部跑起来"],
  giannis: ["我从中线起步了", "禁区是我的跑道", "长臂已经罩住你了", "不怕撞，就怕你不来"],
  doncic: ["节奏在我手里", "后撤一步，故事开始", "别急，我会找到错位", "这回合我慢慢拆"],
  shai: ["节奏变一下就过去了", "罚球线见", "冷静也是武器", "别伸手，我已经过了"],
  tatum: ["侧翼给我清空", "关键球我来试", "今天手感正在升温", "单打不是独，是答案"],
  edwards: ["我飞起来了", "年轻人就是要冲", "篮筐小心点", "下一球还要扣"],
  wemby: ["天空也有防守人", "出手点再高一点试试", "禁区现在关闭", "遮天蔽日来了"],
  brunson: ["小个子也有低位", "纽约的节奏我说了算", "背身不是中锋专属", "最后一攻我不慌"],
  yao: ["长城站住了", "内线交给我", "盖帽之后再看一眼篮板", "中国长城，禁区关门"],
  jordan: ["最后一投，我来", "你们都知道我要投", "胜利有标准", "防守端也要赢"],
  kobe: ["曼巴时刻", "凌晨四点见", "把困难球给我", "这球我会负责"],
  shaq: ["篮筐准备好了吗", "低位要塌了", "别站在我和篮筐之间", "力量也是技术"],
  iverson: ["把答案写在变向里", "跨过去，就是空间", "我不高，但我够快", "让他们听见球鞋声"],
  duncan: ["基本功不会骗人", "打板也算艺术", "先把位置站好", "安静地把球赢下来"],
  nash: ["跑起来，球会到", "七秒够了", "太阳快传上线", "我先让队友舒服"],
  yi: ["空间四号位就位", "红色罚球，我再摸一张", "中国内线也能拉开", "篮板和投射我都要"],
  wang: ["大个子也能外弹", "内外摇摆，别猜方向", "三分线外见", "先投开，再打进去"],
  guo: ["亚洲第一步启动", "别眨眼，我已经过了", "控球先把节奏抢回来", "这一突有点东北味"],
};
const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => Array.from(document.querySelectorAll(selector));

function isNativeShell() {
  if (document.documentElement.classList.contains("native-shell")) return true;
  const cap = window.Capacitor;
  if (!cap) return false;
  try {
    if (typeof cap.isNativePlatform === "function" && cap.isNativePlatform()) return true;
    if (typeof cap.getPlatform === "function" && cap.getPlatform() !== "web") return true;
  } catch {
    return false;
  }
  return false;
}

function configureNativeShell() {
  if (!isNativeShell()) return;
  document.documentElement.classList.add("native-shell");
  state.playMode = "solo";
  localStorage.setItem("nbaKillPlayMode", "solo");
  const select = qs("#playModeSelect");
  select?.querySelector('option[value="lan"]')?.remove();
  if (select) select.value = "solo";
  select?.closest("label")?.setAttribute("hidden", "");
  qs("#lanPanel")?.classList.remove("active");
}

// Keep the CSS viewport in sync with the visual viewport. Mobile browsers
// shrink visualViewport when the URL bar or keyboard appears; using this
// height keeps the court, hand, and dialogs inside the visible area.
function syncViewport() {
  const root = document.documentElement;
  const view = window.visualViewport;
  const height = view ? view.height : window.innerHeight;
  const width = view ? view.width : window.innerWidth;
  const offsetTop = view ? view.offsetTop : 0;
  root.style.setProperty("--vv-height", `${Math.round(height * 100) / 100}px`);
  root.style.setProperty("--vv-width", `${Math.round(width * 100) / 100}px`);
  root.style.setProperty("--vv-offset-top", `${Math.round(offsetTop * 100) / 100}px`);
}
syncViewport();
window.addEventListener("resize", syncViewport);
window.addEventListener("orientationchange", syncViewport);
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", syncViewport);
  window.visualViewport.addEventListener("scroll", syncViewport, { passive: true });
}

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&#39;",
})[char]);

function cloneCard(id) {
  const suit = suits[Math.floor(Math.random() * suits.length)];
  return {
    id,
    uid: makeId("card"),
    suit,
    rank: 1 + Math.floor(Math.random() * 13),
    colorName: suit === "♥" || suit === "♦" ? "red" : "black",
    ...cardCatalog[id],
  };
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildDeck() {
  const cards = [];
  deckRecipe.forEach(([id, count]) => {
    for (let i = 0; i < count; i += 1) cards.push(cloneCard(id));
  });
  return shuffle(cards);
}

function buildRoster() {
  const rosterEl = qs("#roster");
  qs("#playerCountSelect").value = String(state.playerCount);
  qs("#playModeSelect").value = state.playMode;
  rosterEl.innerHTML = roster.map((player) => `
    <button class="roster-card ${player.id === state.selectedRosterId ? "selected" : ""}" type="button" data-roster="${player.id}">
      ${renderPlayerCard({ role: player, identity: "核心", hp: player.hp, maxHp: player.hp, hand: [], equipment: {}, revealed: true }, true)}
    </button>
  `).join("");
  renderLanPanel();
}

const equipIcons = {
  shoes: "👟",
  sleeve: "🛡️",
  board: "📋",
  ring: "💍",
};

function renderPlayerCard(player, compact = false) {
  const role = player.role;
  const lowHp = player.alive && player.hp === 1;
  const hearts = Array.from({ length: player.maxHp }, (_, i) => `<span class="heart ${i < player.hp ? "" : "empty"} ${lowHp && i === 0 ? "pulse-low" : ""}"></span>`).join("");
  const handCount = player.hand?.length || 0;
  const cards = Array.from({ length: Math.min(handCount, 8) }, () => `<span class="mini-card"></span>`).join("")
    + (handCount > 8 ? `<span class="pill hand-more">+${handCount - 8}</span>` : "");
  const equipment = Object.entries(player.equipment || {}).map(([slot, card]) => `<span class="pill equip-pill">${equipIcons[slot] || ""}${card.name}</span>`).join("");
  const statuses = [];
  if (player.offenseLocked) statuses.push(`<span class="pill status-pill status-locked">🔒禁攻</span>`);
  if (player.screenTurns > 0) statuses.push(`<span class="pill status-pill status-screen">🎯无限距</span>`);
  if ((player.hotStreak || 0) >= 2 && player.alive) statuses.push(`<span class="pill status-pill status-hot">🔥${player.hotStreak}连中</span>`);
  const extraPills = `${equipment}${statuses.join("")}`;
  return `
    <article class="player-card avatar-mode-${state.avatarStyle}" style="--team:${role.color};--skin:${role.skin};--hair:${role.hair};--beard:${role.beard};--photo-position:${role.photoPosition || "50% 12%"}">
      ${renderAvatar(role)}
      <div class="player-copy">
        <h3 class="player-name">${role.cn}</h3>
        <div class="meta-row">
          <span class="pill">${role.team}</span>
          <span class="pill">${role.pos}</span>
          ${role.tags.slice(0, compact ? 2 : 3).map((tag) => `<span class="pill">${tag}</span>`).join("")}
        </div>
        <div class="hp-row">${hearts}</div>
        <div class="card-row">${cards || `<span class="pill">无手牌</span>`}</div>
        ${extraPills ? `<div class="meta-row status-meta-row">${extraPills}</div>` : ""}
        <p class="skill-text">${role.skill}</p>
      </div>
    </article>
  `;
}

function renderAvatar(role) {
  if (state.avatarStyle === "classic") {
    return `
      <div class="avatar" aria-hidden="true">
        <div class="arm left"></div>
        <div class="arm right"></div>
        <div class="body"></div>
        <div class="jersey-number">${role.no}</div>
        <div class="head"></div>
        <div class="hair"></div>
        <div class="beard"></div>
      </div>
    `;
  }
  if (state.avatarStyle === "photo") return renderPhotoAvatar(role);
  return renderPortraitAvatar(role);
}

function renderPhotoAvatar(role) {
  if (!role.photoFile) return renderPortraitAvatar(role);
  return `
    <div class="photo-avatar" aria-hidden="true">
      <img src="${commonsPhoto(role.photoFile)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.classList.add('photo-failed');">
      <div class="photo-fallback">
        ${renderPortraitAvatar(role)}
      </div>
      <span class="photo-badge">${role.team} · #${role.no}</span>
    </div>
  `;
}

function renderPortraitAvatar(role) {
  return `
    <div class="portrait-avatar portrait-${role.id}" aria-hidden="true">
      <div class="portrait-glow"></div>
      <div class="portrait-shoulders">
        <span class="portrait-number">${role.no}</span>
      </div>
      <div class="portrait-neck"></div>
      <div class="portrait-ear left"></div>
      <div class="portrait-ear right"></div>
      <div class="portrait-head">
        <div class="portrait-hair"></div>
        <div class="portrait-forehead"></div>
        <div class="portrait-brows"><span></span><span></span></div>
        <div class="portrait-eyes"><span></span><span></span></div>
        <div class="portrait-nose"></div>
        <div class="portrait-mouth"></div>
        <div class="portrait-beard"></div>
      </div>
      <div class="portrait-arm left"></div>
      <div class="portrait-arm right"></div>
      <div class="portrait-ball"></div>
    </div>
  `;
}

function commonsPhoto(file) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=640`;
}

function initGame(options = {}) {
  turnSerial += 1;
  chainQueue = [];
  aiTurnContext = null;
  clearCountdown();
  clearAutoEnd();
  clearArenaFx();
  hideEndModal();
  unlockAudio();
  startMusic();
  const selected = roster.find((p) => p.id === state.selectedRosterId) || roster[0];
  const count = Math.max(4, Math.min(8, state.playerCount || 4));
  const seats = seatLayouts[count] || seatLayouts[4];
  const roomPlayers = options.lan ? Array.isArray(state.roomPlayers) ? state.roomPlayers : [] : [];
  const humanRosterIds = roomPlayers.map((player, index) => index === 0 ? (player.rosterId || state.selectedRosterId) : (player.rosterId || null));
  const humanRoles = roomPlayers
    .slice(0, count)
    .map((roomPlayer, index) => {
      const rosterId = humanRosterIds[index] || roomPlayer.rosterId || selected.id;
      const fallback = roster.find((role) => !humanRosterIds.includes(role.id)) || selected;
      return roster.find((role) => role.id === rosterId) || fallback;
    });
  const usedRoleIds = new Set(humanRoles.map((role) => role.id));
  const fillRoles = shuffle(roster.filter((role) => !usedRoleIds.has(role.id))).slice(0, Math.max(0, count - humanRoles.length));
  const roles = options.lan && humanRoles.length ? [...humanRoles, ...fillRoles] : [selected, ...shuffle(roster.filter((p) => p.id !== selected.id)).slice(0, count - 1)];
  const identities = shuffle(["核心", ...(identityLayouts[count] || identityLayouts[4])]);
  const firstIndex = Math.floor(Math.random() * count);
  state.players = roles.map((role, index) => ({
    id: makeId("player"),
    seat: seats[index],
    role,
    identity: identities[index],
    revealed: identities[index] === "核心",
    hp: role.hp + (identities[index] === "核心" ? 1 : 0),
    maxHp: role.hp + (identities[index] === "核心" ? 1 : 0),
    hand: [],
    equipment: {},
    alive: true,
    ai: options.lan ? index >= roomPlayers.length : index !== 0,
    clientId: options.lan && roomPlayers[index] ? roomPlayers[index].id : "",
    autoGuardUsed: false,
    sleeveUsed: false,
    fundamentalsUsed: false,
    screenTurns: 0,
    offenseLocked: false,
    extraOffenseUsed: false,
    yaoBlockDrawn: false,
    lowHpTriggered: false,
    tacticBonusUsed: false,
    fastbreakBonusUsed: false,
    points: 0,
    eliminations: 0,
    blocks: 0,
    hotStreak: 0,
    suspicion: identities[index] === "核心" ? -100 : 0,
  }));
  state.deck = buildDeck();
  state.discard = [];
  state.current = firstIndex;
  state.phase = "tipoff";
  state.offensiveUsed = false;
  state.selectedCardIndex = null;
  state.awaitingTarget = null;
  state.pendingResponse = null;
  state.discardRequest = null;
  state.turnNumber = 1;
  state.clock = 720;
  state.countdownLabel = "";
  state.countdownLeft = 0;
  state.homeScore = 0;
  state.awayScore = 0;
  state.gameOver = false;
  state.finishMessage = "";
  state.suddenDeath = false;
  state.staleRounds = 0;
  state.aliveStamp = "";
  state.roundSteps = 0;
  state.tipoffText = `跳球！${state.players[firstIndex].role.cn} 获得球权，本局由他首先发动进攻。`;
  state.logEntries = [];
  state.chatMessages = [];
  qs("#log").innerHTML = "";
  qs("#discardPile").innerHTML = "";

  state.players.forEach((player) => drawCards(player, 4, false));
  qs("#startModal").classList.remove("active");
  log(options.lan ? "局域网开球！房主同步整场比赛。" : "自动开球！裁判准备跳球。");
  log(identityGoalText(localPlayer()));
  render();
  startTipoffSequence(firstIndex, () => {
    if (state.gameOver || state.phase !== "tipoff") return;
    state.phase = "draw";
    state.tipoffText = "";
    showTip(`${identityGoalText(localPlayer())} 新手提示：先点一张手牌，再点球员目标。`, 8200);
    startTurn();
  });
  publishGameState();
}

function identityGoalText(player = localPlayer()) {
  const identity = player?.identity || "未知";
  if (identity === "核心") return `你的身份是核心：身份公开。目标是带领核心阵营清除所有挑战者和独狼；你离场通常会导致挑战者获胜。`;
  if (identity === "队友") return `你的身份是队友：隐藏身份。目标是保护核心，协助清除挑战者和独狼。`;
  if (identity === "挑战者") return `你的身份是挑战者：隐藏身份。目标是让核心离场。`;
  if (identity === "独狼") return `你的身份是独狼：隐藏身份。目标是活到最后，成为唯一幸存者。`;
  return "你的身份尚未揭晓：观察局势，等待开球。";
}

function drawOne() {
  if (!state.deck.length) {
    const recycled = state.discard.splice(0).filter((card) => card?.id && cardCatalog[card.id]);
    if (!recycled.length) {
      log("牌堆和弃牌都空了，这张牌摸不到。");
      return null;
    }
    state.deck = shuffle(recycled.map((card) => cloneCard(card.id)));
    log("牌堆打乱重洗。");
  }
  return state.deck.pop() || null;
}

function drawCards(player, count, announce = true) {
  let drawn = 0;
  for (let i = 0; i < count; i += 1) {
    const card = drawOne();
    if (!card) break;
    player.hand.push(card);
    drawn += 1;
  }
  if (!announce || !drawn) return;
  log(`${player.role.cn} 摸了 ${drawn} 张牌。`);
  spawnFloatText(player, `+${drawn} 牌`, "draw");
  playSound("draw");
}

function startTurn() {
  if (state.gameOver) return;
  turnSerial += 1;
  chainQueue = [];
  aiTurnContext = null;
  clearCountdown();
  clearAutoEnd();
  const player = currentPlayer();
  if (!player?.alive) return nextTurn();
  state.phase = "draw";
  state.offensiveUsed = false;
  state.awaitingTarget = null;
  state.selectedCardIndex = null;
  state.pendingResponse = null;
  // 注意：offenseLocked（战术犯规）在目标自己的回合持续生效，在回合结束 advanceTurn 时清除。
  player.extraOffenseUsed = false;
  player.tacticBonusUsed = false;
  player.fastbreakBonusUsed = false;
  // 挡拆只在打出的这一回合内生效，未使用的距离加成不带到下回合。
  player.screenTurns = 0;
  tickClock();
  render();
  log(`轮到 ${player.role.cn}${player.offenseLocked ? "（受战术犯规限制，本回合无法使用进攻牌）" : ""}。`);
  drawCards(player, 2);
  state.phase = "play";
  render();
  if (player.ai) {
    aiActionTimer = window.setTimeout(() => aiTurn(player), aiSpeedProfile().actionDelay);
  } else {
    if (player.offenseLocked && isLocalPlayer(player)) {
      showTip("你受到战术犯规影响，本回合无法使用进攻牌！", 3200);
    }
    startCountdown(45, "出牌", () => {
      showTip("进攻时间到，自动结束本回合。");
      if (isAuthoritativeClient() && currentPlayer() === player && state.phase === "play") nextTurn();
    });
    if (isLocalPlayer(player)) maybeAutoEndUserTurn();
    else maybeAutoEndHumanTurn(player);
  }
}

function currentPlayer() {
  return state.players[state.current];
}

function localPlayerIndex() {
  if (state.playMode === "lan" && state.roomCode) {
    const index = state.players.findIndex((player) => player.clientId === state.clientId);
    return index >= 0 ? index : 0;
  }
  return 0;
}

function localPlayer() {
  return state.players[localPlayerIndex()];
}

function isLocalPlayer(player) {
  return state.players.indexOf(player) === localPlayerIndex();
}

function isAuthoritativeClient() {
  return state.playMode !== "lan" || !state.roomCode || roomHost;
}

function isLanHostGame() {
  return state.playMode === "lan" && state.roomCode && state.roomStarted && roomHost;
}

function nextTurn() {
  if (state.gameOver) return;
  const player = currentPlayer();
  if (!player) return;
  if (!cleanupHandLimit(player, advanceTurn)) return;
  advanceTurn();
}

function advanceTurn() {
  if (state.gameOver) return;
  if (!state.players.some((player) => player.alive)) {
    finishGame("场上已无存活球员，比赛结束。");
    return;
  }
  clearCountdown();
  clearAutoEnd();
  aiTurnContext = null;
  const endingPlayer = currentPlayer();
  if (endingPlayer) {
    endingPlayer.offenseLocked = false;
    endingPlayer.screenTurns = 0;
  }
  const next = nextAliveIndex(state.current);
  if (!state.players[next]?.alive) {
    finishGame("场上已无存活球员，比赛结束。");
    return;
  }
  state.current = next;
  state.turnNumber += 1;
  state.roundSteps = (state.roundSteps || 0) + 1;
  const alive = state.players.filter((player) => player.alive);
  if (state.roundSteps >= alive.length) {
    state.roundSteps = 0;
    alive.forEach((player) => {
      player.autoGuardUsed = false;
      player.sleeveUsed = false;
      player.fundamentalsUsed = false;
      player.yaoBlockDrawn = false;
    });
    noteSurvivalRound(alive);
  }
  startTurn();
}

function noteSurvivalRound(alive) {
  const stamp = alive.map((player) => player.id).join(",");
  if (stamp && stamp === state.aliveStamp) state.staleRounds += 1;
  else {
    state.staleRounds = 0;
    state.aliveStamp = stamp;
  }
  const limit = alive.length <= 2 ? 1 : 6;
  if (!state.suddenDeath && state.aliveStamp && state.staleRounds >= limit) {
    state.suddenDeath = true;
    log("进入绝杀时间：减伤失效，暂停和冠军戒指不能再阻止离场。");
  }
}

function nextAliveIndex(from) {
  if (!state.players.length || !state.players.some((player) => player.alive)) return from;
  let next = from;
  for (let guard = 0; guard < state.players.length; guard += 1) {
    next = (next + 1) % state.players.length;
    if (state.players[next].alive) return next;
  }
  return from;
}

function cleanupHandLimit(player, onDone = null) {
  if (!player?.alive) return true;
  const limit = Math.max(1, player.hp + (player.equipment.board ? 1 : 0));
  if (!player.ai && player.hand.length > limit) {
    const need = player.hand.length - limit;
    startDiscardRequest({
      player,
      count: need,
      reason: `手牌上限为 ${limit}，请选择弃置 ${need} 张。`,
      onDone,
    });
    return false;
  }
  while (player.hand.length > limit) {
    const card = discardCard(player, player.hand.length - 1);
    if (card) log(`${player.role.cn} 因手牌上限弃置 ${card.name}。`);
  }
  return true;
}

function tickClock() {
  state.clock = Math.max(0, state.clock - (12 + Math.floor(Math.random() * 10)));
  if (state.clock === 0) state.clock = 720;
}

function render() {
  renderCourt();
  renderCardPack();
  renderScoreboard();
  renderPlayers();
  renderHand();
  renderDiscard();
  renderLog();
  renderChat();
  renderTargetHint();
  renderResponsePanel();
  renderDiscardPanel();
  renderTipoff();
  renderEndModal();
  publishGameState();
}

function renderCourt() {
  const arena = qs(".arena");
  if (!arena) return;
  arena.classList.remove(...courtStyles.map((style) => `court-${style}`));
  arena.classList.add(`court-${state.courtStyle}`);
}

function renderCardPack() {
  const root = document.documentElement;
  const pack = activeCardPack();
  cardPackKinds.forEach((kind) => {
    const url = pack.files?.[kind] || "";
    root.style.setProperty(`--card-bg-${kind}`, url ? cssUrl(url) : "none");
  });
}

function activeCardPack() {
  return [builtInCardPack, ...state.cardPacks].find((pack) => pack.id === state.cardPack) || builtInCardPack;
}

function cssUrl(url) {
  return `url("${String(url).replace(/\\/g, "\\\\").replace(/"/g, "\\\"")}")`;
}

function renderScoreboard() {
  qs("#homeScore").textContent = String(state.homeScore).padStart(2, "0");
  qs("#awayScore").textContent = String(state.awayScore).padStart(2, "0");
  qs("#quarterLabel").textContent = `Q${Math.min(4, Math.ceil(state.turnNumber / 8))}`;
  const minutes = Math.floor(state.clock / 60);
  const seconds = state.clock % 60;
  qs("#clockLabel").textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;
  qs("#phaseLabel").textContent = phaseLabel();
  const deckEl = qs("#deckCountLabel");
  if (deckEl) deckEl.textContent = `牌堆 ${state.deck.length}`;
  const clutchEl = qs("#clutchBadge");
  if (clutchEl) clutchEl.classList.toggle("active", Boolean(state.suddenDeath));
  qs("#turnTimerLabel").textContent = state.countdownLabel ? `${state.countdownLabel} ${state.countdownLeft}` : "";
  qs("#soundToggle").textContent = state.sound ? "♪" : "×";
  qs("#settingsBtn").textContent = ({ portrait: "◉", classic: "◐", photo: "◍" })[state.avatarStyle] || "◉";
}

function countdownBadge(scope) {
  if (state.countdownLabel !== scope || state.countdownLeft <= 0) return "";
  return `<span class="btn-countdown">${state.countdownLeft}</span>`;
}

function buttonWithCountdown(label, scope) {
  return `${label}${countdownBadge(scope)}`;
}

function renderCountdownControls() {
  const endTurnBtn = qs("#endTurnBtn");
  if (endTurnBtn) {
    if (state.discardRequest?.playerIndex === localPlayerIndex()) {
      const selected = state.discardRequest.selected?.length || 0;
      endTurnBtn.innerHTML = `确认弃置 ${selected}/${discardRequestNeeded()}${countdownBadge("弃牌")}`;
    } else {
      endTurnBtn.innerHTML = buttonWithCountdown("结束回合", "出牌");
    }
  }
  qsa("[data-countdown-scope]").forEach((button) => {
    button.innerHTML = buttonWithCountdown(button.dataset.responseLabel, button.dataset.countdownScope);
  });
}

function phaseLabel() {
  if (state.gameOver) return "终场";
  if (state.phase === "tipoff") return "跳球";
  if (state.discardRequest) return "弃牌";
  if (state.pendingResponse) return "响应";
  if (state.awaitingTarget) return "选目标";
  if (state.phase === "draw") return "摸牌";
  if (state.phase === "play") return currentPlayer()?.ai ? "AI" : "出牌";
  return "开球";
}

function formatRank(rank) {
  return ({ 1: "A", 11: "J", 12: "Q", 13: "K" })[rank] || String(rank);
}

function renderPlayers() {
  const grid = qs("#playerGrid");
  const localIdx = localPlayerIndex();
  const local = state.players[localIdx];
  const selectingTarget = Boolean(state.awaitingTarget);
  grid.className = `player-grid count-${state.players.length}${selectingTarget ? " selecting-target" : ""}`;
  grid.innerHTML = state.players.map((player, index) => {
    const targetable = isTargetable(index);
    const identityVisible = player.revealed || !player.alive || player.identity === "核心" || index === localIdx;
    const displaySeat = displaySeatFor(index);
    const dist = index !== localIdx && local?.alive && player.alive ? tableDistance(local, player) : 0;
    const identityClass = identityVisible ? `identity-${({ 核心: "core", 队友: "ally", 挑战者: "rebel", 独狼: "lone" })[player.identity] || "core"}` : "hidden";
    return `
      <button class="player-seat ${displaySeat} ${index === localIdx ? "local-seat" : ""} ${index === state.current ? "active-turn" : ""} ${targetable ? "targetable" : ""} ${selectingTarget && !targetable && index !== localIdx ? "out-of-range" : ""} ${player.alive ? "" : "eliminated"}"
        type="button" data-player="${index}" ${targetable ? "" : "tabindex='-1'"} style="--seat:${index}">
        ${dist ? `<span class="seat-dist-badge ${targetable ? "in-range" : ""}" title="与你的座位距离">距${dist}</span>` : ""}
        <span class="identity-badge ${identityClass}">${identityVisible ? player.identity : "隐藏"}</span>
        ${renderPlayerCard(player)}
      </button>
    `;
  }).join("") + `<div class="player-seat center"></div>`;
  qsa("[data-player]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.stopPropagation();
      chooseTarget(Number(el.dataset.player));
    });
  });
}

function displaySeatFor(index) {
  const count = state.players.length || 4;
  const seats = seatLayouts[count] || seatLayouts[4];
  const localIndex = localPlayerIndex();
  const visualIndex = (index - localIndex + count) % count;
  return seats[visualIndex] || "center";
}

function renderHand() {
  const hand = qs("#hand");
  const user = localPlayer();
  if (!user) {
    qs("#handCount").textContent = "0";
    hand.innerHTML = "";
    qs("#sortHandBtn").disabled = true;
    qs("#endTurnBtn").disabled = true;
    return;
  }
  qs("#handCount").textContent = String(user.hand.length);
  const discardMode = Boolean(state.discardRequest?.playerIndex === localPlayerIndex());
  const selectedDiscard = state.discardRequest?.selected || [];
  hand.innerHTML = user.hand.map((card, index) => {
    const reason = cardBlockReason(user, card);
    const discardKey = `hand:${card.uid}`;
    const disabled = discardMode ? false : Boolean(reason);
    const suitClass = card.colorName === "red" ? "suit-red" : "suit-black";
    return `
      <button class="action-card card-${card.id} kind-${cardKindClass(card)} ${state.selectedCardIndex === index ? "selected-card" : ""} ${disabled ? "disabled" : "playable"} ${discardMode ? "discard-selectable" : ""} ${selectedDiscard.includes(discardKey) ? "discard-selected" : ""}" type="button" draggable="true" data-card="${index}" data-card-id="${card.id}" data-card-type="${card.type}" data-discard-key="${discardKey}" title="${discardMode ? "点击选择弃置" : reason || card.desc}" style="--card-color:${card.color}">
        <span class="card-type"><span>${card.type}</span><span class="card-suit ${suitClass}">${card.suit}${formatRank(card.rank)}</span></span>
        <div class="card-title">${card.name}</div>
        <div class="card-art">${card.icon}</div>
        <p class="card-desc">${card.desc}</p>
      </button>
    `;
  }).join("");
  qsa("[data-card]").forEach((el) => {
    el.addEventListener("click", () => {
      if (state.discardRequest?.playerIndex === localPlayerIndex()) {
        toggleDiscardChoice(el.dataset.discardKey);
      } else {
        selectCard(Number(el.dataset.card));
      }
    });
    el.addEventListener("dragstart", handleHandDragStart);
    el.addEventListener("dragover", handleHandDragOver);
    el.addEventListener("dragleave", handleHandDragLeave);
    el.addEventListener("drop", handleHandDrop);
    el.addEventListener("dragend", handleHandDragEnd);
  });
  qs("#sortHandBtn").disabled = state.gameOver || discardMode || user.hand.length < 2;
  const equipDiscards = discardMode && state.discardRequest?.includeEquipment
    ? Object.entries(user.equipment).map(([slot, card]) => {
      const key = `equip:${slot}`;
      return `<button class="equip-discard ${selectedDiscard.includes(key) ? "discard-selected" : ""}" type="button" data-discard-key="${key}">弃装备<br>${card.name}</button>`;
    }).join("")
    : "";
  if (equipDiscards) hand.insertAdjacentHTML("afterbegin", equipDiscards);
  qsa("#hand .equip-discard").forEach((el) => {
    el.addEventListener("click", () => toggleDiscardChoice(el.dataset.discardKey));
  });
  const discardNeeded = discardMode ? discardRequestNeeded() : 0;
  qs("#endTurnBtn").innerHTML = discardMode ? `确认弃置 ${selectedDiscard.length}/${discardNeeded}${countdownBadge("弃牌")}` : buttonWithCountdown("结束回合", "出牌");
  qs("#endTurnBtn").disabled = state.gameOver || state.pendingResponse || (discardMode && selectedDiscard.length < discardNeeded) || (!discardMode && (currentPlayer() !== user || state.phase !== "play"));
}

function cardKindClass(card) {
  if (card.offensive) return "offense";
  if (card.reactive) return "reactive";
  if (card.equip) return "equip";
  if (card.type === "治疗") return "heal";
  if (card.tactic) return "tactic";
  return "utility";
}

function renderDiscard() {
  const cards = state.discard.slice(-16).reverse();
  qs("#discardPile").innerHTML = cards.length
    ? cards.map((card) => `<span class="discard-chip">${card.name}</span>`).join("")
    : "<span class='discard-empty'>暂无弃牌</span>";
}

function renderLog() {
  const logEl = qs("#log");
  if (!logEl || !state.logEntries?.length) return;
  logEl.innerHTML = state.logEntries.map((message) => `<div class="log-entry">${escapeHtml(message)}</div>`).join("");
}

function renderChat() {
  const messagesEl = qs("#chatMessages");
  const quickEl = qs("#quickChat");
  if (!messagesEl || !quickEl) return;
  const local = localPlayer();
  qs("#chatRoleHint").textContent = local?.role ? `${local.role.cn} 专属发言` : "";
  messagesEl.innerHTML = (state.chatMessages || []).slice(-40).map((message) => `
    <div class="chat-message ${message.roleId === local?.role?.id ? "mine" : ""} ${message.kind === "signature" ? "signature" : ""}">
      <span class="chat-speaker">${escapeHtml(message.speaker || "球迷")}</span>
      <span class="chat-text">${escapeHtml(message.text)}</span>
    </div>
  `).join("");
  messagesEl.scrollTop = messagesEl.scrollHeight;
  const rolePhrases = roleQuickChat[local?.role?.id] || [];
  quickEl.innerHTML = [
    ...rolePhrases.map((text) => ({ text, kind: "signature" })),
    ...emojiQuickChat.map((text) => ({ text, kind: "emoji" })),
    ...cultureQuickChat.slice(0, 24).map((text) => ({ text, kind: "culture" })),
  ].map((item) => `
    <button class="${item.kind === "signature" ? "signature" : ""}" type="button" data-chat-quick="${escapeHtml(item.text)}" data-chat-kind="${item.kind}">${escapeHtml(item.text)}</button>
  `).join("");
  qsa("[data-chat-quick]").forEach((button) => {
    button.addEventListener("click", () => sendChatMessage(button.dataset.chatQuick, button.dataset.chatKind));
  });
}

function sendChatMessage(text, kind = "text") {
  const clean = String(text || "").trim().slice(0, 90);
  if (!clean) return;
  const player = localPlayer();
  const message = {
    id: makeId("chat"),
    text: clean,
    kind,
    speaker: player?.role?.cn || "球迷",
    roleId: player?.role?.id || "",
    clientId: state.clientId,
    ts: Date.now(),
  };
  if (state.playMode === "lan" && state.roomCode) {
    sendRoom({ type: "chat", code: state.roomCode, message });
  } else {
    addChatMessage(message);
  }
  qs("#chatInput").value = "";
  playSound(kind === "signature" ? "signature" : "chat");
}

function addChatMessage(message) {
  const clean = {
    id: message.id || makeId("chat"),
    text: String(message.text || "").trim().slice(0, 90),
    kind: ["signature", "emoji", "culture", "text"].includes(message.kind) ? message.kind : "text",
    speaker: String(message.speaker || "球迷").slice(0, 16),
    roleId: String(message.roleId || "").slice(0, 24),
    clientId: String(message.clientId || "").slice(0, 48),
    ts: Number(message.ts) || Date.now(),
  };
  if (!clean.text || state.chatMessages.some((item) => item.id === clean.id)) return;
  state.chatMessages = [...state.chatMessages, clean].slice(-80);
  renderChat();
}

function renderTargetHint() {
  const hint = qs("#targetHint");
  if (!state.awaitingTarget) {
    hint.classList.remove("active");
    hint.textContent = "";
    return;
  }
  const card = state.awaitingTarget.card;
  hint.textContent = `选择 ${card.name} 的目标`;
  hint.classList.add("active");
}

function renderTipoff() {
  const banner = qs("#tipoffBanner");
  if (!banner) return;
  if (state.phase === "tipoff" && state.tipoffText) {
    banner.textContent = state.tipoffText;
    banner.classList.add("active");
  } else {
    banner.classList.remove("active");
    banner.textContent = "";
  }
}

function renderEndModal() {
  const modal = qs("#endModal");
  if (!modal) return;
  if (!state.gameOver) {
    modal.classList.remove("active");
    return;
  }
  qs("#endSummary").textContent = state.finishMessage || "比赛结束。";
  const boxEl = qs("#endBoxScore");
  if (boxEl) {
    const rows = [...state.players]
      .sort((a, b) => (b.points || 0) - (a.points || 0) || (b.eliminations || 0) - (a.eliminations || 0))
      .map((player) => {
        const isMe = player === localPlayer();
        return `
          <div class="box-row ${isMe ? "is-me" : ""} ${player.alive ? "" : "is-out"}">
            <span class="box-player"><i class="box-dot" style="background:${player.role.color}"></i>${escapeHtml(player.role.cn)}${isMe ? " (你)" : ""}</span>
            <span class="box-id">${escapeHtml(player.identity)}</span>
            <span class="box-stat">${player.points || 0}分</span>
            <span class="box-stat">${player.eliminations || 0}淘汰</span>
            <span class="box-stat">${player.blocks || 0}防</span>
            <span class="box-status">${player.alive ? "存活" : "离场"}</span>
          </div>
        `;
      }).join("");
    boxEl.innerHTML = rows ? `<div class="box-score-list">${rows}</div>` : "";
  }
  const locked = state.playMode === "lan" && state.roomCode && !roomHost;
  qs("#rematchBtn").disabled = locked;
  qs("#randomStartBtn").disabled = locked;
  modal.classList.add("active");
}

function hideEndModal() {
  qs("#endModal")?.classList.remove("active");
}

function renderResponsePanel() {
  const panel = qs("#responsePanel");
  if (!state.pendingResponse || state.pendingResponse.autoPass || state.pendingResponse.playerIndex !== localPlayerIndex()) {
    panel.classList.remove("active");
    panel.innerHTML = "";
    return;
  }
  const pending = state.pendingResponse;
  const target = state.players[pending.playerIndex];
  const source = state.players[pending.sourceIndex];
  const allowedNames = pending.allowed.map((id) => cardCatalog[id].name).join(" / ");
  const remain = Math.max(1, pending.need - pending.used);
  const extraHint = pending.blockCountsAsFull
    ? `可用 1 张盖帽直接封盖，或还需 ${remain} 张防守。`
    : `可用：${allowedNames}。还需要 ${remain} 张。`;
  panel.classList.add("active");
  panel.innerHTML = `
    <div class="response-copy">
      <strong>${target.role.cn} 需要响应 ${source.role.cn} 的 ${pending.card.name}</strong>
      <span>${extraHint}</span>
    </div>
    <div class="response-actions">
      ${pending.allowed.map((id) => `<button type="button" data-response-card="${id}" ${findCardIndex(target, [id]) === -1 ? "disabled" : ""}>${cardCatalog[id].name}</button>`).join("")}
      <button type="button" data-response-pass="1" data-response-label="不响应" data-countdown-scope="响应">${buttonWithCountdown("不响应", "响应")}</button>
    </div>
  `;
  qsa("[data-response-card]").forEach((button) => {
    button.addEventListener("click", () => respondWithCard(button.dataset.responseCard));
  });
  qs("[data-response-pass]")?.addEventListener("click", passResponse);
}

function renderDiscardPanel() {
  const panel = qs("#discardPanel");
  if (!panel) return;
  const req = state.discardRequest;
  if (!req || req.playerIndex !== localPlayerIndex()) {
    panel.classList.remove("active");
    panel.innerHTML = "";
    return;
  }
  const needed = discardRequestNeeded(req);
  const selected = req.selected?.length || 0;
  panel.classList.add("active");
  panel.innerHTML = `
    <div class="discard-copy">
      <strong>请选择弃置 ${needed} 张牌（已选 ${selected}/${needed}）</strong>
      <span>${escapeHtml(req.reason)} 点击下方手牌${req.includeEquipment ? "或装备" : ""}后点「确认弃置」。</span>
    </div>
  `;
}

function discardRequestNeeded(req = state.discardRequest) {
  if (!req) return 0;
  return Math.min(req.count, discardableItems(state.players[req.playerIndex], req.includeEquipment).length);
}

function handleHandDragStart(event) {
  event.currentTarget.classList.add("dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", event.currentTarget.dataset.card);
  createDragGhost(event.currentTarget, event.clientX, event.clientY);
  event.dataTransfer.setDragImage(qs("#dragGhost"), 54, 69);
  document.addEventListener("dragover", moveDragGhost);
}

function handleHandDragOver(event) {
  event.preventDefault();
  event.currentTarget.classList.add("drop-target");
}

function handleHandDragLeave(event) {
  event.currentTarget.classList.remove("drop-target");
}

function handleHandDrop(event) {
  event.preventDefault();
  const from = Number(event.dataTransfer.getData("text/plain"));
  const to = Number(event.currentTarget.dataset.card);
  qsa(".action-card").forEach((card) => card.classList.remove("drop-target", "dragging"));
  reorderHand(from, to);
}

function handleHandDragEnd() {
  qsa(".action-card").forEach((card) => card.classList.remove("drop-target", "dragging"));
  document.removeEventListener("dragover", moveDragGhost);
  removeDragGhost();
}

function createDragGhost(source, x, y) {
  removeDragGhost();
  const ghost = document.createElement("div");
  ghost.id = "dragGhost";
  ghost.className = "drag-ghost";
  ghost.innerHTML = source.outerHTML;
  document.body.appendChild(ghost);
  positionDragGhost(x, y);
}

function moveDragGhost(event) {
  positionDragGhost(event.clientX, event.clientY);
}

function positionDragGhost(x, y) {
  const ghost = qs("#dragGhost");
  if (!ghost) return;
  ghost.style.left = `${x}px`;
  ghost.style.top = `${y}px`;
}

function removeDragGhost() {
  qs("#dragGhost")?.remove();
}

function reorderHand(from, to) {
  const player = localPlayer();
  if (!player || Number.isNaN(from) || Number.isNaN(to) || from === to) return;
  if (!isAuthoritativeClient()) {
    sendLanAction({ kind: "reorder", from, to });
    showTip("已发送手牌排序。", 1200);
    return;
  }
  const [card] = player.hand.splice(from, 1);
  if (!card) return;
  player.hand.splice(to, 0, card);
  showTip("手牌顺序已调整。", 1400);
  render();
}

function sortUserHand() {
  const player = localPlayer();
  if (!player) return;
  if (!isAuthoritativeClient()) {
    sendLanAction({ kind: "sort" });
    showTip("已发送一键排序。", 1200);
    return;
  }
  sortHandForPlayer(player);
  showTip("已按进攻、响应、治疗、战术、装备排序。");
  render();
}

function sortHandForPlayer(player) {
  const suitOrder = { "♠": 1, "♥": 2, "♣": 3, "♦": 4 };
  player.hand.sort((a, b) => {
    const typeDiff = (cardSortOrder[a.id] || 99) - (cardSortOrder[b.id] || 99);
    if (typeDiff) return typeDiff;
    const suitDiff = (suitOrder[a.suit] || 9) - (suitOrder[b.suit] || 9);
    if (suitDiff) return suitDiff;
    return a.rank - b.rank;
  });
}

function canPlayCard(player, card) {
  return !cardBlockReason(player, card);
}

function cardBlockReason(player, card) {
  if (state.gameOver) return "比赛已经结束。";
  if (state.discardRequest) return "正在弃牌，请先完成弃牌选择。";
  if (state.pendingResponse) {
    if (state.pendingResponse.autoPass) return "上一次响应正在结算。";
    if (state.pendingResponse.playerIndex !== state.players.indexOf(player)) return "现在不是你响应。";
    if (!state.pendingResponse.allowed.includes(card.id)) {
      const allowedNames = state.pendingResponse.allowed.map((id) => cardCatalog[id].name).join(" / ");
      return `这次响应只能用 ${allowedNames}。`;
    }
    return "";
  }
  if (currentPlayer() !== player) return "还没轮到你。";
  if (state.phase !== "play") return "当前不是出牌阶段。";
  if (card.reactive) return `${card.name} 是响应牌，只能在被进攻或被战术指定时使用。`;
  if (card.offensive && player.offenseLocked) return "你被战术犯规，本回合不能使用进攻牌。";
  if (card.offensive && !canUseOffensive(player)) return "本回合已使用过进攻牌。";
  if (card.id === "timeout" && player.hp >= player.maxHp) return "当前体能已满，不能使用暂停回血。";
  if (!hasLegalTarget(player, card)) return targetlessReason(player, card);
  return "";
}

function canUseOffensive(player) {
  if (!state.offensiveUsed) return true;
  return player.role.id === "kobe" && !player.extraOffenseUsed;
}

function selectCard(index) {
  const player = localPlayer();
  if (!player) return;
  const card = player.hand[index];
  if (!card) return;
  if (state.awaitingTarget?.cardIndex === index && state.awaitingTarget.playerIndex === localPlayerIndex()) {
    state.awaitingTarget = null;
    state.selectedCardIndex = null;
    showTip("已取消这张牌，可以改出别的牌。");
    render();
    return;
  }
  const reason = cardBlockReason(player, card);
  if (reason) {
    showTip(reason);
    playSound("deny");
    return;
  }
  unlockAudio();
  if (state.pendingResponse) {
    respondWithCard(card.id, index);
    return;
  }
  // 允许在选目标状态下直接点另一张合法手牌无缝切换。
  state.awaitingTarget = null;
  state.selectedCardIndex = null;
  if (card.target === "none" || card.target === "self") {
    const targetIndex = card.target === "self" ? localPlayerIndex() : null;
    if (!isAuthoritativeClient()) {
      sendLanAction({ kind: "play", cardUid: card.uid, cardIndex: index, targetIndex });
      return;
    }
    playCard(player, card, targetIndex, index);
  } else {
    state.selectedCardIndex = index;
    state.awaitingTarget = { playerIndex: localPlayerIndex(), card, cardIndex: index };
    showTip(`请选择 ${card.name} 的目标（点球场空白或再点此牌取消）。`);
    render();
  }
}

function isTargetable(index) {
  if (!state.awaitingTarget || !state.players[index]?.alive) return false;
  const { playerIndex, card } = state.awaitingTarget;
  if (index === playerIndex && card.target !== "any") return false;
  if (card.target === "enemy") {
    return index !== playerIndex && isInCardRange(state.players[playerIndex], state.players[index], card);
  }
  if (card.target === "any") return true;
  return false;
}

function hasLegalTarget(player, card) {
  if (card.target === "self" || card.target === "none") return true;
  if (card.target === "any") return state.players.some((p) => p.alive);
  if (card.target === "enemy") {
    return state.players.some((p) => p.alive && p !== player && isInCardRange(player, p, card));
  }
  return true;
}

function targetlessReason(player, card) {
  if (card.target !== "enemy") return "当前没有合法目标。";
  const nearest = state.players
    .filter((p) => p.alive && p !== player)
    .map((p) => tableDistance(player, p))
    .sort((a, b) => a - b)[0];
  const range = card.offensive ? attackRange(player, card) : 1 + (player.equipment.shoes ? 1 : 0);
  return `没有目标在距离内：${card.name} 可达距离 ${range}，最近目标距离 ${nearest ?? "-"}。`;
}

function alivePlayers() {
  return state.players.filter((player) => player.alive);
}

function tableDistance(from, to) {
  if (!from || !to || from === to) return 0;
  const alive = alivePlayers();
  const fromPos = alive.indexOf(from);
  const toPos = alive.indexOf(to);
  if (fromPos < 0 || toPos < 0) return 99;
  const diff = Math.abs(fromPos - toPos);
  return Math.min(diff, alive.length - diff);
}

function attackRange(player, card) {
  let range = card.range || 1;
  if (player.equipment.shoes) range += 1;
  if (player.role.id === "curry" && card.id === "three") range += 2;
  if (player.role.id === "yi" && card.id === "three") range += 1;
  if (player.role.id === "guo" && card.id === "breakthrough") range += 1;
  if (player.role.id === "iverson" && card.id === "breakthrough") range += 1;
  if (player.role.id === "tatum" && player.hand.length < player.hp && card.id === "breakthrough") range += 1;
  if (player.screenTurns > 0 && card.offensive) return 99;
  return range;
}

function isInCardRange(player, target, card) {
  if (card.ignoreRange) return true;
  if (!card.offensive && !card.hostile && !["steal", "double", "foul"].includes(card.id)) return true;
  const base = card.offensive ? attackRange(player, card) : 1 + (player.equipment.shoes ? 1 : 0);
  return tableDistance(player, target) <= base;
}

function chooseTarget(targetIndex) {
  if (!isTargetable(targetIndex)) {
    showTip(targetBlockReason(targetIndex));
    playSound("deny");
    return;
  }
  const pending = state.awaitingTarget;
  state.awaitingTarget = null;
  const player = state.players[pending.playerIndex];
  if (!isAuthoritativeClient()) {
    sendLanAction({ kind: "play", cardUid: pending.card.uid, cardIndex: pending.cardIndex, targetIndex });
    showTip("已提交出牌。", 1200);
    render();
    return;
  }
  playCard(player, pending.card, targetIndex, pending.cardIndex);
}

function targetBlockReason(targetIndex) {
  const target = state.players[targetIndex];
  if (!state.awaitingTarget) return "先选择一张需要目标的手牌。";
  if (!target?.alive) return "这个球员已经离场，不能作为目标。";
  const { playerIndex, card } = state.awaitingTarget;
  const player = state.players[playerIndex];
  if (targetIndex === playerIndex && card.target !== "any") return "这张牌不能指定自己。";
  if (card.target === "enemy" && targetIndex === playerIndex) return "进攻和干扰牌需要指定其他球员。";
  if (card.target === "enemy" && !isInCardRange(player, target, card)) {
    const distance = tableDistance(player, target);
    const range = card.offensive ? attackRange(player, card) : 1 + (player.equipment.shoes ? 1 : 0);
    return `距离不够：当前距离 ${distance}，${card.name} 可达 ${range}（可用球鞋或挡拆延伸距离）。`;
  }
  return "这个目标不符合当前牌的使用条件。";
}

function recordBehavior(actor, target, kind) {
  if (!actor || !target || actor === target) return;
  if (actor.identity === "核心") return;
  const targetIsCoreCamp = target.identity === "核心" || (target.revealed && target.identity === "队友") || (target.suspicion || 0) <= -24;
  const targetIsRebelCamp = (target.revealed && (target.identity === "挑战者" || target.identity === "独狼")) || (target.suspicion || 0) >= 24;
  let delta = 0;
  if (kind === "hostile") {
    if (target.identity === "核心") delta = 38;
    else if (targetIsCoreCamp) delta = 22;
    else if (targetIsRebelCamp) delta = -26;
  } else if (kind === "support") {
    if (target.identity === "核心") delta = -42;
    else if (targetIsCoreCamp) delta = -24;
    else if (targetIsRebelCamp) delta = 28;
  }
  if (delta) {
    actor.suspicion = Math.max(-100, Math.min(100, (actor.suspicion || 0) + delta));
  }
}

function playCard(player, card, targetIndex, cardIndex = player.hand.findIndex((c) => c.uid === card.uid)) {
  if (!player?.alive || state.gameOver) return;
  if (cardIndex < 0 || player.hand[cardIndex]?.uid !== card.uid) {
    cardIndex = player.hand.findIndex((item) => item.uid === card.uid);
  }
  if (cardIndex < 0) return;
  state.selectedCardIndex = null;
  state.awaitingTarget = null;
  const [used] = player.hand.splice(cardIndex, 1);
  if (used && !card.equip) state.discard.push(used);
  if (card.offensive) {
    if (state.offensiveUsed) {
      player.extraOffenseUsed = true;
      if (player.role.id === "kobe") triggerSkillBanner(player, "曼巴强投", "额外出手");
    }
    state.offensiveUsed = true;
    if (player.screenTurns > 0) player.screenTurns -= 1;
  }
  const targetPlayer = targetIndex === null || targetIndex === undefined ? null : state.players[targetIndex];
  if (targetPlayer && targetPlayer !== player) {
    if (card.offensive || card.hostile || ["steal", "double", "foul"].includes(card.id)) {
      recordBehavior(player, targetPlayer, "hostile");
    } else if (card.id === "assist" || card.id === "momentum") {
      recordBehavior(player, targetPlayer, "support");
    }
  }
  log(`${player.role.cn} 使用 ${card.name}${targetPlayer ? `，目标 ${targetPlayer.role.cn}` : ""}。`);
  animateBallTo(player, targetIndex);
  animateTrajectory(player, targetIndex, card);
  showPlayedCardStage(player, card, targetPlayer);
  playSound(soundForCard(card));

  if (card.id === "breakthrough" || card.id === "three") resolveAttack(player, state.players[targetIndex], card);
  if (card.id === "timeout") heal(player, 1);
  if (card.id === "penalty") resolvePenalty(player);
  if (card.id === "assist") resolveAssist(player, state.players[targetIndex]);
  if (card.id === "steal") resolveSteal(player, state.players[targetIndex]);
  if (card.id === "fastbreak") resolveFastbreak(player);
  if (card.id === "double") resolveDouble(player, state.players[targetIndex]);
  if (card.id === "screen") resolveScreen(player);
  if (card.id === "foul") resolveFoul(player, state.players[targetIndex]);
  if (card.id === "momentum") resolveMomentum(player, state.players[targetIndex]);
  if (card.equip) equipCard(player, card);

  if (player.role.id === "doncic" && card.tactic && !player.tacticBonusUsed) {
    player.tacticBonusUsed = true;
    drawCards(player, 1);
    triggerSkillBanner(player, "节奏大师", "+1 牌");
    log("东契奇发动节奏大师。");
  }
  if (player.role.id === "nash" && card.id === "assist") {
    drawCards(player, 1);
    triggerSkillBanner(player, "太阳快传", "+1 牌");
    log("纳什发动太阳快传。");
  }
  checkWin();
  render();
  if (!player.ai && !state.gameOver && !state.pendingResponse && !state.discardRequest && currentPlayer() === player && state.phase === "play") {
    if (isLocalPlayer(player)) maybeAutoEndUserTurn();
    else maybeAutoEndHumanTurn(player);
  }
}

function handleAttackDefended(attacker, target, card, usedCards = []) {
  target.blocks = (target.blocks || 0) + 1;
  attacker.hotStreak = 0;
  if (attacker.role.id === "curry" && card.id === "three") {
    drawCards(attacker, 1);
    triggerSkillBanner(attacker, "无球引力", "+1 牌");
    log("库里发动无球引力，摸 1 张牌。");
  }
  if (attacker.role.id === "shai" && target.alive) {
    triggerSkillBanner(attacker, "丝滑变向", "令目标弃牌");
    log("亚历山大发动丝滑变向。");
    discardFrom(target, 1, "亚历山大丝滑变向：请选择弃置 1 张牌。");
  }
  if (attacker.role.id === "wang" && card.id === "three" && target.alive) {
    triggerSkillBanner(attacker, "内外摇摆", "令目标弃牌");
    log("王治郅发动内外摇摆。");
    discardFrom(target, 1, "王治郅内外摇摆：请选择弃置 1 张牌。");
  }
  if (target.role.id === "yao" && !target.yaoBlockDrawn && usedCards.includes("block")) {
    target.yaoBlockDrawn = true;
    drawCards(target, 1);
    triggerSkillBanner(target, "长城护框", "+1 牌");
    log("姚明发动长城护框，摸 1 张牌。");
  }
}

function resolveAttack(attacker, target, card) {
  if (!target?.alive) return;
  if (!isInCardRange(attacker, target, card)) {
    log(`${target.role.cn} 不在 ${card.name} 距离内，进攻无效。`);
    return;
  }
  const autoGuard = target.role.id === "wemby" && !target.autoGuardUsed;
  if (autoGuard) {
    target.autoGuardUsed = true;
    log(`${target.role.cn} 发动遮天蔽日，自动防守。`);
    triggerSkillBanner(target, "遮天蔽日", "自动封盖");
    spawnFloatText(target, "自动防守!", "block");
    playSound("block");
    handleAttackDefended(attacker, target, card, []);
    return;
  }
  const { need, blockCountsAsFull } = attackResponseProfile(attacker, target, card);
  startResponse({
    type: "attack",
    sourceIndex: state.players.indexOf(attacker),
    playerIndex: state.players.indexOf(target),
    card,
    allowed: ["defense", "block"],
    need,
    blockCountsAsFull,
    onSuccess: (usedCards = []) => {
      log(`${target.role.cn} 完成防守，化解 ${card.name}。`);
      spawnFloatText(target, usedCards.includes("block") ? "盖帽封杀!" : "防守成功", "block");
      playSound("block");
      handleAttackDefended(attacker, target, card, usedCards);
    },
    onFail: () => completeAttack(attacker, target, card),
  });
}

function attackResponseProfile(attacker, target, card) {
  if (card.id !== "breakthrough") return { need: 1, blockCountsAsFull: false };
  const dist = tableDistance(attacker, target);
  if (attacker.role.id === "shaq" && dist === 1) {
    return { need: 2, blockCountsAsFull: false };
  }
  if (attacker.role.id === "iverson" && dist === 1) {
    return { need: 2, blockCountsAsFull: true };
  }
  return { need: 1, blockCountsAsFull: false };
}

function completeAttack(attacker, target, card) {
  const dealt = damage(attacker, target, 1, card.id === "three" ? "三分命中" : "突破上篮");
  if (dealt <= 0) {
    attacker.hotStreak = 0;
    return;
  }
  attacker.hotStreak = (attacker.hotStreak || 0) + 1;
  if (attacker.role.id === "edwards" && card.fromFastbreak && !attacker.fastbreakBonusUsed) {
    attacker.fastbreakBonusUsed = true;
    drawCards(attacker, 1);
    triggerSkillBanner(attacker, "起飞隔扣", "+1 牌");
    log("爱德华兹发动起飞隔扣，摸 1 张牌。");
  }
  if (attacker.role.id === "lebron" && card.id === "breakthrough") {
    drawCards(attacker, 1);
    triggerSkillBanner(attacker, "王者推进", "+1 牌");
    log("勒布朗发动王者推进。");
  }
  if (attacker.role.id === "jordan" && attacker.hp === 1) {
    drawCards(attacker, 1);
    triggerSkillBanner(attacker, "最后一投", "+1 牌");
    log("乔丹发动最后一投。");
  }
  if (!target.alive) return;
  if (attacker.role.id === "giannis" && card.id === "breakthrough") {
    triggerSkillBanner(attacker, "禁区碾压", "令目标弃牌");
    log("字母哥发动禁区碾压。");
    discardFrom(target, 1, "字母哥禁区碾压：请选择弃置 1 张牌。");
  }
}

function resolveAssist(player, target) {
  if (!target?.alive) return;
  drawCards(target, player.role.id === "jokic" ? 3 : 2);
  if (player.role.id === "jokic") {
    triggerSkillBanner(player, "中轴策应", "额外 +1");
    log("约基奇发动中轴策应。");
  }
}

function resolveSteal(player, target) {
  if (!target?.alive) return;
  startHostileTactic(player, target, cardCatalog.steal, () => {
    discardFrom(target, 1, `${player.role.cn} 抢断：请选择弃置 1 张牌。`, (discarded) => {
      if (!discarded) log(`${target.role.cn} 没有可抢断的牌。`);
      else spawnFloatText(target, "被抢断 -1", "debuff");
      playSound("whistle");
      render();
    });
  });
}

function pickFastbreakTargets(player) {
  const others = state.players.filter((p) => p.alive && p !== player);
  if (!others.length) return [];
  if (player.ai) {
    return [...others]
      .sort((a, b) => scoreAiTarget(player, b, cardCatalog.breakthrough) - scoreAiTarget(player, a, cardCatalog.breakthrough))
      .slice(0, 2);
  }
  const idx = state.players.indexOf(player);
  const clockwise = [];
  for (let step = 1; step < state.players.length; step += 1) {
    const candidate = state.players[(idx + step) % state.players.length];
    if (candidate?.alive) clockwise.push(candidate);
  }
  if (player.identity === "队友" && clockwise.length > 2) {
    const nonCore = clockwise.filter((p) => p.identity !== "核心");
    if (nonCore.length >= 2) return nonCore.slice(0, 2);
  }
  return clockwise.slice(0, 2);
}

function resolveFastbreak(player) {
  player.fastbreakBonusUsed = false;
  const targets = pickFastbreakTargets(player);
  const step = (index) => {
    if (index >= targets.length || state.gameOver || !player.alive) return;
    if (currentPlayer() !== player || state.phase !== "play") return;
    const target = targets[index];
    if (target?.alive) {
      log(`快攻冲向 ${target.role.cn}。`);
      animateBallTo(player, state.players.indexOf(target));
      animateTrajectory(player, state.players.indexOf(target), cardCatalog.fastbreak);
      recordBehavior(player, target, "hostile");
      resolveAttack(player, target, {
        id: "breakthrough",
        ...cardCatalog.breakthrough,
        name: "快攻突破",
        ignoreRange: true,
        fromFastbreak: true,
      });
      render();
    }
    const cont = () => step(index + 1);
    if (state.pendingResponse || state.discardRequest) enqueueChain(cont);
    else cont();
  };
  step(0);
}

function resolveDouble(player, target) {
  startHostileTactic(player, target, cardCatalog.double, () => {
    discardFrom(target, 2, `${player.role.cn} 包夹：请选择弃置 2 张牌。`, (discarded) => {
      if (discarded < 2) damage(player, target, 1, "包夹失误");
      render();
    });
  });
}

function resolvePenalty(player) {
  const judged = judge("罚球");
  if (judged.colorName === "red") {
    heal(player, 1);
    if (player.role.id === "yi") {
      drawCards(player, 1);
      triggerSkillBanner(player, "空间四号位", "+1 牌");
      log("易建联发动空间四号位，额外摸 1 张。");
    }
  } else {
    drawCards(player, 1);
  }
}

function resolveScreen(player) {
  player.screenTurns = 1;
  spawnFloatText(player, "🎯 挡拆无限距", "buff");
  log(`${player.role.cn} 完成挡拆，本回合下一次进攻距离无限。`);
}

function resolveFoul(player, target) {
  startHostileTactic(player, target, cardCatalog.foul, () => {
    target.offenseLocked = true;
    spawnFloatText(target, "🔒 下回合禁攻", "debuff");
    log(`${target.role.cn} 被战术犯规，下个回合不能使用进攻牌。`);
    playSound("whistle");
  });
}

function resolveMomentum(player, target) {
  drawCards(player, 1);
  if (target && target !== player) drawCards(target, 1);
  log(`${player.role.cn} 发动更衣室鼓舞。`);
}

function startHostileTactic(player, target, card, onResolve) {
  if (!target?.alive) return;
  if (!isInCardRange(player, target, card)) {
    log(`${target.role.cn} 不在 ${card.name} 距离内，战术无效。`);
    return;
  }
  startResponse({
    type: "tactic",
    sourceIndex: state.players.indexOf(player),
    playerIndex: state.players.indexOf(target),
    card,
    allowed: ["block", "challenge"],
    need: 1,
    blockCountsAsFull: false,
    onSuccess: (usedCards = []) => {
      target.blocks = (target.blocks || 0) + 1;
      log(`${target.role.cn} 抵消了 ${card.name}。`);
      spawnFloatText(target, usedCards.includes("challenge") ? "教练挑战成功!" : "盖帽抵消!", "block");
      playSound("block");
      if (target.role.id === "yao" && !target.yaoBlockDrawn && usedCards.includes("block")) {
        target.yaoBlockDrawn = true;
        drawCards(target, 1);
        triggerSkillBanner(target, "长城护框", "+1 牌");
        log("姚明发动长城护框，摸 1 张牌。");
      }
    },
    onFail: onResolve,
  });
}

function equipCard(player, card) {
  if (player.equipment[card.equip]) state.discard.push(player.equipment[card.equip]);
  player.equipment[card.equip] = card;
  spawnFloatText(player, `${equipIcons[card.equip] || ""} 装备${card.name}`, "buff");
  log(`${player.role.cn} 装备了 ${card.name}。`);
}

function judge(reason) {
  const card = drawOne();
  if (!card) return { colorName: "black", suit: "♠", rank: 1, name: "空牌" };
  state.discard.push(card);
  log(`${reason} 判定：${card.name} ${card.suit}${formatRank(card.rank)}，${card.colorName === "red" ? "红色" : "黑色"}。`);
  showJudgeStage(reason, card);
  playSound(card.colorName === "red" ? "swish" : "whistle");
  return card;
}

function canCompleteResponse(player, config) {
  if (!player) return false;
  if (config.blockCountsAsFull && findCardIndex(player, ["block"]) !== -1) return true;
  return countCards(player, config.allowed) >= config.need;
}

function startResponse(config) {
  if (state.pendingResponse || state.discardRequest) {
    window.setTimeout(() => startResponse(config), 300);
    return;
  }
  const target = state.players[config.playerIndex];
  if (!target?.alive) return config.onFail?.();
  const canRespond = canCompleteResponse(target, config);
  if (target.ai) {
    if (canRespond) {
      const usedCards = [];
      if (config.blockCountsAsFull && findCardIndex(target, ["block"]) !== -1) {
        const idx = findCardIndex(target, ["block"]);
        const card = discardCard(target, idx);
        usedCards.push(card.id);
        log(`${target.role.cn} 响应 ${card.name}。`);
      } else {
        for (let i = 0; i < config.need; i += 1) {
          const index = findCardIndex(target, config.allowed);
          if (index === -1) return config.onFail?.();
          const card = discardCard(target, index);
          usedCards.push(card.id);
          log(`${target.role.cn} 响应 ${card.name}。`);
        }
      }
      return config.onSuccess?.(usedCards);
    }
    return config.onFail?.();
  }
  if (!canRespond) {
    const allowedNames = config.allowed.map((id) => cardCatalog[id].name).join(" / ");
    const lackText = config.need > 1 ? `需要 ${config.need} 张响应牌，手上不足，快速跳过。` : `手上没有 ${allowedNames}，快速跳过响应。`;
    showTip(lackText);
    clearAutoEnd();
    // 先占住响应位，避免 AI 在结算完成前继续出牌，并和稍后的强制结束回合叠在一起。
    state.pendingResponse = { ...config, used: 0, usedCards: [], autoPass: true };
    render();
    autoEndTimer = window.setTimeout(() => {
      const pending = state.pendingResponse;
      if (!pending?.autoPass || pending.playerIndex !== config.playerIndex) return;
      state.pendingResponse = null;
      config.onFail?.();
      checkWin();
      render();
      flushChain();
    }, 650);
    return;
  }
  state.pendingResponse = { ...config, used: 0, usedCards: [] };
  render();
  startCountdown(12, "响应", () => {
    showTip("响应时间到，自动放弃响应。");
    passResponseForPlayer(config.playerIndex);
  });
}

function respondWithCard(cardId, explicitIndex = null) {
  const pending = state.pendingResponse;
  if (!pending || pending.autoPass || pending.playerIndex !== localPlayerIndex() || !pending.allowed.includes(cardId)) return;
  if (!isAuthoritativeClient()) {
    sendLanAction({ kind: "response", cardId, explicitIndex });
    showTip("已提交响应。", 1200);
    return;
  }
  respondWithCardForPlayer(pending.playerIndex, cardId, explicitIndex);
}

function respondWithCardForPlayer(playerIndex, cardId, explicitIndex = null) {
  const pending = state.pendingResponse;
  if (!pending || pending.autoPass || pending.playerIndex !== playerIndex || !pending.allowed.includes(cardId)) return;
  const player = state.players[pending.playerIndex];
  const requestedIndex = explicitIndex === null || explicitIndex === undefined ? -1 : Number(explicitIndex);
  const index = player.hand[requestedIndex]?.id === cardId ? requestedIndex : findCardIndex(player, [cardId]);
  if (index === -1) {
    log(`你没有可用的 ${cardCatalog[cardId].name}。`);
    showTip(`你没有 ${cardCatalog[cardId].name}，可以换另一张响应牌或点不响应。`);
    return;
  }
  clearAutoEnd();
  const card = discardCard(player, index);
  pending.usedCards = [...(pending.usedCards || []), card.id];
  if (pending.blockCountsAsFull && card.id === "block") {
    pending.used = pending.need;
  } else {
    pending.used += 1;
  }
  log(`${player.role.cn} 响应 ${card.name}。`);
  if (pending.used >= pending.need) {
    clearCountdown();
    const onSuccess = pending.onSuccess;
    const usedCards = pending.usedCards;
    state.pendingResponse = null;
    onSuccess?.(usedCards);
    checkWin();
    render();
    flushChain();
    return;
  } else if (findCardIndex(player, pending.allowed) === -1) {
    showTip(`${player.role.cn} 没有剩余响应牌，自动不响应。`);
    window.setTimeout(() => passResponseForPlayer(playerIndex), 320);
  }
  render();
}

function passResponse() {
  const pending = state.pendingResponse;
  if (!pending || pending.playerIndex !== localPlayerIndex()) return;
  if (!isAuthoritativeClient()) {
    sendLanAction({ kind: "pass-response" });
    showTip("已选择不响应。", 1200);
    return;
  }
  passResponseForPlayer(pending.playerIndex);
}

function passResponseForPlayer(playerIndex) {
  const pending = state.pendingResponse;
  if (!pending || pending.playerIndex !== playerIndex || pending.autoPass) return;
  clearCountdown();
  clearAutoEnd();
  const onFail = pending.onFail;
  state.pendingResponse = null;
  log(`${state.players[pending.playerIndex].role.cn} 放弃响应。`);
  onFail?.();
  checkWin();
  render();
  flushChain();
}

function heal(player, amount) {
  const before = player.hp;
  player.hp = Math.min(player.maxHp, player.hp + amount);
  if (player.hp > before) {
    const gain = player.hp - before;
    log(`${player.role.cn} 回复 ${gain} 点体能。`);
    spawnFloatText(player, `+${gain} 体能`, "heal");
    playSound("swish");
  }
}

function damage(source, target, amount, reason) {
  if (!target?.alive) return 0;
  let finalAmount = amount;
  if (!state.suddenDeath && target.equipment.sleeve && !target.sleeveUsed && finalAmount > 0) {
    target.sleeveUsed = true;
    finalAmount = Math.max(0, finalAmount - 1);
    log(`${target.role.cn} 的护臂吸收了伤害。`);
    spawnFloatText(target, "🛡️ 护臂减伤", "block");
    playSound("sleeve");
  }
  if (!state.suddenDeath && target.role.id === "duncan" && !target.fundamentalsUsed && finalAmount > 0) {
    target.fundamentalsUsed = true;
    finalAmount = Math.max(0, finalAmount - 1);
    triggerSkillBanner(target, "基本功", "伤害 -1");
    log("邓肯发动基本功，减少 1 点伤害。");
  }
  if (finalAmount <= 0) return 0;
  target.hp -= finalAmount;
  log(`${reason}！${target.role.cn} 失去 ${finalAmount} 点体能。`);
  const secondKobeShot = source?.role?.id === "kobe" && source.extraOffenseUsed && (reason === "突破上篮" || reason === "三分命中");
  const pts = reason.includes("三分") ? 3 : 2;
  if (!secondKobeShot) addScore(source, pts);
  flashSeat(target);
  spawnFloatText(target, `-${finalAmount} 体能`, "damage");
  playSound(reason.includes("三分") ? "swish" : "hit");
  if (target.role.id === "brunson" && target.hp === 1 && !target.lowHpTriggered) {
    target.lowHpTriggered = true;
    drawCards(target, 2);
    triggerSkillBanner(target, "低位控卫", "+2 牌");
    log("布伦森发动低位控卫。");
  }
  if (target.hp <= 0) attemptRescue(source, target);
  return finalAmount;
}

function sameCamp(a, b) {
  if (!a || !b || a === b) return false;
  const allies = a.identity === "核心" || a.identity === "队友";
  const otherAllies = b.identity === "核心" || b.identity === "队友";
  if (allies && otherAllies) return true;
  return a.identity === "挑战者" && b.identity === "挑战者";
}

function attemptRescue(source, target) {
  if (state.suddenDeath) {
    eliminate(source, target);
    return;
  }
  if (target.equipment.ring) {
    state.discard.push(target.equipment.ring);
    delete target.equipment.ring;
    target.hp = 1;
    log(`${target.role.cn} 的冠军戒指生效，自动回到 1 点体能。`);
    spawnFloatText(target, "💍 戒指救命!", "heal");
    playSound("ring");
    return;
  }
  const selfTimeout = findCardIndex(target, ["timeout"]);
  if (selfTimeout !== -1) {
    discardCard(target, selfTimeout);
    target.hp = 1;
    log(`${target.role.cn} 用暂停自救，回到 1 点体能。`);
    spawnFloatText(target, "⏱️ 暂停自救", "heal");
    playSound("whistle");
    return;
  }
  // 只允许同阵营自动交暂停。原先会按座位抢走第一张暂停，对手甚至你自己的保命牌都会被拿去救别人。
  const savior = state.players.find((player) => player.alive && sameCamp(player, target) && findCardIndex(player, ["timeout"]) !== -1);
  if (savior) {
    discardCard(savior, findCardIndex(savior, ["timeout"]));
    target.hp = 1;
    recordBehavior(savior, target, "support");
    log(`${savior.role.cn} 请求暂停，救回 ${target.role.cn}。`);
    spawnFloatText(target, `⏱️ ${savior.role.cn} 救场`, "heal");
    if (isLocalPlayer(savior)) showTip(`你的暂停已用于救回 ${target.role.cn}。`);
    playSound("whistle");
    return;
  }
  eliminate(source, target);
}

function eliminate(source, target) {
  target.alive = false;
  target.revealed = true;
  target.hp = 0;
  if (source && source !== target) source.eliminations = (source.eliminations || 0) + 1;
  target.hand.splice(0).forEach((card) => state.discard.push(card));
  discardAllEquipment(target);
  spawnFloatText(target, `离场 · ${target.identity}`, "ko");
  log(`${target.role.cn} 离场，身份是 ${target.identity}。`);
  playSound("death");
  if (target.identity === "挑战者" && source?.alive) {
    drawCards(source, 3);
    log(`${source.role.cn} 淘汰挑战者，摸 3 张。`);
  }
  if (source?.identity === "核心" && target.identity === "队友") {
    source.hand.splice(0).forEach((card) => state.discard.push(card));
    discardAllEquipment(source);
    log("核心误伤队友，清空手牌和装备。");
  }
  checkWin();
}

function discardAllEquipment(player) {
  Object.keys(player.equipment).forEach((key) => {
    const card = player.equipment[key];
    if (card) state.discard.push(card);
    delete player.equipment[key];
  });
}

function checkWin() {
  const core = state.players.find((p) => p.identity === "核心");
  const alive = state.players.filter((p) => p.alive);
  if (!core) return null;
  if (!core.alive && alive.length === 1 && alive[0].identity === "独狼") {
    return finishGame("独狼获胜，完成最后单挑。");
  }
  if (!core.alive) return finishGame("挑战者阵营获胜，球队核心离场。");
  const enemies = alive.filter((p) => p.identity === "挑战者" || p.identity === "独狼");
  if (!enemies.length) return finishGame("核心阵营获胜，清除了所有威胁。");
  const lone = alive.find((p) => p.identity === "独狼");
  if (alive.length === 1 && lone) return finishGame("独狼获胜，完成最后单挑。");
  return null;
}

function finishGame(message) {
  if (state.gameOver) return;
  state.gameOver = true;
  state.phase = "gameover";
  state.finishMessage = message;
  state.tipoffText = "";
  state.pendingResponse = null;
  state.discardRequest = null;
  chainQueue = [];
  aiTurnContext = null;
  turnSerial += 1;
  clearCountdown();
  clearAutoEnd();
  log(`终场：${message}`);
  stopMusic();
  playSound("buzzer");
  window.setTimeout(() => playSound("applause"), 180);
  render();
}

function addScore(player, points) {
  if (!player || !points) return;
  player.points = (player.points || 0) + points;
  if (player.identity === "核心" || player.identity === "队友") state.homeScore += points;
  else state.awayScore += points;
}

function discardCard(player, index) {
  if (index < 0) return null;
  const [card] = player.hand.splice(index, 1);
  if (card) state.discard.push(card);
  return card;
}

function discardEquipment(player, key) {
  const card = player.equipment[key];
  if (!card) return null;
  delete player.equipment[key];
  state.discard.push(card);
  return card;
}

function discardableItems(player, includeEquipment = false) {
  if (!player) return [];
  const hand = player.hand.map((card) => ({
    key: `hand:${card.uid}`,
    label: `${card.name} ${card.suit}${card.rank}`,
    type: "hand",
    uid: card.uid,
  }));
  if (!includeEquipment && !player.ai) return hand;
  const equipment = Object.entries(player.equipment).map(([slot, card]) => ({
    key: `equip:${slot}`,
    label: `装备 · ${card.name}`,
    type: "equip",
    slot,
  }));
  return [...hand, ...equipment];
}

function discardFrom(player, count, reason, onDone = null) {
  if (!player?.alive) {
    onDone?.(0);
    return 0;
  }
  if (!discardableItems(player, true).length) {
    onDone?.(0);
    return 0;
  }
  if (!player.ai) {
    startDiscardRequest({
      player,
      count,
      reason,
      onDone,
      resumeAi: Boolean(currentPlayer()?.ai),
      includeEquipment: true,
    });
    return null;
  }
  let discarded = 0;
  for (let i = 0; i < count; i += 1) {
    if (discardRandom(player)) discarded += 1;
  }
  onDone?.(discarded);
  return discarded;
}

function startDiscardRequest({ player, count, reason, onDone, resumeAi = false, includeEquipment = false }) {
  clearCountdown();
  clearAutoEnd();
  const playerIndex = state.players.indexOf(player);
  const available = discardableItems(player, includeEquipment).length;
  if (playerIndex < 0 || !available) {
    onDone?.(0);
    return;
  }
  const needed = Math.min(count, available);
  state.discardRequest = {
    playerIndex,
    count: needed,
    reason: count > available ? `${reason} 当前只有 ${available} 张可弃，弃完即可。` : reason,
    selected: [],
    onDone,
    resumeAi,
    includeEquipment,
  };
  state.awaitingTarget = null;
  state.selectedCardIndex = null;
  showTip(reason, 4200);
  render();
  if (!player.ai && isAuthoritativeClient()) {
    startCountdown(15, "弃牌", () => {
      showTip("弃牌时间到，自动弃置最右侧手牌。");
      autoDiscardRequest();
    });
  }
}

function toggleDiscardChoice(key) {
  const req = state.discardRequest;
  if (!req || req.playerIndex !== localPlayerIndex()) return;
  const selected = req.selected || [];
  const needed = discardRequestNeeded(req);
  if (selected.includes(key)) {
    req.selected = selected.filter((item) => item !== key);
  } else if (selected.length < needed) {
    req.selected = [...selected, key];
  } else {
    showTip(`最多选择 ${needed} 张。`);
  }
  if (!isAuthoritativeClient()) sendLanAction({ kind: "discard-selection", selected: req.selected });
  render();
}

function autoDiscardRequest() {
  const req = state.discardRequest;
  if (!req) return;
  const player = state.players[req.playerIndex];
  const choices = discardableItems(player, req.includeEquipment);
  const needed = discardRequestNeeded(req);
  const handKeys = player.hand.slice(Math.max(0, player.hand.length - needed)).map((card) => `hand:${card.uid}`);
  const fallbackKeys = choices.map((item) => item.key).filter((key) => !handKeys.includes(key));
  req.selected = [...handKeys, ...fallbackKeys].slice(0, needed);
  confirmDiscardRequest(true);
}

function confirmDiscardRequest(force = false) {
  const req = state.discardRequest;
  if (!req || (!force && req.playerIndex !== localPlayerIndex())) return;
  if (!isAuthoritativeClient()) {
    sendLanAction({ kind: "discard-confirm", selected: req.selected || [] });
    showTip("已确认弃牌，等待房主同步。", 1400);
    return;
  }
  const player = state.players[req.playerIndex];
  const needed = discardRequestNeeded(req);
  if ((req.selected || []).length < needed) {
    showTip(`还需要选择 ${needed - (req.selected || []).length} 张。`);
    return;
  }
  clearCountdown();
  clearAutoEnd();
  let discarded = 0;
  req.selected.slice(0, needed).forEach((key) => {
    const [kind, id] = key.split(":");
    let card = null;
    if (kind === "hand") {
      const index = player.hand.findIndex((item) => item.uid === id);
      card = discardCard(player, index);
    } else {
      card = discardEquipment(player, id);
    }
    if (card) {
      discarded += 1;
      log(`${player.role.cn} 弃置 ${card.name}。`);
    }
  });
  const onDone = req.onDone;
  const resumeAi = req.resumeAi;
  state.discardRequest = null;
  onDone?.(discarded);
  render();
  if (!state.gameOver && !state.pendingResponse && !state.discardRequest && (resumeAi || chainQueue.length)) flushChain();
}

function discardRandom(player) {
  const handIndex = player.hand.length ? Math.floor(Math.random() * player.hand.length) : -1;
  if (handIndex >= 0) {
    const card = discardCard(player, handIndex);
    log(`${player.role.cn} 弃置 ${card.name}。`);
    return true;
  }
  const equipKeys = Object.keys(player.equipment);
  if (equipKeys.length) {
    const key = equipKeys[Math.floor(Math.random() * equipKeys.length)];
    const card = player.equipment[key];
    delete player.equipment[key];
    state.discard.push(card);
    log(`${player.role.cn} 失去装备 ${card.name}。`);
    return true;
  }
  return false;
}

function findCardIndex(player, ids) {
  return player.hand.findIndex((card) => ids.includes(card.id));
}

function countCards(player, ids) {
  return player.hand.filter((card) => ids.includes(card.id)).length;
}

function aiTurn(player) {
  if (state.gameOver || currentPlayer() !== player) return;
  clearAiAction();
  const profile = aiLevelProfile();
  const maxActions = profile.maxActions + (Math.random() < 0.35 ? 1 : 0);
  if (state.aiSpeed === "broadcast") {
    log(`${player.role.cn} 观察局势：${aiPlanSummary(player)}。`);
  }
  aiTurnContext = { serial: turnSerial, player, actionCount: 0, maxActions };
  runAiAction(player, 0, maxActions);
}

function runAiAction(player, actionCount, maxActions) {
  if (state.gameOver || currentPlayer() !== player || state.phase !== "play") return;
  if (state.pendingResponse || state.discardRequest) return;
  if (actionCount >= maxActions) {
    aiTurnContext = null;
    return scheduleAiEndTurn();
  }
  const action = chooseAiAction(player, actionCount);
  if (!action) {
    aiTurnContext = null;
    return scheduleAiEndTurn();
  }
  if (state.aiSpeed === "broadcast") {
    log(`${player.role.cn} 决策：${action.reason}`);
  }
  aiTurnContext = { serial: turnSerial, player, actionCount: actionCount + 1, maxActions };
  playCard(player, action.card, action.targetIndex, action.index);
  if (state.gameOver || state.pendingResponse || state.discardRequest) return;
  aiActionTimer = window.setTimeout(() => runAiAction(player, actionCount + 1, maxActions), aiSpeedProfile().actionDelay);
}

function scheduleAiEndTurn() {
  clearAiAction();
  const serial = turnSerial;
  aiActionTimer = window.setTimeout(() => {
    if (serial !== turnSerial || chainQueue.length) return;
    if (!state.gameOver && !state.pendingResponse && !state.discardRequest && currentPlayer()?.ai && state.phase === "play") nextTurn();
  }, aiSpeedProfile().nextTurnDelay);
}

function enqueueChain(fn) {
  chainQueue.push(fn);
}

function flushChain() {
  if (state.gameOver || state.pendingResponse || state.discardRequest) return;
  while (chainQueue.length && !state.gameOver && !state.pendingResponse && !state.discardRequest) {
    const next = chainQueue.shift();
    next();
  }
  if (state.gameOver || state.pendingResponse || state.discardRequest || chainQueue.length) return;
  if (state.phase !== "play" || !currentPlayer()?.ai) return;
  const serial = turnSerial;
  const ctx = aiTurnContext;
  if (ctx && ctx.serial === serial && ctx.player === currentPlayer() && ctx.actionCount < ctx.maxActions) {
    aiActionTimer = window.setTimeout(() => {
      if (serial !== turnSerial || chainQueue.length) return;
      if (state.gameOver || state.pendingResponse || state.discardRequest) return;
      if (state.phase === "play" && currentPlayer() === ctx.player) {
        runAiAction(ctx.player, ctx.actionCount, ctx.maxActions);
      }
    }, aiSpeedProfile().responseDelay);
    return;
  }
  window.setTimeout(() => {
    if (serial !== turnSerial || chainQueue.length) return;
    if (state.gameOver || state.pendingResponse || state.discardRequest) return;
    if (state.phase === "play" && currentPlayer()?.ai) nextTurn();
  }, aiSpeedProfile().responseDelay);
}

function aiSpeedProfile() {
  return aiSpeedProfiles[state.aiSpeed] || aiSpeedProfiles.broadcast;
}

function aiLevelProfile() {
  return aiLevelProfiles[state.aiLevel] || aiLevelProfiles.pro;
}

function aiPlanSummary(player) {
  if (state.aiLevel === "rookie") return "优先能出就出，偶尔治疗和装备";
  if (player.identity === "队友") return "保护核心，干扰挑战者和独狼";
  if (player.identity === "挑战者") return "压低核心体能，寻找击杀窗口";
  if (player.identity === "独狼") return "保持残局空间，削弱所有强势角色";
  return "维持核心生存，集火已暴露威胁";
}

function chooseAiAction(player, actionCount) {
  const actions = aiCandidateActions(player, actionCount);
  if (!actions.length) return null;
  const profile = aiLevelProfile();
  const scored = actions.map((action) => ({
    ...action,
    score: scoreAiAction(player, action) + Math.random() * profile.randomness,
  })).sort((a, b) => b.score - a.score);
  if (state.aiLevel === "rookie" && Math.random() < 0.34) {
    return actions[Math.floor(Math.random() * actions.length)];
  }
  return scored[0];
}

function aiCandidateActions(player, actionCount) {
  const selfIndex = state.players.indexOf(player);
  const actions = [];
  player.hand.forEach((card, index) => {
    if (card.reactive) return;
    if (cardBlockReason(player, card)) return;
    if (card.target === "self" || card.target === "none") {
      actions.push({ card, index, targetIndex: card.target === "self" ? selfIndex : null, reason: aiActionReason(player, card) });
      return;
    }
    aiTargetsForCard(player, card).forEach((targetIndex) => {
      actions.push({ card, index, targetIndex, reason: aiActionReason(player, card, state.players[targetIndex]) });
    });
  });
  return actions.filter((action) => {
    if (action.card.id === "timeout") return player.hp < player.maxHp;
    if (action.card.id === "penalty") return player.hp < player.maxHp || state.aiLevel !== "rookie";
    if (action.card.equip) return !player.equipment[action.card.equip];
    if (action.card.id === "screen") return actionCount === 0 && player.hand.some((card) => card.offensive);
    return true;
  });
}

function aiTargetsForCard(player, card) {
  const selfIndex = state.players.indexOf(player);
  if (card.target === "any") {
    return state.players
      .map((target, index) => ({ target, index }))
      .filter(({ target }) => target.alive)
      .map(({ index }) => index);
  }
  if (card.target !== "enemy") return [];
  return state.players
    .map((target, index) => ({ target, index }))
    .filter(({ target, index }) => target.alive && index !== selfIndex && isInCardRange(player, target, card))
    .map(({ index }) => index);
}

function hasAiTarget(player, card) {
  if (card.target === "self" || card.target === "none") return true;
  if (card.target === "any") return state.players.some((p) => p.alive);
  if (card.target === "enemy") {
    return state.players.some((p) => p.alive && p !== player && isInCardRange(player, p, card));
  }
  return false;
}

function chooseAiTarget(player, card) {
  const targets = aiTargetsForCard(player, card);
  if (!targets.length) return state.players.indexOf(player);
  return targets
    .map((targetIndex) => ({ targetIndex, score: scoreAiTarget(player, state.players[targetIndex], card) }))
    .sort((a, b) => b.score - a.score)[0].targetIndex;
}

function scoreAiAction(player, action) {
  const { card, targetIndex } = action;
  const target = targetIndex === null || targetIndex === undefined ? null : state.players[targetIndex];
  let score = 0;
  if (card.id === "timeout") score += player.hp <= 1 ? 132 : 76 - player.hp * 8;
  if (card.id === "penalty") score += player.hp < player.maxHp ? 68 : 28;
  // 先穿装备、开挡拆，再发动进攻，连招更符合真实打牌逻辑。
  if (card.equip) score += ({ ring: 92, sleeve: 82, shoes: 74, board: 62 })[card.equip] || 50;
  if (card.id === "screen") score += 48 + (player.hand.some((item) => item.id === "breakthrough" || item.id === "three") ? 46 : -20);
  if (card.id === "assist") score += 38 + (target ? scoreSupportTarget(player, target) : 0);
  if (card.id === "momentum") score += 36 + (target ? scoreSupportTarget(player, target) * 0.72 : 0);
  if (card.id === "breakthrough") score += 54 + scoreAiTarget(player, target, card);
  if (card.id === "three") score += 52 + scoreAiTarget(player, target, card) + (player.role.id === "curry" || player.role.id === "yi" ? 14 : 0);
  if (card.id === "steal") score += 46 + scoreAiTarget(player, target, card) + ((target?.hand.length || 0) + Object.keys(target?.equipment || {}).length) * 5;
  if (card.id === "double") score += 60 + scoreAiTarget(player, target, card) + aiLevelProfile().tacticWeight * 12;
  if (card.id === "foul") score += 44 + scoreAiTarget(player, target, card) + (target?.offenseLocked ? -80 : 18);
  if (card.id === "fastbreak") score += 60 + Math.min(2, alivePlayers().length - 1) * 12;
  if (player.role.id === "doncic" && card.tactic && !player.tacticBonusUsed) score += 14;
  if (player.role.id === "nash" && card.id === "assist") score += 16;
  if (state.aiLevel === "rookie" && card.tactic) score -= 10;
  return score;
}

function scoreAiTarget(player, target, card) {
  if (!target) return 0;
  const profile = aiLevelProfile();
  const identity = aiIdentityScore(player, target) * profile.identityWeight;
  const weak = Math.max(0, target.maxHp - target.hp) * 10 + (target.hp <= 1 ? 34 : 0);
  const handPressure = Math.max(0, 5 - target.hand.length) * 3;
  const threat = (target.hand.length + Object.keys(target.equipment).length) * 2;
  const lethal = card?.offensive && target.hp <= 1 ? 58 : 0;
  return identity + weak + handPressure + threat + lethal;
}

function scoreSupportTarget(player, target) {
  if (!target) return 0;
  const relation = aiRelation(player, target);
  if (state.aiLevel === "rookie") return target === player ? 16 : Math.random() * 12;
  return relation * 38 + (target.hp <= 2 ? 12 : 0) + Math.max(0, target.maxHp - target.hand.length) * 4;
}

function perceivedCamp(target) {
  if (!target) return "unknown";
  if (target.identity === "核心") return "core";
  if (target.revealed || !target.alive) {
    if (target.identity === "队友") return "core";
    if (target.identity === "挑战者") return "rebel";
    if (target.identity === "独狼") return "lone";
  }
  const s = target.suspicion || 0;
  if (s >= 20) return "rebel";
  if (s <= -20) return "core";
  return "unknown";
}

function aiIdentityScore(player, target) {
  if (state.aiLevel === "rookie") return target.hp <= 2 ? 12 : 0;
  if (target === player) return -60;
  const camp = perceivedCamp(target);
  const s = target.suspicion || 0;
  if (player.identity === "核心" || player.identity === "队友") {
    if (target.identity === "核心") return -90;
    if (camp === "rebel") return 46 + Math.min(24, Math.max(0, s * 0.4));
    if (camp === "lone") return 42;
    if (camp === "core") return -58;
    // 未暴露身份：略偏向试探高牌量或有轻微敌意倾向的目标。
    return 8 + s * 0.6;
  }
  if (player.identity === "挑战者") {
    if (target.identity === "核心") return 76;
    if (camp === "core") return 34 + Math.min(20, Math.abs(s) * 0.35);
    if (camp === "rebel") return -46;
    if (camp === "lone") return 18;
    return 10 - s * 0.45;
  }
  if (player.identity === "独狼") {
    const alive = alivePlayers().length;
    if (alive <= 2) return 80;
    if (alive === 3 && target.identity === "核心") return 58;
    // 独狼中期优先削弱强势方，防止核心过早被挑战者秒掉。
    if (target.identity === "核心") return target.hp <= 2 ? -25 : 22;
    return 28 + (camp === "rebel" ? 14 : 0);
  }
  return 0;
}

function aiRelation(player, target) {
  if (target === player) return 0.55;
  const camp = perceivedCamp(target);
  if (player.identity === "核心" || player.identity === "队友") {
    if (target.identity === "核心") return 1.0;
    if (camp === "core") return 0.85;
    if (camp === "rebel" || camp === "lone") return -0.8;
    return -0.1;
  }
  if (player.identity === "挑战者") {
    if (target.identity === "核心" || camp === "core") return -0.85;
    if (camp === "rebel") return 0.75;
    return 0.05;
  }
  if (player.identity === "独狼") {
    if (target.identity === "核心" && alivePlayers().length > 3 && target.hp <= 2) return 0.3;
    return -0.35;
  }
  return -0.5;
}

function aiActionReason(player, card, target = null) {
  if (card.id === "timeout") return "体能不满，先叫暂停回血";
  if (card.equip) return `补上 ${card.name} 提升生存或距离`;
  if (card.id === "assist" || card.id === "momentum") return target ? `支援 ${target.role.cn}，拉高手牌资源` : "补充团队资源";
  if (card.id === "steal") return target ? `拆掉 ${target.role.cn} 的关键牌` : "尝试拆牌";
  if (card.id === "double") return target ? `包夹 ${target.role.cn}，逼迫弃牌或掉体能` : "制造弃牌压力";
  if (card.id === "foul") return target ? `战术犯规限制 ${target.role.cn} 的进攻` : "限制对手进攻";
  if (card.offensive) return target ? `攻击 ${target.role.cn}，压低体能` : "寻找进攻机会";
  return `使用 ${card.name}`;
}

function animateBallTo(player, targetIndex) {
  const fromEl = qs(`[data-player="${state.players.indexOf(player)}"]`);
  const toEl = targetIndex !== null && targetIndex !== undefined ? qs(`[data-player="${targetIndex}"]`) : fromEl;
  if (!fromEl || !toEl) return;
  moveBallToElement(toEl, true);
}

function moveBallToElement(toEl, shoot = false) {
  const ball = qs("#ball");
  const arenaBox = qs(".arena").getBoundingClientRect();
  const toBox = toEl.getBoundingClientRect();
  const x = toBox.left + toBox.width / 2 - arenaBox.left;
  const y = toBox.top + toBox.height / 2 - arenaBox.top;
  ball.style.left = `${x}px`;
  ball.style.top = `${y}px`;
  ball.classList.remove("shoot", "tipoff");
  void ball.offsetWidth;
  if (shoot) ball.classList.add("shoot");
}

function startTipoffSequence(firstIndex, onDone) {
  const ball = qs("#ball");
  const arena = qs(".arena");
  if (!ball || !arena) {
    onDone?.();
    return;
  }
  ball.style.left = "50%";
  ball.style.top = "50%";
  ball.classList.remove("shoot", "tipoff");
  void ball.offsetWidth;
  playSound("whistle");
  window.setTimeout(() => {
    ball.classList.add("tipoff");
  }, 60);
  window.setTimeout(() => {
    playSound("bounce");
    const winnerSeat = qs(`[data-player="${firstIndex}"]`);
    if (winnerSeat) moveBallToElement(winnerSeat, true);
  }, 940);
  window.setTimeout(() => {
    onDone?.();
  }, 1650);
}

function flashSeat(player) {
  const index = state.players.indexOf(player);
  const seat = qs(`[data-player="${index}"]`);
  if (!seat) return;
  seat.classList.remove("flash");
  void seat.offsetWidth;
  seat.classList.add("flash");
}

let playStageTimer = null;

function fxDuration(baseMs) {
  return state.aiSpeed === "instant" ? Math.round(baseMs * 0.35) : baseMs;
}

function showPlayedCardStage(player, card, targetPlayer) {
  const stage = qs("#playStage");
  if (!stage || !card) return;
  const suitClass = card.colorName === "red" ? "suit-red" : "suit-black";
  const route = targetPlayer && targetPlayer !== player
    ? `${escapeHtml(player.role.cn)} → ${escapeHtml(targetPlayer.role.cn)}`
    : escapeHtml(player.role.cn);
  stage.innerHTML = `
    <div class="stage-card kind-${cardKindClass(card)}" style="--card-color:${card.color || "#ffd05a"}">
      <div class="stage-card-top">
        <span>${escapeHtml(card.type || "出牌")}</span>
        <span class="${suitClass}">${escapeHtml(card.suit || "")}${card.rank ? formatRank(card.rank) : ""}</span>
      </div>
      <div class="stage-card-icon">${escapeHtml(card.icon || "🏀")}</div>
      <div class="stage-card-title">${escapeHtml(card.name)}</div>
      <div class="stage-card-route">${route}</div>
    </div>
  `;
  stage.classList.remove("active");
  void stage.offsetWidth;
  stage.classList.add("active");
  if (playStageTimer) window.clearTimeout(playStageTimer);
  playStageTimer = window.setTimeout(() => {
    stage.classList.remove("active");
  }, fxDuration(920));
}

function showJudgeStage(reason, card) {
  const stage = qs("#playStage");
  if (!stage || !card) return;
  const isRed = card.colorName === "red";
  stage.innerHTML = `
    <div class="stage-card stage-judge ${isRed ? "judge-red" : "judge-black"}" style="--card-color:${isRed ? "#ef4444" : "#38bdf8"}">
      <div class="stage-card-top">
        <span>${escapeHtml(reason)}判定</span>
        <span class="${isRed ? "suit-red" : "suit-black"}">${escapeHtml(card.suit)}${formatRank(card.rank)}</span>
      </div>
      <div class="stage-card-icon">${isRed ? "+" : "♠"}</div>
      <div class="stage-card-title">${isRed ? "红色回血" : "黑色摸牌"}</div>
      <div class="stage-card-route">${escapeHtml(card.name)}</div>
    </div>
  `;
  stage.classList.remove("active");
  void stage.offsetWidth;
  stage.classList.add("active");
  if (playStageTimer) window.clearTimeout(playStageTimer);
  playStageTimer = window.setTimeout(() => {
    stage.classList.remove("active");
  }, fxDuration(1100));
}

function animateTrajectory(player, targetIndex, card) {
  const svg = qs("#fxTrajectory");
  const arena = qs(".arena");
  if (!svg || !arena) return;
  const fromIdx = state.players.indexOf(player);
  const toIdx = targetIndex === null || targetIndex === undefined ? fromIdx : targetIndex;
  if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) return;
  const fromEl = qs(`[data-player="${fromIdx}"]`);
  const toEl = qs(`[data-player="${toIdx}"]`);
  if (!fromEl || !toEl) return;
  const arenaBox = arena.getBoundingClientRect();
  if (!arenaBox.width || !arenaBox.height) return;
  const fromBox = fromEl.getBoundingClientRect();
  const toBox = toEl.getBoundingClientRect();
  const x1 = fromBox.left + fromBox.width / 2 - arenaBox.left;
  const y1 = fromBox.top + fromBox.height / 2 - arenaBox.top;
  const x2 = toBox.left + toBox.width / 2 - arenaBox.left;
  const y2 = toBox.top + toBox.height / 2 - arenaBox.top;
  const arcLift = card?.id === "three" ? 95 : 48;
  const cx = (x1 + x2) / 2;
  const cy = Math.min(y1, y2) - arcLift;
  const color = card?.color || "#ffd05a";
  svg.setAttribute("viewBox", `0 0 ${arenaBox.width} ${arenaBox.height}`);
  const ns = "http://www.w3.org/2000/svg";
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
  path.setAttribute("class", `fx-arc ${card?.id === "three" ? "arc-three" : ""}`);
  path.style.stroke = color;
  svg.appendChild(path);
  window.setTimeout(() => path.remove(), fxDuration(680));
}

function spawnFloatText(player, text, kind = "info") {
  const layer = qs("#fxFloatLayer");
  const arena = qs(".arena");
  if (!layer || !arena || !player) return;
  const idx = state.players.indexOf(player);
  const seat = qs(`[data-player="${idx}"]`);
  if (!seat) return;
  const arenaBox = arena.getBoundingClientRect();
  const seatBox = seat.getBoundingClientRect();
  if (!arenaBox.width || !seatBox.width) return;
  const x = seatBox.left + seatBox.width / 2 - arenaBox.left;
  const y = seatBox.top + Math.min(32, seatBox.height * 0.28) - arenaBox.top;
  const jitter = (Math.random() - 0.5) * 28;
  const el = document.createElement("div");
  el.className = `fx-float fx-${kind}`;
  el.textContent = text;
  el.style.left = `${Math.max(44, Math.min(arenaBox.width - 44, x + jitter))}px`;
  el.style.top = `${Math.max(16, Math.min(arenaBox.height - 24, y))}px`;
  layer.appendChild(el);
  window.setTimeout(() => el.remove(), fxDuration(1250));
}

function triggerSkillBanner(player, skillName, detail = "") {
  spawnFloatText(player, `⚡ ${skillName}${detail ? ` · ${detail}` : ""}`, "skill");
}

function clearArenaFx() {
  if (playStageTimer) window.clearTimeout(playStageTimer);
  playStageTimer = null;
  qs("#playStage")?.classList.remove("active");
  const svg = qs("#fxTrajectory");
  if (svg) svg.innerHTML = "";
  const layer = qs("#fxFloatLayer");
  if (layer) layer.innerHTML = "";
}

function log(message) {
  state.logEntries = [message, ...(state.logEntries || [])].slice(0, 80);
  const logEl = qs("#log");
  if (!logEl) return;
  const entry = document.createElement("div");
  entry.className = "log-entry";
  entry.textContent = message;
  logEl.prepend(entry);
  while (logEl.children.length > 80) logEl.lastElementChild.remove();
}

let countdownTimer = null;
let autoEndTimer = null;
let aiActionTimer = null;
let coachTipTimer = null;
let chainQueue = [];
let aiTurnContext = null;
let turnSerial = 0;

function startCountdown(seconds, label, onExpire) {
  clearCountdown();
  state.countdownLabel = label;
  state.countdownLeft = seconds;
  renderScoreboard();
  renderCountdownControls();
  publishGameState();
  countdownTimer = window.setInterval(() => {
    state.countdownLeft = Math.max(0, state.countdownLeft - 1);
    renderScoreboard();
    renderCountdownControls();
    publishGameState();
    if (state.countdownLeft <= 0) {
      clearCountdown();
      onExpire?.();
    }
  }, 1000);
}

function clearCountdown() {
  if (countdownTimer) window.clearInterval(countdownTimer);
  countdownTimer = null;
  state.countdownLabel = "";
  state.countdownLeft = 0;
  if (qs("#turnTimerLabel")) {
    renderScoreboard();
    renderCountdownControls();
  }
}

function clearAutoEnd() {
  if (autoEndTimer) window.clearTimeout(autoEndTimer);
  autoEndTimer = null;
  clearAiAction();
}

function clearAiAction() {
  if (aiActionTimer) window.clearTimeout(aiActionTimer);
  aiActionTimer = null;
}

function showTip(message, duration = 3600) {
  const tip = qs("#coachTip");
  if (!tip) return;
  tip.textContent = message;
  tip.classList.add("active");
  if (coachTipTimer) window.clearTimeout(coachTipTimer);
  coachTipTimer = window.setTimeout(() => {
    tip.classList.remove("active");
  }, duration);
}

function endCurrentTurn() {
  if (state.gameOver || state.pendingResponse || state.discardRequest) return;
  if (!isAuthoritativeClient()) {
    sendLanAction({ kind: "end-turn" });
    showTip("已请求结束回合。", 1200);
    return;
  }
  if (currentPlayer() !== localPlayer() || state.phase !== "play") return;
  nextTurn();
}

function playableActions(player) {
  return player.hand.filter((card) => !cardBlockReason(player, card));
}

function maybeAutoEndUserTurn() {
  const player = localPlayer();
  if (state.gameOver || currentPlayer() !== player || state.phase !== "play") return;
  if (playableActions(player).length) return;
  showTip("当前没有可出的牌，系统将快速结束你的回合。");
  clearAutoEnd();
  autoEndTimer = window.setTimeout(endCurrentTurn, 1200);
}

function maybeAutoEndHumanTurn(player) {
  if (!isAuthoritativeClient() || !player || player.ai || state.gameOver || currentPlayer() !== player || state.phase !== "play") return;
  if (playableActions(player).length) return;
  log(`${player.role.cn} 没有可出的牌，系统快速结束回合。`);
  clearAutoEnd();
  autoEndTimer = window.setTimeout(() => {
    if (!state.gameOver && !state.pendingResponse && !state.discardRequest && currentPlayer() === player) nextTurn();
  }, 1200);
}

function soundForCard(card) {
  if (card.id === "three") return "shoot";
  if (card.id === "breakthrough") return "bounce";
  if (card.id === "timeout") return "whistle";
  if (card.id === "block") return "block";
  if (card.id === "challenge") return "challenge";
  if (card.id === "penalty") return "free-throw";
  if (card.equip) return `equip-${card.equip}`;
  if (card.id === "steal" || card.id === "double") return "whistle";
  return "draw";
}

function pendingResponseSnapshot() {
  if (!state.pendingResponse) return null;
  const { type, sourceIndex, playerIndex, card, allowed, need, used, autoPass, blockCountsAsFull } = state.pendingResponse;
  return { type, sourceIndex, playerIndex, card, allowed, need, used, autoPass: Boolean(autoPass), blockCountsAsFull: Boolean(blockCountsAsFull) };
}

function discardRequestSnapshot() {
  if (!state.discardRequest) return null;
  const { playerIndex, count, reason, selected, resumeAi, includeEquipment } = state.discardRequest;
  return {
    playerIndex,
    count,
    reason,
    selected: [...(selected || [])],
    resumeAi: Boolean(resumeAi),
    includeEquipment: Boolean(includeEquipment),
  };
}

function gameSnapshot() {
  return JSON.parse(JSON.stringify({
    players: state.players,
    deck: state.deck,
    discard: state.discard,
    current: state.current,
    phase: state.phase,
    offensiveUsed: state.offensiveUsed,
    selectedCardIndex: null,
    awaitingTarget: null,
    pendingResponse: pendingResponseSnapshot(),
    discardRequest: discardRequestSnapshot(),
    turnNumber: state.turnNumber,
    clock: state.clock,
    countdownLabel: state.countdownLabel,
    countdownLeft: state.countdownLeft,
    homeScore: state.homeScore,
    awayScore: state.awayScore,
    gameOver: state.gameOver,
    suddenDeath: Boolean(state.suddenDeath),
    finishMessage: state.finishMessage,
    tipoffText: state.tipoffText,
    logEntries: state.logEntries || [],
    chatMessages: state.chatMessages || [],
  }));
}

function publishGameState() {
  if (applyingRemoteState || !isLanHostGame() || pendingPublish) return;
  pendingPublish = true;
  queueMicrotask(() => {
    pendingPublish = false;
    if (!isLanHostGame() || applyingRemoteState) return;
    sendRoom({ type: "game-state", code: state.roomCode, game: gameSnapshot() });
  });
}

function applyGameSnapshot(game) {
  if (!game || roomHost) return;
  const previousPhase = state.phase;
  if (countdownTimer) window.clearInterval(countdownTimer);
  if (autoEndTimer) window.clearTimeout(autoEndTimer);
  countdownTimer = null;
  autoEndTimer = null;
  applyingRemoteState = true;
  Object.assign(state, {
    players: game.players || [],
    deck: game.deck || [],
    discard: game.discard || [],
    current: Number(game.current) || 0,
    phase: game.phase || "setup",
    offensiveUsed: Boolean(game.offensiveUsed),
    selectedCardIndex: null,
    awaitingTarget: null,
    pendingResponse: game.pendingResponse || null,
    discardRequest: game.discardRequest || null,
    turnNumber: Number(game.turnNumber) || 1,
    clock: Number(game.clock) || 720,
    countdownLabel: game.countdownLabel || "",
    countdownLeft: Number(game.countdownLeft) || 0,
    homeScore: Number(game.homeScore) || 0,
    awayScore: Number(game.awayScore) || 0,
    gameOver: Boolean(game.gameOver),
    suddenDeath: Boolean(game.suddenDeath),
    finishMessage: game.finishMessage || "",
    tipoffText: game.tipoffText || "",
    logEntries: Array.isArray(game.logEntries) ? game.logEntries : [],
    chatMessages: Array.isArray(game.chatMessages) ? game.chatMessages : state.chatMessages,
  });
  qs("#startModal").classList.remove("active");
  render();
  applyingRemoteState = false;
  if (previousPhase !== "tipoff" && state.phase === "tipoff") {
    startTipoffSequence(state.current, null);
  }
}

function sendLanAction(action) {
  if (state.playMode !== "lan" || !state.roomCode || roomHost) return;
  sendRoom({ type: "game-action", code: state.roomCode, action });
}

function playerIndexForClient(clientId) {
  return state.players.findIndex((player) => player.clientId === clientId);
}

function applyHostAction(from, action = {}) {
  if (!roomHost || !state.roomStarted) return;
  const playerIndex = playerIndexForClient(from);
  if (playerIndex < 0) return;
  const player = state.players[playerIndex];
  if (!player || player.ai) return;
  if (action.kind === "sort") {
    sortHandForPlayer(player);
    log(`${player.role.cn} 整理了手牌。`);
    return render();
  }
  if (action.kind === "reorder") {
    const fromIndex = Number(action.from);
    const toIndex = Number(action.to);
    if (!Number.isNaN(fromIndex) && !Number.isNaN(toIndex) && fromIndex !== toIndex) {
      const [card] = player.hand.splice(fromIndex, 1);
      if (card) player.hand.splice(toIndex, 0, card);
      render();
    }
    return;
  }
  if (action.kind === "discard-selection" && state.discardRequest?.playerIndex === playerIndex) {
    const valid = new Set(discardableItems(player, state.discardRequest.includeEquipment).map((item) => item.key));
    state.discardRequest.selected = (action.selected || []).filter((key) => valid.has(key)).slice(0, state.discardRequest.count);
    return render();
  }
  if (action.kind === "discard-confirm" && state.discardRequest?.playerIndex === playerIndex) {
    const valid = new Set(discardableItems(player, state.discardRequest.includeEquipment).map((item) => item.key));
    state.discardRequest.selected = (action.selected || state.discardRequest.selected || []).filter((key) => valid.has(key)).slice(0, state.discardRequest.count);
    return confirmDiscardRequest(true);
  }
  if (action.kind === "response") return respondWithCardForPlayer(playerIndex, action.cardId, action.explicitIndex);
  if (action.kind === "pass-response") return passResponseForPlayer(playerIndex);
  if (action.kind === "end-turn") {
    if (!state.gameOver && !state.pendingResponse && !state.discardRequest && state.phase === "play" && state.current === playerIndex) nextTurn();
    return;
  }
  if (action.kind === "play") {
    if (state.gameOver || state.pendingResponse || state.discardRequest || state.phase !== "play" || state.current !== playerIndex) return;
    const indexByUid = player.hand.findIndex((card) => card.uid === action.cardUid);
    if (action.cardUid && indexByUid < 0) return;
    const cardIndex = indexByUid >= 0 ? indexByUid : Number(action.cardIndex);
    const card = player.hand[cardIndex];
    if (!card) return;
    const reason = cardBlockReason(player, card);
    if (reason) {
      log(`${player.role.cn} 出牌失败：${reason}`);
      return render();
    }
    const targetIndex = action.targetIndex === null || action.targetIndex === undefined ? null : Number(action.targetIndex);
    if ((card.target === "enemy" || card.target === "any") && !isTargetableFor(playerIndex, card, targetIndex)) {
      log(`${player.role.cn} 出牌失败：目标不合法。`);
      return render();
    }
    playCard(player, card, card.target === "self" ? playerIndex : targetIndex, cardIndex);
  }
}

function isTargetableFor(playerIndex, card, targetIndex) {
  const target = state.players[targetIndex];
  if (!target?.alive) return false;
  if (targetIndex === playerIndex && card.target !== "any") return false;
  if (card.target === "enemy") return targetIndex !== playerIndex && isInCardRange(state.players[playerIndex], target, card);
  if (card.target === "any") return true;
  return card.target === "self" ? targetIndex === playerIndex : true;
}

let audioCtx;
let musicTimer = null;
let roomSocket = null;
let roomHost = false;
let startAfterRoomCreate = false;
let applyingRemoteState = false;
let pendingPublish = false;
const liveAudio = {};
const liveAudioFiles = {
  swish: "assets/audio/swish.mp3",
  bounce: "assets/audio/bounce.mp3",
  whistle: "assets/audio/whistle.mp3",
  crowd: "assets/audio/crowd.mp3",
  applause: "assets/audio/applause.mp3",
};

function unlockAudio() {
  if (state.audioReady || !state.sound) return;
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  initLiveAudio();
  state.audioReady = true;
}

function startMusic() {
  if (!state.sound || musicTimer) return;
  if (state.soundPack === "live") {
    playLiveLoop();
    musicTimer = window.setInterval(playLiveLoop, 6000);
    return;
  }
  const loop = () => {
    if (!state.sound || !state.audioReady || !audioCtx) return;
    tone(55, 0.22, "sine", 0.025);
    tone(110, 0.16, "triangle", 0.018, 0.18);
    tone(165, 0.12, "triangle", 0.014, 0.36);
    noise(0.05, 0.01);
  };
  loop();
  musicTimer = window.setInterval(loop, 1800);
}

function stopMusic() {
  if (!musicTimer) return;
  window.clearInterval(musicTimer);
  musicTimer = null;
  Object.values(liveAudio).forEach((audio) => {
    if (audio.loop) {
      audio.pause();
      audio.currentTime = 0;
    }
  });
}

function initLiveAudio() {
  Object.entries(liveAudioFiles).forEach(([name, src]) => {
    if (liveAudio[name]) return;
    const audio = new Audio(src);
    audio.preload = "auto";
    audio.volume = name === "crowd" ? 0.18 : 0.58;
    liveAudio[name] = audio;
  });
  if (liveAudio.crowd) liveAudio.crowd.loop = true;
}

function playLiveClip(name, volume = 0.65) {
  initLiveAudio();
  const base = liveAudio[name];
  if (!base) return;
  const clip = base.cloneNode();
  clip.volume = volume;
  clip.play().catch(() => {});
}

function playLiveLoop() {
  initLiveAudio();
  const crowd = liveAudio.crowd;
  if (!crowd || !state.sound || state.soundPack !== "live") return;
  crowd.volume = 0.16;
  crowd.play().catch(() => {});
}

function tone(freq, duration, type = "sine", gain = 0.08, delay = 0) {
  if (!state.sound || !state.audioReady || !audioCtx) return;
  const start = audioCtx.currentTime + delay;
  const osc = audioCtx.createOscillator();
  const amp = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(amp).connect(audioCtx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function noise(duration, gain = 0.06) {
  if (!state.sound || !state.audioReady || !audioCtx) return;
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * duration, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  const source = audioCtx.createBufferSource();
  const amp = audioCtx.createGain();
  amp.gain.setValueAtTime(gain, audioCtx.currentTime);
  amp.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
  source.buffer = buffer;
  source.connect(amp).connect(audioCtx.destination);
  source.start();
  source.stop(audioCtx.currentTime + duration);
}

function filteredNoise(duration, gain = 0.05, filterType = "bandpass", frequency = 1200, q = 1.2, delay = 0) {
  if (!state.sound || !state.audioReady || !audioCtx) return;
  const start = audioCtx.currentTime + delay;
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * duration, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  const source = audioCtx.createBufferSource();
  const filter = audioCtx.createBiquadFilter();
  const amp = audioCtx.createGain();
  filter.type = filterType;
  filter.frequency.setValueAtTime(frequency, start);
  filter.Q.setValueAtTime(q, start);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.buffer = buffer;
  source.connect(filter).connect(amp).connect(audioCtx.destination);
  source.start(start);
  source.stop(start + duration);
}

function playSound(name) {
  if (!state.sound) return;
  if (!state.audioReady) return;
  if (state.soundPack === "live") return playLiveSound(name);
  if (name === "bounce") {
    tone(92, 0.09, "sine", 0.12);
    tone(58, 0.08, "sine", 0.09, 0.09);
  }
  if (name === "shoot") {
    tone(440, 0.08, "triangle", 0.08);
    tone(740, 0.12, "triangle", 0.06, 0.08);
  }
  if (name === "swish") {
    noise(0.18, 0.035);
    tone(920, 0.16, "sine", 0.045);
  }
  if (name === "whistle") {
    tone(1600, 0.18, "square", 0.05);
    tone(1900, 0.16, "square", 0.04, 0.12);
  }
  if (name === "block") {
    noise(0.1, 0.08);
    tone(180, 0.12, "sawtooth", 0.05);
  }
  if (name === "hit") {
    tone(120, 0.12, "sawtooth", 0.09);
    noise(0.08, 0.035);
  }
  if (name === "draw") {
    tone(320, 0.04, "triangle", 0.035);
    tone(420, 0.04, "triangle", 0.028, 0.04);
  }
  if (name === "buzzer") {
    tone(150, 0.55, "sawtooth", 0.07);
  }
  if (name === "crowd") {
    noise(0.45, 0.018);
    tone(220, 0.14, "triangle", 0.025);
    tone(330, 0.18, "triangle", 0.02, 0.12);
  }
  if (name === "applause") {
    filteredNoise(0.34, 0.024, "bandpass", 1400, 0.8);
    tone(520, 0.12, "triangle", 0.02, 0.04);
    tone(690, 0.16, "triangle", 0.018, 0.14);
  }
  if (name === "deny") {
    tone(160, 0.08, "square", 0.035);
    tone(120, 0.08, "square", 0.025, 0.08);
  }
  if (name === "equip-shoes") {
    tone(260, 0.05, "triangle", 0.04);
    tone(520, 0.08, "triangle", 0.05, 0.06);
    filteredNoise(0.09, 0.018, "highpass", 1800, 0.8, 0.02);
  }
  if (name === "equip-ring" || name === "ring") {
    tone(880, 0.16, "sine", 0.05);
    tone(1320, 0.18, "sine", 0.035, 0.08);
    tone(1760, 0.22, "triangle", 0.025, 0.16);
  }
  if (name === "equip-sleeve" || name === "sleeve") {
    filteredNoise(0.12, 0.035, "bandpass", 680, 1.8);
    tone(210, 0.08, "square", 0.025, 0.03);
  }
  if (name === "equip-board" || name === "challenge") {
    tone(460, 0.06, "square", 0.03);
    tone(610, 0.06, "square", 0.025, 0.07);
    tone(760, 0.08, "triangle", 0.022, 0.14);
  }
  if (name === "free-throw") {
    tone(520, 0.08, "sine", 0.035);
    filteredNoise(0.18, 0.018, "highpass", 2200, 0.7, 0.06);
  }
  if (name === "death") {
    tone(118, 0.38, "sawtooth", 0.07);
    tone(74, 0.48, "sine", 0.04, 0.12);
    filteredNoise(0.26, 0.04, "lowpass", 520, 0.9, 0.08);
  }
  if (name === "chat") {
    tone(620, 0.045, "triangle", 0.025);
    tone(760, 0.045, "triangle", 0.018, 0.045);
  }
  if (name === "signature") {
    tone(740, 0.07, "triangle", 0.034);
    tone(1110, 0.11, "sine", 0.026, 0.06);
  }
}

function playLiveSound(name) {
  if (name === "bounce") {
    playLiveClip("bounce", 0.56);
  }
  if (name === "shoot") {
    playLiveClip("bounce", 0.28);
  }
  if (name === "swish") {
    playLiveClip("swish", 0.78);
    window.setTimeout(() => playLiveClip("applause", 0.22), 120);
  }
  if (name === "whistle") {
    playLiveClip("whistle", 0.72);
  }
  if (name === "block") {
    playLiveClip("bounce", 0.82);
  }
  if (name === "hit") {
    playLiveClip("bounce", 0.66);
  }
  if (name === "draw") {
    playLiveClip("swish", 0.22);
  }
  if (name === "buzzer") {
    playLiveClip("whistle", 0.8);
  }
  if (name === "crowd") {
    playLiveClip("applause", 0.28);
  }
  if (name === "applause") {
    playLiveClip("applause", 0.52);
  }
  if (name === "deny") {
    playLiveClip("whistle", 0.28);
  }
  if (name === "equip-shoes") {
    playLiveClip("bounce", 0.34);
    window.setTimeout(() => playLiveClip("bounce", 0.22), 110);
  }
  if (name === "equip-ring" || name === "ring") {
    playLiveClip("swish", 0.52);
    window.setTimeout(() => playLiveClip("applause", 0.3), 120);
  }
  if (name === "equip-sleeve" || name === "sleeve") {
    playLiveClip("bounce", 0.45);
  }
  if (name === "equip-board" || name === "challenge") {
    playLiveClip("whistle", 0.42);
  }
  if (name === "free-throw") {
    playLiveClip("bounce", 0.24);
    window.setTimeout(() => playLiveClip("swish", 0.38), 180);
  }
  if (name === "death") {
    playLiveClip("whistle", 0.86);
    window.setTimeout(() => playLiveClip("crowd", 0.38), 130);
  }
  if (name === "chat") {
    playLiveClip("swish", 0.16);
  }
  if (name === "signature") {
    playLiveClip("applause", 0.18);
  }
}

qs("#startBtn").addEventListener("click", () => {
  if (!startLanRoomGame()) initGame();
});
function returnToHome() {
  turnSerial += 1;
  chainQueue = [];
  aiTurnContext = null;
  clearCountdown();
  clearAutoEnd();
  clearArenaFx();
  stopMusic();
  hideEndModal();
  qs("#log").innerHTML = "";
  qs("#discardPile").innerHTML = "";
  state.pendingResponse = null;
  state.discardRequest = null;
  state.finishMessage = "";
  state.tipoffText = "";
  state.gameOver = false;
  state.phase = "setup";
  state.roomCode = "";
  state.roomPlayers = [];
  state.roomStarted = false;
  state.roomReady = false;
  state.chatMessages = [];
  roomHost = false;
  qs("#startModal").classList.add("active");
  buildRoster();
  render();
}
qs("#newGameBtn").addEventListener("click", () => {
  returnToHome();
});
qs("#homeFromEndBtn").addEventListener("click", returnToHome);
qs("#rematchBtn").addEventListener("click", () => {
  hideEndModal();
  if (state.playMode === "lan" && state.roomCode) {
    if (!roomHost) return showTip("局域网房间由房主重新开球。");
    initGame({ lan: true });
    return;
  }
  initGame();
});
qs("#randomStartBtn").addEventListener("click", () => {
  hideEndModal();
  if (state.playMode === "lan" && state.roomCode) {
    if (!roomHost) return showTip("局域网房间由房主重新开球。");
    state.selectedRosterId = roster[Math.floor(Math.random() * roster.length)].id;
    initGame({ lan: true });
    return;
  }
  state.playerCount = 4 + Math.floor(Math.random() * 5);
  state.selectedRosterId = roster[Math.floor(Math.random() * roster.length)].id;
  localStorage.setItem("nbaKillPlayerCount", String(state.playerCount));
  qs("#playerCountSelect").value = String(state.playerCount);
  buildRoster();
  initGame();
});
qs("#endTurnBtn").addEventListener("click", () => {
  if (state.discardRequest?.playerIndex === localPlayerIndex()) confirmDiscardRequest();
  else endCurrentTurn();
});
qs("#sortHandBtn").addEventListener("click", sortUserHand);
qs(".arena")?.addEventListener("click", (event) => {
  if (!state.awaitingTarget) return;
  if (event.target.closest("[data-player]")) return;
  state.awaitingTarget = null;
  state.selectedCardIndex = null;
  showTip("已取消选牌。", 1200);
  render();
});
qs("#chatForm").addEventListener("submit", (event) => {
  event.preventDefault();
  sendChatMessage(qs("#chatInput").value, "text");
});
qs("#soundToggle").addEventListener("click", () => {
  state.sound = !state.sound;
  if (state.sound) {
    unlockAudio();
    startMusic();
  } else {
    stopMusic();
  }
  render();
});
qs("#tipBtn").addEventListener("click", () => qs("#rulesModal").classList.add("active"));
qs("#helpBtn").addEventListener("click", () => qs("#rulesModal").classList.add("active"));
qs("#closeRulesBtn").addEventListener("click", () => qs("#rulesModal").classList.remove("active"));
qs("#settingsBtn").addEventListener("click", () => {
  renderSettings();
  qs("#settingsModal").classList.add("active");
});
qs("#closeSettingsBtn").addEventListener("click", () => qs("#settingsModal").classList.remove("active"));
qsa("[data-avatar-style]").forEach((button) => {
  button.addEventListener("click", () => {
    state.avatarStyle = button.dataset.avatarStyle;
    localStorage.setItem("nbaKillAvatarStyle", state.avatarStyle);
    renderSettings();
    buildRoster();
    render();
  });
});
qsa("[data-sound-pack]").forEach((button) => {
  button.addEventListener("click", () => {
    state.soundPack = button.dataset.soundPack;
    localStorage.setItem("nbaKillSoundPack", state.soundPack);
    stopMusic();
    if (state.sound) {
      unlockAudio();
      startMusic();
      playSound("crowd");
    }
    renderSettings();
    showTip(state.soundPack === "live" ? "已切换到球场现场音效。" : "已切换到街机合成音效。");
  });
});
qsa("[data-ai-speed]").forEach((button) => {
  button.addEventListener("click", () => {
    state.aiSpeed = button.dataset.aiSpeed;
    localStorage.setItem("nbaKillAiSpeed", state.aiSpeed);
    renderSettings();
    showTip(state.aiSpeed === "instant" ? "AI 已切换到极速节奏。" : state.aiSpeed === "quick" ? "AI 已切换到快速节奏。" : "AI 已切换到解说节奏。");
  });
});
qsa("[data-ai-level]").forEach((button) => {
  button.addEventListener("click", () => {
    state.aiLevel = button.dataset.aiLevel;
    localStorage.setItem("nbaKillAiLevel", state.aiLevel);
    renderSettings();
    showTip(state.aiLevel === "legend" ? "AI 已切换到名人堂难度。" : state.aiLevel === "rookie" ? "AI 已切换到新秀难度。" : "AI 已切换到轮换主力难度。");
  });
});
qsa("[data-court-style]").forEach((button) => {
  button.addEventListener("click", () => {
    state.courtStyle = button.dataset.courtStyle;
    localStorage.setItem("nbaKillCourtStyle", state.courtStyle);
    renderSettings();
    renderCourt();
    showTip("球场背景已切换。", 1600);
  });
});
qs("#cardPackOptions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-card-pack]");
  if (!button) return;
  state.cardPack = button.dataset.cardPack || "css";
  localStorage.setItem("nbaKillCardPack", state.cardPack);
  renderCardPack();
  renderSettings();
  showTip(state.cardPack === "css" ? "已切回默认卡牌背景。" : `卡牌背景已切换到 ${activeCardPack().name}。`, 1600);
});
qs("#roster").addEventListener("click", (event) => {
  const card = event.target.closest("[data-roster]");
  if (!card) return;
  state.selectedRosterId = card.dataset.roster;
  if (state.playMode === "lan" && state.roomCode && !roomHost) {
    state.roomReady = false;
    sendRoom({ type: "ready", code: state.roomCode, ready: false, rosterId: state.selectedRosterId });
  } else {
    syncRoomPatch({ selectedRosterId: state.selectedRosterId });
  }
  buildRoster();
});
qs("#playerCountSelect").addEventListener("change", (event) => {
  if (state.playMode === "lan" && state.roomCode && !roomHost) {
    event.target.value = String(state.playerCount);
    showTip("局域网房间中只有房主可以改人数。");
    return;
  }
  state.playerCount = Number(event.target.value) || 4;
  localStorage.setItem("nbaKillPlayerCount", String(state.playerCount));
  syncRoomPatch({ playerCount: state.playerCount });
});
qs("#playModeSelect").addEventListener("change", (event) => {
  if (isNativeShell()) {
    event.target.value = "solo";
    state.playMode = "solo";
    localStorage.setItem("nbaKillPlayMode", "solo");
    renderLanPanel();
    return;
  }
  state.playMode = event.target.value;
  localStorage.setItem("nbaKillPlayMode", state.playMode);
  renderLanPanel();
});
qs("#createRoomBtn").addEventListener("click", createLanRoom);
qs("#joinRoomBtn").addEventListener("click", joinLanRoom);

function renderSettings() {
  renderCardPackOptions();
  qsa("[data-avatar-style]").forEach((button) => {
    button.classList.toggle("selected", button.dataset.avatarStyle === state.avatarStyle);
  });
  qsa("[data-sound-pack]").forEach((button) => {
    button.classList.toggle("selected", button.dataset.soundPack === state.soundPack);
  });
  qsa("[data-ai-speed]").forEach((button) => {
    button.classList.toggle("selected", button.dataset.aiSpeed === state.aiSpeed);
  });
  qsa("[data-ai-level]").forEach((button) => {
    button.classList.toggle("selected", button.dataset.aiLevel === state.aiLevel);
  });
  qsa("[data-court-style]").forEach((button) => {
    button.classList.toggle("selected", button.dataset.courtStyle === state.courtStyle);
  });
  qsa("[data-card-pack]").forEach((button) => {
    button.classList.toggle("selected", button.dataset.cardPack === state.cardPack);
  });
}

function renderCardPackOptions() {
  const container = qs("#cardPackOptions");
  if (!container) return;
  const packs = [builtInCardPack, ...state.cardPacks];
  if (state.cardPacksLoaded && !packs.some((pack) => pack.id === state.cardPack)) {
    state.cardPack = "css";
    localStorage.setItem("nbaKillCardPack", state.cardPack);
    renderCardPack();
  }
  container.innerHTML = packs.map((pack) => {
    const kinds = cardPackKinds.filter((kind) => pack.files?.[kind]).map((kind) => cardPackKindLabels[kind]).join(" / ");
    const desc = pack.id === "css" ? pack.description : `${pack.description}${kinds ? ` 已覆盖：${kinds}。` : ""}`;
    return `
      <button class="avatar-option ${pack.id === state.cardPack ? "selected" : ""}" type="button" data-card-pack="${escapeHtml(pack.id)}">
        <strong>${escapeHtml(pack.name)}</strong>
        <span>${escapeHtml(desc)}</span>
      </button>
    `;
  }).join("");
}

async function loadCardPacks() {
  try {
    const response = await fetch("./api/card-packs", { cache: "no-store" });
    if (!response.ok) throw new Error("card pack api unavailable");
    const data = await response.json();
    state.cardPacks = sanitizeCardPacks(data.packs);
  } catch {
    try {
      const response = await fetch("./assets/cards/manifest.json", { cache: "no-store" });
      if (!response.ok) throw new Error("card pack manifest unavailable");
      const data = await response.json();
      state.cardPacks = sanitizeCardPacks(data.packs);
    } catch {
      state.cardPacks = [];
    }
  }
  state.cardPacksLoaded = true;
  renderCardPack();
  renderSettings();
}

function sanitizeCardPacks(packs) {
  if (!Array.isArray(packs)) return [];
  return packs.map((pack) => {
    const id = String(pack?.id || "").trim().slice(0, 80);
    const name = String(pack?.name || id).trim().slice(0, 80);
    const files = {};
    cardPackKinds.forEach((kind) => {
      const value = String(pack?.files?.[kind] || "").trim();
      if (value && /\.(png|webp|jpe?g)(\?.*)?$/i.test(value)) files[kind] = value;
    });
    if (!id || !Object.keys(files).length) return null;
    return {
      id,
      name: name || id,
      description: String(pack?.description || "").trim().slice(0, 120) || `识别到 ${Object.keys(files).length}/${cardPackKinds.length} 类卡牌背景。`,
      files,
    };
  }).filter(Boolean);
}

function renderLanPanel() {
  const isLan = state.playMode === "lan";
  const roomPlayers = Array.isArray(state.roomPlayers) ? state.roomPlayers : [];
  qs("#lanPanel")?.classList.toggle("active", isLan);
  const inRoom = Boolean(state.roomCode);
  const me = roomPlayers.find((player) => player.id === state.clientId);
  const createBtn = qs("#createRoomBtn");
  const joinBtn = qs("#joinRoomBtn");
  const startBtn = qs("#startBtn");
  const playerCountSelect = qs("#playerCountSelect");
  if (createBtn) createBtn.disabled = isLan && inRoom;
  if (joinBtn) joinBtn.disabled = isLan && inRoom;
  if (startBtn) {
    if (isLan && inRoom && !roomHost) {
      startBtn.textContent = me?.ready ? "已准备" : "准备";
      startBtn.disabled = state.roomStarted || Boolean(me?.ready);
    } else {
      startBtn.textContent = "开球";
      startBtn.disabled = isLan && (state.roomStarted || (roomHost && !allRoomGuestsReady()));
    }
  }
  if (playerCountSelect) playerCountSelect.disabled = isLan && inRoom && !roomHost;
}

function allRoomGuestsReady() {
  const players = Array.isArray(state.roomPlayers) ? state.roomPlayers : [];
  return players.every((player) => player.id === state.clientId || player.ready);
}

function roomUrl() {
  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  return `${protocol}//${window.location.host}/room`;
}

function connectRoomSocket() {
  if (isNativeShell()) return null;
  if (roomSocket && roomSocket.readyState <= 1) return roomSocket;
  roomSocket = new WebSocket(roomUrl());
  roomSocket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.type === "room-created" || message.type === "room-joined" || message.type === "room-update") {
      state.roomCode = message.room.code;
      state.playerCount = message.room.playerCount || state.playerCount;
      state.roomPlayers = message.room.players || [];
      state.roomStarted = Boolean(message.room.started);
      if (Array.isArray(message.room.chatMessages)) state.chatMessages = message.room.chatMessages;
      roomHost = message.room.host === state.clientId;
      state.roomReady = Boolean(state.roomPlayers.find((player) => player.id === state.clientId)?.ready);
      if (message.room.selectedRosterId) state.selectedRosterId = message.room.selectedRosterId;
      const me = state.roomPlayers.find((player) => player.id === state.clientId);
      if (me?.rosterId && !roomHost) state.selectedRosterId = me.rosterId;
      qs("#roomCodeInput").value = state.roomCode;
      qs("#roomStatus").textContent = roomStatusText(message.room, message.alreadyJoined);
      qs("#playerCountSelect").value = String(state.playerCount);
      renderLanPanel();
      renderChat();
      buildRoster();
      if (startAfterRoomCreate && roomHost && message.type === "room-created") {
        startAfterRoomCreate = false;
        requestLanStart();
      }
    }
    if (message.type === "room-start") {
      state.playerCount = message.room.playerCount || state.playerCount;
      state.roomPlayers = message.room.players || [];
      state.roomStarted = true;
      state.selectedRosterId = message.room.selectedRosterId || state.selectedRosterId;
      roomHost = message.room.host === state.clientId;
      qs("#roomStatus").textContent = roomHost ? "正在开球并同步给其他玩家..." : "房主已开球，等待同步比赛状态...";
      renderLanPanel();
      if (roomHost && qs("#startModal")?.classList.contains("active")) initGame({ lan: true });
    }
    if (message.type === "game-state") {
      state.roomCode = message.room?.code || state.roomCode;
      state.roomPlayers = message.room?.players || state.roomPlayers;
      state.roomStarted = Boolean(message.room?.started ?? state.roomStarted);
      roomHost = message.room?.host === state.clientId;
      applyGameSnapshot(message.game);
    }
    if (message.type === "game-action") {
      applyHostAction(message.from, message.action);
    }
    if (message.type === "chat") {
      addChatMessage(message.message || {});
    }
    if (message.type === "error") {
      startAfterRoomCreate = false;
      qs("#roomStatus").textContent = message.message;
      showTip(message.message);
    }
  });
  roomSocket.addEventListener("open", () => {
    if (!state.roomCode) qs("#roomStatus").textContent = "已连接房间服务器。";
  });
  roomSocket.addEventListener("error", () => {
    startAfterRoomCreate = false;
    qs("#roomStatus").textContent = "房间连接失败，请确认当前页面是 npm start 输出的 4173 地址。";
    showTip("房间连接失败，请刷新页面后重试。");
  });
  roomSocket.addEventListener("close", () => {
    startAfterRoomCreate = false;
    qs("#roomStatus").textContent = "房间服务器未连接，请用 npm start 启动局域网服务器。";
    state.roomCode = "";
    state.roomPlayers = [];
    state.roomStarted = false;
    roomHost = false;
    renderLanPanel();
  });
  return roomSocket;
}

function roomStatusText(room, alreadyJoined = false) {
  const role = room.host === state.clientId ? "你是房主" : "等待房主开球";
  const joined = alreadyJoined ? " · 已在房间中" : "";
  const started = room.started ? " · 已开球" : "";
  const ready = room.players.filter((player) => player.ready).length;
  return `房间 ${room.code} · ${room.players.length}/${room.playerCount} 人在线 · ${ready}/${room.players.length} 已准备 · ${role}${joined}${started}`;
}

function sendRoom(message) {
  if (isNativeShell()) return;
  const socket = connectRoomSocket();
  if (!socket) return;
  const payload = () => socket.send(JSON.stringify({ clientId: state.clientId, ...message }));
  if (socket.readyState === WebSocket.OPEN) payload();
  else socket.addEventListener("open", payload, { once: true });
}

function createLanRoom({ autoStart = false } = {}) {
  if (state.roomCode && !state.roomStarted) {
    showTip("你已经在房间里了。");
    return;
  }
  startAfterRoomCreate = autoStart;
  roomHost = true;
  state.roomReady = true;
  qs("#roomStatus").textContent = autoStart ? "正在创建房间并开球..." : "正在创建房间...";
  sendRoom({
    type: "create",
    playerCount: state.playerCount,
    selectedRosterId: state.selectedRosterId,
  });
}

function joinLanRoom() {
  roomHost = false;
  const code = qs("#roomCodeInput").value.trim().toUpperCase();
  if (!code) return showTip("请输入房间码。");
  if (state.roomCode === code && !state.roomStarted) {
    showTip("你已经加入这个房间了。");
    return;
  }
  startAfterRoomCreate = false;
  qs("#roomStatus").textContent = `正在加入房间 ${code}...`;
  sendRoom({ type: "join", code, rosterId: state.selectedRosterId });
}

function syncRoomPatch(patch) {
  if (state.playMode !== "lan" || !state.roomCode || !roomHost) return;
  sendRoom({ type: "patch", code: state.roomCode, ...patch });
}

function requestLanStart() {
  if (!allRoomGuestsReady()) {
    showTip("还有玩家未准备，不能开球。");
    return;
  }
  syncRoomPatch({ playerCount: state.playerCount, selectedRosterId: state.selectedRosterId });
  sendRoom({ type: "start", code: state.roomCode });
}

function startLanRoomGame() {
  if (isNativeShell()) return false;
  if (state.playMode !== "lan") return false;
  if (!state.roomCode) {
    createLanRoom({ autoStart: true });
    return true;
  }
  if (!roomHost) {
    state.roomReady = true;
    sendRoom({ type: "ready", code: state.roomCode, ready: true, rosterId: state.selectedRosterId });
    showTip("已准备，等待房主开球。");
    renderLanPanel();
    return true;
  }
  requestLanStart();
  return true;
}

const bootParams = new URLSearchParams(window.location.search);
const bootAvatar = bootParams.get("avatar");
if (["portrait", "classic", "photo"].includes(bootAvatar)) {
  state.avatarStyle = bootAvatar;
  localStorage.setItem("nbaKillAvatarStyle", state.avatarStyle);
}
const bootPlayers = Number(bootParams.get("players"));
if (bootPlayers >= 4 && bootPlayers <= 8) {
  state.playerCount = bootPlayers;
  localStorage.setItem("nbaKillPlayerCount", String(state.playerCount));
}
const bootAiSpeed = bootParams.get("aiSpeed");
if (Object.keys(aiSpeedProfiles).includes(bootAiSpeed)) {
  state.aiSpeed = bootAiSpeed;
  localStorage.setItem("nbaKillAiSpeed", state.aiSpeed);
}
const bootAiLevel = bootParams.get("aiLevel");
if (Object.keys(aiLevelProfiles).includes(bootAiLevel)) {
  state.aiLevel = bootAiLevel;
  localStorage.setItem("nbaKillAiLevel", state.aiLevel);
}
const bootCourt = bootParams.get("court");
if (courtStyles.includes(bootCourt)) {
  state.courtStyle = bootCourt;
  localStorage.setItem("nbaKillCourtStyle", state.courtStyle);
}
const bootCardPack = bootParams.get("cardPack");
if (bootCardPack) {
  state.cardPack = bootCardPack.slice(0, 80);
  localStorage.setItem("nbaKillCardPack", state.cardPack);
}

configureNativeShell();
buildRoster();
renderSettings();
renderLanPanel();
render();
loadCardPacks();

if (bootParams.has("autostart")) {
  setTimeout(initGame, 80);
}
