'use strict';
(() => {
const $=id=>document.getElementById(id),cn=document.documentElement.lang==='zh-CN',t=(a,b)=>cn?b:a;
const D='N NE E SE S SW W NW'.split(' '),R=[0,1,2,3,4,3,2,1],two=n=>String(n).padStart(2,'0');
const buttons=Array.from(document.querySelectorAll('[data-dir]')),imgs={};
let d=5,f=4,k='beacon',cols=8,rows=8,offset=false,raf=0,running=false,last=0,rate=8,local=null,seq=0;
const pressed=(b,z)=>b.setAttribute('aria-pressed',String(z)),say=(s,v)=>$(s).textContent=v;
function cell(row,frame,adjust){
 const flip=row>4;
 return {row:R[row],frame:(frame+(adjust&&flip&&cols%2===0?cols/2:0))%cols,flip};
}
function paste(ctx,img,ix,iy,mirror,X,Y,W,H){
 const w=img.width/cols,h=img.height/rows;
 ctx.save();ctx.imageSmoothingEnabled=false;
 ctx.translate(X+(mirror?W:0),Y);if(mirror)ctx.scale(-1,1);
 ctx.drawImage(img,ix*w,iy*h,w,h,0,0,W,H);
 ctx.restore();
}
function draw(){
 const img=k==='local'?local:imgs[k],m=cell(d,f,offset),r=rows===5?m.row:d;
 for(const [i,x,y,flip] of [[0,f,r,false],[1,m.frame,m.row,m.flip]]){
  const c=$('p'+i),ctx=c.getContext('2d'),sz=c.width;
  ctx.clearRect(0,0,sz,sz);
  if(!img||!img.width)continue;
  const a=(img.width/cols)/(img.height/rows),w=Math.round(sz*Math.min(1,a)),h=Math.round(sz*Math.min(1,1/a));
  if(k!=='local'){
   ctx.fillStyle='rgba(4,12,20,0.54)';ctx.beginPath();ctx.ellipse(sz*.50,sz*.82,sz*.21,sz*.048,0,0,Math.PI*2);ctx.fill();
  }
  paste(ctx,img,x,y,flip,Math.round((sz-w)/2),Math.round((sz-h)/2),w,h);
 }
 say('l0',D[r]+' · '+two(f+1));say('l1',D[m.row]+' · '+two(m.frame+1)+(m.flip?' ↔':''));
 say('counter',two(f+1)+' / '+two(cols));$('frame').value=String(f+1);
}
function update(){
 for(const x of buttons)pressed(x,+x.dataset.dir===d);
 document.querySelectorAll('[data-row]').forEach(x=>x.setAttribute('aria-current',String(+x.dataset.row===d)));
 for(const s of ['basic','beacon'])pressed($(s),k===s);
 say('comp',D[d]);say('ref',rows===5?t('Original source','原始素材'):t('8-row reference','8 行原图'));
 say('play',running?t('Pause','暂停'):t('Play','播放'));
 say('shift',cols%2?t('Needs even frame count','需要偶数帧'):t('Shift +','偏移 +')+cols/2+t(' frames',' 帧'));
 $('shift').disabled=cols%2!==0;pressed($('shift'),offset);
 $('frame').max=cols;$('save').disabled=!(k==='local'?local:imgs[k]);
 $('share').disabled=k==='local';
 const desc=d<5?[t('Direct','直接读取'),t('This direction uses its own row. Choose SW, W or NW to test reflection.','当前方向直接使用原行。选 SW、W 或 NW 观察镜像。')]:
 k==='local'?[t('Inspect','人工核对'),rows===5?t('No reference row for this turn. Check floor contact, leading foot and the hand holding any prop.','该方向没有独立参考行。请检查脚底、前脚和道具所在的手。'):t('Compare the original on the left with the reflection on the right. Check props, shadows and contact frames.','左图是原始方向，右图是镜像。逐帧核对道具、阴影和着地帧。')]:
 k==='beacon'?[t('Hand swap','左右手互换'),offset?t('The feet line up, but reflection moves the lamp to Pip’s left hand. Keep the original row or redraw the prop.','双脚已对齐，但灯换到了皮普的左手。保留原始行，或单独重绘道具。'):t('Reflection swaps the lamp hand and the leading foot. Turn on the half-cycle shift to isolate the hand swap.','镜像同时换了持灯的手和前脚。开启半周期偏移，单独观察手灯。')]:
 offset?[t('Feet aligned','双脚对齐'),t('Foot positions match in this walk. Inspect lighting too. Flipping the sprite also flips the highlights.','这组步行动画的脚部位置已对齐。还要核对光照，镜像也会翻转高光。')]:
 [t('Wrong foot','前脚相反'),t('The opposite foot leads. Shift four of the eight frames and check the same contact again.','前脚发生了互换。将 8 帧中的取帧位置移动 4 帧，再次核对着地姿势。')];
 say('tag',desc[0]);say('reason',desc[1]);$('verdict').dataset.pass=d<5||(k==='basic'&&offset)?'yes':'no';
 say('hint',d<5?t('Only SW, W and NW can shift.','偏移仅影响 SW、W 和 NW。'):D[d]+' ← '+D[R[d]]+t(' flipped horizontally',' 水平镜像'));
 draw();
}
function choose(s){
 k=s;cols=rows=8;f=Math.min(f,7);running=false;offset=false;last=0;seq++;
 if(local){local.close();local=null}
 $('file').value='';say('status','');say('downloadstatus','');update();
}
function loop(time){
 if(!running)return;
 if(!last)last=time;
 const step=1000/rate,n=Math.floor((time-last)/step);
 if(n){last+=n*step;f=(f+n)%cols;draw()}
 raf=requestAnimationFrame(loop);
}
function play(){cancelAnimationFrame(raf);running=!running;last=0;if(running)raf=requestAnimationFrame(loop);update()}
function scrub(n){running=false;f=(n+cols)%cols;update()}
function turn(n){d=(n+8)%8;update()}
$('play').onclick=play;$('frame').oninput=()=>scrub(+$('frame').value-1);
$('prev').onclick=()=>scrub(f-1);$('next').onclick=()=>scrub(f+1);
$('fps').onchange=()=>{rate=+$('fps').value;last=0};
$('shift').onclick=()=>{offset=!offset;update()};
for(const b of buttons)b.onclick=()=>turn(+b.dataset.dir);
for(const s of ['beacon','basic']){imgs[s]=new Image();imgs[s].onload=update;
 imgs[s].onerror=()=>{imgs[s]=null;say('downloadstatus',t('Sheet unavailable. Check the PNG path.','图集未加载，请检查文件路径。'));update()};
 imgs[s].src=s+'-8.png';$(s).onclick=()=>choose(s)}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,select,button,a,summary,textarea'))return;
 const fn={q:()=>turn(d-1),e:()=>turn(d+1),ArrowLeft:()=>scrub(f-1),ArrowRight:()=>scrub(f+1),' ':play}[e.key];
 if(fn){e.preventDefault();fn()}
});
$('try').onclick=()=>{const a=$('importer');a.hidden=!a.hidden;$('try').setAttribute('aria-expanded',String(!a.hidden))};
$('load').onclick=async()=>{
 let tmp;const req=++seq;
 try{
  const file=$('file').files[0],c=+$('cols').value,r=+$('rows').value;
  if(!file||file.size>16*1024*1024||![5,8].includes(r)||!Number.isInteger(c)||c<1||c>24)throw Error();
  const h=new DataView(await file.slice(0,24).arrayBuffer());
  if(h.getUint32(0)!==0x89504e47||h.getUint32(4)!==0x0d0a1a0a||h.getUint32(12)!==0x49484452)throw Error();
  const w=h.getUint32(16),y=h.getUint32(20);
  if(!w||!y||w>4096||y>4096||w%c||y%r||y*8/r>4096)throw Error();
  tmp=await createImageBitmap(file,{imageOrientation:'none'});
  if(req!==seq){tmp.close();return}
  if(tmp.width!==w||tmp.height!==y)throw Error();
  if(local)local.close();
  k='local';local=tmp;tmp=null;cols=c;rows=r;offset=false;running=false;f=0;
  say('status',w/c+' × '+y/r+t(' px per cell. File stays in this tab.',' 像素／格。图像仅在本标签页处理。')+(w/c!==y/r?t(' Rectangular cells. Check your row and column counts before exporting.',' 当前单格非正方形，导出前请确认行数和列数。'):''));say('downloadstatus','');update()
 }catch{if(tmp)tmp.close();if(req===seq)say('status',t('Check PNG, size, columns and row count. The previous preview is unchanged.','请检查 PNG、尺寸和行列数。仍显示上一次预览。'))}
};
$('save').onclick=()=>{
 const img=k==='local'?local:imgs[k];if(!img?.width)return;
 const c=document.createElement('canvas'),w=img.width/cols,h=img.height/rows;
 c.width=img.width;c.height=h*8;const ctx=c.getContext('2d'),name='eight-way-'+k+(offset?'-shift':'-mirror')+'.png';
 for(let i=0;i<8;i++)for(let j=0;j<cols;j++){
  const m=cell(i,j,offset);paste(ctx,img,m.frame,m.row,m.flip,w*j,h*i,w,h);
 }
 c.toBlob(blob=>{
  if(!blob)return;
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),15000);
  say('downloadstatus',t('Exported a test sheet. Rows 6–8 use reflections. Keep your originals.','已生成试验图集。第 6 至 8 行使用镜像，请保留原图。'));
 },'image/png')
};
$('share').onclick=async()=>{
 if(k==='local')return;
 const u=new URL(location.href);u.search='';u.hash=[k,D[d],f+1,Number(offset),rate].join('.');
 try{await navigator.clipboard.writeText(u.href);say('downloadstatus',t('Link copied for this frame.','已复制当前帧的链接。'))}
 catch{say('downloadstatus',u.href)}
};
const state=location.hash.slice(1).split('.');
if(['beacon','basic'].includes(state[0])&&D.includes(state[1])&&/^[1-8]$/.test(state[2])){
 k=state[0];d=D.indexOf(state[1]);f=+state[2]-1;offset=state[3]==='1';
 if([4,8,12,16,24].includes(+state[4])){$('fps').value=state[4];rate=+state[4]}
}
update();
})();
