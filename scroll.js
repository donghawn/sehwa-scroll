const $=s=>document.querySelector(s),clamp=x=>Math.max(0,Math.min(x,1)),ease=x=>clamp(x)**2*(3-2*clamp(x))
const rm=matchMedia('(prefers-reduced-motion: reduce)'), pieces=[],poems=[]
let w,h,mob,maxY,now=0,target=0,last=0
function piece(src,at,x,y,size,speed,options={}){
 const node=document.createElement('div'),img=new Image()
 node.className='piece '+(options.mount?'mount':'')
 img.src=(typeof prints!=='undefined' && prints[src]) || 'art/'+src+'.png';img.alt='';img.draggable=false
 node.append(img);$(options.mount?'#land':'#ink').append(node)
 if(/^(cranes|waves)-/.test(src))mountPrint(node,img,src)
 pieces.push({src,node,img,at,x,y,size,speed,...options})
}
function poem(at,x,txt,description=''){
 const node=document.createElement('div');node.className='poem';node.dataset.scene=at
 node.innerHTML=txt
 if(description){
  const sub=document.createElement('p')
  sub.className='description';sub.textContent=description;node.append(sub)
 }
 $('#verse').append(node)
 poems.push({node,at,x})
}
// Each anchor is a point along the same continuous camera path.
for(let i=-1;i<5;i++)piece('ridge',0,.5,.647,1.65,.42,{mount:true,tile:i,ms:3.3,my:.704})
piece('clouds-1',0,.03,.35,.27,.64,{mx:-.02,my:.26,ms:.35})
piece('clouds-5',1,.885,.22,.14,.8,{my:.39,mx:1.03})

piece('clouds-3',0,.965,.38,.235,.65,{mx:1.15,my:.37,ms:.46})
piece('cranes-1',0,.255,.302,.19,.83,{mx:.135,my:.197,ms:.29,fly:1})
piece('cranes-4',0,.742,.313,.078,.84,{mx:.9,my:.215,ms:.115,fly:2})
piece('pines',0,.142,.765,.58,1.07,{mx:.13,my:.76,ms:1.04})
piece('garden',0,.99,.742,.49,1.13,{mx:1.04,my:.78,ms:.83})
piece('horse',1,.62,.53,.55,.82,{mx:.53,my:.57,ms:.95})
piece('cranes-4',1.52,.53,.28,.08,.94,{fly:1})
piece('garden',2,.35,.516,.68,.97,{mx:.45,my:.56,ms:1.24})
piece('cranes-2',2,.61,.697,.088,1,{mx:.75,my:.715,ms:.18})
piece('butterflies-1',2,.56,.41,.052,1.03,{mx:.72,ms:.11,fly:3})
piece('cranes-1',2.61,.51,.39,.129,.92,{fly:2})
piece('clouds-3',3,.045,.25,.31,1.05,{my:.35,mx:-.095})
piece('clouds-1',3,.99,.26,.34,.81,{my:.36,mx:1.12})
piece('ram',4,.67,.56,.46,.94,{mx:.5,my:.56,ms:.88})
piece('plum-blossom-2',1.47,.5,-.05,.37,1.18,{ms:.68})
// Low continuous surf, with a high crest on each side of the winter sea.
for(let i=-1;i<10;i++)piece('waves-3',0,.5,.96,1.25,1.14,{water:i,ms:2.08})
piece('waves-1',3,.08,.77,.53,1.2,{my:.78,ms:.87,bob:true})
piece('waves-2',3,.91,.79,.51,1.2,{my:.80,ms:.84,bob:true})
poem(1,.225,'세화란 새해의 복을 빌며<br>그린 그림입니다.',
 '예전에는 설날에 세화를 문에 붙여\n집안의 평안을 빌었습니다.')
poem(2,.775,'2026년, 고마웠던<br>사람이 있나요?',
 '바쁜 와중에도 시간을 내어\n내 이야기를 끝까지 들어 준 사람처럼요.')
poem(3,.5,'올해가 가기 전에<br>연락해 볼까요?',
 '그때 미처 전하지 못한 고마움을\n짧은 안부와 함께 전해 보세요.')
poem(4,.225,'이제 다가오는 2027년,<br>새해 복많이 받으세요!',
 '새해에는 반가운 얼굴을 더 자주 보고,\n함께 웃는 날이 많기를 바랍니다.')
function resize(){
 w=innerWidth;h=innerHeight;mob=w/h<=.8;maxY=document.documentElement.scrollHeight-h
 for(let p of pieces){
 p.width=mob?(p.ms??p.size*1.8)*w:Math.min(w,h*1.95)*p.size
 if(p.mount||p.water!=null)p.width=Math.max(p.width,w*p.size)
 p.node.style.width=p.width+'px'
 }
 previousOpening=-1
 target=now=clamp(scrollY/maxY)
}
const place=(n,x,y)=>n.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)'
function paint(t){
 const intro=rm.matches?0:1.5/9.3
 unroll(intro?clamp(now/intro):1,w,h)
 const n=4*clamp((now-intro-.017)/(1-intro-.017)),dusk=ease(1-Math.abs(n-3)/.91),light=dusk>.58?'#fff1d4':'#241c15'
 $('#night').style.opacity=dusk
 $('#land').style.opacity=1-.86*dusk
 let sx=.195+.33*ease(n/1.22)-.025*ease((n-1.4)/1.4)+.23*ease(n-3)
 let sy=.363+.12*ease(n/2)+.22*ease((n-2.7)/.54)-.4*ease((n-3.29)/.74)
 if(mob){sx=.065+.555*ease(n/1.4)-.12*ease((n-1.5)/1.3)+.27*ease(n-3);sy+=.155*(1-ease(n/2))+.105*ease(n-3)}
 place($('#sun'),sx*w,sy*h)
 $('#sun').style.opacity=.97-.64*ease(n-3.3)
 for(let p of pieces){
 let x=((mob?p.mx??p.x:p.x)+(p.at-n)*p.speed*(mob&&!p.mount&&p.water==null?1.52:1.09))*w
 let y=(mob?p.my??p.y:p.y)*h
 if(p.mount)x+=p.tile*p.width*.91
 if(p.water!=null){x+=p.water*p.width*.87;y=h-p.width*.034+Math.sin(t+p.water)*3}
 if(p.src==='clouds-3'&&p.at===0)p.node.style.opacity=1-ease(n/.69)
 if(p.src==='clouds-1'&&p.at===3)p.node.style.opacity=1-ease((n-3.17)/.53)
 const visible=x>-p.width*.55&&x<w+p.width*.55
 if(!visible){if(!p.node.hidden)p.node.hidden=true;continue}
 p.node.hidden=false
 if(p.fly){x+=Math.sin(t*.67+p.fly)*w*.012;y+=Math.cos(t+p.fly)*h*.014}
 if(p.bob)y+=Math.sin(t*.8+p.at)*5
 p.node.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)'+(p.flip?' scaleX(-1)':'')
 }
 for(let p of poems){
 let a=ease((.42-Math.abs(n-p.at))/.24)
 p.node.style.opacity=a;p.node.style.color=p.at===3?light:'#241c15'
 p.node.style.transform='translate3d('+((mob ? .5 : p.x)+(p.at-n)*.8)*w+'px,0,0) translateX(-50%)'
 }
 $('#hero').style.left=(50-n*93)+'%';$('#hero').style.opacity=(1-ease((n-.16)/.4))*(intro?ease((now/intro-.37)/.21):1);$('#hero').inert=n>.45

}
function loop(ms){
 const dt=Math.min(65,ms-last);last=ms
 target=clamp(scrollY/maxY)
 now+=(target-now)*(rm.matches?1:1-Math.exp(-dt/128))
 if(Math.abs(target-now)<.00001)now=target
 paint(rm.matches?0:ms/1000);requestAnimationFrame(loop)
}
addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();scrollBy(0,e.deltaX)}},{passive:false})
addEventListener('resize',resize);resize();requestAnimationFrame(loop)
