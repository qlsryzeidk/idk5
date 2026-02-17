const canvas=document.getElementById("rain");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let drops=[];
for(let i=0;i<400;i++){
drops.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
l:Math.random()*20,
s:Math.random()*5+5
});
}

function draw(){
ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.strokeStyle="rgba(174,194,224,0.5)";
for(let i=0;i<drops.length;i++){
let d=drops[i];
ctx.beginPath();
ctx.moveTo(d.x,d.y);
ctx.lineTo(d.x,d.y+d.l);
ctx.stroke();
d.y+=d.s;
if(d.y>canvas.height){
d.y=-20;
d.x=Math.random()*canvas.width;
}
}
}
setInterval(draw,30);
