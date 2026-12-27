const $=id=>document.getElementById(id);
const canvas=$('canvas'),ctx=canvas.getContext('2d');let palette=[],current='#000000';
function rgbToHex(r,g,b){return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()}
function rgbToHsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0;const l=(mx+mn)/2;
if(mx!==mn){const d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);
if(mx===r)h=(g-b)/d+(g<b?6:0);else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60}
return [Math.round(h),Math.round(s*100),Math.round(l*100)]}
function drawSample(){const g=ctx.createLinearGradient(0,0,920,460);
g.addColorStop(0,'#f472b6');g.addColorStop(.5,'#facc15');g.addColorStop(1,'#38bdf8');
ctx.fillStyle=g;ctx.fillRect(0,0,920,460);
[['#14532d',180,330,110],['#7c3aed',720,140,90],['#f8fafc',480,300,60]].forEach(([c,x,y,r])=>{
ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()});$('statSize').textContent='sample'}
function show(r,g,b){current=rgbToHex(r,g,b);const [h,s,l]=rgbToHsl(r,g,b);
$('swatch').style.background=current;$('statHex').textContent=current;
$('hexOut').textContent='HEX '+current;$('rgbOut').textContent=`RGB rgb(${r}, ${g}, ${b})`;
$('hslOut').textContent=`HSL hsl(${h}, ${s}%, ${l}%)`;
if(!palette.includes(current)){palette.unshift(current);palette=palette.slice(0,24);
$('statCount').textContent=palette.length;
$('palette').innerHTML=palette.map(c=>`<span class="chip" title="${c}" data-c="${c}" style="background:${c}"></span>`).join('');
document.querySelectorAll('.chip').forEach(ch=>ch.onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(ch.dataset.c))}}
canvas.addEventListener('click',e=>{const rect=canvas.getBoundingClientRect();
const x=Math.floor((e.clientX-rect.left)*canvas.width/rect.width);
const y=Math.floor((e.clientY-rect.top)*canvas.height/rect.height);
const d=ctx.getImageData(x,y,1,1).data;show(d[0],d[1],d[2])});
function loadFile(f){if(!f)return;const img=new Image();
img.onload=()=>{canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
ctx.drawImage(img,0,0);$('statSize').textContent=img.naturalWidth+'×'+img.naturalHeight;URL.revokeObjectURL(img.src)};
img.src=URL.createObjectURL(f)}
$('fileInput').addEventListener('change',e=>loadFile(e.target.files[0]));
canvas.addEventListener('dragover',e=>e.preventDefault());
canvas.addEventListener('drop',e=>{e.preventDefault();loadFile(e.dataTransfer.files[0])});
$('sampleBtn').onclick=()=>{canvas.width=920;canvas.height=460;drawSample()};
$('copyBtn').onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(current);
$('copyPaletteBtn').onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(palette.join(', '));
drawSample();show(244,114,182);
