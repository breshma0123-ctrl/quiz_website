const quiz = [
{
question:"1. What is the capital of India?",
options:["Mumbai","Delhi","Chennai","Kolkata"],
answer:1
},
{
question:"2. Which planet is called the Red Planet?",
options:["Earth","Mars","Venus","Jupiter"],
answer:1
},
{
question:"3. Who invented the telephone?",
options:["Newton","Edison","Alexander Graham Bell","Tesla"],
answer:2
},
{
question:"4. Which is the largest ocean?",
options:["Indian","Atlantic","Pacific","Arctic"],
answer:2
},
{
question:"5. HTML stands for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Tool Markup Language",
"Home Tool Markup Language"
],
answer:0
}
];

let currentQuestion = 0;
let score = 0;

function loadQuestion(){
document.getElementById("question").innerHTML = quiz[currentQuestion].question;

let options = document.getElementsByClassName("option");

for(let i=0;i<4;i++){
options[i].innerHTML = quiz[currentQuestion].options[i];
}
}

function checkAnswer(selected){

if(selected==quiz[currentQuestion].answer){
score++;
}

nextQuestion();
}

function nextQuestion(){

currentQuestion++;

if(currentQuestion<quiz.length){
loadQuestion();
}
else{
document.getElementById("quiz").innerHTML =
"<h2>Quiz Completed!</h2>" +
"<h3>Your Score: "+score+" / "+quiz.length+"</h3>";
}
}

loadQuestion();