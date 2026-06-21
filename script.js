
let focus=true;
let seconds=1500;
let timer=null;

function update(){
let m=Math.floor(seconds/60);
let s=seconds%60;
document.getElementById('time').innerText=
String(m).padStart(2,'0')+":"+String(s).padStart(2,'0');
}

function startTimer(){
if(timer) return;
timer=setInterval(()=>{
seconds--;
update();
if(seconds<=0){
clearInterval(timer);
timer=null;
focus=!focus;
seconds=focus?1500:300;
document.getElementById('status').innerText=focus?'집중 시간':'휴식 시간';
alert(focus?'집중 시작!':'휴식 시작!');
update();
}
},1000);
}

function resetTimer(){
clearInterval(timer);
timer=null;
focus=true;
seconds=1500;
document.getElementById('status').innerText='집중 시간';
update();
}

update();
