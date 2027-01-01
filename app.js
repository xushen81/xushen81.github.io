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
const buildings=[
  ["hearth","主城大熔炉","Central Furnace","供暖","我把圆形炉膛抬到宽阶上方，让它在俯视地图里也能露出一圈火光。两侧的塔楼逐级降低，把视线引回聚落的热源。",["=0 成品主视图","=concept 概念草稿","=1 正立面","=2 侧立面","=3 背立面","=4 俯视图"]],
  ["mammoth","猛犸猎人营地","Mammoth Hunters’ Camp","狩猎","我用一对向外弯的象牙框住入口，把鹿角、篝火和晾肉架沿着屋檐排开。顺着这段路看过去，能想象猎人归来后怎样生火、分肉、储备过冬的食物。",["0 成品主视图","1 概念草稿","2 猛犸头骨与象牙","3 鹿角门饰","4 营地篝火","5 晾肉架","6 四种肉块","7 储肉侧廊","8 地图视角"]],
  ["greenhouse","极地供暖温室","Heated Greenhouse","种植","雪压住穹顶上半部，靠近地面的玻璃仍能透出暖光和叶片的绿色。我把锅炉留在外墙，让人顺着铜管就能看懂这片菜园怎样熬过寒冬。",["0 成品主视图","1 概念草稿","2 玻璃穹顶","3 六种作物","4 室内种植床","5 供暖锅炉","6 温室入口","7 穹顶积雪","8 地图视角"]],
  ["drill","极地冰层钻机","Ice Drilling Station","采掘","我让橙红色机架跨过冰井，在中间留出一道缺口。透过缺口能直接看到蓝色冰层和向下延伸的井壁，围栏与步道则给了这台重型机械一个尺度参照。",["=0 成品主视图","=concept 概念草稿","5 高位俯视","=1 正立面","=2 侧立面","=3 背立面","=4 顶视图"]],
  ["clinic","北境医疗站","Medical Station","医疗","在雪地里找医疗站，最先看见的应该是高处的红十字。走近之后，门廊灯、急救箱和成排的氧气瓶把人引向入口，陡峭的屋顶也给积雪留出了滑落的坡度。",["0 成品主视图","1 概念草稿","2 急救入口","3 地图视角","=3 供暖设备 · 前期","=4 屋顶细节 · 前期","=1 背面全景 · 前期"]],
  ["sawmill","雪地蒸汽锯木厂","Steam Sawmill","木材","我把圆锯推到木棚最前面，让锯齿高出原木堆。原木沿黄色机架送进锯口，成材在另一侧码齐。即使缩到地图大小，也能从这一横一圆认出锯木厂。",["0 成品主视图","=concept 概念草稿","1 圆锯与送料架","2 侧立面","=3 背立面 · 前期","=4 俯视图 · 前期"]],
  ["boiler","煤炭锅炉厂","Coal-Fired Boiler House","供热","我把煤箱、斜向输送带和炉口排在同一侧，让视线跟着煤走。厚雪盖住炉身，炉门边缘仍透出一圈橙光，背面的圆形检修盖则交代了设备怎样维护。",["0 成品主视图","=concept 概念草稿","1 背部检修门"]],
  ["residence","雪境公寓","Arctic Residences","居住","我把多户住宅拆成高低错落的坡屋顶，用同一座门廊把它们连起来。窗后的家具、灯光和屋檐下的积雪，让人从街上就能感到每一户的生活。",["0 成品主视图","=concept 概念草稿","1 侧前视角","2 正立面","=1 入口门廊 · 前期","=2 积雪屋檐 · 前期","=3 背面全景 · 前期"]],
  ["icegate","冰雪城门","Fortified Gate","防御","我先用两辆履带车并排通过的宽度确定门洞，再让哨塔和红色垂旗夹住这条通道。积雪在墙脚堆得最厚，门口露出的车辙把视线带进城里。",["0 成品主视图","1 概念草稿","2 净空门洞","3 城内侧","4 防线俯视"]],
  ["bathhouse","北境蒸汽浴场","Steam Bathhouse","沐浴","我用圆形浴室和低矮的木廊围出一处避风的入口。远看，屋顶升起的白汽标出了热水的位置。走到门前，压力表和外露管线让浴场的运作有迹可循。",["0 成品主视图","1 概念草稿","2 入浴门厅","3 木廊与暖窗","4 地图视角"]],
  ["workshop","雪地车维修厂","Snowcat Workshop","维修","我把车头留在敞开的工位里，让红色车身从檐下探出来。吊钩下的发动机、成排的履带板和工位旁的工具，定格了维修工作进行到一半的时刻。",["0 成品主视图","1 概念草稿","2 履带车与铲斗","3 吊装发动机","4 地图视角"]],
  ["cookhouse","北境公共食堂","Community Cookhouse","餐饮","我想让人先看见灯下的一碗热汤。供餐口压在低檐下，切开的面包和刚盛好的炖汤放在台沿。另一侧的锅炉露出炭火，交代这顿饭的热量从哪儿来。",["0 成品主视图","1 概念草稿","2 供餐窗口","3 面包与炖汤","4 炉火与仪表","5 地图视角"]],
  ["warehouse","北境物资仓库","Supply Warehouse","仓储","我用半开的滑门露出仓内货架，让木箱、捆扎好的货包和山墙上的吊钩连成一条装卸路线。侧面值班室亮着一排窗，给厚重的仓体添了一点人的尺度。",["0 成品主视图","1 概念草稿","2 装卸台与货架","3 山墙吊具","4 值班室与侧廊","5 地图视角"]],
  ["cabin","低层木屋住宅","Timber Cottage","居住","我把柴垛塞进架高的前廊下，让住户下雪时也能取到干柴。侧墙的暖炉接着外露管线，窗前还留了几盆绿植。和公寓相比，这里讲的是一户人家怎样过冬。",["0 成品主视图","1 概念草稿","2 前廊与柴垛","3 暖炉与凸窗","4 木瓦与老虎窗","5 地图视角"]]
]
const arctic=buildings.map(([id,title,en,tag,desc,views])=>({
 id,title,en,tag,desc,cat:4,pics:views.map(view=>{
   const [key,name]=view.split(/ (.*)/)
   const file=key.startsWith('=')?id+'-'+key.slice(1):'edition14/'+id+'-'+key
   return ['slg/'+file,name]
 })
}))
const arcticIntro='大雪盖白了屋顶，玩家还能从高处认出每栋建筑吗？参考《无尽冬日》的冰雪聚落，我让圆锯、玻璃穹顶和成对的哨塔露出雪线，再把暖光留给人会停下来的地方。拉近镜头，城门下的车辙、食堂切开的面包和木屋廊下的干柴，串起了这里的一天。'
const arcticStats=arctic.reduce((s,w)=>{
 for(const [,name] of w.pics) name==='概念草稿'?s.concepts++:s.renders++
 return s
},{concepts:0,renders:0})
function arcticGallery(only){
 const section=only?'':'<a href="#slg" class="arctic-label"><small>ARCTIC SETTLEMENT</small><h2>极寒聚落</h2></a>'
 return '<section class="arctic" aria-label="极寒聚落建筑系列">'+section+
 '<div class="collection-note"><div><h3>创作理念</h3><p>'+arcticIntro+'</p></div><span class="series-count"><b>'+arctic.length+' 栋建筑</b><b>'+arcticStats.renders+' 张渲染图</b><b>'+arcticStats.concepts+' 张概念草稿</b></span></div>'+
 '<div class="bluehour">'+arctic.map(w=>
 '<a class="snow-work '+w.id+'" href="#p/'+w.id+'"><figure><img width="900" height="900" loading="lazy" src="'+img(w.pics[0][0]+'-sm')+'" alt="'+w.title+'主视图"></figure>'+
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
 <h2 class="intent">设计思路</h2><p>${w.desc}</p>
 <div class="view-name" aria-live="polite"></div>
 <div class="angles ${w.pics.length>8?'many':''}" role="group" aria-label="切换作品视图">${w.pics.map(([src,name],i)=>`<button aria-label="${name}" title="${name}"><img alt="" src="${img(src+'-sm')}">${name==='概念草稿'?'<span>概念草稿</span>':name==='成品主视图'?'<span>渲染成品</span>':''}</button>`).join('')}</div>
 </div></div></article>`
 let current=0
 const opts=all('.angles button'),hero=$('.subject'),photo=$('.subject img')
 function show(i){
  current=(i+w.pics.length)%w.pics.length
  const [file,name]=w.pics[current]
  hero.classList.toggle("map-light",name==="地图视角");photo.src=img(file);photo.alt=w.title+' · '+name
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
 o.src=img(p[0]);o.alt=p[1];o.className='';o.parentNode.classList.toggle('map-light',p[1]==='地图视角');$('#zoom span').textContent=p[1];$('#prev').hidden=$('#next').hidden=list.length===1
 if(!$('#zoom').open)$('#zoom').showModal()
}
$('#zoom img').onclick=e=>{const o=e.target,r=o.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(o.classList.toggle('big'))o.parentNode.scrollTo(o.offsetWidth*x-innerWidth/2,o.offsetHeight*y-innerHeight/2)}
$('#prev').onclick=()=>zoom(slide-1);$('#next').onclick=()=>zoom(slide+1)
swipe($('#zoom'),n=>{if(!$('#zoom img').className)zoom(slide+n)})
window.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.type==='range')return;let n=e.key==='ArrowLeft'?-1:1;if($('#zoom').open)zoom(slide+n);else if(!project&&!$('#write').open&&scrollY<innerHeight/2)select(feature+n)})
all('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText('1146449829@qq.com');$('#write').close();$('#toast').textContent='邮箱已复制';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',2200)}catch{location.href='mailto:1146449829@qq.com'}})
