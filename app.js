'use strict'
const $=id=>document.getElementById(id)
const heroes=[
 ['Aria','Tide lancer','Sweep through a crowd with a spear, drag stragglers into a whirlpool and dive back into the fight.','Riptide','Spin the spear with both hands to send out a turquoise wave.','Sunfall','Bring the spear down hard. Enemies at the center take extra damage.',2.56,'#6af5de'],
 ['Vespa','Crimson dancer','Cut a path through a pack with twin blades. Stay close and keep moving as the blades leave crimson echoes.','Crosscut','Slice through a crowd and come out on the other side.','Blood moon','Carry four slashes with you as you move.',12.24,'#ff889c'],
 ['Lyra','Moon archer','Line up a pack from across the clearing and send a piercing arrow through it. Leap away before the survivors close in.','Volley','Scatter seven arrows that seek their own targets.','Eclipse','Strike a distant pack twice with a circle of moonlight.',17.22,'#cfb9ff'],
 ['Kaia','Sun breaker','Bring a war hammer into the thick of the fight. Finish your combo for armor and hold your ground.','Quake','Smash the ground in a wide cone in front of you.','Cataclysm','Break the earth and gain a brief window of protection.',22.18,'#ffdc88'],
 ['Nyx','Storm witch','Cast from a pair of floating rune rings. Mark enemies with lightning, then detonate a whole pack at once.','Discharge','Trigger every active mark in one burst.','Tempest','Chain three lightning strikes through the crowd and prime fresh marks.',25.8,'#88dfff']
]
const maps=[
 ['Bellwind Vale','Pull the pack through the orchard and cross the mill stream for a burst of stamina.','Windmills and orchards in Bellwind Vale'],
 ['The Glasswild','Sprint across the frozen river to outrun the pack. Use your new air jump to turn back on the hunters.','An aurora over a frozen valley'],
 ['Vesper Caldera','Jump from a river of lava to ride the updraft. Follow the brass rings toward your first chance to sail home.','An eclipsed sun over volcanic terraces'],
 ['Lantern Fen','Follow the boardwalk under the willows, or step into the water to recharge your spells faster.','Lanterns above lily pads and flooded paths'],
 ['Cinder Hollow','Cut through a foundry carved into the volcano. Crossing magma recharges your dash five times as fast.','The glowing hearth and tunnels of Cinder Hollow'],
 ['Sidereal Ark','Leave gravity behind. Chain three jumps over the broken arches and glide down on the last guardian.','An orbital city beneath a ringed planet']
]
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
 apply(0)
}
selector('roster',heroes,([name,role,text,move,action,ultimate,finish,time,color])=>{
 $('heroes').style.setProperty('--accent',color)
 $('heroImage').src='media/hero-'+name.toLowerCase()+'.webp?v=6'
 $('heroImage').alt=name+' · '+role
 $('heroName').textContent=name
 $('heroRole').textContent=role
 const portrait=$('portrait')
 portrait.hidden=false
 portrait.href='portraits.html?v=6#'+name.toLowerCase()
 portrait.textContent='See '+name+' up close ↗'
 $('heroText').textContent=text
 $('heroMoves').replaceChildren(...[move,action,ultimate+' · Ultimate',finish].map((str,i)=>{
  const el=document.createElement(i%2?'dd':'dt')
  el.textContent=str
  return el
 }))
 $('heroClip').dataset.movie=time
 $('heroClip').href='media/playtest.mp4?v=6#t='+time
 $('heroClip').querySelector('span').textContent='Watch '+name+' fight'
})
selector('atlas',maps,([name,text,alt],i)=>{
 $('mapImage').src='media/map-'+(i+1)+'.webp?v=6'
 $('mapImage').alt=alt
 $('mapTitle').textContent=name
 $('mapText').textContent=text
})
const modal=$('viewer'),video=modal.querySelector('video'),image=$('expanded'),caption=modal.querySelector('p')
function show(text,movie){
 caption.textContent=text
 video.hidden=!movie
 image.hidden=movie
 modal.setAttribute('aria-label',text)
 modal.showModal()
}
document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{
 image.src='media/'+b.dataset.photo+'.webp?v=6'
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
