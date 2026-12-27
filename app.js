'use strict'
const $=id=>document.getElementById(id)
const heroes=[
 ['Aria','Tide lancer','Sweep through a crowd with a spear, drag stragglers into a whirlpool and dive back into the fight.','Riptide','Spin the spear with both hands to send out a turquoise wave.','Sunfall','Bring the spear down hard. Enemies at the center take extra damage.',2.56,'#6af5de'],
 ['Vespa','Crimson dancer','Cut a path through a pack with twin blades. Stay close and keep moving as the blades leave crimson echoes.','Crosscut','Slice through a crowd and come out on the other side.','Blood moon','Carry four slashes with you as you move.',14.86,'#ff889c'],
 ['Lyra','Moon archer','Line up a pack from across the clearing and send a piercing arrow through it. Leap away before the survivors close in.','Volley','Scatter seven arrows that seek their own targets.','Eclipse','Strike a distant pack twice with a circle of moonlight.',18.49,'#cfb9ff'],
 ['Kaia','Sun breaker','Bring a war hammer into the thick of the fight. Finish your combo for armor and hold your ground.','Quake','Smash the ground in a wide cone in front of you.','Cataclysm','Break the earth and gain a brief window of protection.',23.45,'#ffdc88'],
 ['Nyx','Storm witch','Cast from a pair of floating rune rings. Mark enemies with lightning, then detonate a whole pack at once.','Discharge','Trigger every active mark in one burst.','Tempest','Chain three lightning strikes through the crowd and prime fresh marks.',32.03,'#88dfff']
]
const skills=[[["Spear","Hold for a three-strike combo"],["Trident","Launch three piercing lances"],["Riptide","Spin and send out a tidal wave","High tide","Wider wave, 1 less damage"],["Breakwater","Dash through enemies"],["Glass rain","Rain spears on a target","Sea spray","Rain at your feet, faster recast"],["Undertow","Pull foes into a whirlpool","Ripstream","Pull foes together 5 m ahead"],["Sunfall","Slam a spear. Extra damage at center"]],[["Twin cut","Alternate saber cuts and echoes"],["Blood fan","Throw five crimson knives"],["Red tide","Spin two blades into a nova","Briar arc","Closer wave, 2 extra damage"],["Crosscut","Slice through a crowd"],["Blade rain","Call down crimson blades","Red veil","Wider blade rain at your feet"],["Night silk","Gather foes into a vortex","Red snare","Tight vortex, faster recast"],["Blood moon","Carry four slashes as you move"]],[["Longbow","Hold to fire piercing arrows"],["Volley","Scatter seven homing arrows"],["Moonwake","Push back a surrounding pack","Moonbow","Wider wave, 2 less damage"],["Star flight","Dash through an enemy line"],["Star shower","Mark a zone for falling stars","Stardust","Wider shower, slower recast"],["Gravity","Pull foes into a gravity well","Dark star","Pull foes together 14 m ahead"],["Eclipse","Eclipse a distant pack twice"]],[["Maul","Finish a combo to gain armor"],["Quake","Slam the earth in a wide cone"],["Fault line","Swing the hammer in a circle","Aftershock","Closer wave, 3 extra damage"],["Ram","Charge through a crowd"],["Sun forge","Drop hammers on the pack","Anvilfall","Drop heavy hammers 5 m ahead"],["Iron well","Crush enemies in a vortex","Lodestone","Wider vortex, slower recast"],["Cataclysm","Shatter rock and gain 2.6 s armor"]],[["Spark","Arc lightning and mark targets"],["Discharge","Detonate all live marks"],["Surge","Release a ring of lightning","Arc light","Wider wave, 2 less damage"],["Flash","Flash through enemy lines"],["Bolt storm","Summon a lightning storm","Cloudburst","Tight storm, faster recast"],["Flux","Trap foes in a magnetic field","Polarity","Pull foes together 9 m ahead"],["Tempest","Arc three times and prime all marks"]]]
const maps=[
 ['Bellwind Vale','Pull the pack through the orchard and cross the mill stream for a burst of stamina.','Windmills and orchards in Bellwind Vale'],
 ['The Glasswild','Sprint across the frozen river to outrun the pack. Use your new air jump to turn back on the hunters.','An aurora over a frozen valley'],
 ['Vesper Caldera','Jump from a river of lava to ride the updraft. Follow the brass rings toward your first chance to sail home.','An eclipsed sun over volcanic terraces'],
 ['Lantern Fen','Follow the boardwalk under the willows, or step into the water to recharge your spells faster.','Lanterns above lily pads and flooded paths'],
 ['Cinder Hollow','Cut through a foundry carved into the volcano. Crossing magma recharges your dash five times as fast.','The glowing hearth and tunnels of Cinder Hollow'],
 ['Sidereal Ark','Leave gravity behind. Chain three jumps over the broken arches and glide down on the last guardian.','An orbital city beneath a ringed planet'],
 ['Saltwake Harbor','Catch a breaking wave with a dodge and surf the last stretch of beach into Korrak’s claws.','A full-rigged sailing ship in a turquoise harbor'],
 ['Mirage Bazaar','Spring from a golden current and steer over the roofs of the market.','Sunlit domes, colorful awnings and a river of gold'],
 ['Tempest Court','Run through thunderwater for a 50% damage boost. Turn and hit the pack while the charge lasts.','A moonlit palace and blossom trees above a pool of thunderwater'],
 ['The Drowned Archive','Jump into a current to swim upward, then leap again above the stacks.','A blue whale glides between submerged shelves and jellyfish'],
 ['Skyrail Divide','Follow the rails above the clouds to pick up speed and recover stamina.','A train line crosses a canyon under a steel bridge'],
 ['The Last Masquerade','Take the fight onto the dance floor. A perfect dodge earns two extra charges for your ultimate.','A giant mask watches over a violet ballroom and starry stage']
]
const incoming=new URLSearchParams(location.search)
const slug=name=>name.toLowerCase().replace(/[^a-z0-9]+/g,'-')
let firstSelection=true
function selector(id,rows,select){
 const parent=$(id),buttons=rows.map((row,index)=>{
  const b=document.createElement('button')
  b.type='button'
  b.textContent=row[0]
  b.addEventListener('click',()=>apply(index))
  b.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
   e.preventDefault()
   const n=rows.length
   const next=e.key==='Home'?0:e.key==='End'?n-1:(index+(e.key==='ArrowRight'?1:-1)+n)%n
   apply(next)
   buttons[next].focus()
  })
  parent.append(b)
  return b
 })
 function apply(i){
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  select(rows[i],i)
 }
 const chosen=incoming.get(id==='roster'?'hero':id==='wardrobes'?'look':'map')
 apply(Math.max(0,rows.findIndex(([name])=>slug(name)===chosen)))
}
function showMoves(hero){
 const bar=$('skillRow')
 const names=skills[hero]
 const order=[2,3,1,1,1]
 const buttons=names.map(([title],i)=>{
  const b=document.createElement('button')
  b.type='button'
  b.title=title
  b.setAttribute('aria-label',title)
  b.innerHTML='<i aria-hidden="true"></i>'
  b.style.setProperty('--x',(i*100/6)+'%')
  b.style.setProperty('--y',(hero*100/4)+'%')
  b.addEventListener('click',()=>activate(i))
  b.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
   e.preventDefault()
   const next=e.key==='Home'?0:e.key==='End'?6:(i+(e.key==='ArrowRight'?1:-1)+7)%7
   activate(next)
   buttons[next].focus()
  })
  return b
 })
 function activate(i){
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  const [title,tip,form,extra]=names[i]
  $('moveName').textContent=title
  $('moveType').textContent= i===0?'Basic attack':i===6?'Ultimate':'Skill '+i+' / 5'
  $('moveAction').textContent=tip+'.'
  $('moveForm').hidden=!form
  $('moveForm').textContent=form?'Unlock '+form+' · '+extra+'.':''
  $('tryMove').querySelector('span').textContent='Play '+title
  $('tryMove').onclick=()=>openCast(hero,i,false)
  $('tryForm').hidden=!form
  $('tryForm').querySelector('span').textContent=form?'Play '+form:''
  $('tryForm').onclick=form?()=>openCast(hero,i,true):null
 }
 bar.replaceChildren(...buttons)
 bar.setAttribute('aria-label',heroes[hero][0]+'’s techniques')
 const requested=firstSelection?names.findIndex(([title,,form])=>[slug(title),slug(form||'')].includes(incoming.get('move'))):-1
 firstSelection=false
 activate(requested<0?order[hero]:requested)
}
selector('roster',heroes,([name,role,text,move,action,ultimate,finish,time,color],index)=>{
 $('heroes').style.setProperty('--accent',color)
 $('heroImage').src='media/hero-'+name.toLowerCase()+'.webp?v=8'
 $('heroImage').alt=name+' · '+role
 $('heroName').textContent=name
 $('heroRole').textContent=role
 const portrait=$('portrait')
 portrait.hidden=false
 portrait.href='portraits.html?v=8#'+name.toLowerCase()
 portrait.textContent='See '+name+' up close ↗'
 $('heroText').textContent=text
 showMoves(index)
 $('heroClip').dataset.movie=time
 $('heroClip').href='media/playtest.mp4?v=8#t='+time
 $('heroClip').querySelector('span').textContent='Watch '+name+' fight'
})
selector('atlas',maps,([name,text,alt],i)=>{
 $('mapImage').src='media/map-'+(i+1)+'.webp?v=8'
 $('mapImage').alt=alt
 $('mapPosition').textContent=String(i+1).padStart(2,'0')+' / 12'
 $('mapExpand').dataset.photo='map-'+(i+1)
 $('mapExpand').dataset.caption=name+' · '+text
 $('mapExpand').setAttribute('aria-label','Enlarge '+name)
 $('mapTitle').textContent=name
 $('mapText').textContent=text
})
let startPoint=null
$('worlds').addEventListener('touchstart',e=>{
 startPoint=e.touches.length===1?e.touches[0]:null
},{passive:true})
$('worlds').addEventListener('touchend',e=>{
 if(!startPoint||!e.changedTouches[0])return
 const dx=e.changedTouches[0].clientX-startPoint.clientX
 const dy=e.changedTouches[0].clientY-startPoint.clientY
 startPoint=null
 if(Math.abs(dx)<60||Math.abs(dx)<1.65*Math.abs(dy))return
 const options=[...$('atlas').children]
 const current=options.findIndex(opt=>opt.getAttribute('aria-pressed')==='true')
 options[(current+(dx<0?1:-1)+maps.length)%maps.length].click()
},{passive:true})
$('worlds').addEventListener('touchcancel',()=>{startPoint=null})
// Only fetch a practice clip when the player explicitly opens one.
const drill=$('drill'),castFilm=$('castFilm')
let performer=0,spell=0,upgraded=false
function openCast(hero,i,alternate){
 performer=hero
 spell=i
 const [name,action,form,trade]=skills[hero][i]
 upgraded=Boolean(alternate&&form)
 const slot=upgraded?({2:7,4:8,5:9})[i]:i
 const which=heroes[hero][0]
 drill.style.setProperty('--accent',heroes[hero][8])
 $('castHero').textContent=which
 $('castCount').textContent=(i+1)+' / 7'
 $('castName').textContent=upgraded?form:name
 $('castTip').textContent=(upgraded?trade:action)+'.'
 $('swapCast').hidden=!form
 $('swapCast').textContent=form?'Play '+(upgraded?name:form):''
 castFilm.pause()
 castFilm.src='media/cast-'+slug(which)+'-'+slot+'.mp4?v=8'
 castFilm.setAttribute('aria-label',which+' performing '+(upgraded?form:name))
 castFilm.playbackRate=$('castSlow').getAttribute('aria-pressed')==='true' ? .5 : 1
 castFilm.loop=!window.matchMedia('(prefers-reduced-motion: reduce)').matches
 if(!drill.open) drill.showModal()
 castFilm.play().catch(()=>{})
}
function stepCast(by){openCast(performer,(spell+by+7)%7,false)}
$('nextCast').onclick=()=>stepCast(1)
$('prevCast').onclick=()=>stepCast(-1)
$('swapCast').onclick=()=>openCast(performer,spell,!upgraded)
$('castSlow').onclick=()=>{
 const slow=castFilm.playbackRate!==.5
 castFilm.playbackRate=slow ? .5 : 1
 $('castSlow').setAttribute('aria-pressed',String(slow))
 if(castFilm.ended)castFilm.play().catch(()=>{})
}
drill.addEventListener('keydown',e=>{
 if(e.target===castFilm)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  stepCast(e.key==='ArrowRight'?1:-1)
 }
})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  if(drill.open)castFilm.pause()
  if(modal.open)video.pause()
 }
})
drill.addEventListener('close',()=>{
 castFilm.pause()
 castFilm.removeAttribute('src')
 castFilm.load()
 $('castSlow').setAttribute('aria-pressed','false')
})
drill.addEventListener('click',e=>{if(e.target===drill)drill.close()})
$('copyPC').onclick=async()=>{
 const link='https://darkmage1000.github.io/tideglass/?v=8#play'
 try {
  await navigator.clipboard.writeText(link)
  $('copied').textContent='Link copied'
  $('pcAddress').hidden=true
 }catch{
  const address=$('pcAddress')
  address.value=link
  address.hidden=false
  address.select()
  $('copied').textContent='Select and copy this link.'
 }
}
const modal=$('viewer'),video=modal.querySelector('video'),image=$('expanded'),caption=modal.querySelector('p')
function show(text,movie){
 caption.textContent=text
 video.hidden=!movie
 image.hidden=movie
 modal.setAttribute('aria-label',text)
 modal.showModal()
}
document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{
 image.src='media/'+b.dataset.photo+'.webp?v=8'
 image.alt=b.dataset.caption
 show(image.alt,false)
}))
document.querySelectorAll('[data-movie]').forEach(b=>b.addEventListener('click',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault()
 show('Wild Tides · Gameplay reel',true)
 video.currentTime=Number(b.dataset.movie)
 video.play().catch(()=>{})
}))
modal.addEventListener('close',()=>video.pause())
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})
function toggle(open){
 $('navlinks').classList.toggle('open',open)
 $('menu').setAttribute('aria-expanded',String(open))
 $('menu').textContent=open?'Close':'Menu'
}
$('menu').addEventListener('click',()=>toggle($('menu').getAttribute('aria-expanded')!=='true'))
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>toggle(false)))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})

// A turn of the original game rigs, with the pause over the back and the
// entrance taken out of the manual control. Load just the selected film.
const clothes=[
 ['Aria','Astral Tide','Aria wears a trident crown and a shell of violet pearl. Her fins sweep back when she runs.','#d5b8ff'],
 ['Vespa','Jade Sovereign','A serpent coils across Vespa’s armor. Watch the twin vipers behind her bare their fangs.','#80f8cf'],
 ['Lyra','Midnight Seraph','Crescents frame a pair of midnight wings. Blue feathers on Lyra’s corset echo the ones tipped with gold along her back.','#a3d7ff'],
 ['Kaia','Thunder Empress','Each crystal floats free of Kaia’s lightning mantle. Look for the same stepped pattern along her cuirass and greaves.','#ffdb89'],
 ['Nyx','Storm Blossom','Petals of stormlight open behind Nyx. A second blossom clasps her folded silk sash at the hip.','#ffacda']
]
const spin=$('spin'),dial=$('spinSeek'),playTurn=$('spinPlay')
let turnURL='',wanted=null,spinTick=0
function turnState(){
 const ready=spin.paused||spin.ended
 playTurn.querySelector('span').textContent=ready?(spin.ended?'Replay':'Play turn'):'Pause'
 playTurn.dataset.active=String(!ready)
}
function rotateFilm(){
 if(wanted==null||spin.readyState<1)return
 spin.currentTime=wanted
 wanted=null
}
function turnDegree(){
 if(spin.paused||spin.ended)return
 const ease=(x)=>{const u=Math.max(0,Math.min(1,x));return u*u*(3-2*u)}
 dial.value=String(Math.round(180*(ease((spin.currentTime-1.04)/3.33)+ease((spin.currentTime-4.346)/3.494))))
 dial.setAttribute('aria-valuetext',dial.value+' degrees')
 spinTick=requestAnimationFrame(turnDegree)
}
function loadTurn(){
 if(!spin.hasAttribute('src')){
  spin.preload='auto'
  spin.src=turnURL
  spin.load()
 }
}
function toggleSpin(){
 if(!spin.paused){spin.pause();return}
 loadTurn()
 if(spin.ended||spin.currentTime>=8.99)spin.currentTime=0
 spin.play().catch(err=>{if(err.name!=='AbortError')playTurn.querySelector('span').textContent='Retry'})
}
playTurn.onclick=toggleSpin
spin.onclick=toggleSpin
spin.addEventListener('play',()=>{turnState();cancelAnimationFrame(spinTick);turnDegree()})
spin.addEventListener('pause',()=>{cancelAnimationFrame(spinTick);turnState()})
spin.addEventListener('ended',()=>{dial.value=360;dial.setAttribute('aria-valuetext','360 degrees');turnState()})
spin.addEventListener('loadedmetadata',rotateFilm)
spin.addEventListener('error',()=>{
 if(!spin.hasAttribute('src'))return
 spin.removeAttribute('src')
 spin.load()
 playTurn.querySelector('span').textContent='Retry'
})
dial.addEventListener('input',()=>{
 spin.pause()
 const angle=Number(dial.value)
 dial.setAttribute('aria-valuetext',angle+' degrees')
 const part=angle<=180?angle/180:(angle-180)/180
 const t=.5-Math.sin(Math.asin(1-2*part)/3)
 wanted=angle<=180?1.04+3.33*t:4.346+3.494*t
 loadTurn()
 rotateFilm()
})
selector('wardrobes',clothes,([hero,name,description,color])=>{
 spin.pause()
 wanted=null
 const stem='ascend-'+hero.toLowerCase()
 turnURL='media/'+stem+'.mp4?v=8'
 spin.poster='media/'+stem+'.webp?v=8'
 spin.setAttribute('aria-label',hero+' wearing '+name)
 spin.removeAttribute('src')
 spin.preload='none'
 spin.load()
 dial.value=0
 dial.setAttribute('aria-valuetext','0 degrees')
 turnState()
 $('lookName').textContent=name
 $('weave').textContent=description
 $('ascension').style.setProperty('--accent',color)
 const still=$('viewStitch')
 still.dataset.photo=stem
 still.dataset.caption=hero+' in '+name
 still.setAttribute('aria-label','Enlarge '+hero+' in '+name)
})
$('viewStitch').addEventListener('click',()=>spin.pause())
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting)spin.pause()
}).observe(spin)
document.addEventListener('visibilitychange',()=>{if(document.hidden)spin.pause()})
