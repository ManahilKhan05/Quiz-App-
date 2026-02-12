const quizData = [
    {
        question: "Which creature is known for turning people to stone with its gaze?",
        options: ["Medusa", "Vampire", "Werewolf", "Dragon"],
        answer: "Medusa"
    },
    {
        question: "What mythical creature is half man and half horse?",
        options: ["Python", "Griffin", "Unicorn", "Centaur"],
        answer: "Centaur"
    },
    {
        question: "Which creature guards treasures and breathes fire?",
        options: ["Dragon", "Phoenix", "Basilisk", "Griffin"],
        answer: "Dragon"
    },
    {
        question: "Which creature is known for singing to lure sailors to their doom?",
        options: ["Siren", "Mermaid", "Kraken", "Cyclops"],
        answer: "Siren"
    },
    {
        question: "Which creature is said to drink blood?",
        options: ["Vampire", "Werewolf", "Zombie", "Ghost"],
        answer: "Vampire"
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;
const timerEl = document.getElementById('time');
const questionEl = document.querySelector('.question');
const optionsEl = document.querySelector('.options');
const resultEl = document.querySelector('.result');
const scoreEl = document.getElementById('score');
const restartBtn = document.querySelector('.restart-btn');

// Function to load the question
function loadQuestion() {
    if (currentQuestion >= quizData.length) {
        endQuiz();
        return;
    }
    clearInterval(timerInterval);
    timeLeft = 30;
    timerEl.textContent = timeLeft;
    startTimer();
    const currentQuiz = quizData[currentQuestion];
    questionEl.textContent = currentQuiz.question;
    optionsEl.innerHTML = ''; // Clear previous options
    currentQuiz.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('option');
        button.textContent = option;
        button.onclick = () => checkAnswer(option);
        optionsEl.appendChild(button);
    });
}

// Check the answer
function checkAnswer(selectedOption) {
    const buttons = optionsEl.querySelectorAll('.option');
    const correctAnswer = quizData[currentQuestion].answer;

    // Disable all buttons and show colors
    buttons.forEach(button => {
        button.classList.add('disabled');
        if (button.textContent === correctAnswer) {
            button.classList.add('correct');
        } else if (button.textContent === selectedOption && selectedOption !== correctAnswer) {
            button.classList.add('wrong');
        }
    });

    if (selectedOption === correctAnswer) {
        score++;
    }

    // Short delay so the user can see the feedback
    setTimeout(() => {
        currentQuestion++;
        loadQuestion();
    }, 1000);
}

// Start the timer
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}

// End the quiz and show the results
function endQuiz() {
    clearInterval(timerInterval);
    questionEl.style.display = 'none';
    optionsEl.style.display = 'none';
    resultEl.style.display = 'block';
    scoreEl.textContent = score;
    restartBtn.style.display = 'block';

    // Store information in database
    const user = firebase.auth().currentUser;
    if (user) {
        firebase.database().ref('quizScores/' + user.uid).push({
            email: user.email,
            score: score,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        }).then(() => {
            console.log("Score saved successfully!");
        }).catch((error) => {
            console.error("Error saving score: ", error);
        });
    }
}

// Restart the quiz
restartBtn.addEventListener('click', () => {
    // Reset variables
    currentQuestion = 0;
    score = 0;
    timeLeft = 30;
    timerEl.textContent = timeLeft;

    // Reset the display
    questionEl.style.display = 'block';
    optionsEl.style.display = 'flex'; // Ensure options are displayed correctly
    resultEl.style.display = 'none';
    restartBtn.style.display = 'none';

    // Load the first question
    loadQuestion();
});

// Authentication Listener
firebase.auth().onAuthStateChanged((user) => {
    if (user) {
        // User is signed in
        document.getElementById('user-email').textContent = user.email;
        loadQuestion();
    } else {
        // No user is signed in, redirect to login
        window.location.href = "form.html";
    }
});

function logout() {
    firebase.auth().signOut().then(() => {
        window.location.href = "form.html";
    }).catch((error) => {
        alert("Error logging out: " + error.message);
    });
}
