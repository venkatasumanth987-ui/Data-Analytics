import {useEffect,useRef,useState} from 'react'

// A fixed spherical mesh. Rotate positions in 3D, keeping each edge attached.
function mesh(count:number){
 const verts=Array.from({length:count},(_,i)=>{
  const t=i*Math.PI*(3-Math.sqrt(5))+.087*Math.sin(i*19.3)
  const y=(i+.5)/count*2-1, r=Math.sqrt(1-y*y)
  return {x:r*Math.sin(t),y,z:r*Math.cos(t),red:(i*37)%19<3}
 })
 const edges:[number,number][]=[]
 const used=new Set<number>()
 verts.forEach((v,i)=>{
   const near=verts.map((w,j)=>({j,d:(v.x-w.x)**2+(v.y-w.y)**2+(v.z-w.z)**2})).sort((a,b)=>a.d-b.d)
   for (const {j} of near.slice(1,5)){
      const key=Math.min(i,j)*count+Math.max(i,j)
      if(!used.has(key)){used.add(key);edges.push([i,j])}
   }
 })
 return {verts,edges}
}

export function Network({motion}:{motion:boolean}){
 const canvas=useRef<HTMLCanvasElement>(null)
 const [paused,pause]=useState(false)
 const angle=useRef(.27)
 useEffect(()=>{
  const c=canvas.current!, ctx=c.getContext('2d')
  if(!ctx)return
  const {verts,edges}=mesh(118)
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let last=0,frame=0,visible=true,tilt=-.235,goal=tilt,offset=0,next=0
  function render(time:number){
    if(!ctx)return
    const step=last?Math.min(.05,(time-last)/1000):0
    last=time
    angle.current+=.110*step
    tilt+=(goal-tilt)*(1-Math.exp(-4*step))
    offset+=(next-offset)*(1-Math.exp(-4*step))
    const a=angle.current+offset,ca=Math.cos(a),sa=Math.sin(a),ct=Math.cos(tilt),st=Math.sin(tilt)
    const points=verts.map(v=>{
      const u=v.x*ca-v.z*sa,w=v.x*sa+v.z*ca
      const z=w*ct+v.y*st,factor=164/(1-z*.22)
      return {x:190+factor*u,y:190+factor*(v.y*ct-w*st),depth:(z+1)/2,red:v.red}
    })
    ctx.clearRect(0,0,380,380)
    ctx.lineWidth=.75
    for(const [i,j] of edges){
       const u=points[i],v=points[j]
       ctx.strokeStyle=(u.red||v.red)?'#e44847':'#e5b968'
       ctx.globalAlpha=.075+.136*(u.depth+v.depth)
       ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.lineTo(v.x,v.y);ctx.stroke()
    }
    for(const v of points.sort((a,b)=>a.depth-b.depth)){
       const r=(1.42+v.depth*1.1)*(v.red?1.27:1)
       ctx.globalAlpha=.42+.58*v.depth
       ctx.fillStyle=v.red?'#df1d36':'#f6d794'
       ctx.shadowColor=v.red?'#b41338':'#e7aa41a0'
       ctx.shadowBlur=(v.red?7:3)*c.width/380
       ctx.beginPath();ctx.arc(v.x,v.y,r,0,Math.PI*2);ctx.fill()
    }
    ctx.shadowBlur=0
    ctx.globalAlpha=1
  }
  function tick(t:number){
    if(!last||t-last>=1000/45)render(t)
    frame=requestAnimationFrame(tick)
  }
  function sync(){
    cancelAnimationFrame(frame);last=0
    const px=Math.min(1100,Math.round(c.clientWidth*Math.min(2,devicePixelRatio)))
    if(px&&c.width!==px)c.width=c.height=px
    ctx!.setTransform(c.width/380,0,0,c.height/380,0,0)
    render(0)
    if(motion&&!paused&&!reduce.matches&&visible&&!document.hidden)frame=requestAnimationFrame(tick)
  }
  function pointer(e:PointerEvent){
    const box=c.getBoundingClientRect()
    goal=-.235+((e.clientY-box.top)/box.height-.5)*.39
    next=((e.clientX-box.left)/box.width-.5)*.46
  }
  function reset(){goal=-.235;next=0}
  const resize=new ResizeObserver(sync);resize.observe(c)
  const observer=new IntersectionObserver(([v])=>{visible=v.isIntersecting;sync()});observer.observe(c)
  document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync)
  c.addEventListener('pointermove',pointer);c.addEventListener('pointerleave',reset)
  sync()
  return ()=>{cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();document.removeEventListener('visibilitychange',sync);reduce.removeEventListener('change',sync);c.removeEventListener('pointermove',pointer);c.removeEventListener('pointerleave',reset)}
 },[paused,motion])
 return <div className="globe"><canvas width="760" height="760" ref={canvas} role="img" aria-label="A three-dimensional network of gold and red data points"/>
 {motion&&<button className="pause-motion" aria-label={paused?'Resume rotation':'Pause rotation'} onClick={()=>pause(!paused)}>{paused?'Play':'Pause'}</button>}</div>
}
