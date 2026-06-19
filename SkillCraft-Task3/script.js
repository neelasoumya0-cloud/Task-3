const quizData = [

{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"Home Tool Markup Language",
"Hyperlinks Text Markup Language",
"Hyper Tool Multi Language"
],
answer:"Hyper Text Markup Language"
},

{
question:"Which language is used for styling web pages?",
options:[
"Python",
"Java",
"CSS",
"C++"
],
answer:"CSS"
},

{
question:"Which language adds interactivity to websites?",
options:[
"JavaScript",
"HTML",
"SQL",
"XML"
],
answer:"JavaScript"
},

{
question:"Which HTML tag is used for links?",
options:[
"<img>",
"<a>",
"<p>",
"<h1>"
],
answer:"<a>"
},

{
question:"What does CSS stand for?",
options:[
"Creative Style Sheets",
"Cascading Style Sheets",
"Computer Style Sheets",
"Colorful Style Sheets"
],
answer:"Cascading Style Sheets"
}

];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

const questionEl =
document.getElementById("question");

const optionsEl =
document.getElementById("options");

const progressEl =
document.getElementById("progress");

const progressText =
document.getElementById("progress-text");

function loadQuestion(){

const q = quizData[currentQuestion];

questionEl.textContent = q.question;

optionsEl.innerHTML = "";

progressText.textContent =
`Question ${currentQuestion + 1} of ${quizData.length}`;

progressEl.style.width =
`${((currentQuestion)/quizData.length)*100}%`;

q.options.forEach(option => {

const btn =
document.createElement("button");

btn.classList.add("option");

btn.textContent = option;

btn.onclick = () => {

document
.querySelectorAll(".option")
.forEach(b => b.classList.remove("selected"));

btn.classList.add("selected");

selectedAnswer = option;
};

optionsEl.appendChild(btn);

});

}

document
.getElementById("next-btn")
.addEventListener("click", () => {

if(selectedAnswer === ""){
alert("Please select an answer");
return;
}

if(
selectedAnswer ===
quizData[currentQuestion].answer
){
score++;
}

currentQuestion++;
selectedAnswer = "";

if(currentQuestion < quizData.length){

loadQuestion();

}else{

showResult();

}

});

function showResult(){

document
.querySelector(".quiz-box")
.classList.add("hide");

document
.getElementById("result-box")
.classList.remove("hide");

document
.getElementById("score")
.textContent =
`Your Score: ${score}/${quizData.length}`;

let message = "";

if(score === 5){
message = "Excellent! 🎉";
}
else if(score >= 3){
message = "Good Job! 👍";
}
else{
message = "Keep Practicing! 💪";
}

document
.getElementById("message")
.textContent = message;

}

function restartQuiz(){

currentQuestion = 0;
score = 0;
selectedAnswer = "";

document
.querySelector(".quiz-box")
.classList.remove("hide");

document
.getElementById("result-box")
.classList.add("hide");

loadQuestion();

}

loadQuestion();