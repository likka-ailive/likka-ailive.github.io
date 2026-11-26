// 获取画布和画笔 / Get the canvas and drawing context
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusText = document.getElementById('status');
const controls = document.getElementById('controls');
let bird = {x:100, y:280, width:30, height:25, vy:0};
let state = 'READY', score = 0, best = 0, pipes = [];
// 课堂跟做第 8 步：开口 240，速度 1.5 / Guide step 8: gap 240, speed 1.5
let gravity = 0.35, flapSpeed = -6, gap = 240, speed = 1.5;
let moveBird = () => {}, movePipes = () => {}, drawPipes = () => {};
let onFlap = () => {}, drawEffects = () => {}, afterScore = () => {};
let saveBest = () => {}, clearEffects = () => {};
// 背景和地面 / Background and ground
function background() {
  const sky = ctx.createLinearGradient(0,0,0,550);
  sky.addColorStop(0,'#a6ddf4'); sky.addColorStop(1,'#e9f8ea');
  ctx.fillStyle=sky; ctx.fillRect(0,0,400,600);
  ctx.fillStyle='white';
  for (const x of [35,190,340]) {ctx.beginPath(); ctx.ellipse(x,90,35,13,0,0,Math.PI*2); ctx.fill();}
  ctx.fillStyle='#80b55b';ctx.fillRect(0,550,400,10);
  ctx.fillStyle='#c5a279';ctx.fillRect(0,560,400,40);
}
let drawBird = () => {};
function endGame() {
  if(state !== 'PLAYING') return;
  state='GAME_OVER'; best=Math.max(best,score); saveBest();
}
function reset() {
  state='READY'; bird.y=280; bird.vy=0; pipes=[]; score=0; clearEffects();
}
// 每秒进行六十次物理更新 / Run physics at sixty steps per second
let previous=0, elapsed=0;
function frame(time) {
  elapsed += Math.min((time-previous)/1000,0.05); previous=time;
  while(elapsed >= 1/60) {moveBird(); movePipes(); elapsed-=1/60;}
  background();drawPipes();drawEffects();drawBird();
  ctx.fillStyle=nightOn()?'#f4f7fb':'#27213c';ctx.font='bold 22px Arial';ctx.textAlign='center';
  ctx.fillText(`Score ${score}   Best ${best}`,200,40);
  if(state!=='PLAYING') {ctx.font='bold 24px Arial';ctx.fillText(state==='READY'?'Ready to fly':'Game over',200,225);}
  requestAnimationFrame(frame);
}

// 画出小鸟 / Draw the bird
drawBird = () => {
  ctx.fillStyle='#ffc946'; ctx.beginPath();
  ctx.ellipse(bird.x+15,bird.y+12.5,15,12.5,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#27213c';ctx.beginPath();ctx.arc(bird.x+21,bird.y+8,3,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ec7936';ctx.fillRect(bird.x+25,bird.y+12,5,4);
};

// 输入与重力 / Input and gravity
function flap() {
  if(state==='GAME_OVER') {reset();return;}
  state='PLAYING';bird.vy=flapSpeed;onFlap();
}
document.addEventListener('keydown',e=>{
  if(e.code==='Space' && !['SELECT','BUTTON','INPUT'].includes(e.target.tagName)) {
    e.preventDefault(); if(!e.repeat) flap();
  }
});
canvas.addEventListener('pointerdown',()=>{canvas.focus();flap();});
moveBird = () => {
  if(state!=='PLAYING') return;
  bird.vy+=gravity;bird.y+=bird.vy;
  if(bird.y<0) {bird.y=0;bird.vy=0;}
  if(bird.y+bird.height>=550) {bird.y=550-bird.height;endGame();}
};
statusText.textContent='Press Space to start. Press again to flap. After a crash, press once to reset.';

// 生成和移动管道 / Create and move pipes
function createPipe() {
  const top=70+Math.random()*(550-gap-140);
  pipes.push({x:400,top,bottom:top+gap,scored:false});
}
movePipes = () => {
  if(state!=='PLAYING') return;
  for(const p of pipes) p.x-=speed;
  pipes=pipes.filter(p=>p.x+60>0);
  if(!pipes.length || pipes[pipes.length-1].x<170) createPipe();
};
let pipeLabels=['',''];
drawPipes = () => {
  for(const p of pipes) {
    ctx.fillStyle='#478354';ctx.fillRect(p.x,0,60,p.top);ctx.fillRect(p.x,p.bottom,60,550-p.bottom);
    ctx.fillStyle='#74b779';ctx.fillRect(p.x,p.top-12,60,12);ctx.fillRect(p.x,p.bottom,60,12);
    ctx.fillStyle='white';ctx.textAlign='center';ctx.font='10px Arial';
    ctx.fillText(pipeLabels[0],p.x+30,p.top-24);ctx.fillText(pipeLabels[1],p.x+30,p.bottom+30);
  }
};

// 检查碰撞并且只计分一次 / Check collisions and score only once
const movePipesWithoutHits=movePipes;
movePipes=()=>{
  movePipesWithoutHits();
  if(state!=='PLAYING') return;
  for(const p of pipes) {
    const overlap=bird.x+bird.width>p.x && bird.x<p.x+60;
    if(overlap && (bird.y<p.top || bird.y+bird.height>p.bottom)) {endGame();return;}
    if(!p.scored && p.x+60<bird.x) {p.scored=true;score++;afterScore();}
  }
};

// 保存到当前浏览器 / Save in this browser
const storageKey='aie1101-bird-best';
document.getElementById('saveNote').textContent='Best score is saved in this browser at this address.';
try {best=Math.max(0,Number(localStorage.getItem(storageKey))||0);}
catch {document.getElementById('saveNote').textContent='Storage unavailable. Best score lasts until you close this page.';}
saveBest=()=>{
  try {localStorage.setItem(storageKey,String(best));}
  catch {document.getElementById('saveNote').textContent='Storage unavailable. Best score lasts until you close this page.';}
};

// 跳跃粒子和音效 / Jump particles and sound
let particles=[], audio=null, soundOn=false;
const soundButton=document.createElement('button');soundButton.textContent='Sound off';controls.append(soundButton);
soundButton.onclick=()=>{soundOn=!soundOn;soundButton.textContent=soundOn?'Sound on':'Sound off';};
onFlap=()=>{
  for(let i=0;i<8;i++) particles.push({x:bird.x,y:bird.y+20,vx:-1-Math.random()*2,vy:Math.random()*2,life:1});
  if(!soundOn) return;
  try {
    audio=audio||new AudioContext();audio.resume().catch(()=>{});
    const tone=audio.createOscillator(),volume=audio.createGain();
    tone.connect(volume);volume.connect(audio.destination);
    tone.frequency.setValueAtTime(600,audio.currentTime);
    tone.frequency.exponentialRampToValueAtTime(300,audio.currentTime+0.08);
    volume.gain.setValueAtTime(0.06,audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001,audio.currentTime+0.1);
    tone.start();tone.stop(audio.currentTime+0.1);
  } catch {soundButton.textContent='Sound unavailable';soundOn=false;}
};
const moveBirdWithoutParticles=moveBird;
moveBird=()=>{
  moveBirdWithoutParticles();
  for(const p of particles) {p.x+=p.vx;p.y+=p.vy;p.life-=1/30;}
  particles=particles.filter(p=>p.life>0);
};
drawEffects=()=>{for(const p of particles){ctx.globalAlpha=p.life;ctx.fillStyle='#179fb7';ctx.fillRect(p.x,p.y,5,5);}ctx.globalAlpha=1;};
clearEffects=()=>{particles=[];};

// 三个主题与经典小鸟 / Three themes and the classic bird
const classicBird=drawBird;
const skins=[
  {name:'Classic',need:0,labels:['','']},
  {name:'Boss',need:1,labels:['Overtime','Meetings']},
  {name:'Coder',need:2,labels:['Bug','Deadline']},
  {name:'Crypto',need:3,labels:['Market','Volatility']}
];
let skin=0;
const label=document.createElement('label');label.textContent='Character ';label.htmlFor='skin';controls.append(document.createElement('br'),label);
const picker=document.createElement('select');picker.id='skin';controls.append(picker);
for(const s of skins) {const option=document.createElement('option');option.textContent=s.name;picker.append(option);}
picker.onchange=()=>{skin=picker.selectedIndex;pipeLabels=skins[skin].labels;reset();};
drawBird=()=>{
  if(skin===0) {classicBird();return;}
  ctx.fillStyle=skin===3?'#e8b741':'#634585';ctx.fillRect(bird.x,bird.y,30,25);
  ctx.textAlign='center';ctx.fillStyle='white';ctx.font='bold 17px Arial';
  if(skin===1) {
    ctx.fillStyle='#f4c49d';ctx.beginPath();ctx.arc(bird.x+15,bird.y+10,8,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#27213c';ctx.fillRect(bird.x+9,bird.y+7,12,3);
    ctx.fillStyle='white';ctx.fillRect(bird.x+13,bird.y+18,4,7);
  } else {ctx.fillText(skin===2?'<>':'$',bird.x+15,bird.y+19);}
};

// 期中改动从这里开始 / Midterm changes start here
// 1. 新角色是 skins 数组里的一个对象 / 1. The new character is one object in the skins array
skins.push({name:'Jiarui', need:2, labels:['Homework','Exam']});
const jiaruiOption=document.createElement('option');
picker.append(jiaruiOption);

// 2. best 小于 need 时，这个选项不能选 / 2. An option stays locked while best is below need
const unlockNote=document.createElement('small');
controls.append(unlockNote);
function refreshUnlocks() {
  const stillLocked=[];
  for(let i=0;i<skins.length;i++) {
    const locked=best<skins[i].need;
    picker.options[i].disabled=locked;
    picker.options[i].textContent=locked ? skins[i].name+' (need '+skins[i].need+')' : skins[i].name;
    if(locked) stillLocked.push(skins[i].name+' needs '+skins[i].need);
  }
  unlockNote.textContent=stillLocked.length ? stillLocked.join('. ')+'.' : 'All characters are unlocked.';
}
const midtermKey='aie1101-midterm-bird-best';
try {best=Math.max(0,Number(localStorage.getItem(midtermKey))||0);} catch {}
saveBest=()=>{
  try {localStorage.setItem(midtermKey,String(best));}
  catch {document.getElementById('saveNote').textContent='Storage unavailable. Best score lasts until you close this page.';}
  refreshUnlocks();
};
refreshUnlocks();

// Jiarui 用自己的画法，不走 Boss / Coder / Crypto / Jiarui has its own drawing
const drawClassroomBird=drawBird;
drawBird=()=>{
  if(skins[skin].name!=='Jiarui') {drawClassroomBird();return;}
  ctx.fillStyle='#2f6fed';ctx.fillRect(bird.x,bird.y,30,25);
  ctx.fillStyle='white';ctx.font='bold 16px Arial';ctx.textAlign='center';
  ctx.fillText('J',bird.x+15,bird.y+18);
};

// 3. Exam 改变两个数字：开口和速度 / 3. Exam changes two numbers: gap and speed
let examMode=false;
const modeButton=document.createElement('button');
controls.append(document.createElement('br'),modeButton);
function applyDifficulty() {
  if(examMode) {gap=150; speed=2.8; modeButton.textContent='Exam: gap 150, speed 2.8';}
  else {gap=240; speed=1.5; modeButton.textContent='Chill: gap 240, speed 1.5';}
}
modeButton.onclick=()=>{examMode=!examMode; applyDifficulty(); reset();};
applyDifficulty();

// 4. 分数到 15 以后，管道开口上下移动 / 4. After score 15, the gap moves up and down
let waveTime=0;
const movePipesBeforeWave=movePipes;
movePipes=()=>{
  if(state==='PLAYING' && score>=15) {
    waveTime+=0.045;
    for(const p of pipes) {
      if(p.homeTop===undefined) {
        p.homeTop=p.top;
        p.phase=-waveTime+Math.random()*0.4;
      }
      let nextTop=p.homeTop+Math.sin(waveTime+p.phase)*48;
      const minTop=70;
      const maxTop=550-gap-80;
      if(nextTop<minTop) nextTop=minTop;
      if(nextTop>maxTop) nextTop=maxTop;
      p.top=nextTop;
      p.bottom=nextTop+gap;
    }
  }
  movePipesBeforeWave();
};
const drawEffectsBeforeNotice=drawEffects;
drawEffects=()=>{
  drawEffectsBeforeNotice();
  if(score>=15 && state==='PLAYING') {
    ctx.fillStyle=nightOn()?'#f4f7fb':'#27213c';ctx.font='bold 16px Arial';ctx.textAlign='center';
    ctx.fillText('Pipes are moving',200,68);
  }
};

// 5. 每 10 分切换白天和黑夜 / 5. Switch day and night every 10 points
function nightOn() {
  return Math.floor(score/10)%2===1;
}
const drawDayBackground=background;
background=function() {
  if(!nightOn()) {drawDayBackground();return;}
  const sky=ctx.createLinearGradient(0,0,0,550);
  sky.addColorStop(0,'#071422');sky.addColorStop(1,'#16324a');
  ctx.fillStyle=sky;ctx.fillRect(0,0,400,600);
  ctx.fillStyle='#f4f7fb';
  for(const star of [[40,70],[90,140],[150,55],[210,120],[280,48],[330,150],[360,80]]) {
    ctx.beginPath();ctx.arc(star[0],star[1],2,0,Math.PI*2);ctx.fill();
  }
  ctx.fillStyle='#1d4d38';ctx.fillRect(0,550,400,10);
  ctx.fillStyle='#2a241c';ctx.fillRect(0,560,400,40);
};
const drawDayPipes=drawPipes;
drawPipes=()=>{
  if(!nightOn()) {drawDayPipes();return;}
  for(const p of pipes) {
    ctx.fillStyle='#d7f5e3';ctx.fillRect(p.x,0,60,p.top);ctx.fillRect(p.x,p.bottom,60,550-p.bottom);
    ctx.fillStyle='#f4fff8';ctx.fillRect(p.x,p.top-12,60,12);ctx.fillRect(p.x,p.bottom,60,12);
    ctx.fillStyle='#f4f7fb';ctx.textAlign='center';ctx.font='10px Arial';
    ctx.fillText(pipeLabels[0],p.x+30,p.top-24);ctx.fillText(pipeLabels[1],p.x+30,p.bottom+30);
  }
};

// 在此添加下一段代码 / ADD_NEXT_FEATURE_HERE
requestAnimationFrame(frame);
