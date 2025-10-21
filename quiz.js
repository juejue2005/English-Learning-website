const questions = [
    {
        question : "Why does the kite want to go to the moon?",
        answers: [
            {text : "To see the stars" , correct : false},
            {text : "To visit its friend" , correct : false},
            {text : "To explore the sky" , correct : true},
            {text : "To bring back the moonlight" , correct : false},

        ]
    },
    {
        question : " Who tries to help the kite reach the moon?",
        answers: [
            {text : " The sun" , correct : false },
            {text : "The wind" , correct : true},
            {text : "A bird" , correct : false},
            {text : " A cloud" , correct : false},

        ]
    },
    {
         question : " What challenge does the kite face on its journey?",
        answers: [
            {text : "Running out of string" , correct : false},
            {text : " Getting caught in a tree" , correct : false},
            {text : " Being afraid of heights" , correct :false},
            {text : "The wind blowing it off course" , correct : true},

        ]
    },
    {
         question : "  What lesson does the kite learn at the end?",
        answers: [
            {text : "Dreams are impossible" , correct : false},
            {text : "The moon is too far away" , correct : false},
            {text : "Patience and help can achieve great things" , correct : true},
            {text : "Always stay on the ground" , correct : true},

        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex  = 0;
let score = 0;
function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.
    question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while (answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true" ;
    if (isCorrect){
        selectedBtn.classList.add("correct");
        score++;

    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button=> {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");

        }
        button.disabled = "ture";
    });
    nextButton.style.display = "block";
}


function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}


nextButton.addEventListener("click", () =>{
    if (currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();