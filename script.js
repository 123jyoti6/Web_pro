// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// ---------------- Game Gallery ----------------
const games = [
    {name: "Game A", genre: "action", rating: 4.5, img: "download (11).jpg"},
    {name: "Game B", genre: "adventure", rating: 4.0, img: "download (12).jpg"},
    {name: "Game C", genre: "puzzle", rating: 4.8, img: "EGS_TombRaiderGAMEOFTHEYEAREDITION_CrystalDynamics_S1_2560x1440-0c41fcc8db62992e8d098d304b2277f8.jpeg.jpg"},
    {name: "Game D", genre: "action", rating: 4.2, img: "download (12)2.jpg"},
];
const gameContainer = document.getElementById('gameContainer');
const genreFilter = document.getElementById('genre');

function displayGames(filter="all") {
    gameContainer.innerHTML = "";
    const filteredGames = filter === "all" ? games : games.filter(g => g.genre === filter);
    filteredGames.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <img src="${game.img}" alt="${game.name}">
            <h3>${game.name}</h3>
            <p>Genre: ${game.genre}</p>
            <p>Rating: ${game.rating}</p>
        `;
        gameContainer.appendChild(card);
    });
}
displayGames();
genreFilter.addEventListener('change', () => displayGames(genreFilter.value));

// ---------------- Quiz ----------------
const quizData = [
    {question: "Which game is an action game?", options: ["Game A", "Game B", "Game C"], answer: "Game A"},
    {question: "Which game is a puzzle game?", options: ["Game B", "Game C", "Game D"], answer: "Game C"}
];
const quizContainer = document.getElementById('quizContainer');
const quizScore = document.getElementById('quizScore');
const submitQuiz = document.getElementById('submitQuiz');

quizData.forEach((q, index) => {
    const div = document.createElement('div');
    div.innerHTML = `<p>${q.question}</p>`;
    q.options.forEach(opt => {
        div.innerHTML += `<input type="radio" name="q${index}" value="${opt}"> ${opt} <br>`;
    });
    quizContainer.appendChild(div);
});

submitQuiz.addEventListener('click', () => {
    let score = 0;
    quizData.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && selected.value === q.answer) score++;
    });
    quizScore.textContent = `Your Score: ${score} / ${quizData.length}`;
});

// ---------------- Rock-Paper-Scissors ----------------
let rpsScore = 0;
const rpsButtons = document.querySelectorAll('.rpsBtn');
const computerMoveDisplay = document.getElementById('computerMove');
const rpsResult = document.getElementById('rpsResult');
const rpsScoreDisplay = document.getElementById('rpsScore');
const rpsResetBtn = document.getElementById('rpsResetBtn');

function getComputerMove() {
    const moves = ["Rock", "Paper", "Scissors"];
    return moves[Math.floor(Math.random() * moves.length)];
}

function playRPS(playerMove) {
    const computerMove = getComputerMove();
    computerMoveDisplay.textContent = computerMove;

    if (playerMove === computerMove) {
        rpsResult.textContent = "It's a Draw!";
    } else if (
        (playerMove === "Rock" && computerMove === "Scissors") ||
        (playerMove === "Paper" && computerMove === "Rock") ||
        (playerMove === "Scissors" && computerMove === "Paper")
    ) {
        rpsResult.textContent = "You Win!";
        rpsScore++;
    } else {
        rpsResult.textContent = "You Lose!";
        rpsScore = rpsScore > 0 ? rpsScore - 1 : 0;
    }

    rpsScoreDisplay.textContent = rpsScore;
}

rpsButtons.forEach(btn => {
    btn.addEventListener('click', () => playRPS(btn.getAttribute('data-move')));
});

rpsResetBtn.addEventListener('click', () => {
    rpsScore = 0;
    rpsScoreDisplay.textContent = rpsScore;
    rpsResult.textContent = "Make your move!";
    computerMoveDisplay.textContent = "?";
});

// ---------------- Logout functionality ----------------
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    if(confirm("Are you sure you want to logout?")) {
        localStorage.removeItem("user");
        localStorage.removeItem("pass");
        window.location.href = "login.html";
    }
  });
}
