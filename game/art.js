// All coordinates are in the 1280 × 800 storybook spread.
const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')
const ink = '#492c29', cream = '#fff6d9', red = '#ce3933', teal = '#087c80'
const gold = '#ffc137', white = '#fffef0', navy = '#23465a'
const pi = Math.PI
c.lineJoin = c.lineCap = 'round'

function paint(fill, edge, w = 3) {
  if (fill) {
    c.fillStyle = fill
    c.fill()
  }
  if (edge) {
    c.strokeStyle = edge
    c.lineWidth = w
    c.stroke()
  }
}
function box(x,y,w,h,r,f,e,l) {
  c.beginPath()
  c.roundRect(x,y,w,h,r)
  paint(f,e,l)
}
function oval(x,y,r,f,e,w,h = r) {
  c.beginPath()
  c.ellipse(x,y,r,h,0,0,2*pi)
  paint(f,e,w)
}
function path(points,f,e,w) {
  c.beginPath()
  for (let i=0;i<points.length;i+=2) c.lineTo(points[i],points[i+1])
  if (f) c.closePath()
  paint(f,e,w)
}
function label(t,x,y,size,color=ink,font='sans-serif',limit=1200) {
  c.textAlign='center'
  c.textBaseline='middle'
  c.font='bold '+size+'px '+font
  c.fillStyle=color
  c.fillText(t,x,y,limit)
}
function local(x,y,s,draw,angle=0) {
  c.save()
  c.translate(x,y)
  c.rotate(angle)
  c.scale(s,s)
  draw()
  c.restore()
}
function star(x,y,s,f=white) {
  local(x,y,s,()=>path([0,-10,2,-2,8,0,2,2,0,10,-2,2,-8,0,-2,-2],f))
}

// Fox, owl, hare, hedgehog and robin share a set of expressive features.
function animal(kind,x,y,s,tilt=0,happy=false) {
  local(x,y,s,()=>{
    const fur=['#ef722a','#995635','#fff3db','#854633','#984f36'][kind]
    const scarf=[red,teal,'#3288b3','#639748',gold][kind]
    if (!kind) {
      local(-48,41,1,()=>{
        oval(0,0,21,fur,ink,3,48)
        path([-20,-16,-13,-37,0,-47,14,-34,20,-16,9,-22,0,-10,-9,-20],cream)
      },-.72)
    }
    oval(0,55,40,fur,ink,4,44)
    oval(0,62,26,kind===4?'#f55431':cream,null,0,29)
    for (const d of [-1,1]) {
      oval(22*d,93,17,ink,null,0,9)
      oval(40*d,55,12,fur,ink,3,20)
      if (kind===2) {
        local(23*d,-48,1,()=>{
          oval(0,0,14,fur,ink,4,38)
          oval(0,0,7,'#fba993',null,0,27)
        },d*.18)
      }
      if (kind<2) {
        const tip=kind?-43:-62
        path([d*50,0,d*46,tip,d*5,-28],fur,ink,4)
        path([d*40,-13,d*40,tip+13,d*19,-25],kind?ink:'#ae402a')
      }
    }
    if (kind===3) {
      const spines=[]
      for(let i=0;i<44;i++) {
        const r=i%2?52:65
        spines.push(r*Math.cos(i*pi/22),r*Math.sin(i*pi/22))
      }
      path(spines,fur,ink,4)
    }
    box(-36,25,72,20,10,scarf,ink,3)
    local(21,40,1,()=>{
      box(-9,0,19,39,5,scarf,ink)
      box(-8,27,17,4,1,gold)
    },-.43)
    oval(0,0,52,kind===3?'#f6bc7a':fur,ink,4,40)
    if (kind===0) {
      path([-50,1,-60,4,-44,11,-53,15,-25,30,0,41,25,30,53,15,44,11,60,4,
        50,1,31,-2,0,15,-31,-2],cream,ink,2)
      oval(0,13,24,cream,null,0,13)
    }
    for (const d of [-1,1]) {
      if (kind===1) {
        oval(d*22,1,25,cream)
        oval(d*23,0,21,null,ink,4)
        path([d*29,-14,d*36,-7],null,white,3)
      }
      oval(d*34,14,8,'#fc9072',null,0,4)
      const a=d*20
      if (happy) path([a-6,3,a,-3,a+6,3],null,ink,4)
      else {
        oval(a,0,5,ink,null,0,7)
        oval(a-1,-3,2,white)
      }
      if (!kind) oval(a,-14,6,cream,null,0,3)
    }
    if (kind===1||kind===4) path([-8,9,8,9,0,21],gold,ink,2)
    else {
      oval(0,10,7,ink,null,0,5)
      path([-8,18,0,23,8,18],null,ink,3)
    }
    if (kind===1) {
      path([-22,-33,-11,-23,0,-33,11,-23,22,-33],null,'#ebac60',4)
    }
  },tilt)
}

// Cache the painted woodwork and stained glass between frames.
let backdrop
function cottage() {
  if (backdrop) return c.drawImage(backdrop,0,0)
  box(0,0,1280,800,0,'#af6038')
  for(let i=0;i<1280;i+=80) {
    box(i,0,77,800,4,'#d88548',ink,2)
    box(i+6,0,5,800,2,'#f7b665')
    for(let j=0;j<800;j+=93) oval(i+48,j,4,'#b46736',null,0,14)
  }
  for(const x of [25,200,905,1080]) {
    box(x, -25,174,202,25,'#ffe198',ink,5)
    box(x+9,-20,156,185,16,'#8bd5eb',ink)
    for(let j=0;j<3;j++) {
      const a=x+13+j*48
      oval(a+20,89,24,white)
      path([a,145,a+28,76,a+60,145],'#4eac9e')
      path([a+12,117,a+28,76,a+46,117,a+28,109],white)
      path([a+23,0,a+46,33,a+23,66,a,33],j===1?gold:'#dbf6ed',ink,2)
    }
    box(x+9,146,156,17,3,cream)
    box(x+81,-5,10,170,1,'#eaab54',ink,2)
    box(x+7,58,160,9,1,'#eaab54',ink,2)
  }
  for (let i=0;i<30;i++) {
    const x=i*44-22
    const dip=a=>15+34*Math.sin(a*pi/320)
    const y=dip(x), z=dip(x+44)
    path([x,y,x+44,z,x+22,y+42],[red,gold,teal,cream][i%4],ink,2)
    path([x,y,x+44,z],null,ink,4)
  }
  backdrop=document.createElement('canvas')
  backdrop.width=1280
  backdrop.height=800
  backdrop.getContext('2d').drawImage(canvas,0,0)
}

function rink(t,cheer) {
  cottage()
  const cast=[2,3,4,4,2,3]
  cast.forEach((kind,i)=>{
    const x=[64,166,275,1005,1110,1213][i]
    const bob=Math.sin(t*5+i*2)
    animal(kind,x,147+bob*(cheer?12:3),.81,.12*bob,cheer)
    if(cheer) star(x+41,91+bob*6,1.2,gold)
  })
  box(8,177,1264,477,41,'#79412c',ink,5)
  box(15,181,1250,459,35,'#ffca75',ink,3)
  box(25,190,1230,441,27,cream,ink)
  box(37,201,1206,420,21,'#72baca',navy,4)
  box(40,211,1200,407,18,'#c4e8ef')
  box(41,304,1198,217,0,'#e3f8fa')
  for(let i=0;i<240;i++) {
    const x=57+i*191%1160,y=222+i*i*13%386
    path([x,y,x+14,y-3],null,'#ffffff80',2)
    if(i%17===0) star(x,y,.7)
  }
  for(const y of [304,521]) {
    c.setLineDash([6,11])
    path([42,y,1238,y],null,'#75b6c5',2)
    c.setLineDash([])
  }
  for(const [r,f] of [[170,'#208fa5'],[130,white],[92,'#ee5145'],[49,white]]) {
    oval(990,412,r,f,navy,2)
    oval(990,412,r-6,null,'#ffffff77',3)
  }
  path([40,412,1240,412],null,'#45748699',2)
  path([990,212,990,618],null,'#45748699',2)
  oval(990,412,23,gold,ink,3)
  for(const x of [-6,6]) for(const y of [-6,6]) oval(990+x,412+y,3,ink)
  box(677,211,7,407,0,'#de5048')
  for(const y of [250,595]) {
    box(627,y-13,107,26,13,red)
    label('HOG LINE',680,y,15,white)
  }
  for(const y of [260,562]) label('✦   GRIPPY   ✦',161,y,16,'#438594')
  label('FAST LANE   ››',163,350,16,'#438594')
  for(const x of [20,1260]) for(const y of [260,410,560]) oval(x,y,5,gold,ink,2)
}

function rock(o,shield=false) {
  local(o.x,o.y,1,()=>{
    const f=o.team?'#17b9af':gold
    oval(2,7,24,'#22476736',null,0,20)
    oval(0,3,21,'#52677a',ink,3,19)
    oval(0,-1,21,'#dce4e4',ink,2,18)
    oval(0,-3,18,f,ink,2,15)
    oval(-6,-9,7,'#ffffff88',null,0,4)
    local(0,-5,1,()=>{
      box(-12,-5,25,9,4,f,ink,3)
      box(-9,-4,18,2,1,white)
    },o.team?.26:-.26)
    if(shield) {
      path([10,6,28,6,27,19,19,25,11,19],teal,white,2)
      label('✓',19,15,12,white)
    }
  })
}

function trail(points) {
  if(points.length<4) return
  const end=points.length-2
  // Layer translucent ribbons along the swept curve, feathering both edges.
  function ribbon(lo,hi,color) {
    const shape=[]
    for(const side of [lo,hi]) {
      for(let j=0;j<=end;j+=2) {
        const i=side===lo?j:end-j
        const w=.24+.76*i/end
        const tip=1-Math.min(1,Math.abs(points[end]-points[i])/32)
        const inset=tip*side*side/55*clamp((points[end]-points[0])/60,0,1)
        shape.push(points[i]-inset,points[i+1]+w*(side+Math.sin(i*.7+side)*1.3))
      }
    }
    const wash=c.createLinearGradient(points[0],points[1],points[end],points[end+1])
    wash.addColorStop(0,'transparent')
    wash.addColorStop(.55,color)
    wash.addColorStop(1,color)
    path(shape,wash)
  }
  for(let r=34;r>=24;r-=2) ribbon(-r,r,'#139bc32b')
  ribbon(-25,25,'#abfaffb8')
  ribbon(-21,17,'#ffffff96')
  ribbon(-16,-10,'#ffffffcf')
  ribbon(6,19,'#4ecae663')
  ribbon(18,22,'#ffffffcf')
  for(let j=1;j<=end*2;j++) {
    const i=2*Math.floor(j*.618%1*end/2)
    const u=j*1.414%1
    const x=points[i]*(1-u)+points[i+2]*u
    const y=points[i+1]*(1-u)+points[i+3]*u
    const offset=Math.sin(j*43)*27*(.24+.76*i/end)
    c.globalAlpha=(i+2)/(end+2)
    oval(x,y+offset,1+j*j%18,j%4?'#ffffffbf':'#299fc963',null,0,.4+j%3*.4)
    if(j%23===0) star(x,y+offset,.9)
  }
  c.globalAlpha=1
}

function brushes(o,t) {
  for(const d of [-1,1]) {
    const x=o.x+45+d*18, y=o.y+d*76
    const stride=Math.sin(t*26+d)
    animal(o.team?1:d<0?2:3,x,y+stride*3,.46,-d*.21+.08*stride,true)
    const v=o.y+d*(17+10*Math.sin(32*t))
    const shaft=[x-16,y+8,x+9,v]
    path(shaft,null,ink,9)
    path(shaft,null,'#e99448',4)
    local(x+9,v,1,()=>{
      path([-12,0,12,0,17,15,-17,15],gold,ink,2)
      for(let k=-9;k<=9;k+=4) path([k,3,k*1.4,14],null,'#a65428',1.6)
      box(-15,-6,30,10,3,red,ink,2)
      box(-11,-4,19,2,1,cream)
    },d<0?-.4:pi+.4)
    for(let j=0;j<13;j++) {
      const age=(t*3+j*.618)%1
      const a=x+15+age*(j%2?35:-24), b=v-d*(10+age*25*Math.sin(j))
      oval(a,b,2.6-age*2,white,'#65c4de',.8)
    }
    star(x+30,v,1.1)
  }
}
