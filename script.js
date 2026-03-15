
let username="";
let quiz = [

{
question:"What is the main goal of Data Science?",
options:["Storing data","Extracting useful insights from data","Deleting unwanted data","Formatting data"],
answer:1
},

{
question:"Which step comes first in the Data Science process?",
options:["Data Visualization","Model Building","Defining Research Goals","Data Mining"],
answer:2
},

{
question:"The process of cleaning raw data is called?",
options:["Data Mining","Data Preparation","Visualization","Warehousing"],
answer:1
},

{
question:"Which method is used to understand data patterns?",
options:["EDA","Regression","Clustering","Prediction"],
answer:0
},

{
question:"Data warehousing mainly focuses on?",
options:["Deleting data","Large data storage","Image processing","AI"],
answer:1
},

{
question:"Which type of data represents categories?",
options:["Quantitative","Qualitative","Continuous","Numerical"],
answer:1
},

{
question:"Which measure represents central value?",
options:["Variance","Mean","Range","Standard Deviation"],
answer:1
},

{
question:"Which graph shows frequency distribution?",
options:["Scatter Plot","Histogram","Line Graph","Pie Chart"],
answer:1
},

{
question:"Which measure describes variability?",
options:["Mean","Median","Standard Deviation","Mode"],
answer:2
},

{
question:"In normal distribution mean, median and mode are?",
options:["Different","Equal","Random","Zero"],
answer:1
},

{
question:"Scatter plot shows?",
options:["Distribution","Relationship between variables","Frequency","Central value"],
answer:1
},

{
question:"Correlation coefficient range is?",
options:["0 to 1","-1 to 1","0 to 100","-10 to 10"],
answer:1
},

{
question:"Correlation value +1 means?",
options:["No relation","Perfect positive relation","Weak relation","Negative relation"],
answer:1
},

{
question:"Regression line is calculated using?",
options:["Mean method","Least squares method","Median method","Average method"],
answer:1
},

{
question:"r² represents?",
options:["Variance","Coefficient of determination","Mean","Error rate"],
answer:1
},

{
question:"Which Python library handles arrays?",
options:["Pandas","NumPy","Matplotlib","Seaborn"],
answer:1
},

{
question:"Which library is used for data manipulation?",
options:["NumPy","Pandas","SciPy","Keras"],
answer:1
},

{
question:"Pivot tables are used for?",
options:["Visualization","Summarizing data","Deleting data","Prediction"],
answer:1
},

{
question:"Which library creates plots in Python?",
options:["NumPy","Pandas","Matplotlib","TensorFlow"],
answer:2
},

{
question:"Seaborn is used for?",
options:["Machine learning","Statistical visualization","Web design","Database"],
answer:1
}

];

let currentQuestion = 0;
let score = 0;

function startQuiz(){
document.getElementById("startScreen").style.display="none";
document.getElementById("quizContainer").style.display="block";
username = document.getElementById("username").value;

if(username==""){
alert("Please enter your name");
return;
}

document.getElementById("startScreen").style.display="none";
document.getElementById("quizContainer").style.display="block";

loadQuestion();
}

function loadQuestion(){

let q = quiz[currentQuestion];

document.getElementById("question").innerText = (currentQuestion+1)+". "+q.question;

document.getElementById("opt0").innerText = q.options[0];
document.getElementById("opt1").innerText = q.options[1];
document.getElementById("opt2").innerText = q.options[2];
document.getElementById("opt3").innerText = q.options[3];

}

function nextQuestion(){

let options=document.getElementsByName("option");
let selected=-1;

for(let i=0;i<options.length;i++){
if(options[i].checked){
selected=options[i].value;
options[i].checked=false;
}
}

if(selected==-1){
document.getElementById("warning").innerText="Please select an answer before continuing!";
return;
}

document.getElementById("warning").innerText="";

if(selected==quiz[currentQuestion].answer){
score++;
}

currentQuestion++;

if(currentQuestion<quiz.length){
loadQuestion();
}
else{

document.getElementById("quizContainer").style.display="none";
document.getElementById("resultScreen").style.display="block";

document.getElementById("scoreText").innerHTML=
"Your Score: "+score+" / "+quiz.length;

saveResult();

}

}
function saveResult(){

let results = JSON.parse(localStorage.getItem("quizResults")) || [];

results.push({
name: username,
score: score
});

localStorage.setItem("quizResults", JSON.stringify(results));

}
function showReport(){

document.getElementById("startScreen").style.display="none";
document.getElementById("reportScreen").style.display="block";

let results = JSON.parse(localStorage.getItem("quizResults")) || [];

let table = document.getElementById("reportTable");

table.innerHTML="";

results.forEach(function(r){

let row = "<tr><td>"+r.name+"</td><td>"+r.score+"/20</td></tr>";

table.innerHTML += row;

});

}