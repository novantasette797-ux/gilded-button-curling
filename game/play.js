const voices=window.ButtonVoices
const names=['Mabel','Hoot']
const play=document.querySelector('#play-btn')
const rematch=document.querySelector('#rematch-btn')
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const dist=(a,b={x:990,y:412})=>Math.hypot(a.x-b.x,a.y-b.y)
const inside=o=>dist(o)<=191
const guard=o=>o.x>=705 && o.x<990 && !inside(o)
const stone=(team,x=145,y=412)=>({team,x,y,vx:0,vy:0,spin:0})
let g, audio, muted=false, clock=0, held=false

// A low sliding tone follows the velocity. Short filtered noise strokes mark sweeping.
function soundOn() {
  if(!audio && window.AudioContext) audio=new AudioContext()
  audio?.resume()
}
function sound(freq,time=.12,volume=.05,type='sine') {
  if(!audio || muted || g.frozen) return
  const gain=audio.createGain(), start=audio.currentTime
  let src
  if(type==='brush') {
    src=audio.createBufferSource()
    const buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*time),audio.sampleRate)
    const data=buffer.getChannelData(0)
    for(let i=0;i<data.length;i++) data[i]=Math.random()*2-1
    src.buffer=buffer
  } else {
    src=audio.createOscillator()
    src.frequency.value=freq
    src.type=type
  }
  src.connect(gain).connect(audio.destination)
  gain.gain.setValueAtTime(volume,start)
  gain.gain.exponentialRampToValueAtTime(.0001,start+time)
  src.start()
  src.stop(start+time)
}
function cheer() {
  g.cheer=2
  sound(740,.55)
  sound(1109,.7)
}

function fresh() {
  g=window.gameState={
    phase:'aim',end:1,score:[0,0],hammer:1,stonesLeft:[6,6],history:[],
    rocks:[],trails:[],call:0,turn:0,power:.75,angle:-.072,spin:1,
    heat:1,cheer:0,speaker:0,line:voices.result(0,'start'),
    stats:{ends:0,calls:0,hits:0,best:Infinity}
  }
  held=false
  play.hidden=rematch.hidden=true
}
function start() {
  fresh()
  soundOn()
  sound(630)
}
play.onclick=rematch.onclick=start

// The first opposing distance cuts off the scoring run, including exact ties.
function count() {
  const sorted=g.rocks.filter(inside).sort((a,b)=>dist(a)-dist(b))
  const team=sorted[0]?.team
  const other=sorted.find(o=>o.team!==team)
  const scoring=sorted.filter(o=>!other || dist(o)<dist(other))
  return {team,points:scoring.length,first:sorted[0],scoring}
}
function finishEnd() {
  const {team,points}=count()
  const row=[0,0]
  if(points) {
    row[team]=points
    g.score[team]+=points
    g.hammer=1-team
    if(!team) g.stats.ends++
  }
  g.history.push(row)
  g.title=points?names[team]+' scores '+points:'Blank end'
  g.speaker=team||0
  g.line=voices.finish(points?team?'teal':'gold':'blank')
  g.phase='house'
  g.timer=3
  cheer()
}
function nextEnd() {
  if(g.end>=4 && g.score[0]!==g.score[1]) {
    g.phase='final'
    g.speaker=Number(g.score[1]>g.score[0])
    g.line=voices.finish(g.speaker?'lose':'win')
    rematch.hidden=false
    cheer()
    return
  }
  g.end++
  g.rocks=[]
  g.trails=[]
  g.stonesLeft=[6,6]
  g.turn=1-g.hammer
  prepare()
  if(g.end>4) g.line=voices.finish('extra')
}
function prepare() {
  g.stamp=false
  g.heat=1
  g.call=0
  g.power=.75
  g.angle=-.072*g.spin
  g.speaker=g.turn
  g.line=voices.result(g.turn,'start')
  g.phase=g.turn?'think':'aim'
  if(g.turn) professor()
}

// Integrate a rotating velocity vector. Pebbled margins cost extra weight.
const dt=1/120
function move(o,sweep) {
  const speed=Math.hypot(o.vx,o.vy)
  if(!speed) return
  const drag=Math.abs(o.y-412)>108?187:150
  const v=Math.max(0,speed-drag*dt*(sweep?.69:1))
  const bend=o.spin*(1-speed/800)*.129*dt*(sweep?.23:1)
  const angle=Math.atan2(o.vy,o.vx)+bend
  o.vx=v*Math.cos(angle)
  o.vy=v*Math.sin(angle)
  o.x+=o.vx*dt
  o.y+=o.vy*dt
}
function launch(power,angle) {
  const o=stone(g.turn)
  const v=260+power*325
  o.vx=Math.cos(angle)*v
  o.vy=Math.sin(angle)*v
  o.spin=g.spin
  return o
}
function predict(power,angle) {
  const o=launch(power,angle), points=[o.x,o.y]
  for(let i=0;i<500 && o.vx;i++) {
    move(o,false)
    if(i%6===0) points.push(o.x,o.y)
    if(outside(o)) break
  }
  return {o,points}
}
function outside(o) {
  return o.x<61||o.x>1219||o.y<232||o.y>597
}

function professor() {
  const {team,first}=count()
  const last=g.hammer===1 && g.stonesLeft[1]===1
  g.call=last?0:team===0?2:g.score[1]>g.score[0]&&!first?1:0
  const target=g.call===2?first:{x:g.call?759:990,y:412}
  g.spin=Math.random()<.5?1:-1
  let power=g.call===2?.99:g.call?.53:.75
  let angle=Math.atan2(target.y-412,target.x-145)-.07*g.spin
  // Fit line and weight against the same friction model the player sees.
  for(let i=0;i<6;i++) {
    const {o,points}=predict(power,angle)
    if(g.call===2) {
      let k=0
      while(k+2<points.length && points[k]<target.x) k+=2
      angle+=(target.y-points[k+1])/(target.x-145)
    } else {
      angle+=(target.y-o.y)/(target.x-145)
      power=clamp(power+(target.x-o.x)/1050,0,1)
    }
  }
  const error=Math.max(.009,.044-.008*g.end)
  g.power=clamp(power+(Math.random()-.5)*error,0,1)
  g.angle=angle+(Math.random()-.5)*error*2
  g.timer=1.25
}

function deliver() {
  g.before=g.rocks.map(o=>({...o}))
  g.protected=g.rocks.filter(o=>guard(o)&&o.team!==g.turn&&early())
  g.stonesLeft[g.turn]--
  g.active=launch(g.power,g.angle+(g.turn?0:.012*Math.sin(clock*9)))
  g.rocks.push(g.active)
  g.phase='slide'
  g.brushing=false
  g.mash=0
  g.elapsed=0
  g.audioTick=0
  g.contact=false
  held=false
}
function early() {
  return g.stonesLeft[0]+g.stonesLeft[1]>7
}
function collide(a,b) {
  const r=dist(a,b)
  if(r>=42||!r) return
  const x=(b.x-a.x)/r,y=(b.y-a.y)/r
  const impulse=.965*((a.vx-b.vx)*x+(a.vy-b.vy)*y)
  if(impulse<=0) return
  a.vx-=impulse*x
  a.vy-=impulse*y
  b.vx+=impulse*x
  b.vy+=impulse*y
  a.spin=b.spin=0
  g.contact=true
  sound(930,.13,.13,'triangle')
  sound(260,.19,.12)
}

function slide() {
  const a=g.active
  g.elapsed+=dt
  g.mash-=dt
  const wants=g.turn?g.elapsed<.28:held||g.mash>0
  const sweeping=wants && g.heat>0 && g.rocks.includes(a) && !!a.vx
  if(sweeping) {
    if(!g.brushing) g.trails.push([])
    const trail=g.trails.at(-1)
    if(!trail.length || Math.abs(a.x-trail.at(-2))>11) trail.push(a.x,a.y)
    g.heat=Math.max(0,g.heat-dt*.62)
  } else if(!wants) g.heat=Math.min(1,g.heat+dt*.22)
  g.brushing=sweeping
  if(g.elapsed>g.audioTick) {
    sound(51+Math.abs(a.vx)*.09,.21,.032,'triangle')
    if(sweeping) sound(0,.2,.046,'brush')
    g.audioTick+=.12
  }
  for(const o of g.rocks) move(o,o===a && sweeping)
  for(let i=0;i<g.rocks.length;i++) {
    for(let j=0;j<i;j++) collide(g.rocks[i],g.rocks[j])
  }
  g.rocks=g.rocks.filter(o=>!outside(o))
  if(g.rocks.every(o=>!o.vx&&!o.vy)) settle()
}
function settle() {
  const a=g.active, kept=g.rocks.includes(a)
  const hog=kept && a.x<705 && !g.contact
  const foul=g.protected.some(o=>!g.rocks.includes(o))
  if(foul) g.rocks=g.before
  else if(hog) g.rocks=g.rocks.filter(o=>o!==a)
  const rivals=list=>list.filter(o=>o.team!==g.turn).length
  const hits=rivals(g.before)-rivals(g.rocks)
  const close=g.rocks.some(o=>o!==a && dist(o,a)<=49)
  const success=[kept&&inside(a),kept&&guard(a),hits>0,kept&&close&&!hog]
  g.stamp=!foul && success[g.call]
  const quality=voices.calls[g.call].name.toLowerCase()
  const event=g.stamp?quality:hits?'takeout':hog?'hog':kept?'miss':'out'
  g.line=foul?'Protected guard! Stones restored.':voices.result(g.turn,event)
  if(!g.turn) {
    g.stats.hits+=hits
    if(g.stamp) g.stats.calls++
    if(g.call===0 && kept && !hog && !foul) g.stats.best=Math.min(g.stats.best,dist(a))
  }
  if(g.stamp||hits) cheer()
  g.phase='result'
  g.timer=1.65
  g.brushing=false
  held=false
}
function tick() {
  clock+=dt
  g.cheer-=dt
  if(g.phase==='slide') slide()
  else if(g.phase==='power') {
    g.power=1-Math.abs(1-((clock-g.began)*.74)%2)
  } else if((g.timer-=dt)<=0) {
    if(g.phase==='think') deliver()
    else if(g.phase==='house') nextEnd()
    else if(g.phase==='result') {
      if(!g.stonesLeft.some(Boolean)) finishEnd()
      else {
        g.turn=1-g.turn
        prepare()
      }
    }
  }
}

function trophy(x,y) {
  local(x,y,1,()=>{
    for(const d of [-1,1]) oval(d*32,-9,19,null,'#c78018',8,21)
    box(-8,15,16,32,2,gold,ink)
    box(-35,37,70,13,5,'#bd762c',ink)
    path([-37,-35,37,-35,31,1,16,18,0,25,-16,18,-31,1],gold,ink,4)
    box(-42,-42,84,12,4,'#ffe48e',ink)
    star(0,-6,1.8)
    star(40,-39,1.4)
  })
}
function overlay(t) {
  if(g.phase==='start') {
    card(125,245,518,359,28)
    label('✦   THE   ✦',384,280,20,teal,'Georgia')
    label('Gilded Button',384,333,62,red,'Georgia')
    label('HOW TO PLAY',384,393,20,teal)
    label('Call a shot, then aim at the rings.',384,428,21)
    label('Hold Space to build power. Release near red.',384,462,20)
    label('Sweep for more distance and less curl.',384,496,20)
  }
  if(g.phase==='final') {
    card(188,286,392,110)
    trophy(258,336)
    label(names[g.speaker]+' wins!',434,326,36,red,'Georgia')
    label('Final score   '+g.score.join(' – '),434,365,22,teal)
    for(let i=0;i<56;i++) {
      const x=i*137%1140+75,y=235+(i*71+t*70)%363
      if(x>795 || x>165&&x<600&&(y<420||y>506)) continue
      local(x,y,1,()=>box(-3,-6,6,12,2,[red,gold,teal][i%3]),i+t)
    }
  }
  if(g.phase==='house') {
    card(202,284,372,102)
    label(g.title,388,321,36,red,'Georgia')
    label('Hammer '+(count().points?'passes to ':'stays with ')+names[g.hammer],
      388,360,20,teal)
  }
}
function draw(t) {
  rink(t,g.cheer>0)
  ice(t)
  scoreBoard()
  controls()
  overlay(t)
}

// Fixed snapshots use the live renderer, with simulation and input suspended.
window.__shot=function(mode) {
  fresh()
  g.frozen=true
  g.phase=mode
  g.end=3
  g.score=[2,1]
  g.history=[[2,0],[0,1]]
  g.hammer=0
  g.stonesLeft=[4,3]
  g.rocks=[stone(1,939,468),stone(0,1040,347),stone(1,1093,440),
    stone(0,781,358),stone(1,750,487)]
  g.line='Let’s tuck one inside the rings.'
  const streak=(x,y,length,rise)=>{
    const p=[]
    for(let i=0;i<=25;i++) p.push(x+length*i/25,y+rise*(i/25)**2)
    return p
  }
  g.trails=[streak(154,454,596,33)]
  if(mode==='sweep') {
    g.phase='slide'
    g.active=stone(0,536,392)
    g.rocks.push(g.active)
    g.stonesLeft[0]--
    g.protected=[]
    g.trails=[streak(141,412,395,-20)]
    g.brushing=true
    g.heat=.63
    g.cheer=1
    g.line='Brush hard! Straight to the button!'
  }
  if(mode==='house'||mode==='final') {
    g.rocks=[stone(0,966,400),stone(0,1025,458),stone(1,917,476),
      stone(1,1072,371),stone(0,1120,453),stone(1,869,362)]
    g.trails=[streak(159,477,807,-77)]
    g.score=[4,1]
    g.history.push([2,0])
    g.hammer=1
    g.stonesLeft=[0,0]
    g.cheer=1
    g.title='Mabel scores 2'
    g.call=2
    g.line='Out with the old, in with the gold!'
    if(mode==='final') {
      g.rocks=[stone(0,990,412),stone(0,948,419),stone(1,1057,461),
        stone(1,968,302),stone(0,747,458),stone(1,876,511),stone(1,1102,367)]
      g.trails=[streak(133,428,614,30)]
      g.end=4
      g.history.push([2,0])
      g.score=[6,1]
      g.stats={calls:15,ends:3,hits:5,best:6}
      g.line='A golden cup for our mantel!'
      rematch.hidden=false
    }
  }
  if(mode==='start') {
    play.hidden=false
    g.end=1
    g.history=[]
    g.score=[0,0]
    g.stonesLeft=[6,6]
    g.hammer=1
    g.line='Good morning, Professor!'
  }
  draw(.35)
}

let last=performance.now(), debt=0
function frame(now) {
  if(!g.frozen) {
    debt+=Math.min(.1,(now-last)/1000)
    while(debt>=dt) {
      tick()
      debt-=dt
    }
    draw(clock)
  }
  last=now
  requestAnimationFrame(frame)
}

// Map pointer coordinates back through the responsive canvas.
function point(e) {
  const r=canvas.getBoundingClientRect()
  return [(e.clientX-r.left)*1280/r.width,(e.clientY-r.top)*800/r.height]
}
function callShot(i) {
  g.call=i
  g.line=voices.plan(i)
  g.power=[.75,.52,.99,.72][i]
  sound(495)
}
function press() {
  if(g.phase==='aim') {
    g.phase='power'
    g.began=clock
    g.power=0
  } else if(g.phase==='slide'&&!g.turn) held=true
}
function release() {
  held=false
  if(g.phase==='power'&&!g.frozen) deliver()
}
function curl(d) {
  g.angle=clamp(g.angle+.072*(g.spin-d),-.38,.38)
  g.spin=d
}
function aim(x,y) {
  if(g.phase==='aim'&&x>200&&y>205&&y<620) {
    g.angle=clamp(Math.atan2(y-412,x-145)-g.spin*.072,-.38,.38)
  }
}
canvas.onpointermove=e=>{
  if(!g.frozen) aim(...point(e))
}
canvas.onpointerdown=e=>{
  if(g.frozen) return
  const [x,y]=point(e)
  if(g.phase==='aim'&&y>=667&&y<=713&&x>=397&&x<873) {
    return callShot(Math.floor((x-397)/119))
  }
  if(g.phase==='aim'&&y>717&&y<759&&x>397&&x<615) return curl(x<506?-1:1)
  if(y<205||y>620) return
  canvas.setPointerCapture(e.pointerId)
  aim(x,y)
  press()
}
window.onpointerup=window.onpointercancel=release
window.onkeydown=e=>{
  const k=e.key.toLowerCase()
  if(k==='enter'&&(g.frozen||g.phase==='final')) return start()
  if(k==='m'&&!e.repeat) muted=!muted
  if(g.frozen) return
  if(k===' '&&!e.repeat) press()
  if(k==='s'&&!g.turn&&g.phase==='slide') g.mash=.32
  if(g.phase!=='aim') return
  if('1234'.includes(k)) callShot(Number(k)-1)
  if(k==='a'||k==='q') curl(-1)
  if(k==='d'||k==='e') curl(1)
  if(k==='arrowup'||k==='arrowdown') {
    g.angle=clamp(g.angle+(k==='arrowup'?-.006:.006),-.38,.38)
  }
}
window.onkeyup=e=>{if(e.key===' ') release()}
window.onblur=release

function card(x,y,w,h,r=17) {
  box(x,y+5,w,h,r,'#87462f',ink,4)
  box(x,y,w,h,r,cream,ink,4)
  box(x+6,y+6,w-12,h-12,r-5,null,'#ebb667',2)
}
function scoreBoard() {
  card(311,10,658,166)
  box(325,24,115,138,12,red,ink)
  label(g.end>4?'EXTRA':'END',382,53,22,cream)
  label(g.end+'/4',382,106,43,white,'Georgia')
  for(const x of [339,425]) star(x,143,.75,gold)
  const offset=Math.max(0,g.end-4)
  for(let i=0;i<4;i++) {
    const x=678+38*i
    box(x-17,24,34,129,6,i+offset+1===g.end?'#f7dda2':'#f3e3be')
    label(i+1+offset,x,40,16)
    for(let j=0;j<2;j++) label(g.history[i+offset]?.[j]??'·',x,77+j*55,23)
  }
  label('SCORE',866,39,16)
  for(let j=0;j<2;j++) {
    const y=73+j*56
    rock(stone(j,479,y))
    label(names[j],562,y-8,26,j?teal:ink,'Georgia')
    for(let i=0;i<6;i++) {
      oval(522+16*i,y+14,6,i<g.stonesLeft[j]?(j?teal:gold):'#dbc59f',ink,1.4)
    }
    label(g.score[j],865,y+3,36,j?teal:ink,'Georgia')
  }
  box(902,24,53,128,9,'#ffe4a3')
  animal(g.hammer,928,61,.41)
  local(928,120,1,()=>{
    box(-4,-9,8,32,3,'#da8144',ink,2)
    box(-17,-15,34,15,3,gold,ink,2)
  },.6)
  label('HAMMER',928,151,11)
}
function controls() {
  card(17,642,357,116)
  animal(g.speaker,70,688,.61,.07,g.cheer>0)
  label(g.speaker?'Prof. Hoot':'Mabel',235,674,24,g.speaker?teal:red,'Georgia')
  const words=g.line.split(' ')
  let line=''
  while(words.length && line.length+words[0].length<24) line+=words.shift()+' '
  label(line.trim(),235,706,18,ink,'sans-serif',239)
  label(words.join(' '),235,729,18,ink,'sans-serif',239)
  if(g.phase==='house'||g.phase==='final') summary()
  else shotControls()
  box(0,769,1280,31,0,ink)
  const hint='Mouse / ↑↓  Aim      1–4  Call      A/D  Curl      Hold Space or click to throw'
  label(hint+'      Hold again or tap S to sweep      M  '+(muted?'Unmute':'Mute'),
    640,785,16,cream)
}
function summary() {
  const final=g.phase==='final', s=g.stats
  const distance=Number.isFinite(s.best)?Math.round(s.best*2)+' cm from button':'—'
  const rows=final?
    [['Mabel’s ends won',s.ends],['Calls made',s.calls],['Takeouts',s.hits],
      ['Best draw',distance]]:
    [['End '+g.end,g.history.at(-1).join(' – ')],['Match',g.score.join(' – ')],
      ['Hammer',names[g.hammer]],['Scoring rule','Closest stones count']]
  card(382,642,881,116)
  rows.forEach(([title,value],i)=>{
    const x=[485,673,848,1090][i]
    if(i) box([0,585,761,937][i],665,2,70,1,'#ebb667')
    label(title.toUpperCase(),x,676,16,teal)
    label(value,x,720,i===3?23:30,ink,'Georgia',295)
  })
}
function shotControls() {
  card(382,642,502,116)
  for(let i=0;i<4;i++) {
    const f=i===g.call
    const x=397+i*119
    box(x,661,114,49,11,f?red:'#ffe4ab',ink,2)
    label((i+1)+' '+voices.calls[i].name,x+57,686,19,f?white:ink,'sans-serif',103)
  }
  for(let i=0;i<2;i++) {
    const x=397+i*110,active=(g.spin>0)===!!i
    box(x,718,106,28,8,active?teal:'#efd39f')
    label(i?'D  In-turn':'A  Out-turn',x+53,733,16,active?white:ink)
  }
  label(voices.calls[g.call].hint,743,733,17,ink,'sans-serif',247)
  card(893,642,370,116)
  const slide=g.phase==='slide',value=slide?g.heat:g.power
  label(slide?'SWEEP STAMINA':'POWER',1008,673,21)
  label(Math.round(100*value)+'%',1199,673,22,teal)
  box(916,692,324,27,10,'#dec39b',ink,2)
  box(919,695,318*value,21,8,slide?teal:'#f6aa16')
  for(let i=1;i<10;i++) box(919+i*31.8,695,2,21,0,'#fff8')
  if(!slide) box(1156,688,5,35,2,red)
  label('ICE   •   Fast centre   /   Grippy edges',1078,737,16,navy)
}
function ice(t) {
  for(const points of g.trails.slice(-5)) trail(points)
  if(['aim','power','think'].includes(g.phase)) {
    const angle=g.angle+(g.phase==='power'?.012*Math.sin(t*9):0)
    const {o,points}=predict(g.power,angle)
    path(points,null,'#ffffffaa',8)
    c.setLineDash([12,12])
    path(points,null,red,4)
    c.setLineDash([])
    c.globalAlpha=.56
    rock(o)
    c.globalAlpha=1
    oval(o.x,o.y,25,null,red,3)
    oval(145,412,29,null,white,9)
    oval(145,412,29,null,gold,5)
    rock(stone(g.turn))
  }
  const scoring=g.phase==='house'?count().scoring:[]
  for(const o of scoring) {
    c.setLineDash([4,5])
    oval(990,412,dist(o),null,ink,2)
    c.setLineDash([])
    oval(o.x,o.y,26,null,gold,4)
  }
  for(const o of g.rocks) {
    rock(o,guard(o)&&(early()||g.phase==='slide'&&g.protected.includes(o)))
  }
  if(g.brushing) brushes(g.active,t)
  for(const o of scoring) {
    const x=o.x+(o.x<990?-20:20), y=o.y+(o.y<412?-23:23)
    box(x-17,y-12,34,24,12,ink,cream,2)
    label('+1',x,y,17,white)
  }
  animal(0,82,438,g.phase==='final'?.67:.8,-.14,g.cheer>0)
  animal(1,1189,300,.78,.14,g.cheer>0)
  const action={aim:'Aim',power:'Release!',slide:g.brushing?'Sweeping!':'Sliding',
    think:'Thinking',result:g.stamp?'Called it!':'At rest'}
  const msg=action[g.phase]
  const banner=msg?names[g.turn]+'   •   '+voices.calls[g.call].name+'   •   '+msg:
    g.phase==='final'?'Match complete':g.phase==='house'?'End complete':'The Gilded Button'
  box(442,180,396,50,24,g.turn?teal:red,ink,3)
  label(banner,640,206,23,white,'Georgia')
  if(g.stamp && g.phase==='result') {
    local(498,334,1,()=>{
      box(-95,-27,190,54,7,cream,red,4)
      label('CALLED IT!',0,1,27,red)
    },-.17)
  }
}

window.__shot('start')
requestAnimationFrame(frame)
