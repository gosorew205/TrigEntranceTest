let correct;

function generateQuestion(){

let type=Math.floor(Math.random()*5);

if(type==0){

let opp=15+Math.floor(Math.random()*10);

let hyp=opp+Math.floor(Math.random()*5)+1;

correct=opp/hyp;

document.getElementById("question").innerHTML=
"Find sin θ if Opposite = "+opp+
" cm and Hypotenuse = "+hyp+" cm.";

}

else if(type==1){

let adj=12+Math.floor(Math.random()*10);

let hyp=adj+Math.floor(Math.random()*5)+1;

correct=adj/hyp;

document.getElementById("question").innerHTML=
"Find cos θ if Adjacent = "+adj+
" cm and Hypotenuse = "+hyp+" cm.";

}

else if(type==2){

let opp=10+Math.floor(Math.random()*20);

let adj=5+Math.floor(Math.random()*10);

correct=opp/adj;

document.getElementById("question").innerHTML=
"Find tan θ if Opposite = "+opp+
" cm and Adjacent = "+adj+" cm.";

}

else if(type==3){

let wire=15;

let angle=50;

correct=wire*Math.sin(angle*Math.PI/180);

document.getElementById("question").innerHTML=
"A wire 15 m long makes an angle of 50° with the ground. Find the height.";

}

else{

let roof=10+Math.floor(Math.random()*10);

let angle=35;

correct=roof*Math.sin(angle*Math.PI/180);

document.getElementById("question").innerHTML=
"A roof is "+roof+
" m long and inclined at 35°. Find the vertical height.";

}

document.getElementById("answer").value="";

document.getElementById("result").innerHTML="";

document.getElementById("join").style.display="none";

}

function checkAnswer(){

let user=parseFloat(document.getElementById("answer").value);

if(Math.abs(user-correct)<0.05){

document.getElementById("result").innerHTML="Correct!";

document.getElementById("join").style.display="block";

}

else{

document.getElementById("result").innerHTML=
"Wrong answer. Click Try Another Question.";

}

}

generateQuestion();