import React,{useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import { LayoutGrid,ChartColumnIncreasing,Users,ChartSpline,ShieldCheck,Table2,BookOpen,ChevronLeft,ChevronRight,Search,Menu,X, Github,Maximize,Minimize,CircleHelp, Database,  CheckCircle2, Layers3, Settings2, Ellipsis, FolderOpen } from 'lucide-react'
import {D,source,datasets,type Dataset} from './data'
import {Overview,Sales,Customers,Forecast,Quality,Explorer,Methodology,pageNames,link,paths} from './pages'
import {Modal} from './charts'
import {Home,Brand} from './Home'
import {RepositoryLibrary} from './RepositoryLibrary'
import {repository,tableCount} from './repository'
import {Options,Settings,usePrefs} from './settings'
import '@fontsource-variable/inter'
import './style.css'
import './home.css'

const icons=[LayoutGrid,ChartColumnIncreasing,Users,ChartSpline,ShieldCheck,Table2,BookOpen,FolderOpen]
type Popup='search'|'sources'|'help'|'options'|null
function App(){
 const ui=usePrefs()
 const [toast,say]=useState('')
 const [index,highlight]=useState(0)
 useEffect(()=>{
   let timer=0
   function exported(e:Event){
     say('CSV created · '+(e as CustomEvent).detail+' rows')
     clearTimeout(timer)
     timer=window.setTimeout(()=>say(''),2600)
   }
   window.addEventListener('analytix:export',exported)
   return ()=>{clearTimeout(timer);window.removeEventListener('analytix:export',exported)}
 },[])
 const [hash,route]=useState(location.hash)
 const [collapsed,collapse]=useState(false),[drawer,toggle]=useState(false),[modal,open]=useState<Popup>(null)
 const [query,search]=useState(''),[full,fullscreen]=useState(false)
 const drawerRef=useRef<HTMLElement>(null),previousFocus=useRef<HTMLElement|null>(null)
 const [section,sub]=hash.replace(/^#\/?/,'').split('/')
 const home=['','how','project','home'].includes(section)
 const page=section==='about'?6:Math.max(0,paths.indexOf(section))
 const ds:Dataset=Object.hasOwn(datasets,sub)?sub as Dataset:'sales'
 function showSearch(){if(document.querySelector('dialog[open]'))return;search('');highlight(0);open('search')}
 function showDrawer(){previousFocus.current=document.activeElement as HTMLElement;toggle(true)}
 useEffect(()=>{
   if(!drawer)return
   const el=drawerRef.current
   el?.querySelector<HTMLButtonElement>('.close-drawer')?.focus()
   function trap(e:KeyboardEvent){
    if(e.key!=='Tab'||!el)return
    const focusable=Array.from(el.querySelectorAll<HTMLElement>('a[href],button:not(:disabled)')).filter(v=>v.getClientRects().length>0&&getComputedStyle(v).visibility!=='hidden')
    const first=focusable[0],last=focusable[focusable.length-1]
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}
   }
   document.addEventListener('keydown',trap)
   return ()=>{document.removeEventListener('keydown',trap);requestAnimationFrame(()=>{if(!document.querySelector('dialog[open]')&&previousFocus.current?.isConnected)previousFocus.current.focus({preventScroll:true})})}
 },[drawer])
 useEffect(()=>{
   function changed(){route(location.hash);toggle(false);open(null);if(!['#how','#project'].includes(location.hash))window.scrollTo(0,0)}
   function key(e:KeyboardEvent){
    if(!home&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();showSearch()}
    if(e.key==='Escape')toggle(false)
   }
   function resize(){if(window.innerWidth>1000)toggle(false)}
   function size(){fullscreen(Boolean(document.fullscreenElement))}
   window.addEventListener('resize',resize);window.addEventListener('hashchange',changed);window.addEventListener('keydown',key);document.addEventListener('fullscreenchange',size)
   return ()=>{window.removeEventListener('resize',resize);window.removeEventListener('hashchange',changed);window.removeEventListener('keydown',key);document.removeEventListener('fullscreenchange',size)}
 },[home])
 useEffect(()=>{
   document.title='ANALYTIX | '+(home?'Business Intelligence':pageNames[page])
   if(home&&['how','project'].includes(section))document.getElementById(section)?.scrollIntoView({behavior:ui.prefs.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'})
 },[page,home,section])
 if(home)return <Home motion={ui.prefs.motion}/>
 const content=[<Overview/>,<Sales/>,<Customers/>,<Forecast/>,<Quality/>,<Explorer key={ds} dataset={ds}/>,<Methodology/>,<RepositoryLibrary/>][page]
 function item(i:number){
  const Icon=icons[i]
  return <a key={i} aria-label={pageNames[i]} title={pageNames[i]} href={link(i)} aria-current={page===i?'page':undefined} onClick={()=>toggle(false)}><Icon size={19}/><span>{pageNames[i]}</span></a>
 }
 const results=[...pageNames.map((v,i)=>({label:v,href:link(i),Icon:icons[i],kind:'Page'})),...Object.entries(datasets).map(([k,v])=>({label:v,href:link(5,k as Dataset),Icon:Table2,kind:'Dataset'}))].filter(o=>o.label.toLowerCase().includes(query.trim().toLowerCase()))
 return <Settings.Provider value={ui}><div data-motion={ui.prefs.motion?'yes':'no'} data-density={ui.prefs.compact?'compact':'normal'} className={(collapsed?'collapsed ':'')+(drawer?'opened':'')}>
 {drawer&&<button tabIndex={-1} aria-label="Dismiss menu" className="shade" onClick={()=>toggle(false)}/>}
 <aside id="dashboard-navigation" ref={drawerRef} aria-label="Main navigation">
 <div className="brandline"><Brand/>
 <button className="icon collapse desktop" aria-expanded={!collapsed} aria-label={collapsed?'Expand sidebar':'Collapse sidebar'} onClick={()=>collapse(!collapsed)}>{collapsed?<ChevronRight size={18}/>:<ChevronLeft size={18}/>}</button>
 <button className="mobile icon close-drawer" aria-label="Close navigation" onClick={()=>toggle(false)}><X size={20}/></button></div>
 <nav aria-label="Dashboard"><span className="navgroup">Workspace</span>{[0,1,2,3,4].map(item)}<span className="navgroup">Resources</span>{item(5)}{item(7)}
 <button className="git" aria-label="Data Sources" title="Data Sources" onClick={()=>{toggle(false);open('sources')}}><Layers3 size={18}/><span>Data Sources</span></button>
 {item(6)}</nav>
 <div className="asidebottom">
 <button className="git" onClick={()=>{toggle(false);open('help')}} title="Help" aria-label="Help"><CircleHelp size={18}/><span>Help</span></button>
 <a className="git" href={source} title="GitHub Repository" target="_blank" rel="noreferrer"><Github size={18}/><span>GitHub Repository</span></a>
 </div></aside>
 <div className="workspace" ref={el=>{if(el)el.inert=drawer&&window.innerWidth<=1000}}>
 <header><div className="inline">
 <button className="icon mobile" aria-label="Open navigation" aria-controls="dashboard-navigation" aria-expanded={drawer} onClick={showDrawer}><Menu size={21}/></button>
 <strong>{pageNames[page]}</strong></div>
 <div className="actions">
 <button className="headerbtn" title="Search workspace (Ctrl K)" aria-label="Search workspace" onClick={showSearch}><Search size={18}/><span>Search</span><kbd>Ctrl K</kbd></button>
 <button className="headerbtn" aria-label="Settings" title="Settings" onClick={()=>open('options')}><Settings2 size={18}/><span>Settings</span></button>
 </div>
 </header>
 <main key={page} data-page={page}>{content}</main>
 <nav className="bottomnav" aria-label="Quick mobile navigation">{[0,1,2,3].map((i)=>{const Icon=icons[i];return <a key={i} href={link(i)} aria-label={pageNames[i]} aria-current={page===i?'page':undefined}><Icon size={21}/><span>{['Overview','Sales','Customers','Forecast'][i]}</span></a>})}<button aria-label="More navigation" aria-controls="dashboard-navigation" aria-expanded={drawer} data-active={page>3} onClick={showDrawer}><Ellipsis size={22}/><span>More</span></button></nav>
 </div>
 {toast&&<div role="status" className="toast"><CheckCircle2 size={18}/>{toast}</div>}
 {modal==='options'&&<Modal title="Settings" close={()=>open(null)}>
 {document.fullscreenEnabled&&<button className="secondary desktop full" onClick={async()=>{open(null);try{if(full)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{open('help')}}}>{full?<Minimize size={16}/>:<Maximize size={16}/>}{full?'Exit fullscreen':'Fullscreen'}</button>}
 <Options toggle={()=>{collapse(!collapsed);open(null)}} done={()=>open(null)}/></Modal>}
 {modal==='sources'&&<Modal title="Data sources" close={()=>open(null)}><p>The source snapshot contains {tableCount} browsable tables and {repository.files.length} repository files. Sales uses the 2024 workbook; other projects use separate synthetic demonstration data.</p>
 {(['sales','customers','history','raw'] as const).map(k=><a className="result" key={k} onClick={()=>open(null)} href={link(5,k)}><Database size={17}/>{datasets[k]}<small>{D[k].length} rows</small></a>)}
 <a className="secondary" onClick={()=>open(null)} href={link(7)}><FolderOpen size={17}/>Open Repository Library</a></Modal>}
 {modal==='help'&&<Modal title="Using ANALYTIX" close={()=>open(null)}><p>Select a metric to open the related project. Hover or tap a chart, or use the left and right keys on a trend chart to inspect values. Select a series label to toggle its line.</p><p>Press Ctrl K or ⌘ K to jump to a page or dataset. In Data explorer, search or sort rows before exporting the filtered CSV.</p><p>All reports are bundled snapshots. Sales uses the project workbook. The other projects use synthetic data.</p><a className="textlink" onClick={()=>open(null)} href={link(6)}>About Project</a></Modal>}
 {modal==='search'&&<Modal title="Search workspace" close={()=>open(null)}>
 <label className="field"><Search size={18}/><input autoFocus aria-label="Find pages and datasets" placeholder="Find a page or dataset" value={query} onChange={e=>{search(e.target.value);highlight(0)}} onKeyDown={e=>{
 if(!results.length)return
 if(e.key==='Enter'){location.hash=results[index].href;open(null)}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
 e.preventDefault()
 const n=(index+(e.key==='ArrowUp'?-1:1)+results.length)%results.length
 highlight(n);document.getElementById('res'+n)?.scrollIntoView({block:'nearest'})
 }
 }}/></label>
 <div className="results">{results.map(({label,href,Icon,kind},i)=><a id={'res'+i} className={'result '+(index===i?'pointed':'')} key={href} href={href} onClick={()=>open(null)}><Icon size={17}/>{label}<small>{kind}</small></a>)}{!results.length&&<p>No matching pages or datasets.</p>}</div></Modal>}
 </div></Settings.Provider>
}
createRoot(document.getElementById('root')!).render(<App/>)

