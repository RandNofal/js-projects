

const questions = [
    {
        text: "what is 2+2 ?",
        answers: ["1", "2", "3", "4"],
        correct: "4"
    },
    {
        text: "what is 5+3 ?",
        answers: ["6", "7", "8", "9"],
        correct: "8"
    },
    {
        text: "what is 10-4 ?",
        answers: ["4", "5", "6", "7"],
        correct: "6"
    },
    {
        text: "what is 3+4 ?",
        answers: ["5", "6", "7", "8"],
        correct: "7"
    },
    {
        text: "what is 9-5 ?",
        answers: ["2", "3", "4", "5"],
        correct: "4"
    },
    {
        text: "what is 6+2 ?",
        answers: ["7", "8", "9", "10"],
        correct: "8"
    },
    {
        text: "what is 12-7 ?",
        answers: ["4", "5", "6", "7"],
        correct: "5"
    },
    {
        text: "what is 4+5 ?",
        answers: ["7", "8", "9", "10"],
        correct: "9"
    },
    {
        text: "what is 15-6 ?",
        answers: ["8", "9", "10", "11"],
        correct: "9"
    },
    {
        text: "what is 7+6 ?",
        answers: ["11", "12", "13", "14"],
        correct: "13"
    }
];

let numOfQ = 0;
let score = 0;
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const progressElement = document.getElementById("progress");
const result = document.getElementById("result");
let answeredFlag = false;
const reset = document.getElementById("reset");
reset.addEventListener("click", function () {
    numOfQ = 0;
    score = 0;
    result.textContent = "";
    progressElement.textContent = "";
    showQuestion(numOfQ);
})
const next = document.getElementById("next");
function showQuestion(num) {
    reset.style.display = "none";
    next.style.display = "";
    questionElement.textContent = questions[num].text;
    answeredFlag = false;
    for (let i = 0; i < questions[num].answers.length; i++) {
        const button = document.createElement("button");
        button.textContent = questions[num].answers[i];
        button.addEventListener("click", function () {
            if (answeredFlag) {
                return;
            }
            if (button.textContent === questions[num].correct) {
                result.textContent = "Correct!";
                button.classList.add("correct");
                score = score + 1;
            }
            else {
                result.textContent = "Wrong!";
                button.classList.add("wrong");
                for (let child of answersElement.children) {
                    if (child.textContent === questions[num].correct) {
                        child.classList.add("correct");
                        break;
                    }
                }
            }
            answeredFlag = true;

        })
        answersElement.appendChild(button);
    }
    progressElement.textContent = "Question " + (num + 1) + " of " + (questions.length)
}

showQuestion(0);
next.addEventListener("click", function () {
    if (!answeredFlag) {
        return;
    }
    numOfQ = numOfQ + 1;
    answersElement.textContent = "";
    result.textContent = "";
    if (numOfQ === questions.length) {
        result.textContent = "Quiz finished";
        questionElement.textContent = "";
        next.style.display = "none";
        progressElement.textContent = "Your Score is " + score + "/" + questions.length;
        reset.style.display = "block";
    }
    else {
        showQuestion(numOfQ);
    }
})