const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],img=k=>'assets/'+k+'.webp',types=['全部','场景原画','建筑设计','道具设计','SLG']
const works=[
['star','星界',1,'科幻场景','宇航员背后的蓝光指向峡谷，远处的通讯塔与行星构成两道尺度不同的地标。切换制作阶段，观察光色和景深怎样改变视线。','无 UI 成品','star-clay 白模','star-raw 未调色渲染','star-ui 带 UI 版本'],
['harbor','锈铁港',1,'工业场景','起重机和瞭望塔标定了港口的高度，错开的集装箱围出地面通道。设计从俯视角度推敲掩体、制高点与视野的关系。','港口全景','harbor-light 明度与白模','harbor-props 建筑与道具拆解'],
['hall','幽穹秘殿的烛光',1,'幻想场景','人物停在冷色的门边，提灯照出石阶和衣摆。构图从三种机位中选定了贴近人物的横向视角。','场景成品','hall-boards 镜头与明度探索'],
['theatre','手术台',1,'科幻场景','顶灯照亮手术台的环形结构，另一束光来自身着防护服的人物。散落的器材将视线带回画面中心。','场景成品','theatre-draft 构图草案与设备','theatre-process 分层渲染'],
['park','游乐园',1,'风格化场景','以高饱和色和圆角造型统一摩天轮、风扇和摆锤。玩偶的身高也为每种游乐设施提供了尺度参照。','乐园全景','wheel 摩天轮','fan 风扇机关','hammer 摆锤'],
['pact','暗月契约',1,'幻想场景','两侧石柱框出巨翼的轮廓。画面保留大面积暗部，让台阶尽头的冷光落在视线中央。','色彩稿','pact-light 明度稿'],
['gate','科幻公交站',2,'科幻建筑','一座名为 Time Gate 的公交站。灯杆、售货机、座椅和外露线缆围绕等车的人展开。','材质与单体','gate-parts 部件与三视图'],
['gas','废土加油站',2,'建筑单体','褪色的招牌和倾斜的雨棚构成主要轮廓。立面、白模与光伏板细节记录了从结构到材质的过程。','建筑成品','gas-sheet 立面与模型'],
['spring','鎏金泉塔',2,'建筑单体','从四瓣水池的平面向上延伸，金色纹饰依次出现在池缘、出水口和塔冠。','材质与纹饰','spring-sheet 立面与平面'],
['watch','最后的守望者',1,'末世场景','从残破的建筑内部望向城区，窗框与人物形成暗色前景。明度稿保留了烟柱和远处楼群的层次。','色彩稿','watch-light 明度稿'],
['sleep','星眠舱',1,'科幻室内','舷窗外是行星，舱内的灯带、休眠床和水母缸围合出一个小尺度的生活空间。','室内氛围'],
['kit','医疗箱与弹药箱',3,'科幻道具','通过提手、护角、箱体比例和识别色区分两种用途。人物剪影用于对照携带尺度。','道具设定']
].map(([id,title,cat,tag,desc,cap,...s])=>({id,title,cat,tag,desc,pics:[[id,cap],...s.map(x=>x.split(/ (.*)/).slice(0,2))]}))
const buildings=[["hearth","主城大熔炉","Central Furnace","供暖","把发亮的圆形炉膛置于主轴，两侧塔楼和宽阶向它收拢，让玩家从雪地里一眼认出聚落的供热中心。",["主视图","正立面","侧立面","背立面","俯视图"]],["mammoth","猛犸猎人小屋","Mammoth Hunter’s Lodge","狩猎","一对象牙向外弯出入口，头骨与厚毛皮压住屋顶轮廓，让狩猎战利品直接成为建筑的一部分。",["主视图","背面全景","正立面","右立面","左立面","背立面","俯视图"]],["greenhouse","极地供暖温室","Heated Greenhouse","种植","玻璃穹顶把暖灯下的绿叶展露在雪地上，即使从高处俯看，也能辨认出聚落里种植食物的地方。",["主视图","温室作物","穹顶积雪","背面全景"]],["drill","冰层钻探站","Ice Drilling Station","采掘","用橙红色钻机环抱蓝色冰井，把机械的尺度和开采的深度集中在一个圆形轮廓里。",["主视图","正立面","侧立面","背立面","俯视图"]],["clinic","医疗站","Medical Station","医疗","把红十字放在高出门廊的山墙上，再用暖窗照亮入口，让雪夜里赶来的居民从远处就能找到救治点。",["主视图","背面全景","入口门廊","供暖设备","屋顶细节","正立面","右立面"]],["sawmill","蒸汽锯木厂","Steam Sawmill","木材","让巨型圆锯露出木棚正面，原木和切好的板材分置两端，顺着黄色机架就能读出木料的加工顺序。",["主视图","正立面","侧立面","背立面","俯视图"]],["boiler","燃煤锅炉房","Coal-Fired Boiler House","供热","从露天煤箱到橙红炉口，斜向输送带串起燃料的去向，矮棚上的积雪又衬出炉火的温度。",["主视图","背面全景"]],["residence","雪境公寓","Arctic Residences","居住","用高低错落的坡屋顶区分住户，让亮起的窗格和共享门廊在厚雪之间勾出归家的路线。",["主视图","入口门廊","积雪屋檐","背面全景"]]]
const arctic=buildings.map(([id,title,en,tag,desc,views])=>({
 id,title,en,tag,desc,cat:4,pics:views.map((name,k)=>['slg/'+id+'-'+k,name])
}))
for(const building of arctic){
 if(building.id==='clinic')continue
 building.pics[0][1]='成品主视图'
 building.pics.splice(1,0,['slg/'+building.id+'-concept','概念草稿'])
}
const arcticIntro='参考《无尽冬日》的冰雪聚落风格，以屋顶轮廓、机械结构和暖光区分八栋建筑的用途。'
function arcticGallery(only){
 const section=only?'':'<a href="#slg" class="arctic-label"><small>ARCTIC SETTLEMENT</small><h2>极寒聚落</h2></a>'
 return '<section class="arctic" aria-label="极寒聚落建筑系列">'+section+
 '<div class="collection-note"><p>'+arcticIntro+'</p><span>个人设计　/　8 栋建筑　/　39 张渲染图　/　7 张概念草稿</span></div>'+
 '<div class="bluehour">'+arctic.map(w=>
 '<a class="snow-work" href="#p/'+w.id+'"><figure><img width="900" height="900" loading="lazy" src="'+img(w.pics[0][0]+'-sm')+'" alt="'+w.title+'主视图"></figure>'+
 '<div class="row"><h3>'+w.title+'</h3><span>'+w.tag+'</span></div><div class="en" lang="en">'+w.en+'</div></a>').join('')+'</div></section>'
}
function arcticDetail(w){
 const k=arctic.indexOf(w),n=arctic[(k+1)%arctic.length]
 const el=$('#project')
 el.innerHTML=`<article class="snow-detail">
 <div class="row"><a href="#slg">极寒聚落 · SLG 建筑</a><a href="#p/${n.id}">下一栋　${n.title}</a></div>
 <div class="plate">
 <button class="subject" aria-label="放大渲染图"><img alt="" decoding="async">
 <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M6 10h8M10 6v8"/></svg></button>
 <div class="notes">
 <small>SLG　/　${w.tag}</small><h1>${w.title}</h1><div class="en" lang="en">${w.en}</div>
 <p>${w.desc}</p>
 <div class="view-name" aria-live="polite"></div>
 <div class="angles" role="group" aria-label="切换作品视图">${w.pics.map(([src,name],i)=>`<button aria-label="${name}" title="${name}"><img alt="" src="${img(src+'-sm')}">${name==='概念草稿'?'<span>概念草稿</span>':name==='成品主视图'?'<span>渲染成品</span>':''}</button>`).join('')}</div>
 </div></div></article>`
 let current=0
 const opts=all('.angles button'),hero=$('.subject'),photo=$('.subject img')
 function show(i){
  current=(i+w.pics.length)%w.pics.length
  const [file,name]=w.pics[current]
  photo.src=img(file);photo.alt=w.title+' · '+name
  hero.setAttribute('aria-label','放大'+photo.alt)
  $('.view-name').textContent=name+'　'+(current+1)+' / '+w.pics.length
  opts.forEach((b,j)=>b.setAttribute('aria-pressed',j===current))
 }
 opts.forEach((b,i)=>b.onclick=()=>show(i))
 hero.onclick=()=>zoom(current)
 swipe(hero,n=>show(current+n))
 $('.plate').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1));opts[current].focus({preventScroll:true})}}
 show(0)
}
const featured=works.slice(0,4),find=id=>works.find(w=>w.id===id)||arctic.find(w=>w.id===id)
let feature=0,filter=0,project,slide=0,stage=0,toastTimer
const labels=['白模','未调色渲染','无 UI 成品','带 UI 版本']
$('#reel').innerHTML=featured.map(w=>'<button aria-label="切换到'+w.title+'"><img src="'+img(w.id)+'" alt=""></button>').join('')
function select(i){
 feature=(i+featured.length)%featured.length
 const w=featured[feature]
 $('#key').src=img(w.id);$('#key').alt=w.title;$('#key').className=w.id
 $('#heroType').textContent=w.tag;$('#heroTitle').textContent=w.title;$('#heroTitle').classList.toggle('long',w.title.length>4)
 $('#visit').href='#p/'+w.id
 all('#reel button').forEach((el,k)=>el.setAttribute('aria-pressed',k===feature))
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#key').animate([{opacity:.65,transform:'scale(1.019)'},{opacity:1,transform:'scale(1)'}],{duration:650})
}
all('#reel button').forEach((b,i)=>b.onclick=()=>select(i));select(0)
function swipe(el,cb){let start;el.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});el.addEventListener('touchend',e=>{if(!start)return;let x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY;if(Math.abs(x)>65&&Math.abs(x)>Math.abs(y)*2)cb(x>0?-1:1);start=null})}
swipe($('#home'),n=>select(feature+n))
$('#filters').innerHTML=types.map(x=>'<button>'+x+'</button>').join('')
function grid(i){
 filter=i;all('#filters button').forEach((el,k)=>el.setAttribute('aria-pressed',k===i))
 const items=works.filter(w=>!i||w.cat===i||(i===3&&w.id==='park'))
 $('#work .title small').textContent=i===4?'ARCTIC SETTLEMENT':'SELECTED WORKS'
 $('#work .title h2').textContent=i===4?'极寒聚落':'作品集'
 if(i===4){$('#grid').innerHTML=arcticGallery(true);return}
 $('#grid').innerHTML=items.map((w,k)=>'<a class="card '+((items.length%3===2&&k<2)||(items.length===12&&(k<2||k>7))?'lead':'')+'" href="#p/'+w.id+'"><figure><img loading="lazy" src="'+img(i===3&&w.id==='park'?'fan':w.id)+'" alt="'+w.title+'"></figure><div class="row"><h3>'+(i===3&&w.id==='park'?'游乐设施机关':w.title)+'</h3><span>'+w.tag+'</span></div></a>').join('')+(i===0?arcticGallery(false):'')
}
all('#filters button').forEach((b,i)=>b.onclick=()=>{
 grid(i)
 if(i===4||location.hash==='#slg') history.replaceState(null,'',i===4?'#slg':'#work')
});grid(0)
function imagePanel(p,i){return '<figure><button class="full" data-open="'+i+'" aria-label="放大'+p[1]+'"><img src="'+img(p[0])+'" alt="'+p[1]+'"></button><figcaption>'+p[1]+'</figcaption></figure>'}
function compare(a,b,left,right){return '<figure><div class="pair"><img alt="'+right+'" src="'+img(b)+'"><img alt="'+left+'" src="'+img(a)+'"><b>'+left+'</b><b>'+right+'</b><i></i><input aria-label="拖动对比" type="range" value="48" min="0" max="100"></div><figcaption>拖动分界线，对比'+left+'与'+right+'</figcaption></figure>'}
function pickStage(i){stage=i;const p=project.pics[i];$('#frame img').src=img(p[0]);$('#frame img').alt=p[1];$('#frame').setAttribute('aria-label','放大'+p[1]);all('.actions button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.stage)===i))}
function detail(w){
 project=w
 if(w.cat===4){arcticDetail(w);return}
 let next=works[(works.indexOf(w)+1)%works.length],star=w.id==='star',pair=['watch','pact'].includes(w.id)
 let content='<div class="row"><a href="#work">全部作品</a><span>'+types[w.cat]+'</span></div><small>'+w.tag+'</small><h1>'+w.title+'</h1><p>'+w.desc+'</p><div class="stage">'
 if(star)content+='<div class="actions">'+[1,2,0,3].map((n,i)=>'<button data-stage="'+n+'">'+labels[i]+'</button>').join('')+'</div><button class="full" id="frame"><img alt=""></button><h2 class="sub">调色前后</h2>'+compare('star-raw','star','未调色渲染','调色成品')
 else content+=imagePanel(w.pics[0],0)+(pair?compare(w.pics[1][0],w.id,'明度稿','色彩稿'):'')+'<div class="sheets">'+w.pics.slice(1).map((p,i)=>imagePanel(p,i+1)).join('')+'</div>'
 $('#project').innerHTML=content+'</div><div class="row"><a href="#work">返回作品集</a><a href="#p/'+next.id+'">下一项目　'+next.title+'</a></div>'
 all('[data-open]').forEach(b=>b.onclick=()=>zoom(+b.dataset.open))
 if(star){all('[data-stage]').forEach(b=>b.onclick=()=>pickStage(+b.dataset.stage));pickStage(0);$('#frame').onclick=()=>zoom([1,2,0,3].indexOf(stage))}
 all('.pair input').forEach(e=>{e.oninput=()=>e.parentNode.style.setProperty('--split',e.value+'%');e.oninput()})
}
function menu(on){$('header').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'))
function route(){
 menu(false);all('dialog[open]').forEach(d=>d.close());let loc=location.hash.slice(1)||'home',w=loc.startsWith('p/')&&find(loc.slice(2))
 $('#project').hidden=!w;$('#landing').hidden=!!w;document.title=(w?w.title+' · ':'')+'李徐燊 · 场景原画'
 if(w){detail(w);window.scrollTo({top:0,behavior:'instant'})}
 else{project=null;
 if(loc==='slg'){grid(4);loc='work'}else if(loc==='work'&&filter===4){grid(0)}
 document.getElementById(['work','about'].includes(loc)?loc:'home').scrollIntoView({behavior:'instant'})}
 all('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+(w?'work':loc)))
}
window.addEventListener('hashchange',route);route()
all('nav a').forEach(a=>a.onclick=()=>menu(false))
$('#top').onclick=()=>window.scrollTo({top:0,behavior:'smooth'})
$('#contact').onclick=()=>{menu(false);$('#write').showModal()}
all('dialog').forEach(d=>{d.querySelector('.x').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()})})
function zoom(i){
 let list=project.id==='star'?[1,2,0,3].map(k=>project.pics[k]):project.pics;slide=(i+list.length)%list.length;const p=list[slide],o=$('#zoom img')
 o.src=img(p[0]);o.alt=p[1];o.className='';$('#zoom span').textContent=p[1];$('#prev').hidden=$('#next').hidden=list.length===1
 if(!$('#zoom').open)$('#zoom').showModal()
}
$('#zoom img').onclick=e=>{const o=e.target,r=o.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(o.classList.toggle('big'))o.parentNode.scrollTo(o.offsetWidth*x-innerWidth/2,o.offsetHeight*y-innerHeight/2)}
$('#prev').onclick=()=>zoom(slide-1);$('#next').onclick=()=>zoom(slide+1)
swipe($('#zoom'),n=>{if(!$('#zoom img').className)zoom(slide+n)})
window.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.type==='range')return;let n=e.key==='ArrowLeft'?-1:1;if($('#zoom').open)zoom(slide+n);else if(!project&&!$('#write').open&&scrollY<innerHeight/2)select(feature+n)})
all('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText('1146449829@qq.com');$('#write').close();$('#toast').textContent='邮箱已复制';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',2200)}catch{location.href='mailto:1146449829@qq.com'}})
