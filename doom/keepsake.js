/* Small furniture sprites. Coordinates are local to a 64 × 48 tile. */
function furnitureArt(key){
  const dark='#372136',rim='#72373b',oak='#ae5b39',honey='#eb9951',cream='#ffe1a0';
  const r=rc,p=pa,c=ci;
  const legs=r(7,33,5,12,dark)+r(52,33,5,12,dark);
  const book=(x,y,i)=>r(x,y,5,13,['#d45639','#f7c366','#5a9a8e','#7b638e'][i%4])+r(x,y+2,5,2,cream);
  const wood=(x,y,w,h)=>r(x,y,w,h,dark)+r(x+2,y+2,w-4,h-5,oak)+r(x+2,y+2,w-4,3,honey);
  const cup=(x,y,col)=>r(x+5,y+1,4,4,col)+r(x,y,6,7,col)+r(x+1,y,5,2,rim);
  let g=el(32,43,key==='lamp'?16:29,4,'#30182975');
  switch(key){
    case 'bed':
      g+=legs+wood(2,6,12,35)+wood(4,29,57,14)+r(7,17,50,17,'#efac6b')+r(7,17,21,9,'#fff5cb')+r(8,25,17,3,'#e9bea2')+
        r(23,15,35,22,'#a23836')+r(23,15,35,11,'#df5740')+repeatArt(3,i=>r(26+i*11,15,4,22,'#ffc66c88'))+r(23,18,35,4,'#ffcd8699')+r(23,30,35,3,'#ff9a7388')+wood(55,23,8,21);break;
    case 'lamp':
      g+=c(32,18,25,'#ffbc473b')+r(20,40,24,4,dark)+r(24,38,16,3,honey)+r(30,13,5,26,rim)+r(31,14,2,24,honey)+c(32,18,6,'#fff5ae')+
        p('M17 19V14h2V9h2V3h22v6h2v5h2v5z','#e68539')+r(23,4,13,15,'#ffc05b')+r(17,16,30,4,cream)+r(43,20,1,9,honey)+r(42,28,3,4,cream);break;
    case 'table':
      g+=legs+wood(3,20,58,16)+r(7,23,50,7,honey)+r(32,21,20,7,rim)+r(34,20,18,6,cream)+r(42,20,2,6,'#b66d53')+cup(12,16,'#ffedd2')+cup(22,19,'#75cbb5');break;
    case 'sofa':
      g+=legs+r(6,8,52,34,dark,4)+r(8,10,48,22,'#b44038',3)+r(10,11,44,5,'#ff8962')+r(31,13,2,14,rim)+r(14,17,12,11,'#ffc056')+r(40,16,12,12,'#6fbcad')+r(6,27,52,12,'#983234')+r(6,27,52,5,'#f26a45')+repeatArt(2,i=>r(1+51*i,22,11,18,'#c54c42',2)+r(1+51*i,22,11,4,'#ff9163'));break;
    case 'rug':
      g+=repeatArt(6,i=>r(0,18+i*4,64,2,cream))+r(4,15,56,27,'#883347')+r(7,17,50,22,honey)+r(10,19,44,18,'#25656c')+repeatArt(3,i=>p('M'+(16+i*16)+' 22l6 6-6 6-6-6z',i===1?'#ffbb62':cream));break;
    case 'player':
      g+=legs+wood(6,23,52,19)+r(12,30,26,8,dark)+repeatArt(6,i=>r(13+i*4,30,2,8,rim))+c(48,33,4,cream)+el(28,21,20,5,'#241f35')+el(28,21,7,2,'#e4543b')+ln('M53 24V15H43L36 20',cream,3)+p('M9 9h6V3h3v7h-5v3H9zM26 14h4V7h3v8h-4v2h-3z','#ffce6a');break;
    case 'leaves':
      g+=ln('M32 40V9M32 28L18 17M32 26L47 6','#32524a',3)+[[29,7],[14,16],[46,10],[45,23],[24,22]].map(([x,y],i)=>r(x-8,y-4,16,9,'#235447',3)+r(x-5,y-7,12,8,i%2?'#8eb257':'#66a65a')+r(x-4,y-6,6,2,'#bed473')).join('')+r(22,31,20,13,'#b34d35')+r(25,32,9,11,'#f28d48')+r(19,29,26,5,cream);break;
    case 'shelf':
      g+=wood(9,1,46,44)+repeatArt(2,j=>r(13,7+j*17,38,15,dark)+repeatArt(6,i=>book(14+i*6,9+j*17,i+j)));break;
    case 'cushion':
      g+=r(10,21,44,23,'#82353e',6)+r(12,18,40,21,'#e2674a',5)+el(32,32,7,4,cream)+repeatArt(3,i=>c(24+i*8,25-(i%2)*2,2.5,cream));break;
    case 'tank':
      g+=wood(7,33,50,12)+r(8,9,48,27,'#254663')+r(11,12,42,21,'#35989d')+r(11,12,42,3,'#8aded1')+p('M11 33V22l4 5v-9l5 15M50 33V21l-5 12','#72c67e')+p('M24 19l6 3h8l5 3-5 3h-8l-6 3z','#ffab47')+r(37,23,2,2,dark)+c(45,17,2,'#acf0ee');break;
    case 'desk':
      g+=legs+wood(2,19,60,11)+wood(37,27,22,15)+r(46,33,4,2,cream)+r(9,16,18,5,cream)+r(16,15,13,2,'#515080')+repeatArt(3,i=>book(34+6*i,7,i));break;
    case 'oven':
      g+=r(15,7,34,36,dark)+r(21,0,10,10,'#533443')+r(12,8,40,4,'#805359')+r(19,17,26,19,'#a64831')+r(22,20,20,13,'#f57932')+p('M25 33v-6l5 2 4-7 5 11z','#ffe47a')+r(19,43,5,3,dark)+r(40,43,5,3,dark);break;
  }
  return g;
}

function littleOne(f,i){
  const n=Number(f?.[1])||0,h=HAIR[n],s=SKIN[n%4],coat=i?'#3b888b':'#e25337';
  return el(0,0,13,3,'#311c36aa')+rc(-7,-10,6,10,'#241b35')+rc(1,-10,6,10,'#241b35')+
    rc(-10,-19,20,13,coat)+rc(-8,-18,16,4,'#ffbb5f')+rc(-8,-31,16,14,s)+rc(-10,-33,20,8,h)+
    rc(-7,-35,14,3,h)+rc(-10,-26,4,6,h)+rc(7,-28,3,6,h)+(f?.[0]==='f'?rc(-13,-31,5,12,h):'')+
    rc(-4,-24,2,3,'#251c29')+rc(3,-24,2,3,'#251c29')+rc(-1,-19,3,1,'#af5252');
}
function tinyPup(k){
  const d=DOGS[k==='h'?1:0];
  return '<g transform="scale(.16)">'+d.tail+d.body+d.head(0)+'</g>';
}
const groupArt=(x,y,art,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+art+'</g>';
const artCanvas=(art,label)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 258" width="360" height="258" shape-rendering="crispEdges" role="img" aria-label="'+label+'">'+art+'</svg>';
function roomArt(f){
  const night=f.night,red=f.wx==='moon'||f.wx==='red',rain=f.wx==='rain',snow=f.wx==='cold',fog=f.wx==='fog';
  const r=rc;
  let g=r(0,0,360,258,'#532f3a')+repeatArt(18,i=>r(i*20,0,19,105,i%3?'#90493c':'#854039')+r(i*20+1,2,2,97,'#bb633e'))+
    r(0,94,360,12,'#3c2336')+r(0,95,360,2,'#d77b4d')+r(0,106,360,152,'#492539');
  g+=repeatArt(12,i=>repeatArt(6,j=>{
    const x=j*80-((i*37)%80),y=106+i*13;
    return r(x,y,79,12,['#8d473a','#9a503c','#a7583e','#954438'][(i+j*3)%4])+r(x,y,79,1,'#d9824c')+r(x+12,y+6,28,1,'#56283977')+r(x+50,y+8,16,1,'#ce714677');
  }));
  g+=r(0,105,360,9,'#3a1c3344')+r(0,0,360,9,'#3a2032')+r(0,8,360,3,'#c16b43')+r(0,0,9,258,'#301c30')+r(351,0,9,258,'#301c30');
  g+=r(88,11,184,74,'#371e30')+r(93,15,174,65,red?'#922f41':night?'#253461':rain||fog?'#60718b':snow?'#86a0be':'#df6350')+
    r(93,39,174,41,red?'#e64d3a':night?'#594575':rain||fog?'#9ca7ad':snow?'#e4dcd5':'#ff9953')+
    ci(217,39,16,red?'#ff7d43':night?'#faf0d7':'#ffe184')+
    repeatArt(16,i=>{const x=94+i*11,y=46+(i*13%17);return r(x,y,10,80-y,night?'#202643':'#663747')+r(x+2,y-3,5,3,'#55334a')+r(x+3,y+4,3,4,i%3?'#edac5d':'#37273b')});
  if(rain||snow||night)g+=repeatArt(19,i=>r(95+i*49%170,16+i*11%52,2,rain?8:2,'#ffffff90'));
  if(fog)g+=r(93,15,174,65,'#dddada77');
  g+=r(93,44,174,3,'#442334')+repeatArt(3,i=>r(133+i*45,14,4,68,'#442334'))+r(84,79,192,8,'#542534')+r(84,79,192,3,'#f4a258');
  g+=repeatArt(2,i=>groupArt(i?242:81,12,pa(i?'M0 0h37v71h-16V32H10V16H0z':'M0 0h37v16H27v16H16v39H0z','#295859')+r(i?25:5,0,5,70,'#41847c')+r(i?18:0,35,19,4,'#ffbf5c')));
  g+=ln('M8 15Q72 50 129 12M231 12Q288 50 351 15','#291e30',2)+repeatArt(12,i=>{
    const j=i%6,x=(i>=6?244:18)+j*19,y=19+Math.round(12*Math.sin(j*.63));
    return ci(x,y,7,'#ffce5338')+r(x-2,y-1,5,6,'#fff6ac');
  });
  g+=r(28,47,38,34,'#4a2435')+r(31,50,32,28,'#f6cb8b')+r(34,53,26,21,'#448286')+ci(52,60,4,'#ffc35e')+pa('M34 74l11-12 6 7 4-4 5 9z','#233f47');
  g+=r(291,71,49,5,'#42243a')+r(294,68,42,4,'#d47e4c')+repeatArt(3,i=>r(299+i*11,53-i%2*6,8,15+i%2*6,['#ffcd7c','#b64a42','#71ac92'][i]));
  if(night)g+=r(0,0,360,258,'#14163844');
  g+=pa('M105 106h150l62 152H43z','#ffcf551e');
  f.here.forEach((v,i)=>{if(v)g+=groupArt(165+i*30,105,littleOne(f.faces[i],i))});
  f.dogs.forEach((k,i)=>{g+=groupArt(i?103:217,72,tinyPup(k))});
  f.layout.forEach((k,i)=>{if(k)g+=groupArt(22+(i%4)*84,105+Math.floor(i/4)*50,furnitureArt(k))});
  if(f.id==='crop')g+=groupArt(130,180,rc(0,14,100,32,'#703534')+repeatArt(9,i=>ci(6+i*11,11+i%2*6,8,i%2?'#f3b551':'#d34b30')+rc(5+i*11,2+i%2*6,6,4,'#87ae48'))+repeatArt(3,i=>rc(-3,20+i*9,106,6,'#d98a40')));
  if(f.id==='duo')g+=pa('M175 56h4v3h3v-3h5v6h-2v2h-2v2h-5v-2h-2v-2h-2v-6z','#fe6271');
  return artCanvas(g,'小屋里的陈设');
}
function shotArt(f){
  if(f.pup){
    const sky=courtyard(f.wx,false,'#ed905a',ci(290,43,20,'#ffe899'));
    return artCanvas(sky+groupArt(132,212,littleOne(f.faces[f.owner],f.owner),2.6)+groupArt(173,117,tinyPup(f.pup),3.1),'遇见小狗');
  }
  return roomArt(f);
}

let chosenDecor='';

const atFlat=()=>Z.home(S,me)&&!S.p[me].slept&&!S.p[me].down;
const flatLinks=()=>`<div class="flatLinks">
  <button data-a="flatTab" data-v="indoors">${pixelIcon('home')}布置小屋</button>
  <button data-a="flatTab" data-v="album">${pixelIcon('rules')}末日相册 <span>${S.flat.photos.length}</span></button></div>`;
const flatHead=(title,dest,label)=>`<div class="flatHead">${btn('flatTab','‹ 院子','sm','yard')}<h2>${title}</h2>${btn('flatTab',label,'sm',dest)}</div>`;
const tileLabel=i=>['后排','中排','前排'][Math.floor(i/4)]+'第'+(i%4+1)+'格';
const sprite=k=>`<svg viewBox="0 0 64 48" aria-hidden="true" shape-rendering="crispEdges">${furnitureArt(k)}</svg>`;
function indoorView(){
  const furnKeys=Object.keys(Z.DECO);
  const l=S.flat.layout,ok=atFlat(),picked=ok&&Z.owned(S,chosenDecor)?chosenDecor:'',name=picked&&Z.DECO[picked][0],active=l.indexOf(picked);
  const owned=furnKeys.filter(k=>Z.owned(S,k)),locked=furnKeys.filter(k=>!Z.owned(S,k));
  const buttons=l.map((k,i)=>`<button data-a="placeHere" data-v="${i}" class="${picked&&picked===k?'marked':''}" aria-label="${tileLabel(i)}，${k?Z.DECO[k][0]:'空位'}" ${!ok||!k&&!picked?'disabled':''}>${picked&&!k?'+':''}</button>`).join('');
  const hint=!ok?'回家并醒着时才能挪家具、拍照。':picked?name+' · 点空位摆放，点家具交换。':'点屋里的家具或下方图标，再点想摆的位置。';
  return flatHead('我们的小屋','album','相册 ›')+`
    <div class="roomStage">${roomArt(Z.frameData(S))}<div class="slots ${picked?'placing':''}">${buttons}</div></div>
    <div class="flatTools"><p aria-live="polite">${hint}</p><div class="btns">${picked?btn('chooseDecor','取消','sm','')+(active>=0?btn('placeHere','收起来','sm go','-1'):''):btn('shutter','拍一张','sm go','',!ok)}</div></div>
    <section class="decorBox"><div class="boxTop"><b>家具箱</b><span>${owned.length} / ${furnKeys.length}</span></div>
    <div class="furnGrid">${owned.map(k=>`<button data-a="chooseDecor" data-v="${k}" aria-pressed="${picked===k}" ${!ok?'disabled':''}>${sprite(k)}<b>${Z.DECO[k][0]}</b><small>${l.includes(k)?'已摆放':'在箱里'}</small></button>`).join('')}</div>
    ${locked.length?`<details><summary>还差 ${locked.length} 件 · 去哪找？</summary><p>在对应地点翻出物资、武器或卡牌。每翻到 4 张这样的牌，也会补给一件还缺的家具。</p><div class="wishList">${locked.map(k=>{const [n,place,build]=Z.DECO[k];return `<div>${sprite(k)}<b>${n}</b><span>${PL[place].n}${build?' / 盖'+BU[build].n:''}</span></div>`}).join('')}</div></details>`:'<p>家具收齐了。今晚就在家里待一会儿吧。</p>'}
    <p>两个人共用一间屋。摆放不耗体力，装饰不影响建筑加成。</p></section>`;
}
const imageSrc=f=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(shotArt(f));
function albumView(){
  const a=S.flat.photos,used=a.filter(f=>f.manual).length;
  return flatHead('末日相册','indoors','小屋 ›')+`<div class="albumIntro"><p>${esc(S.p[0].n)} 和 ${esc(S.p[1].n)} · 共 ${a.length} 张</p><small>手拍 ${used}/12</small></div>
    <div class="prints">${[...a].reverse().map(f=>`<button class="print" data-a="openPrint" data-v="${esc(f.id)}"><img alt="" width="360" height="258" loading="lazy" src="${imageSrc(f)}"><b>${esc(f.title)}</b><small>第 ${f.day} 天 · ${f.manual?'手拍':WX[f.wx].n}</small></button>`).join('')}</div>
    <div class="albumTip">收获第一篮菜、遇见小狗、守住尸潮时都会自动留影。点开照片，可以保存到本机。</div>`;
}
function printView(){
  const a=S.flat.photos,j=a.findIndex(f=>f.id===modal.i),f=a[j];
  if(!f)return '<p>这张照片已经移除了。</p>'+btn('shut','返回相册');
  const nav=(i,label)=>btn('openPrint',label,'sm',a[i]?.id??'',!a[i]);
  return `<div class="photoLarge">${shotArt(f)}<h2>${esc(f.title)}</h2><small>第 ${f.day} 天 · ${WX[f.wx].n} · ${esc(S.p[0].n)} 和 ${esc(S.p[1].n)}</small><p>${esc(f.caption)}</p></div>
   <div class="photoNav">${nav(j+1,'‹ 上一张')}<span>${a.length-j} / ${a.length}</span>${nav(j-1,'下一张 ›')}</div>
   <div class="photoNav">${btn('shut','返回相册','sm')}${btn('savePrint','保存图片','go sm',f.id)}</div>
   ${f.manual&&!S.p[me].slept&&!S.p[me].down?btn('deletePrint',modal.ask?'确认从两个人的相册删除？':'删除这张手拍','sm '+(modal.ask?'bad':''),f.id):''}`;
}
async function savePrint(id){
  const f=S.flat.photos.find(x=>x.id===id);
  if(!f)return;
  const by=S.p.map(p=>p.n).join(' 和 ');
  try{
    const photo=new Image();photo.src=imageSrc(f);await photo.decode();
    const c=document.createElement('canvas');c.width=1200;c.height=1164;
    const ctx=c.getContext('2d');ctx.fillStyle='#fff0cd';ctx.fillRect(0,0,1200,1164);
    ctx.imageSmoothingEnabled=false;ctx.drawImage(photo,60,60,1080,774);
    ctx.fillStyle='#362337';ctx.font='bold 54px sans-serif';ctx.fillText(f.title,60,920,680);
    ctx.fillStyle='#9b432c';ctx.font='bold 34px sans-serif';ctx.textAlign='right';ctx.fillText('第 '+f.day+' 天 · '+WX[f.wx].n,1140,916,350);
    ctx.textAlign='left';ctx.fillStyle='#523e3e';ctx.font='36px sans-serif';
    const text=Array.from(f.caption);
    for(let i=0;i<3&&i*29<text.length;i++)ctx.fillText(text.slice(i*29,(i+1)*29).join(''),60,986+i*46,1080);
    ctx.font='bold 30px sans-serif';ctx.fillText('末日降临   /   '+by,60,1130,1080);
    const link=document.createElement('a');link.download='末日降临-第'+f.day+'天-'+f.title+'.png';link.href=c.toDataURL();link.click();
  }catch{tell('图片保存失败，可以截屏留念。')}
}
const flatActions={
  flatTab(k){sub=k;chosenDecor='';render();scrollTo(0,0)},
  chooseDecor(k){chosenDecor=k===chosenDecor?'':k;render()},
  placeHere(x){
    const i=Number(x),old=S.flat.layout[i];
    if(!chosenDecor||old===chosenDecor)return flatActions.chooseDecor(old||'');
    const k=chosenDecor;chosenDecor='';act('furnish',k,i);
  },
  shutter(){if(act('shutter')?.ok)flatActions.openPrint(S.flat.photos.at(-1).id)},
  openPrint(id){modal={k:'print',i:id};shown='';over()},
  deletePrint(id){
    if(!modal.ask){modal.ask=true;shown='';return over()}
    modal=null;shown='';act('removeShot',id);
  },
  savePrint
};
