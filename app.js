/* ==========================================================================
   115 學年度國中技藝教育課程 — 商業與管理職群：程式設計實務
   Interactive Logic & Question Data
   ========================================================================== */

const QUIZ_DATA = {
  unit23: [
    {
      id: "u23-q1",
      num: "Q1",
      stem: "高階語言所編寫的程式原始檔，須經由下列何種程式的轉換之後，才會成為可執行檔？",
      options: [
        { key: "A", text: "編譯程式、連結程式" },
        { key: "B", text: "驅動程式、載入程式" },
        { key: "C", text: "組譯程式、驅動程式" },
        { key: "D", text: "連結程式、載入程式" }
      ],
      answer: "A",
      summary: "高階語言原始碼須先由「編譯程式 (Compiler)」轉成目的碼，再由「連結程式 (Linker)」結合函式庫，才會成為「可執行檔 (.exe)」。",
      details: [
        "<strong>(A) 正確：</strong>原始檔 (.c/.cpp) → 編譯程式轉目的檔 (.obj) → 連結程式結合系統函式庫 → 產生可執行檔 (.exe)。",
        "<strong>(B) 錯誤：</strong>驅動程式用於控制硬體裝置；載入程式是將「已完成的可執行檔」載入記憶體執行，不是產生可執行檔的步驟。",
        "<strong>(C) 錯誤：</strong>組譯程式用於翻譯「組合語言」，不是高階語言。",
        "<strong>(D) 錯誤：</strong>缺少最關鍵的「編譯程式」，原始檔無法直接進行連結。"
      ]
    },
    {
      id: "u23-q2",
      num: "Q2",
      stem: "a. 代表編譯程式原始碼、b. 代表編寫程式原始碼、c. 代表載入可執行程式碼、d. 代表產生程式目的碼、e. 代表連結程式目的碼，下列何種順序是正確的程式編寫與編譯過程？",
      options: [
        { key: "A", text: "becad" },
        { key: "B", text: "beadc" },
        { key: "C", text: "baedc" },
        { key: "D", text: "badec" }
      ],
      answer: "D",
      summary: "正確流程為 b（編寫原始碼）→ a（編譯原始碼）→ d（產生目的碼）→ e（連結目的碼成可執行檔）→ c（載入可執行程式碼執行），即 badec。",
      details: [
        "<strong>步驟 1 (b)：</strong>先由工程師「編寫程式原始碼」。",
        "<strong>步驟 2 (a)：</strong>使用編譯器「編譯程式原始碼」。",
        "<strong>步驟 3 (d)：</strong>編譯成功後「產生程式目的碼」。",
        "<strong>步驟 4 (e)：</strong>透過連結程式「連結程式目的碼」與函式庫產生可執行檔。",
        "<strong>步驟 5 (c)：</strong>由作業系統的載入程式「載入可執行程式碼」至主記憶體給 CPU 執行。"
      ]
    },
    {
      id: "u23-q3",
      num: "Q3",
      stem: "下列何者「不是」高階語言程式所會使用到的翻譯程式？ a. 組譯器　b. 編譯器　c. 直譯器　d. 口譯器",
      options: [
        { key: "A", text: "ab" },
        { key: "B", text: "ac" },
        { key: "C", text: "ad" },
        { key: "D", text: "bc" }
      ],
      answer: "C",
      summary: "高階語言使用的翻譯程式是「b. 編譯器」與「c. 直譯器」；因此「不是」的選項為「a. 組譯器（組合語言專用）」與「d. 口譯器（干擾選項）」，答案為 (C) ad。",
      details: [
        "<strong>a. 組譯器 (Assembler)：</strong>專門翻譯低階「組合語言」，不屬於高階語言翻譯程式 → <strong>符合題意（不是）</strong>。",
        "<strong>b. 編譯器 (Compiler)：</strong>高階語言翻譯程式（如 C、C++），整份原始碼一次編譯。",
        "<strong>c. 直譯器 (Interpreter)：</strong>高階語言翻譯程式（如 Python、JavaScript），逐行翻譯並執行。",
        "<strong>d. 口譯器：</strong>人類自然語言的即時口譯，並非電腦翻譯程式名稱 → <strong>符合題意（不是）</strong>。"
      ]
    },
    {
      id: "u23-q4",
      num: "Q4",
      stem: "在處理某一問題時，將解決問題的方法和程序，逐步以文字敘述或圖形表達的方式展示出來，稱之為：",
      options: [
        { key: "A", text: "演算法" },
        { key: "B", text: "系統建置" },
        { key: "C", text: "系統測試" },
        { key: "D", text: "結構化程式設計" }
      ],
      answer: "A",
      summary: "「演算法 (Algorithm)」的核心定義就是：將解決問題的明確方法與有限步驟，透過文字敘述、流程圖或虛擬碼逐步表達出來。",
      details: [
        "<strong>(A) 演算法 (Algorithm)：</strong>正確！在撰寫程式碼之前，用來規劃與呈現解題步驟的方法。",
        "<strong>(B) 系統建置：</strong>指整個資訊系統的實作與部署階段，範圍較廣。",
        "<strong>(C) 系統測試：</strong>指程式完成後檢查錯誤（除錯）與驗證功能的階段。",
        "<strong>(D) 結構化程式設計：</strong>指以循序、選擇、重複三種控制結構撰寫程式的開發方法論。"
      ]
    },
    {
      id: "u23-q5",
      num: "Q5",
      stem: "下列何者是演算法所必須具備的特性之一？",
      options: [
        { key: "A", text: "開放性（Openness）" },
        { key: "B", text: "有限性（Finiteness）" },
        { key: "C", text: "一致性（Consistency）" },
        { key: "D", text: "不可分割性（Atomicity）" }
      ],
      answer: "B",
      summary: "演算法五大必備特性為：輸入、輸出、明確性、有限性 (Finiteness)、有效性。因此正確答案為 (B)。",
      details: [
        "<strong>(B) 有限性 (Finiteness)：</strong>正確！演算法必須在有限的步驟內結束，不能無止盡執行。",
        "<strong>(A) 開放性：</strong>非演算法特性，為干擾選項。",
        "<strong>(C) 一致性 與 (D) 不可分割性：</strong>這兩者是「資料庫交易管理 (ACID)」的特性（Atomicity、Consistency、Isolation、Durability），同學常在此混淆！"
      ]
    }
  ],
  unit25: [
    {
      id: "u25-q1",
      num: "Q1",
      stem: "設計程式時，為表達流程圖或演算法所代表的指令執行過程，可以使用一種介於自然語言與程式語言之間的表示法，稱之為：",
      options: [
        { key: "A", text: "二進碼" },
        { key: "B", text: "對照碼" },
        { key: "C", text: "機器碼" },
        { key: "D", text: "虛擬碼" }
      ],
      answer: "D",
      summary: "「虛擬碼 (Pseudocode)」是一種介於人類自然語言（中/英文）與正式程式語言之間的非正式寫法，專門用來清楚描述演算法邏輯。",
      details: [
        "<strong>(D) 虛擬碼 (Pseudocode)：</strong>正確！不拘泥於特定語言的嚴格標點符號語法，既好閱讀又方便轉成各種正式程式碼。",
        "<strong>(A) 二進碼 / (C) 機器碼：</strong>皆為由 0 與 1 組成的底層數位編碼，人類極難直接閱讀。",
        "<strong>(B) 對照碼：</strong>非演算法表示法之專有名詞。"
      ]
    },
    {
      id: "u25-q2",
      num: "Q2",
      stem: "下列何者「不是」描述演算法的方式？",
      options: [
        { key: "A", text: "文字敘述" },
        { key: "B", text: "流程圖" },
        { key: "C", text: "虛擬碼" },
        { key: "D", text: "甘特圖" }
      ],
      answer: "D",
      summary: "常見描述演算法的方式為：文字敘述、流程圖、虛擬碼。而「甘特圖 (Gantt Chart)」是專案管理的時程排程圖表，無法描述演算法。",
      details: [
        "<strong>(A) 文字敘述：</strong>用條列式自然語言說明步驟（如第 3 題的敘述①②③）。",
        "<strong>(B) 流程圖 (Flowchart)：</strong>用標準幾何圖形（橢圓、矩形、菱形、箭頭）視覺化執行順序與分支。",
        "<strong>(C) 虛擬碼 (Pseudocode)：</strong>結合自然語言與程式結構的精簡寫法。",
        "<strong>(D) 甘特圖 (Gantt Chart)：</strong>正確答案！它是專案進度控管工具（橫軸為時間、縱軸為任務），不是演算法表示法。"
      ]
    },
    {
      id: "u25-q3",
      num: "Q3",
      stem: "以下是「奇偶數判別」演算法的 3 個敘述：敘述①：輸入一個正整數值 N；敘述②：如果 R=1，則輸出 N 為奇數，否則輸出 N 為偶數；敘述③：將 N 除以 2，求餘數 R；下列何者是正確的演算法執行步驟？",
      options: [
        { key: "A", text: "①③②" },
        { key: "B", text: "①②③" },
        { key: "C", text: "③②①" },
        { key: "D", text: "③①②" }
      ],
      answer: "A",
      summary: "依照程式設計基本 IPO（輸入 → 處理 → 輸出）架構：先①輸入 N → 再③計算餘數 R → 最後②判斷 R 是否為 1 並輸出結果，即 ①③②。",
      details: [
        "<strong>第一步（敘述① Input）：</strong>必須先輸入正整數 N，電腦才有資料可以運算。",
        "<strong>第二步（敘述③ Process）：</strong>必須先將 N 除以 2 算出餘數 R，否則下一步根本不知道 R 是多少。",
        "<strong>第三步（敘述② Output）：</strong>根據 R 是否等於 1（奇數除以 2 餘 1，偶數餘 0）判斷並輸出結果。",
        "<strong>小秘訣：</strong>遇到步驟排序題，先找「輸入資料」放最前，再找「算式處理」，最後找「判斷輸出」！"
      ]
    },
    {
      id: "u25-q4",
      num: "Q4",
      stem: "程式設計師通常不使用機器語言來撰寫程式，其原因是：",
      options: [
        { key: "A", text: "機器語言可讀性差" },
        { key: "B", text: "機器語言須經編譯才能執行" },
        { key: "C", text: "機器語言執行速度慢" },
        { key: "D", text: "機器語言指令功能少" }
      ],
      answer: "A",
      summary: "機器語言全由二進位 0 與 1 構成，雖然 CPU 可直接執行且速度最快，但對人類極難閱讀、記憶與維護（可讀性極差），故選 (A)。",
      details: [
        "<strong>(A) 機器語言可讀性差：</strong>正確！滿螢幕的 01011001 難以撰寫與除錯，且換一種 CPU 架構就得全部重寫。",
        "<strong>(B) 錯誤：</strong>機器語言「不需要」編譯，CPU 可直接執行。",
        "<strong>(C) 錯誤：</strong>機器語言不須額外翻譯，是所有程式語言中「執行速度最快」的。",
        "<strong>(D) 錯誤：</strong>所有高階語言最終都是轉換成機器語言指令集來完成功能，並非指令功能少。"
      ]
    },
    {
      id: "u25-q5",
      num: "Q5",
      stem: "CPU 可直接執行的語言為：",
      options: [
        { key: "A", text: "BASIC 語言" },
        { key: "B", text: "組合語言" },
        { key: "C", text: "機器語言" },
        { key: "D", text: "高階語言" }
      ],
      answer: "C",
      summary: "CPU 內部由電子邏輯閘構成，只認識高/低電位對應的二進位 0 與 1，因此唯一能直接執行的就是「機器語言 (Machine Language)」。",
      details: [
        "<strong>(C) 機器語言：</strong>正確！由二進位碼 0、1 組成，CPU 可直接解碼與執行。",
        "<strong>(A) BASIC 語言 / (D) 高階語言：</strong>BASIC 本身就是早期經典的高階語言，高階語言皆須經編譯器或直譯器轉換成機器語言才能執行。",
        "<strong>(B) 組合語言：</strong>雖屬低階語言，但仍包含英文助記碼（如 ADD、MOV），須透過組譯器轉成機器語言後 CPU 才能執行。"
      ]
    }
  ]
};

// State
let currentMode = "study"; // "study" | "quiz"
const userSelections = {}; // { questionId: "A" | "B" | ... }

/* ==========================================================================
   1. Render Quiz Cards
   ========================================================================== */
function renderQuizSection(containerId, questions) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = questions.map((q) => {
    const selected = userSelections[q.id];
    const showSolution = currentMode === "study" || Boolean(selected);

    const badgeHtml = showSolution
      ? `<span class="q-answer-badge">✔ 正解：(${q.answer})</span>`
      : `<span class="q-answer-badge hidden-mode">❓ 點選選項作答</span>`;

    const optionsHtml = q.options.map((opt) => {
      let cls = "opt-btn";
      if (currentMode === "study") {
        if (opt.key === q.answer) cls += " is-correct";
      } else if (selected) {
        if (opt.key === q.answer) cls += " is-correct";
        else if (opt.key === selected) cls += " is-wrong";
      }
      return `
        <button class="${cls}" data-qid="${q.id}" data-opt="${opt.key}">
          <span class="opt-key">${opt.key}</span>
          <span>${opt.text}</span>
        </button>
      `;
    }).join("");

    const detailItems = q.details.map((d) => `<li>${d}</li>`).join("");

    return `
      <article class="q-card" data-card="${q.id}">
        <div class="q-top">
          <div class="q-num-wrap">
            <span class="q-num">${q.num}</span>
            <p class="q-stem">${q.stem}</p>
          </div>
          ${badgeHtml}
        </div>
        <div class="options-grid">
          ${optionsHtml}
        </div>
        <div class="q-explain ${showSolution ? "" : "is-collapsed"}">
          <div class="explain-title">💡 詳細解析與選項剖析</div>
          <p>${q.summary}</p>
          <ul class="explain-list">${detailItems}</ul>
        </div>
      </article>
    `;
  }).join("");
}

function renderAllQuizzes() {
  renderQuizSection("quiz-unit-23", QUIZ_DATA.unit23);
  renderQuizSection("quiz-unit-25", QUIZ_DATA.unit25);
  updateScorePill();
}

function updateScorePill() {
  const pill = document.getElementById("quizScorePill");
  const resetBtn = document.getElementById("btnResetQuiz");
  const allQuestions = [...QUIZ_DATA.unit23, ...QUIZ_DATA.unit25];

  if (currentMode === "study") {
    pill.textContent = "✅ 學習單總題數：10 題（解答與詳解全展開）";
    resetBtn.style.display = "none";
    return;
  }

  resetBtn.style.display = "inline-flex";
  let answered = 0;
  let correct = 0;
  allQuestions.forEach((q) => {
    if (userSelections[q.id]) {
      answered++;
      if (userSelections[q.id] === q.answer) correct++;
    }
  });
  pill.textContent = `🎯 測驗進度：${answered} / ${allQuestions.length} 題 ｜ 答對：${correct} 題`;
}

// Event delegation for option clicks
document.addEventListener("click", (e) => {
  const optBtn = e.target.closest(".opt-btn");
  if (!optBtn) return;

  if (currentMode === "study") {
    showToast("💡 目前為解答模式，切換至「自我測驗模式」即可互動答題計分！");
    return;
  }

  const qid = optBtn.dataset.qid;
  const opt = optBtn.dataset.opt;
  userSelections[qid] = opt;
  renderAllQuizzes();
});

// Mode switching
document.getElementById("modeStudy").addEventListener("click", () => {
  currentMode = "study";
  document.getElementById("modeStudy").classList.add("active");
  document.getElementById("modeQuiz").classList.remove("active");
  renderAllQuizzes();
});

document.getElementById("modeQuiz").addEventListener("click", () => {
  currentMode = "quiz";
  document.getElementById("modeQuiz").classList.add("active");
  document.getElementById("modeStudy").classList.remove("active");
  renderAllQuizzes();
  showToast("🎯 已切換為自我測驗模式！點擊任一選項立即核對答案");
});

document.getElementById("btnResetQuiz").addEventListener("click", () => {
  Object.keys(userSelections).forEach((k) => delete userSelections[k]);
  renderAllQuizzes();
  showToast("↺ 測驗紀錄已清空，重新挑戰吧！");
});

/* ==========================================================================
   2. Interactive Compilation Pipeline (Unit 1 - Q1 & Q2)
   ========================================================================== */
const PIPELINE_STEPS = [
  {
    title: "步驟 1（選項 b）編寫程式原始碼：",
    desc: "程式設計師使用高階語言（如 C、C++、Java）撰寫人類容易閱讀的原始程式碼（Source Code），此時電腦 CPU 還無法直接看懂。",
    code: "Source Code (.c / .cpp)"
  },
  {
    title: "步驟 2（選項 a）編譯程式原始碼：",
    desc: "呼叫「編譯程式 (Compiler)」檢查語法是否正確，並將高階語言原始碼翻譯成底層機器指令格式。",
    code: "Compiler → Syntax Check & Translate"
  },
  {
    title: "步驟 3（選項 d）產生程式目的碼：",
    desc: "編譯成功後產生尚未整合外部函式庫的「目的碼 (Object Code)」，副檔名通常為 .obj 或 .o。",
    code: "Object Code (.obj / .o)"
  },
  {
    title: "步驟 4（選項 e）連結程式目的碼：",
    desc: "透過「連結程式 (Linker)」將目的碼與所需的系統函式庫（如輸入輸出函式）結合，正式誕生「可執行檔」！（這正是第 1 題的關鍵！）",
    code: "Linker + Libraries → app.exe"
  },
  {
    title: "步驟 5（選項 c）載入可執行程式碼：",
    desc: "當使用者點擊執行時，作業系統的「載入程式 (Loader)」將 .exe 可執行檔從硬碟載入主記憶體 (RAM)，交由 CPU 執行！",
    code: "Loader → RAM → CPU Execution"
  }
];

let pipelineTimer = null;

function setPipelineStep(index) {
  const nodes = document.querySelectorAll("#pipelineTrack .pipe-node");
  nodes.forEach((n, idx) => n.classList.toggle("active", idx === index));

  const info = PIPELINE_STEPS[index];
  const detailBox = document.getElementById("pipeDetailBox");
  detailBox.innerHTML = `
    <div class="pipe-detail-text">
      <strong>${info.title}</strong>${info.desc}
    </div>
    <div class="pipe-detail-code">${info.code}</div>
  `;
}

document.querySelectorAll("#pipelineTrack .pipe-node").forEach((node) => {
  node.addEventListener("click", () => {
    if (pipelineTimer) {
      clearInterval(pipelineTimer);
      pipelineTimer = null;
    }
    setPipelineStep(Number(node.dataset.step));
  });
});

document.getElementById("btnPlayPipeline").addEventListener("click", () => {
  if (pipelineTimer) clearInterval(pipelineTimer);
  let step = 0;
  setPipelineStep(0);
  pipelineTimer = setInterval(() => {
    step++;
    if (step >= PIPELINE_STEPS.length) {
      clearInterval(pipelineTimer);
      pipelineTimer = null;
      return;
    }
    setPipelineStep(step);
  }, 1150);
});

/* ==========================================================================
   3. Interactive Odd/Even Algorithm Simulator (Unit 2 - Q1, Q2, Q3)
   ========================================================================== */
const CODE_VIEWS = {
  pseudo: [
    "START",
    "  INPUT 正整數 N               // 敘述①：輸入",
    "  SET R = N MOD 2              // 敘述③：除以 2 求餘數",
    "  IF R == 1 THEN               // 敘述②：條件判斷",
    "    OUTPUT N + \" 為奇數\"",
    "  ELSE",
    "    OUTPUT N + \" 為偶數\"",
    "END"
  ],
  text: [
    "【開始】準備執行奇偶數判別演算法",
    "步驟 1（敘述①）：輸入一個正整數值 N",
    "步驟 2（敘述③）：將 N 除以 2，求出餘數 R",
    "步驟 3（敘述②）：檢查餘數 R 是否等於 1？",
    "  ↳ 若 R = 1，則輸出「N 為奇數」",
    "  ↳ 否則（R = 0），",
    "  ↳ 輸出「N 為偶數」",
    "【結束】完成判別"
  ],
  python: [
    "# 奇偶數判別演算法 Python 實作",
    "N = int(input('請輸入正整數 N: '))  # 敘述①",
    "R = N % 2                         # 敘述③",
    "if R == 1:                        # 敘述②",
    "    print(f'{N} 為奇數')",
    "else:",
    "    print(f'{N} 為偶數')",
    "# 程式執行結束"
  ]
};

let currentCodeView = "pseudo";
let simTimeouts = [];

function renderCodeView(activeLine = -1) {
  const box = document.getElementById("codeDisplay");
  const lines = CODE_VIEWS[currentCodeView];
  box.innerHTML = lines.map((line, i) => `
    <div class="code-line ${i === activeLine ? "active-line" : ""}">${escapeHtml(line)}</div>
  `).join("");
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

document.querySelectorAll(".code-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".code-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    currentCodeView = tab.dataset.codeView;
    renderCodeView();
  });
});

function clearFlowchartHighlights() {
  document.querySelectorAll(".fc-node").forEach((n) => {
    n.classList.remove("active", "done-odd", "done-even");
  });
}

function runOddEvenSimulation(nVal) {
  simTimeouts.forEach((t) => clearTimeout(t));
  simTimeouts = [];

  const n = Math.floor(Number(nVal));
  const consoleEl = document.getElementById("simConsole");
  if (!Number.isFinite(n) || n <= 0) {
    consoleEl.textContent = "⚠️ 請輸入大於 0 的正整數 N！";
    return;
  }

  const r = n % 2;
  const isOdd = r === 1;
  clearFlowchartHighlights();

  const steps = [
    {
      node: "fc-start",
      line: 0,
      log: `> [START] 啟動「奇偶數判別」演算法...`
    },
    {
      node: "fc-step1",
      line: 1,
      log: `> [敘述① 輸入] 讀取正整數 N = ${n}`
    },
    {
      node: "fc-step3",
      line: 2,
      log: `> [敘述③ 處理] 計算 ${n} ÷ 2 = ${Math.floor(n / 2)} 餘 ${r} → 得餘數 R = ${r}`
    },
    {
      node: "fc-step2",
      line: 3,
      log: `> [敘述② 判斷] 檢查 R == 1？目前 R = ${r} → 條件${isOdd ? "成立 (True)" : "不成立 (False)"}`
    },
    {
      node: isOdd ? "fc-odd" : "fc-even",
      line: isOdd ? 4 : 6,
      finalClass: isOdd ? "done-odd" : "done-even",
      log: `> [輸出結果] ✅ 數值 ${n} 為「${isOdd ? "奇數 (Odd)" : "偶數 (Even)"}」！執行順序：① → ③ → ②`
    },
    {
      node: "fc-end",
      line: 7,
      keepPrev: true,
      log: `> [END] 執行完畢！N = ${n}（R = ${r}）→ 判定結果：${n} 為【${isOdd ? "奇數" : "偶數"}】✔`
    }
  ];

  steps.forEach((s, idx) => {
    const timer = setTimeout(() => {
      if (!s.keepPrev) clearFlowchartHighlights();
      const el = document.getElementById(s.node);
      if (el) {
        el.classList.add("active");
        if (s.finalClass) el.classList.add(s.finalClass);
      }
      renderCodeView(s.line);
      consoleEl.textContent = s.log;
    }, idx * 780);
    simTimeouts.push(timer);
  });
}

document.getElementById("btnRunOddEven").addEventListener("click", () => {
  runOddEvenSimulation(document.getElementById("oddEvenInput").value);
});

document.querySelectorAll("[data-preset-n]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = btn.dataset.presetN;
    document.getElementById("oddEvenInput").value = val;
    runOddEvenSimulation(val);
  });
});

/* ==========================================================================
   4. Binary Machine Language Previewer (Unit 2 - Q4 & Q5)
   ========================================================================== */
function updateBinaryPreview() {
  const input = document.getElementById("binaryInput").value;
  const output = document.getElementById("binaryOutput");
  if (!input) {
    output.textContent = "（請在上方輸入英文字母或數字）";
    return;
  }
  const bits = Array.from(input)
    .map((ch) => ch.charCodeAt(0).toString(2).padStart(8, "0"))
    .join(" ");
  output.textContent = bits;
}

document.getElementById("binaryInput").addEventListener("input", updateBinaryPreview);

/* ==========================================================================
   5. Copy to Clipboard, Lightbox Modal, Print & Nav Highlight
   ========================================================================== */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

document.querySelectorAll("[data-copy-target]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const targetEl = document.getElementById(btn.dataset.copyTarget);
    if (!targetEl) return;
    const text = targetEl.innerText.trim();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast("✅ 已複製範本內容，可直接貼上或參考手寫！");
    } catch {
      showToast("⚠️ 無法自動複製，請手動選取文字複製");
    }
  });
});

// Lightbox Modal
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");

document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    modalImg.src = trigger.dataset.openModal;
    modalTitle.textContent = trigger.dataset.modalTitle || "原始學習單檢視";
    modal.classList.add("open");
  });
});

document.getElementById("btnCloseModal").addEventListener("click", () => {
  modal.classList.remove("open");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.classList.remove("open");
});

// Print button
document.getElementById("btnPrint").addEventListener("click", () => window.print());

// Scrollspy for Navbar links
const navLinks = document.querySelectorAll(".nav-links a");
const trackedSections = ["unit-23", "unit-25", "sim-odd-even", "original-sheets"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 140;
  let activeId = "unit-23";
  trackedSections.forEach((sec) => {
    if (sec.offsetTop <= scrollPos) activeId = sec.id;
  });
  navLinks.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
  });
}, { passive: true });

/* ==========================================================================
   Init
   ========================================================================== */
renderAllQuizzes();
renderCodeView();
updateBinaryPreview();
