const canvas=document.getElementById("confetti");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

const pieces=[];

for(let i=0;i<180;i++){

pieces.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height-canvas.height,

size:5+Math.random()*8,

speed:2+Math.random()*4,

vx:(Math.random()-.5)*2,

color:`hsl(${Math.random()*360},100%,60%)`

});

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

pieces.forEach(p=>{

ctx.fillStyle=p.color;

ctx.fillRect(p.x,p.y,p.size,p.size);

p.y+=p.speed;

p.x+=p.vx;

if(p.y>canvas.height){

p.y=-20;

p.x=Math.random()*canvas.width;

}

});

requestAnimationFrame(draw);

}

draw();

function hearts(){

const h=document.createElement("div");

h.className="heart";

h.innerHTML="❤️";

h.style.position="fixed";

h.style.left=Math.random()*100+"vw";

h.style.bottom="-50px";

h.style.fontSize=(20+Math.random()*35)+"px";

h.style.animation="float 8s linear";

document.body.appendChild(h);

setTimeout(()=>h.remove(),8000);

}

setInterval(hearts,250);