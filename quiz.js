const questions = [
    { question: "Apa kepanjangan dari CPU?", options: ["Central Process Unit","Central Processing Unit","Control Processing Unit","Central Processor Utility"], answer: "Central Processing Unit" },
    { question: "Bahasa pemrograman untuk pengembangan web?", options: ["HTML","CSS","JavaScript","Semua benar"], answer: "Semua benar" },
    { question: "Perangkat keras penyimpan data permanen?", options: ["RAM","ROM","Hard Disk","Cache"], answer: "Hard Disk" },
    { question: "Sistem operasi open source populer?", options: ["Windows","Linux","MacOS","DOS"], answer: "Linux" },
    { question: "Yang termasuk DBMS?", options: ["MySQL","Oracle","MongoDB","Semua benar"], answer: "Semua benar" },
    { question: "HTML digunakan untuk?", options: ["Membuat struktur web","Memberi gaya web","Menjalankan server","Menyimpan data"], answer: "Membuat struktur web" },
    { question: "RAM singkatan dari?", options: ["Random Access Memory","Read Access Memory","Run Access Memory","Real Allocation Memory"], answer: "Random Access Memory" },
    { question: "JavaScript berjalan di sisi?", options: ["Client","Server","Client & Server","Tidak ada"], answer: "Client & Server" },
    { question: "Bahasa untuk desain tampilan web?", options: ["CSS","PHP","Python","Java"], answer: "CSS" },
    { question: "Fungsi utama firewall?", options: ["Mempercepat internet","Melindungi jaringan","Menambah bandwidth","Mengatur penyimpanan"], answer: "Melindungi jaringan" }
  ];
  
  let currentQuestion = 0;
  let score = 0;
  let playerName = "";
  
  const welcomeBox = document.getElementById("welcome");
  const quizBox = document.getElementById("quiz");
  const startBtn = document.getElementById("startBtn");
  const nameInput = document.getElementById("playerName");
  
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const resultEl = document.getElementById("result");
  
  // Tombol mulai
  startBtn.addEventListener("click", () => {
    const nameVal = nameInput.value.trim();
    if (nameVal === "") {
      alert("Silakan masukkan nama terlebih dahulu!");
      return;
    }
    playerName = nameVal;
    welcomeBox.classList.add("hidden");
    quizBox.classList.remove("hidden");
    loadQuestion();
  });
  
  function loadQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = `${currentQuestion + 1}. ${q.question}`;
    optionsEl.innerHTML = "";
    q.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.className = "option";
      btn.addEventListener("click", () => handleAnswer(btn, q.answer));
      optionsEl.appendChild(btn);
    });
    resultEl.textContent = "";
  }
  
  function handleAnswer(button, correct) {
    const allBtns = document.querySelectorAll(".option");
    allBtns.forEach(b => b.disabled = true);
  
    if (button.textContent === correct) {
      button.style.background = "#b6fcb6";
      score++;
    } else {
      button.style.background = "#ffb3b3";
      allBtns.forEach(b => {
        if (b.textContent === correct) b.style.background = "#b6fcb6";
      });
    }
  
    setTimeout(() => {
      currentQuestion++;
      if (currentQuestion < questions.length) {
        loadQuestion();
      } else {
        saveScore();
        showResult();
      }
    }, 1000);
  }
  
  function saveScore() {
    const entry = { name: playerName, score: score };
    let leaderboard = JSON.parse(localStorage.getItem("leaderboardTI")) || [];
    leaderboard.push(entry);
  
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 10);
  
    localStorage.setItem("leaderboardTI", JSON.stringify(leaderboard));
  }
  
  function showResult() {
    questionEl.textContent = "🎉 Kuis Selesai!";
    optionsEl.innerHTML = "";
  
    const leaderboard = JSON.parse(localStorage.getItem("leaderboardTI")) || [];
  
    let boardHtml = `<h3>🏆 10 Skor Terbaik</h3><ol>`;
    leaderboard.forEach((item, idx) => {
      boardHtml += `<li><span>${idx + 1}. ${item.name}</span><strong>${item.score}</strong></li>`;
    });
    boardHtml += "</ol>";
  
    resultEl.innerHTML = `
      <div class="final-score">
        <p><strong>Skor Anda:</strong> ${score} / ${questions.length}</p>
        ${boardHtml}
      </div>
    `;
  
    const restartBtn = document.createElement("button");
    restartBtn.id = "restartBtn";
    restartBtn.textContent = "🔄 Ulangi Kuis";
    restartBtn.addEventListener("click", restartQuiz);
    resultEl.appendChild(restartBtn);
  }
  
  function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    playerName = "";
  
    nameInput.value = "";
    quizBox.classList.add("hidden");
    welcomeBox.classList.remove("hidden");
    resultEl.innerHTML = "";
  }
  