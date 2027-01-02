'use strict'
const $=id=>document.getElementById(id)
const heroes=[["Aria", "Tide lancer", "Carry Sovereign’s Banner into the crowd. Call the captain at full Flow, then dive into the opening your guards create.", "3 Flow", "Spend full Flow to add a shield captain to the formation.", "#6af5de", "0:18"],
["Vespa", "Crimson dancer", "Carve a path on Blade Ride and tap again to vault. Catch the survivors in Snapjaw, then spend your forged blades on Guillotine.", "5 blades", "At full stock, Guillotine calls down five swords.", "#ff98ab", "0:20"],
["Lyra", "Moon archer", "Set a trap across the lane. While the pack is snared, loose a shot with your phantom bows or fire Skybreaker straight through the ranks.", "+50%", "Arrow damage against pinned or snared targets.", "#dfbfff", "0:22"],
["Kaia", "Sun breaker", "Bat a Magma Core through the front rank. Cut off the survivors with Worldbreaker or build momentum with a chained hammer.", "4 turns", "Tap Walking Catastrophe again to end the spin with a slam.", "#ffdc88", "0:26"],
["Nyx", "Storm witch", "Link a pack with Static Bond. Let your orbiting sparks pick at their health while Prism Ward turns incoming hits into lightning.", "6 foes", "Static Bond shares 22% of the damage between linked foes.", "#88dfff", "0:17"],
["Aurel", "Fallen sun", "Call two molten hounds. Flip out of the fight, let the hounds heat your sword and tap again to return with a cleave.", "+5 seconds", "Each red-hot hit adds a second to Living Inferno, up to five.", "#ffac7c", "0:15"]]
const reels='media/pact/'
const maps=[
 ['Bellwind Vale','Pull the pack through the orchard and cross the mill stream for a burst of stamina.','Windmills and orchards in Bellwind Vale'],
 ['The Glasswild','Sprint across the frozen river to outrun the pack. Use an air jump to turn back on the hunters.','An aurora over a frozen valley'],
 ['Vesper Caldera','Jump from a river of lava to ride the updraft. Follow the brass rings toward your first chance to sail home.','An eclipsed sun over volcanic terraces'],
 ['Lantern Fen','Follow the boardwalk under the willows, or step into the water to recharge your spells faster.','Lanterns above lily pads and flooded paths'],
 ['Cinder Hollow','Cut through a foundry carved into the volcano. Crossing magma recharges your dash five times as fast.','The glowing hearth and tunnels of Cinder Hollow'],
 ['Sidereal Ark','Leave gravity behind. Glide across broken arches under the rings of a giant planet.','An orbital city beneath a ringed planet'],
 ['Saltwake Harbor','Catch a breaking wave with a dodge and surf the last stretch of beach.','A full-rigged sailing ship in a turquoise harbor'],
 ['Mirage Bazaar','Spring from a golden current and steer over the roofs of the market.','Sunlit domes, colorful awnings and a river of gold'],
 ['Tempest Court','Run through thunderwater for a 50% damage boost. Turn and hit the pack while the charge lasts.','A moonlit palace and blossom trees above a pool of thunderwater'],
 ['The Drowned Archive','Jump into a current to swim upward, then leap again above the stacks.','A blue whale glides between submerged shelves and jellyfish'],
 ['Skyrail Divide','Follow the rails above the clouds to pick up speed and recover stamina.','A train line crosses a canyon under a steel bridge'],
 ['The Last Masquerade','Take the fight onto the dance floor. A perfect dodge earns two extra charges for your ultimate.','A giant mask watches over a violet ballroom and starry stage']
]
const incoming=new URLSearchParams(location.search)
const slug=name=>name.toLowerCase().replace(/[^a-z0-9]+/g,'-')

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
 const chosen=incoming.get(id==='roster'?'hero':id==='wardrobes'?'look':id==='pairList'?'pair':'map')
 apply(Math.max(0,rows.findIndex(([name])=>slug(name)===chosen)))
}
// Names, icon IDs and effects follow voyage.gd and constellations.gd.
const pairs=[
 ['Phoenix','Wildfire',9,'Last light',11,'When Last light saves you from a lethal hit, the blast deals 20 damage to every enemy within 9 meters.','Aurel spreads wings of light as the blast hits the surrounding horde.'],
 ['Starstep','Wingstep',3,'Afterimage',14,'Every perfect roll deals 6 damage to all enemies within 5 meters.','A ring of light spreads out from Vespa as she dodges through the pack.'],
 ['Heartguard','Heartstone',4,'Red coral',7,'Drink a healing flask to gain 1.5 seconds of protection and recover 40 stamina.','Golden shields form on either side of Kaia.'],
 ['Stormcall','Storm prism',8,'Night pearl',12,'Your ultimate strikes up to four enemies within 16 meters for 8 damage each. Some heroes use Fault Core, Moonwing or Hellfire Crown in place of Storm prism.','Four bolts of lightning strike the enemies around Nyx.'],
 ['Starfall','Far reach',0,'Halo shard',10,'A perfect dodge pulls small enemies within 7 meters toward you. Follow up with a sweeping attack.','A glowing spiral draws a pack of enemies toward Aria.'],
 ['Moonwell','Moon dial',5,'Sea glass',6,'Use your ultimate to instantly refresh the equipped skill with the most time left on its cooldown.','A violet sigil circles Lyra as Moonwell refreshes a skill.']
]
selector('pairList',pairs,([name,a,ai,b,bi,effect,description])=>{
 const stem='stars/'+slug(name)
 $('firstIcon').src='media/stars/'+ai+'.webp'
 $('secondIcon').src='media/stars/'+bi+'.webp'
 $('firstRelic').textContent=a
 $('secondRelic').textContent=b
 $('powerName').textContent=name
 $('powerText').textContent=effect
 $('powerShot').src='media/'+stem+'.webp'
 $('powerShot').alt=description
 const view=$('powerView')
 view.dataset.photo=stem
 view.dataset.caption=name+' · '+description
 view.setAttribute('aria-label','Enlarge '+name+' in action')
})
const films='media/field313/'
const filmNames={opening:'First Light · Vespa in Bellwind Vale',jumps:'Second Wind · All six jumps',dodges:'Evasive Footwork · All six dodges','wild-tides':'Wild Tides · Gameplay highlights and staged fights',orun:'Gate 3 · Nyx vs Orun',aevora:'Gate 6 · Lyra vs Aevora',vorr:'Gate 9 · Aria vs Vorr'}
for(const [name,role] of heroes)filmNames[slug(name)]=name+' · '+role
selector('roster',heroes,([name,role,description,gain,detail,color,duration])=>{
 const id=slug(name)
 $('heroes').style.setProperty('--accent',color)
 $('heroImage').src=films+'hero-'+id+'.webp'
 $('heroImage').alt=name+' · '+role
 $('heroName').textContent=name
 $('heroRole').textContent=role
 $('heroText').textContent=description
 $('gain').textContent=gain
 $('detail').textContent=detail
 const preview=$('heroPreview')
 preview.querySelector('img').src=reels+id+'.webp'
 preview.querySelector('.length').textContent=duration
 for(const a of [preview.querySelector('a'),$('heroClip')]){
  a.dataset.film=id
  a.href=reels+id+'.mp4'
  a.setAttribute('aria-label','Watch '+name+'’s unlocks')
 }
 $('heroClip').querySelector('span').textContent='Watch '+name+'’s unlocks'
 $('starterClip').dataset.film=id
 $('starterClip').href='media/first-light/'+id+'.mp4'
 $('starterClip').querySelector('span').textContent='Watch '+name+'’s starting skills'
})
selector('atlas',maps,([name,text,alt],i)=>{
 $('mapImage').src=films+'map-'+(i+1)+'.webp'
 $('mapImage').alt=alt
 $('mapPosition').textContent=String(i+1).padStart(2,'0')+' / 12'
 $('mapExpand').dataset.photo='field313/map-'+(i+1)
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
$('copyPC').onclick=async()=>{
 const link='https://darkmage1000.github.io/tideglass/?v=0326#play'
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
 image.src='media/'+b.dataset.photo+(b.dataset.photo.startsWith('field313/')?'.webp':'.webp?v=022')
 image.alt=b.dataset.caption
 show(image.alt,false)
}))
document.querySelectorAll('[data-film]').forEach(a=>a.addEventListener('click',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault()
 const id=a.dataset.film
 video.replaceChildren()
 video.src=a.href
 const base=a.href.slice(0,-4)
 video.poster=base+'.webp'
 video.setAttribute('aria-label',filmNames[id])
 const track=document.createElement('track')
 Object.assign(track,{kind:'captions',srclang:'en',label:'English',src:base+'.vtt'})
 video.append(track)
 show(filmNames[id],true)
 video.play().catch(()=>{})
}))
modal.addEventListener('close',()=>{
 video.pause()
 video.removeAttribute('src')
 video.replaceChildren()
 video.load()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()})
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
 ['Nyx','Storm Blossom','Petals of stormlight open behind Nyx. A second blossom clasps her folded silk sash at the hip.','#ffacda'],
 ['Aurel','Eclipse King','Aurel trades his traveling coat for a scarlet mantle. Ruby shards surround the black sun behind his crown.','#ff9b83']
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
 const stem='field313/ascend-'+hero.toLowerCase()
 turnURL='media/'+stem+'.mp4'
 spin.poster='media/'+stem+'.webp'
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
