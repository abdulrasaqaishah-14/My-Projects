/**
 * quiz.js
 * Optimized for Manual Navigation, Answer Persistence, and a 5-Minute Global Timer
 */

const dataToUse = window.quizData || []; 

let currentIdx = 0;
let userAnswers = []; 
let totalSeconds = 300; // 5 Minutes
let timerInterval = null;

// Select Elements
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backBtn');
const quizScreen = document.getElementById('quizScreen');
const startScreen = document.getElementById('startScreen');
const optionsGrid = document.getElementById('optionsGrid');
const timerDisplay = document.getElementById('timer');

// 1. Start Quiz Logic
if (startBtn) {
    startBtn.onclick = () => {
        startScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');
        loadQuestion();
        startGlobalTimer(); 
    };
}

// 2. Global Timer Logic
function startGlobalTimer() {
    timerInterval = setInterval(() => {
        totalSeconds--;

        let mins = Math.floor(totalSeconds / 60);
        let secs = totalSeconds % 60;
        
        if (timerDisplay) {
            timerDisplay.innerText = `Time Left: ${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }

        // Warning at 2 minutes left (120s) as per your logic
        if (totalSeconds <= 120 && timerDisplay) {
            timerDisplay.classList.add('text-red-500', 'animate-pulse');
        }

        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            alert("Time's up! Your quiz is being submitted automatically.");
            showResults();
        }
    }, 1000);
}

// 3. Main Question Display Logic
function loadQuestion() {
    if (currentIdx >= dataToUse.length) return showResults();

    const data = dataToUse[currentIdx];
    const currentNumber = currentIdx + 1;
    const totalQuestions = dataToUse.length;
    
    // UPDATED: Numbering display logic
    document.getElementById('questionText').innerText = `${currentNumber}. ${data.q}`;
    document.getElementById('questionNum').innerText = `Question ${currentNumber} of ${totalQuestions}`;
    document.getElementById('progressBar').style.width = `${(currentNumber / totalQuestions) * 100}%`;
    
    backBtn.disabled = currentIdx === 0;
    nextBtn.innerText = currentIdx === totalQuestions - 1 ? "Finish" : "Next";

    optionsGrid.innerHTML = '';
    data.a.forEach((opt, i) => {
        const btn = document.createElement('button');
        let btnClasses = "answer-btn w-full p-5 text-left rounded-2xl border-2 font-bold transition-all ";
        
        if (userAnswers[currentIdx] === i) {
            btnClasses += "border-indigo-600 bg-indigo-50 text-indigo-900 shadow-md";
        } else {
            btnClasses += "border-slate-100 text-slate-700 hover:border-slate-300 bg-white";
        }

        btn.className = btnClasses;
        btn.innerText = opt;
        
        btn.onclick = () => {
            userAnswers[currentIdx] = i;
            loadQuestion(); 
        };
        
        optionsGrid.appendChild(btn);
    });
}

// 4. Navigation Controls
nextBtn.onclick = () => {
    if (currentIdx < dataToUse.length - 1) {
        currentIdx++;
        loadQuestion();
    } else {
        showResults();
    }
};

backBtn.onclick = () => {
    if (currentIdx > 0) {
        currentIdx--;
        loadQuestion();
    }
};

// 5. Final Scoring Logic
function showResults() {
    clearInterval(timerInterval);

    let finalScore = 0;
    dataToUse.forEach((item, index) => {
        if (userAnswers[index] === item.correct) {
            finalScore++;
        }
    });

    document.getElementById('quizScreen').classList.add('hidden');
    const resultScreen = document.getElementById('resultScreen');
    
    if (resultScreen) {
        resultScreen.classList.remove('hidden');
        document.getElementById('scoreText').innerText = `${finalScore}/${dataToUse.length}`;
        
        const remark = document.getElementById('remark');
        const percentage = (finalScore / dataToUse.length) * 100;

        if (percentage === 100) remark.innerText = "Perfect Score! You're a genius! 🌟";
        else if (percentage >= 70) remark.innerText = "Great job! You passed with flying colors. 👍";
        else if (percentage >= 50) remark.innerText = "Good effort! Keep practicing. 📚";
        else remark.innerText = "Keep studying and try again! 💪";
    }
}

// 6. Keyboard Support
document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        if (!startScreen.classList.contains('hidden')) {
            startBtn.click();
        } 
        else if (!quizScreen.classList.contains('hidden')) {
            nextBtn.click();
        }
    }
});