import {useId,useState,useLayoutEffect,useRef, type ReactNode} from 'react'
import {ChevronDown, Maximize2, X, type LucideIcon} from 'lucide-react'
import {colors,usd,num,pct,short,sum,D,segNames} from './data'

export function Select({label,value,options,set}:{label:string,value:string,options:string[][],set:(s:string)=>void}){
  return <label className="select"><select aria-label={label} value={value} onChange={e=>set(e.target.value)}>{options.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select><ChevronDown size={15}/></label>
}
export function Modal({title,children,close,wide=false}:{title:string,children:ReactNode,close:()=>void,wide?:boolean}){
  const ref=useRef<HTMLDialogElement>(null)
  useLayoutEffect(()=>{const dialog=ref.current!; dialog.showModal();return ()=>dialog.close()},[])
  return <dialog ref={ref} className={wide?'wide':''} onCancel={close} aria-label={title} onClick={e=>{if(e.target===ref.current)close()}}>
    <div><div className="paneltop"><h2>{title}</h2><button aria-label="Close" className="icon" onClick={close}><X size={19}/></button></div>{children}</div>
  </dialog>
}
export function Panel({title,tools,children,expand=false,cls=''}:{title:string,tools?:ReactNode,children:ReactNode,expand?:boolean,cls?:string}){
  const [open,set]=useState(false)
  return <section className={'panel '+cls}><div className="paneltop"><h2>{title}</h2><div className="actions">{tools}{expand&&<button className="icon" title="Expand chart" aria-label={'Expand '+title} onClick={()=>set(true)}><Maximize2 size={16}/></button>}</div></div>{children}
    {open&&<Modal wide title={title} close={()=>set(false)}>{tools&&<div className="filters">{tools}</div>}{children}</Modal>}
  </section>
}
type Point=[number,number]
function curve(points:Point[]){
  let path='M'+points[0].join(',')
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i], [u,v]=points[i-1], d=(x-u)/3
    const slope=(j:number)=>{
      if(j===0||j===points.length-1)return (y-v)*0.9
      const a=points[j][1]-points[j-1][1],b=points[j+1][1]-points[j][1]
      return a*b<=0?0:2*a*b/(a+b)
    }
    path+=' C'+[u+d,v+slope(i-1)/3,x-d,y-slope(i)/3,x,y].join(',')
  }
  return path
}
export function Kpi({icon:Icon,label,value,sub,go,tip}:{icon:LucideIcon,label:string,value:string,sub?:string,color?:string,go?:()=>void,tip?:string}){
 const inside=<><div className="klabel"><Icon size={16}/>{label}</div><strong className="stat">{value}</strong>{sub&&<div className="sub">{sub}</div>}</>
 return go?<button title={tip} onClick={go} className="panel kpi jump">{inside}</button>:<div className="panel kpi" title={tip}>{inside}</div>
}
function useWidth(){
 const ref=useRef<HTMLDivElement>(null),[w,set]=useState(650)
 useLayoutEffect(()=>{const el=ref.current!;const measure=()=>set(Math.max(210,el.clientWidth));measure(); const obs=new ResizeObserver(measure);obs.observe(el);return ()=>obs.disconnect()},[])
 return [ref,w] as const
}
type Line={name:string,values:number[],color:string,dash?:boolean}
export function Trend({labels,lines,band,zero=false,columns=false}:{labels:string[],lines:Line[],band?:number[][],zero?:boolean,columns?:boolean}){
 const [ref,w]=useWidth(), [hover,set]=useState<number|null>(null),id=useId().replaceAll(':','')
 const [hidden,hide]=useState<string[]>([])
 const show=lines.filter(l=>!hidden.includes(l.name))
 const values=[...show.flatMap(l=>l.values),...(band?.flat()||[])]
 const max=Math.max(...values),min=zero?0:Math.min(...values)
 const gap=(max-min)/4 || 1,base=Math.pow(10,Math.floor(Math.log10(gap)))
 const tick=([1,1.5,2,2.5,3,4,5,6,7,8,10].find(s=>s*base>=gap)||10)*base
 const low=Math.floor(min/tick)*tick, high=Math.ceil(max/tick)*tick||tick
 const left=w<370?38:47,right=w-18,h=w<390?244:zero?270:282,bottom=h-33
 const pad=columns?(right-left)/labels.length*.48:0
 const x=(i:number)=>left+pad+i*(right-left-2*pad)/(labels.length-1),y=(v:number)=>bottom-(bottom-17)*(v-low)/(high-low||1)
 const path=(a:number[])=>curve(a.map((v,i)=>[x(i),y(v)]))
 const pick=(i:number)=>set(Math.min(labels.length-1,Math.max(0,i)))
 const nth=Math.max(1,Math.ceil(labels.length/Math.max(3,Math.floor((w-20)/46))))
 const active=hover!==null&&hover<labels.length?hover:null
 const peak=show[0].values.indexOf(Math.max(...show[0].values))
 const isPeak=zero&&active===null&&w>356&&show[0].values[peak]>0
 const bandOn=band&&show.some(l=>l.name==='SARIMA')
 return <div className="trend">
  <div className="legend">{lines.map(l=><button key={l.name} disabled={lines.length===1} className={hidden.includes(l.name)?'off':''} aria-pressed={!hidden.includes(l.name)}
    onClick={()=>hide(hidden.includes(l.name)?hidden.filter(k=>k!==l.name):show.length===1?[]:[...hidden,l.name])}>
    <i style={{borderColor:l.color,borderTopStyle:l.dash?'dashed':'solid'}}/>{l.name}</button>)}{bandOn&&<span>80% interval</span>}</div>
  <div ref={ref} className="plot trendplot" onPointerLeave={e=>{if(e.pointerType==='mouse')set(null)}} onBlur={()=>set(null)} tabIndex={0}
   role="group" aria-label="Revenue in dollars. Use left and right keys to inspect values."
   onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();pick((active??-1)+(e.key==='ArrowLeft'?-1:1))}if(e.key==='Escape')set(null)}}
   onPointerDown={e=>pick(Math.round((e.clientX-e.currentTarget.getBoundingClientRect().left-left-pad)/(right-left-2*pad)*(labels.length-1)))}
   onPointerMove={e=>{if(e.pointerType==='mouse'||e.pointerType==='pen')pick(Math.round((e.clientX-e.currentTarget.getBoundingClientRect().left-left-pad)/(right-left-2*pad)*(labels.length-1)))}}>
    <svg viewBox={'0 0 '+w+' '+h} aria-hidden="true">
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop stopColor={show[0].color} stopOpacity={columns?".94":".34"}/><stop offset="1" stopColor={show[0].color} stopOpacity={columns?".18":".006"}/></linearGradient></defs>
      {Array.from({length:1+Math.round((high-low)/tick)},(_,i)=>low+i*tick).map(v=><g key={v}><line x1={left} x2={right} y1={y(v)} y2={y(v)} stroke="#2d4359" strokeDasharray="3 5"/><text x="0" y={y(v)+4}>{v>=1000?'$'+(v/1000)+'k':'$'+v}</text></g>)}
      {labels.map((l,i)=>(i===labels.length-1||(i%nth===0&&i<=labels.length-1-nth))&&<text key={i} x={x(i)} y={h-5} textAnchor={i===labels.length-1&&l.length>4?'end':'middle'}>{l}</text>)}
      {band&&bandOn&&<polygon points={[...band[0].map((v,i)=>[x(i),y(v)]),...band[1].map((v,i)=>[x(i),y(v)]).reverse()].map(p=>p.join(',')).join(' ')} fill="#58dcc72b"/>}
      {!band&&!columns&&<path className="underfill" d={path(show[0].values)+' L'+right+','+bottom+' L'+left+','+bottom+'Z'} fill={'url(#'+id+')'}/>}
      {active!==null&&<line x1={x(active)} x2={x(active)} y1="12" y2={bottom} stroke="#7d9bb6" strokeDasharray="3 3"/>}
      {isPeak&&<line x1={x(peak)} y1={y(show[0].values[peak])} x2={x(peak)} y2={bottom} stroke={show[0].color} strokeOpacity=".5" strokeDasharray="3 5"/>}
      {show.map((l,j)=>columns&&j===0?<g key={l.name}>{l.values.map((v,i)=>{
        const bw=Math.min(62,(right-left)/labels.length*.6)
        return <rect className="column" key={i} x={x(i)-bw/2} y={y(v)} width={bw} height={bottom-y(v)} fill={'url(#'+id+')'} rx={Math.min(6,bw/4)} opacity={active!==null&&active!==i?.68:1}/>
      })}</g>:<g key={l.name}>
      <path className={!l.dash?'strokeLine':''} pathLength={l.dash?undefined:1} d={path(l.values)} stroke={l.color} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={j?2.2:3} strokeDasharray={l.dash?'6 6':undefined}/>
      {l.values.map((v,i)=>{
       const on=i===active||(!j&&isPeak&&i===peak)
       return (on||(!j&&labels.length<=12))&&<g key={i}>
       {on&&<circle cx={x(i)} cy={y(v)} r="11" fill={l.color} opacity=".17"/>}
       <circle cx={x(i)} cy={y(v)} r={on?4.8:3} stroke={on?'#e4f9ff':l.color} fill={on?l.color:'#122438'} strokeWidth={on?2:1.6}/></g>
      })}</g>)}
    </svg>
    {isPeak&&<div className="peak" style={{color:show[0].color,left:x(peak)+(peak<labels.length/2?15:-15),transform:peak<labels.length/2?'':'translateX(-100%)',top:y(show[0].values[peak])-14}}>{usd(show[0].values[peak])}</div>}
    {active!==null&&<div className="tooltip" style={{left:Math.max(0,Math.min(w-191,x(active)+(x(active)>w/2?-198:12))),top:12}}><b>{labels[active]}</b>{show.map(l=><div key={l.name}><span style={{color:l.color}}>{l.name}</span> {usd(l.values[active])}</div>)}</div>}
  </div>
 </div>
}
export function Donut({groups}:{groups:{label:string,revenue:number}[]}){
  const [active,set]=useState(-1),[lock,pin]=useState(-1),total=sum(groups.map(x=>x.revenue))
  let offset=0
  const hit=active>=0?active:lock,selected=groups[hit]
  return <div className="ringwrap"><div className="ring">
    <svg viewBox="0 0 180 180" role="img" aria-label="Revenue distribution" onPointerLeave={()=>set(-1)}>
    {groups.map((g,i)=>{
      const start=offset,f=g.revenue/total*100;offset+=f
      const gap=groups.length===1?0:Math.min(f*.28,.85)
      return <circle key={g.label} pathLength="100" strokeDasharray={(f-gap)+' '+(100-f+gap)} strokeDashoffset={-start-gap/2} transform="rotate(-91 90 90)" cx="90" cy="90" r="71" fill="none" strokeWidth={hit===i?30:24} stroke={colors[i]} opacity={hit<0||hit===i?1:.4} onClick={()=>pin(lock===i?-1:i)} onPointerEnter={()=>set(i)}/>
    })}</svg>
    <div><strong>{short(selected?selected.revenue:total)}</strong><span>{selected?selected.label:'Total revenue'}</span></div>
  </div><div className="ringlist">{groups.map((g,i)=><button key={g.label} aria-pressed={lock===i} title={usd(g.revenue)} onClick={()=>{pin(lock===i?-1:i);set(-1)}} onFocus={()=>set(i)} onBlur={()=>set(-1)} onPointerEnter={()=>set(i)} onPointerLeave={()=>set(-1)}><i className="dot" style={{background:colors[i]}}/>{g.label}<span>{usd(g.revenue,0)}</span><b>{pct(100*g.revenue/total)}</b></button>)}</div></div>
}
export function Scatter({rows}:{rows:typeof D.customers}){
 const [ref,w]=useWidth(),[hit,set]=useState<typeof rows[number]|null>(null)
 const x=(v:number)=>49+v/130000*(w-63),y=(v:number)=>230-v/2600*212
 return <div className="plot scatterplot" ref={ref} onPointerLeave={e=>{if(e.pointerType==='mouse')set(null)}}>
 <svg viewBox={'0 0 '+w+' 274'} aria-label="Customer income versus spend in dollars" role="img">
 {[0,600,1200,1800,2400].map(v=><g key={v}><text y={y(v)+4}>{'$'+v}</text><line x1={49} y1={y(v)} x2={w-12} y2={y(v)} stroke="#2d4359" strokeDasharray="4 5"/></g>)}
 {(w>410?[0,20000,40000,60000,80000,100000,120000]:[0,40000,80000,120000]).map(v=><text key={v} x={x(v)} y={255} textAnchor="middle">{'$'+v/1000+'k'}</text>)}
 {rows.map(r=><circle key={r.CustomerID} r={hit===r?6:3.3} cx={x(r.AnnualIncome)} cy={y(r.Monetary)} fill={colors[r.Cluster]} opacity={.76} onPointerEnter={()=>set(r)} onClick={()=>set(r)}/>)}
 </svg>
 {hit&&rows.includes(hit)&&<div className="tooltip" style={{left:Math.max(0,Math.min(w-190,x(hit.AnnualIncome)-70)),top:y(hit.Monetary)>125?14:140}}><b>{segNames[hit.Cluster]} · #{hit.CustomerID}</b><div>Income {usd(hit.AnnualIncome)}</div><div>Spend {usd(hit.Monetary)}</div></div>}
 <div className="center sub">Annual income (USD)</div></div>
}
export function Bars({rows,format=num,max}:{rows:[string,number,string?][],format?:(n:number)=>string,max?:number}){
  const scale=max||Math.max(1,...rows.map(r=>r[1]))
  return <div className="bars">{rows.map(([label,v,c],i)=><div key={label}><div className="between"><span>{label}</span><b>{format(v)}</b></div><div className="rail"><div style={{width:(v/scale*100)+'%',background:c||'linear-gradient(90deg,#218796,#31b8bb,#66e5c7)'}}/></div></div>)}</div>
}

