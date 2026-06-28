const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

function moveButton(){

const maxX = window.innerWidth - 140;
const maxY = window.innerHeight - 70;

const x = Math.random()*maxX;
const y = Math.random()*maxY;

noBtn.style.position="fixed";
noBtn.style.left=x+"px";
noBtn.style.top=y+"px";

}

// Desktop
noBtn.addEventListener("mouseover",moveButton);

// Android
noBtn.addEventListener("touchstart",function(e){

e.preventDefault();

moveButton();

});

// Just in case
noBtn.addEventListener("click",function(e){

e.preventDefault();

moveButton();

});

// YES
yesBtn.onclick=function(){

window.location="celebrate.html";

};