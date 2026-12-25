import {createContext,useContext,useState} from 'react'
import {Check,RotateCcw} from 'lucide-react'

export const defaults={motion:true,compact:false,metrics:true,trend:true,mix:true,details:true}
type Prefs=typeof defaults
export function usePrefs(){
  const [prefs,set]=useState<Prefs>(()=>{
    try{return {...defaults,...JSON.parse(localStorage.getItem('analytix-ui-4')||'{}')}}catch{return defaults}
  })
  function save(next:Prefs){
    set(next)
    try{localStorage.setItem('analytix-ui-4',JSON.stringify(next))}catch{}
  }
  return {prefs,save}
}
export const Settings=createContext({prefs:defaults,save:(_:Prefs)=>{}})
export function Options({done,toggle}:{done:()=>void,toggle:()=>void}){
  const {prefs,save}=useContext(Settings)
  const [draft,change]=useState(prefs)
  const visible=Object.values([draft.metrics,draft.trend,draft.mix,draft.details]).some(Boolean)
  const row=(k:keyof Prefs,label:string)=><button className="prefrow" role="switch" aria-checked={draft[k]} onClick={()=>change({...draft,[k]:!draft[k]})}>{label}<i/></button>
  return <>
    <button className="secondary desktop" onClick={toggle}>Toggle Navigation Width</button><h3>Workspace</h3>
    {row('motion','Interface animations')}
    {row('compact','Compact spacing')}
    <h3>Overview panels</h3>
    {row('metrics','Project metrics')}
    {row('trend','Revenue trend')}
    {row('mix','Revenue breakdown')}
    {row('details','Project summaries')}
    {!visible&&<p role="alert">Keep at least one panel visible.</p>}
    <div className="between done"><button className="textlink" onClick={()=>change(defaults)}><RotateCcw size={15}/>Restore defaults</button>
    <button className="primary" disabled={!visible} onClick={()=>{save(draft);done()}}><Check size={17}/>Apply changes</button></div>
  </>
}

