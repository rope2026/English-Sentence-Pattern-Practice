// 國中英文句型題庫（老師可依照需求在此直接新增題目）
const questionBank = [
  {
    grade: "7",
    grammar: "七年級｜現在進行式",
    chinese: "他現在正在廚房裡做晚餐。",
    english: "He is cooking dinner in the kitchen now.",
    explanation: "現在進行式結構為「be動詞 + V-ing」，時間副詞 now 提示動作正在發生。"
  },
  {
    grade: "7",
    grammar: "七年級｜頻率副詞位置",
    chinese: "我爸爸週末很少去釣魚。",
    english: "My father seldom goes fishing on weekends.",
    explanation: "頻率副詞（seldom）放在「一般動詞之前」，且主詞為第三人稱單數，go 需加 es。"
  },
  {
    grade: "7",
    grammar: "七年級｜過去簡單式",
    chinese: "他們昨天在公園裡放風箏。",
    english: "They flew kites in the park yesterday.",
    explanation: "yesterday 為過去時間，動詞 fly 需改為不規則過去式 flew。"
  },
  {
    grade: "8",
    grammar: "八年級｜花費時間句型",
    chinese: "每天讀英文花了我兩個小時。",
    english: "It takes me two hours to study English every day.",
    explanation: "事物當主詞用 take：It takes + 人 + 時間 + to V。"
  },
  {
    grade: "8",
    grammar: "八年級｜感官動詞",
    chinese: "我剛才看到一個女孩正在過馬路。",
    english: "I saw a girl crossing the street just now.",
    explanation: "感官動詞（see）後接「原形動詞」或「V-ing」強調動作正在進行。"
  },
  {
    grade: "8",
    grammar: "八年級｜比較級句型",
    chinese: "這支手機比那支貴得多。",
    english: "This cellphone is much more expensive than that one.",
    explanation: "多音節形容詞 expensive 比較級加 more，可用 much 修飾比較級表示「…得多」。"
  },
  {
    grade: "9",
    grammar: "九年級｜現在完成式",
    chinese: "她已經住在台南十年了。",
    english: "She has lived in Tainan for ten years.",
    explanation: "表示從過去持續到現在的動作，使用「have/has + p.p.」，搭配「for + 一段時間」。"
  },
  {
    grade: "9",
    grammar: "九年級｜被動語態",
    chinese: "這座橋是去年建造的。",
    english: "This bridge was built last year.",
    explanation: "橋是被建造的，且時間為去年（last year），需用過去式被動語態「was/were + p.p.」。"
  },
  {
    grade: "9",
    grammar: "九年級｜關係代名詞",
    chinese: "正在那裡說話的那位男老師是我叔叔。",
    english: "The male teacher who is talking over there is my uncle.",
    explanation: "先行詞是人（The male teacher），且在子句中當主詞，關係代名詞用 who。"
  }
];

let filteredQuestions = [...questionBank];
let currentIndex = 0;
let selectedWords = [];
let availableWords = [];
let score = 0;
let streak = 0;

// DOM 元素
const gradeSelect = document.getElementById("grade-select");
const grammarTag = document.getElementById("grammar-tag");
const progressText = document.getElementById("progress-text");
const chinesePrompt = document.getElementById("chinese-prompt");
const answerArea = document.getElementById("answer-area");
const wordBank = document.getElementById("word-bank");
const feedbackBox = document.getElementById("feedback-box");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackExplanation = document.getElementById("feedback-explanation");
const scoreEl = document.getElementById("score");
const streakEl = document.getElementById("streak");

const clearBtn = document.getElementById("clear-btn");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const speakBtn = document.getElementById("speak-btn");

// 輔助函式：將句子拆成單字並隨機打亂（保留標點在最後一個字）
function splitAndShuffle(sentence) {
  const words = sentence.split(" ");
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  return words.map((word, idx) => ({ id: idx, text: word }));
}

// 載入題目
function loadQuestion() {
  const currentQ = filteredQuestions[currentIndex];
  grammarTag.textContent = currentQ.grammar;
  progressText.textContent = `第 ${currentIndex + 1} / ${filteredQuestions.length} 題`;
  chinesePrompt.textContent = currentQ.chinese;

  selectedWords = [];
  availableWords = splitAndShuffle(currentQ.english);

  feedbackBox.classList.add("hidden");
  checkBtn.classList.remove("hidden");
  clearBtn.classList.remove("hidden");
  nextBtn.classList.add("hidden");

  renderWords();
}

// 渲染作答區與單字庫
function renderWords() {
  // 渲染作答區
  answerArea.innerHTML = "";
  if (selectedWords.length === 0) {
    answerArea.innerHTML = '<span class="placeholder">點擊下方單字卡加入句子...</span>';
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

  // 渲染單字選項區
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

// 語音朗讀功能
function speakSentence(text) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.9; // 語速稍慢，適合國中生聆聽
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
    feedbackBox.classList.add("correct");
    feedbackTitle.textContent = "🎉 答對了！太棒了！";
    score += 10;
    streak += 1;
  } else {
    feedbackBox.classList.add("wrong");
    feedbackTitle.textContent = `❌ 再加油！正確句子是：${currentQ.english}`;
    streak = 0;
  }

  feedbackExplanation.textContent = `💡 文法解析：${currentQ.explanation}`;
  scoreEl.textContent = score;
  streakEl.textContent = streak;

  // 自動唸出正確英文句子
  speakSentence(currentQ.english);

  checkBtn.classList.add("hidden");
  clearBtn.classList.add("hidden");
  nextBtn.classList.remove("hidden");
};

// 重新選字
clearBtn.onclick = () => {
  availableWords = [...availableWords, ...selectedWords];
  selectedWords = [];
  renderWords();
};

// 下一題
nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % filteredQuestions.length;
  loadQuestion();
};

// 聽發音按鈕
speakBtn.onclick = () => {
  speakSentence(filteredQuestions[currentIndex].english);
};

// 切換年級篩選
gradeSelect.onchange = () => {
  const selectedGrade = gradeSelect.value;
  filteredQuestions = selectedGrade === "all"
    ? [...questionBank]
    : questionBank.filter((q) => q.grade === selectedGrade);
  currentIndex = 0;
  loadQuestion();
};

// 初始化啟動
loadQuestion();
