const questionBank = [
  {
    grade: "7",
    grammar: "🌱 七年級｜現在進行式",
    chinese: "他現在正在廚房裡做晚餐。",
    english: "He is cooking dinner in the kitchen now.",
    explanation: "現在進行式結構為「be動詞 + V-ing」，時間副詞 now 提示動作正在發生。"
  },
  {
    grade: "7",
    grammar: "🌱 七年級｜頻率副詞位置",
    chinese: "我爸爸週末很少去釣魚。",
    english: "My father seldom goes fishing on weekends.",
    explanation: "頻率副詞（seldom）放在「一般動詞之前」，且主詞為第三人稱單數，go 需加 es。"
  },
  {
    grade: "7",
    grammar: "🌱 七年級｜過去簡單式",
    chinese: "他們昨天在公園裡放風箏。",
    english: "They flew kites in the park yesterday.",
    explanation: "yesterday 為過去時間，動詞 fly 需改為不規則過去式 flew。"
  },
  {
    grade: "8",
    grammar: "⚔️ 八年級｜花費時間句型",
    chinese: "每天讀英文花了我兩個小時。",
    english: "It takes me two hours to study English every day.",
    explanation: "事物當主詞用 take：It takes + 人 + 時間 + to V。"
  },
  {
    grade: "8",
    grammar: "⚔️ 八年級｜感官動詞",
    chinese: "我剛才看到一個女孩正在過馬路。",
    english: "I saw a girl crossing the street just now.",
    explanation: "感官動詞（see）後接「原形動詞」或「V-ing」強調動作正在進行。"
  },
  {
    grade: "8",
    grammar: "⚔️ 八年級｜比較級句型",
    chinese: "這支手機比那支貴得多。",
    english: "This cellphone is much more expensive than that one.",
    explanation: "多音節形容詞 expensive 比較級加 more，可用 much 修飾比較級表示「…得多」。"
  },
  {
    grade: "9",
    grammar: "👑 九年級｜現在完成式",
    chinese: "她已經住在台南十年了。",
    english: "She has lived in Tainan for ten years.",
    explanation: "表示從過去持續到現在的動作，使用「have/has + p.p.」，搭配「for + 一段時間」。"
  },
  {
    grade: "9",
    grammar: "👑 九年級｜被動語態",
    chinese: "這座橋是去年建造的。",
    english: "This bridge was built last year.",
    explanation: "橋是被建造的，且時間為去年（last year），需用過去式被動語態「was/were + p.p.」。"
  },
  {
    grade: "9",
    grammar: "👑 九年級｜關係代名詞",
    chinese: "正在那裡說話的那位男老師是我叔叔。",
    english: "The male teacher who is talking over there is my uncle.",
    explanation: "先行詞是人（The male teacher），且在子句中當主詞，關係代名詞用 who。"
  }
];

// 勇者稱號對照表
const rankTitles = ["英文見習生", "單字學徒", "句型騎士", "文法精英", "英語大法師", "傳說句型王"];

let filteredQuestions = [...questionBank];
let currentIndex = 0;
let selectedWords = [];
let availableWords = [];

// 遊戲化數值
let xp = 0;
let level = 1;
let xpToNext = 30;
let hearts = 3;
let streak = 0;

// DOM 元素
const quizCard = document.getElementById("quiz-card");
const floatingScore = document.getElementById("floating-score");
const playerLevelEl = document.getElementById("player-level");
const playerRankEl = document.getElementById("player-rank");
const xpBarFill = document.getElementById("xp-bar-fill");
const xpCurrentEl = document.getElementById("xp-current");
const xpNextEl = document.getElementById("xp-next");
const heartsDisplay = document.getElementById("hearts-display");
const streakEl = document.getElementById("streak");

const gradeSelect = document.getElementById("grade-select");
const grammarTag = document.getElementById("grammar-tag");
const progressText = document.getElementById("progress-text");
const chinesePrompt = document.getElementById("chinese-prompt");
const answerArea = document.getElementById("answer-area");
const wordBank = document.getElementById("word-bank");
const feedbackBox = document.getElementById("feedback-box");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackExplanation = document.getElementById("feedback-explanation");

const clearBtn = document.getElementById("clear-btn");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const retryBtn = document.getElementById("retry-btn");
const speakBtn = document.getElementById("speak-btn");

// 瀏覽器內建音效產生器（免外部音檔）
function playSound(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "win") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === "lose") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(130, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    }
  } catch (e) {}
}

// 更新遊戲化狀態列
function updateGameUI() {
  playerLevelEl.textContent = `Lv.${level}`;
  const rankIndex = Math.min(level - 1, rankTitles.length - 1);
  playerRankEl.textContent = rankTitles[rankIndex];

  const percent = Math.min((xp / xpToNext) * 100, 100);
  xpBarFill.style.width = `${percent}%`;
  xpCurrentEl.textContent = xp;
  xpNextEl.textContent = xpToNext;

  heartsDisplay.textContent = "❤️".repeat(hearts) + "🖤".repeat(3 - hearts);
  streakEl.textContent = streak;
}

// 觸發漂浮經驗值動畫
function showFloatingXP(amount) {
  floatingScore.textContent = `+${amount} XP!`;
  floatingScore.classList.remove("hidden");
  floatingScore.style.animation = "none";
  void floatingScore.offsetWidth; // 強制重繪動畫
  floatingScore.style.animation = "floatUp 1s ease forwards";
}

function splitAndShuffle(sentence) {
  const words = sentence.split(" ");
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  return words.map((word, idx) => ({ id: idx, text: word }));
}

function loadQuestion() {
  const currentQ = filteredQuestions[currentIndex];
  grammarTag.textContent = currentQ.grammar;
  progressText.textContent = `關卡 ${currentIndex + 1} / ${filteredQuestions.length}`;
  chinesePrompt.textContent = currentQ.chinese;

  selectedWords = [];
  availableWords = splitAndShuffle(currentQ.english);

  feedbackBox.classList.add("hidden");
  checkBtn.classList.remove("hidden");
  clearBtn.classList.remove("hidden");
  nextBtn.classList.add("hidden");
  retryBtn.classList.add("hidden");

  renderWords();
}

function renderWords() {
  answerArea.innerHTML = "";
  if (selectedWords.length === 0) {
    answerArea.innerHTML = '<span class="placeholder">點擊下方單字卡排列句型...</span>';
  } else {
    selectedWords.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "word-btn";
      btn.textContent = item.text;
      btn.onclick = () => deselectWord(item);
      answerArea.appendChild(btn);
    });
  }

  wordBank.innerHTML = "";
  availableWords.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "word-btn";
    btn.textContent = item.text;
    btn.onclick = () => selectWord(item);
    wordBank.appendChild(btn);
  });
}

function selectWord(item) {
  availableWords = availableWords.filter((w) => w.id !== item.id);
  selectedWords.push(item);
  renderWords();
}

function deselectWord(item) {
  selectedWords = selectedWords.filter((w) => w.id !== item.id);
  availableWords.push(item);
  renderWords();
}

function speakSentence(text) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
}

// 檢查答案
checkBtn.onclick = () => {
  if (selectedWords.length === 0) return;

  const currentQ = filteredQuestions[currentIndex];
  const userSentence = selectedWords.map((w) => w.text).join(" ");
  const isCorrect = userSentence === currentQ.english;

  feedbackBox.classList.remove("hidden", "correct", "wrong");

  if (isCorrect) {
    playSound("win");
    streak += 1;
    const gainedXP = 10 + (streak >= 3 ? 5 : 0); // 連擊 3 次以上有額外經驗加成
    xp += gainedXP;
    showFloatingXP(gainedXP);

    let levelUpMsg = "";
    if (xp >= xpToNext) {
      level += 1;
      xp -= xpToNext;
      xpToNext += 20;
      levelUpMsg = ` 🎊 恭喜升級為 Lv.${level}！`;
    }

    feedbackBox.classList.add("correct");
    feedbackTitle.textContent = `⚔️ 攻擊成功！${levelUpMsg}`;
    nextBtn.classList.remove("hidden");
  } else {
    playSound("lose");
    streak = 0;
    hearts = Math.max(0, hearts - 1);

    // 卡片震動視覺回饋
    quizCard.classList.remove("shake");
    void quizCard.offsetWidth;
    quizCard.classList.add("shake");

    feedbackBox.classList.add("wrong");
    if (hearts === 0) {
      feedbackTitle.textContent = `💀 生命值歸零！正確句型：${currentQ.english}`;
      retryBtn.classList.remove("hidden");
    } else {
      feedbackTitle.textContent = `💥 受到傷害！正確句型：${currentQ.english}`;
      nextBtn.classList.remove("hidden");
    }
  }

  feedbackExplanation.textContent = `📜 攻略解析：${currentQ.explanation}`;
  updateGameUI();
  speakSentence(currentQ.english);

  checkBtn.classList.add("hidden");
  clearBtn.classList.add("hidden");
};

// 復活再戰
retryBtn.onclick = () => {
  hearts = 3;
  streak = 0;
  currentIndex = 0;
  updateGameUI();
  loadQuestion();
};

clearBtn.onclick = () => {
  availableWords = [...availableWords, ...selectedWords];
  selectedWords = [];
  renderWords();
};

nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % filteredQuestions.length;
  loadQuestion();
};

speakBtn.onclick = () => {
  speakSentence(filteredQuestions[currentIndex].english);
};

gradeSelect.onchange = () => {
  const selectedGrade = gradeSelect.value;
  filteredQuestions = selectedGrade === "all"
    ? [...questionBank]
    : questionBank.filter((q) => q.grade === selectedGrade);
  currentIndex = 0;
  loadQuestion();
};

// 啟動遊戲
updateGameUI();
loadQuestion();

