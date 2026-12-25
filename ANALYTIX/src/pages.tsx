import {Settings} from './settings'
import {TechStack} from "./Home"
import React,{useContext,useState} from 'react'
import {FileSpreadsheet, FolderOpen, Github, Printer, BarChart3, ChartSpline,RotateCcw, SearchCheck, ArrowDownUp, CalendarDays, ChartNoAxesCombined, CheckCheck, ChevronLeft, ChevronRight, CircleDollarSign, Coins, Database, Download, FileCheck2, FileWarning, Package, Percent, Search, ShieldCheck, ShoppingBag, ShoppingCart, Target, Users, UserRound, Wallet, X} from 'lucide-react'
import {D,all,avg,by,colors,datasets,download,flags,month,num,pct,projects,report,segNames,series,source,stats,sum,usd,type Dataset,type Row,type Sale} from './data'
import {Bars,Donut,Kpi,Panel,Scatter,Select,Modal,Trend} from './charts'
import {repository,tableCount,datasetSource,fileLink,downloadOriginal,isWorkbook} from './repository'
const [gold,red,amber]=colors
const money=(v:number)=>usd(v)

export const pageNames=['Overview','Sales & Revenue','Customer Segmentation','Revenue Forecasting','Data Quality','Data Explorer','About Project','Repository Library']
export const paths=['overview','sales','customers','forecasting','quality','explorer','methodology','repository']
export function link(i:number,ds?:Dataset){return '#/'+paths[i]+(ds?'/'+ds:'')}
export function go(i:number,ds?:Dataset){location.hash=link(i,ds)}
const demo=<span className="badge">Synthetic data</span>
function Head({i,description,actions,title}:{i:number,description:string,actions?:React.ReactNode,title?:string}){
  return <div className="heading"><div><div className="inline"><h1>{title||pageNames[i]}</h1>{i>=2&&i<=4&&demo}</div><p>{description}</p></div><div className="actions">{actions}</div></div>
}
function Export({rows,name,label='Export CSV'}:{rows:Row[],name:string,label?:string}){
 return <button className="primary" disabled={rows.length===0} onClick={()=>download(rows,name)}><Download size={17}/>{label}</button>
}
function Jump({to,ds,label='View details'}:{to:number,ds?:Dataset,label?:string}){
  return <a className="textlink" href={link(to,ds)}>{label}</a>
}
function Table({rows}:{rows:Row[]}){
  return !rows.length?<p className="empty">No matching rows.</p>:<div className="scroll" tabIndex={0} role="region" aria-label="Scrollable data table"><table><thead><tr>{Object.keys(rows[0]).map(k=><th key={k}>{k}</th>)}</tr></thead>
    <tbody>{rows.map((r,i)=><tr key={i}>{Object.keys(rows[0]).map(k=><td key={k}>{String(r[k]??'—')}</td>)}</tr>)}</tbody></table></div>
}
function SalesTrend({rows,quarter="Full year"}:{rows:Sale[],quarter?:string}){
 const [step,set]=useState('Monthly'),[columns,toggle]=useState(false)
 const index=quarter==='Full year'?0:3*(Number(quarter.at(-1))-1)
 const results=quarter==='Full year'?series(rows,step==='Quarterly'):series(rows).slice(index,index+3),v=results.map(x=>x.revenue)
 return <Panel cls="mainchart" title="Revenue trend" tools={<><div className="mode"><button aria-label="Line chart" title="Line chart" aria-pressed={!columns} onClick={()=>toggle(false)}><ChartSpline size={16}/></button><button aria-label="Bar chart" title="Bar chart" aria-pressed={columns} onClick={()=>toggle(true)}><BarChart3 size={16}/></button></div>{quarter==='Full year'?<Select label="Revenue interval" value={step} options={['Monthly','Quarterly'].map(k=>[k,k])} set={set}/>:<span className="sub">{quarter}</span>}</>} expand>
   <Trend key={step} columns={columns} zero labels={results.map(r=>r.label)} lines={[{name:'Revenue',values:v,color:gold},{name:step==='Monthly'?'3-month average':'2-quarter average',color:red,dash:true,values:v.map((_,i)=>avg(v.slice(Math.max(0,i-(step==='Monthly'?2:1)),i+1)))}]}/>
 </Panel>
}
function Mix({rows}:{rows:Sale[]}){
  const [group,set]=useState('Category')
  return <Panel cls="mix" title="Revenue mix" expand tools={<Select label="Group revenue by" options={['Category','Region'].map(v=>[v,v])} value={group} set={set}/>}>
  <Donut key={group+rows.length+rows[0]?.['Order ID']} groups={by(rows,group as 'Region'|'Category')}/></Panel>
}
function Distribution(){
 return <><div className="segbar">{D.segments.map((r,i)=><div key={i} style={{background:colors[i],width:r.Customers/D.customers.length*100+'%'}}/>)}</div>
 {D.segments.map((s,i)=><div className="segrow" key={i}><i className="dot" style={{background:colors[i]}}/>{segNames[i]}<b>{s.Customers}</b><span>{pct(s.Customers/D.customers.length*100)}</span></div>)}</>
}
function QualityStats(){
 const rate=100*D.clean.length/D.raw.length
 return <div className="qualitystats"><div style={{background:'conic-gradient('+gold+' '+rate+'%, #2b4054 0)'}} className="dial"><b>{num(rate,1)}%</b></div>
 <div><strong>{num(D.clean.length)} of {num(D.raw.length)}</strong><span>records retained</span><small>{D.raw.length-D.clean.length} duplicates removed</small></div></div>
}
function ExportMenu(){
 const [show,open]=useState(false)
 return <><button className="primary" onClick={()=>open(true)}><Download size={17}/>Export report</button>
 {show&&<Modal title="Export report" close={()=>open(false)}>
 <p>Choose a file for the four-project overview or download a single dataset.</p>
 <button className="result choice" onClick={()=>{download(report(),'overview');open(false)}}><FileSpreadsheet size={20}/>Overview metrics<small>CSV</small></button>
 <button className="result choice" onClick={()=>{open(false);requestAnimationFrame(()=>requestAnimationFrame(()=>window.print()))}}><Printer size={20}/>Print current view<small>Print / PDF</small></button>
 {(['sales','customers','forecast','audit'] as const).map((name,i)=><button className="result choice" key={name} onClick={()=>{download(D[name],name);open(false)}}><FileSpreadsheet size={18}/>{datasets[name]}<small>CSV</small></button>)}
 </Modal>}</>
}
export function Overview(){
 const {prefs:p}=useContext(Settings)
 return <>
 <Head i={0} description="Sales, customer segments, model performance and data quality across four projects." actions={<ExportMenu/>}/>
 {p.metrics&&<div className="kpis homecards">
  <Kpi go={()=>go(1)} icon={CircleDollarSign} label="Total Revenue" value={usd(all.revenue)} tip="Sales workbook · 2024"/>
  <Kpi go={()=>go(1)} icon={ShoppingCart} label="Total Orders" value={num(all.orders)}/>
  <Kpi go={()=>go(1)} icon={Package} label="Units Sold" value={num(all.units)}/>
  <Kpi go={()=>go(1)} icon={Wallet} label="Average Order Value" value={usd(all.aov)}/>
  <Kpi go={()=>go(2)} icon={Users} label="Total Customers" value={num(D.customers.length)}/>
  <Kpi go={()=>go(2)} icon={Users} label="Customer Segments" value={num(D.segments.length)}/>
  <Kpi go={()=>go(3)} icon={Target} label="SARIMA Forecast Error" value={num(D.metrics[0].MAPE,2)+'%'} tip="Mean absolute percentage error on 6 holdout months"/>
  <Kpi go={()=>go(4)} icon={ShieldCheck} label="Cleaned Records" value={num(D.clean.length)} tip="22 duplicates removed"/>
 </div>}
 {(p.trend||p.mix)&&<div className={'major '+(!p.trend||!p.mix?'only':'')}>{p.trend&&<SalesTrend rows={D.sales}/>}{p.mix&&<Mix rows={D.sales}/>}</div>}
 {p.details&&<div className="three">
  <Panel title="Customer segments" tools={<Jump to={2} label="Explore"/>}><Distribution/></Panel>
  <Panel title="Model comparison" tools={<Jump to={3} label="Explore"/>}><Bars rows={D.metrics.map((m,i)=>[m.Period,m.MAPE,[gold,red][i]])} format={v=>num(v,2)+'%'} max={4}/><div className="sub">Holdout MAPE · Lower is better</div></Panel>
  <Panel title="Data quality" tools={<Jump to={4} label="Explore"/>}><QualityStats/></Panel>
 </div>}
 <div className="snapshot-note"><div><strong>Complete repository snapshot</strong><span>{tableCount} browsable tables · {repository.files.length} source files · all four projects</span></div><a className="secondary" href={link(7)}><FolderOpen size={17}/>Repository Library</a></div>
 <div className="note"><Database size={15}/>Revenue uses the 2024 workbook. The other projects use independent synthetic datasets. <Jump to={6} label="About Project"/></div>
 </>
}
export function Sales(){
 const [region,setR]=useState('All regions'),[category,setC]=useState('All categories')
 const [period,setP]=useState('Full year')
 const rows=D.sales.filter(r=>(period==='Full year'||Math.ceil(Number(r.Date.slice(5,7))/3)===Number(period.at(-1)))&&(region==='All regions'||r.Region===region)&&(category==='All categories'||r.Category===category))
 const a=stats(rows),reps=by(rows,'Region'),prods=by(rows,'Product'),salesReps=by(rows,'Sales Rep'),peak=series(rows).sort((a,b)=>b.revenue-a.revenue)[0]
 return <><Head i={1} description="2024 sales workbook · Revenue in US dollars" actions={<Export rows={rows} name="sales"/>}/>
 <div className="filters">
  <Select label="Sales period" value={period} set={setP} options={['Full year','Q1','Q2','Q3','Q4'].map(q=>[q,q])}/>
  <Select label="Region" value={region} set={setR} options={['All regions',...new Set(D.sales.map(x=>x.Region))].map(v=>[v,v])}/>
  <Select label="Category" value={category} set={setC} options={['All categories',...new Set(D.sales.map(x=>x.Category))].map(v=>[v,v])}/>
  <button className="textlink" onClick={()=>{setR('All regions');setC('All categories');setP('Full year')}}><RotateCcw size={14}/>Reset filters</button></div>
 <div className="kpis"><Kpi icon={Wallet} color={gold} label="Revenue" value={usd(a.revenue)} sub="Selected orders"/><Kpi icon={ShoppingCart} color={red} label="Orders" value={num(a.orders)} sub="Distinct order IDs"/><Kpi icon={Package} color={amber} label="Units sold" value={num(a.units)} sub="Across all orders"/><Kpi icon={Coins} color={gold} label="Avg. order value" value={usd(a.aov)} sub="Revenue per order"/></div>
 {rows.length?<><div className="major"><SalesTrend key={period} rows={rows} quarter={period}/><Mix rows={rows}/></div>
 <div className="major"><Panel title="Product performance" tools={<Jump to={5} ds="sales" label="All orders"/>}><Table rows={prods.map(p=>({Product:p.label,Orders:p.orders,Units:p.units,Revenue:usd(p.revenue)}))}/></Panel>
 <Panel title="Regional revenue"><Bars rows={reps.map(g=>[g.label,g.revenue])} format={money}/><p className="insight">{peak.label} led the selected months with {usd(peak.revenue)} in sales. {prods[0].label} contributed {pct(100*prods[0].revenue/a.revenue)} of the selected revenue.</p></Panel></div><Panel title="Sales representative performance" tools={<Jump to={5} ds="sales" label="Raw Data sheet"/>}><Table rows={salesReps.map(r=>({'Sales Rep':r.label,Orders:r.orders,Units:r.units,Revenue:usd(r.revenue)}))}/></Panel></>:<p>No orders match those filters.</p>}
 <Panel title="Original Excel workbook" tools={<Jump to={7} label="Source files"/>}><p>All three sheets are available in Data Explorer. Dashboard and Summary values are recalculated using the workbook's saved All-regions selection.</p><div className="filters"><a className="secondary" href={link(5,'sales')}><Database size={15}/>Raw Data</a><a className="secondary" href={link(5,'salesDashboard')}><Database size={15}/>Dashboard</a><a className="secondary" href={link(5,'salesSummary')}><Database size={15}/>Summary</a><button className="primary" onClick={()=>downloadOriginal(datasetSource('sales')!)}><Download size={16}/>Excel workbook</button></div></Panel>
 </>
}
export function Customers(){
 const [segment,set]=useState('all'),rows=D.customers.filter(x=>segment==='all'||x.Cluster===Number(segment))
 return <><Head i={2} description="Compare buying habits and income across two K-Means segments." actions={<Export name="customers" rows={rows}/>}/>
 <div className="filters"><div className="tabs" aria-label="Customer segment">{['All segments',...segNames].map((n,i)=><button key={n} aria-pressed={segment===(!i?'all':String(i-1))} onClick={()=>set(!i?'all':String(i-1))}>{n}</button>)}</div></div>
 <div className="kpis">
 <Kpi icon={Users} color={gold} label="Customers" value={num(rows.length)} sub="Distinct profiles"/>
 <Kpi icon={UserRound} color={red} label="Mean age" value={num(avg(rows.map(r=>r.Age)),1)} sub="Years"/>
 <Kpi icon={Wallet} color={amber} label="Mean spend" value={usd(avg(rows.map(r=>r.Monetary)))} sub="Per customer"/>
 <Kpi icon={ShoppingBag} color={gold} label="Mean frequency" value={num(avg(rows.map(r=>r.Frequency)),1)} sub="Purchases per customer"/></div>
 <div className="major"><Panel title="Spending by annual income" expand><div className="legend">{segNames.map((n,i)=>(segment==='all'||segment===String(i))&&<span key={i}><i className="dot" style={{background:colors[i]}}/>{n}</span>)}</div><Scatter key={segment} rows={rows}/></Panel>
 <Panel title="Segment split · All profiles"><Distribution/><p className="insight">High-value customers spend {num(D.segments[1].Monetary/D.segments[0].Monetary,1)} times as much on average. Test loyalty rewards with this group and a reactivation campaign for occasional buyers.</p></Panel></div>
 <Panel title="K-Means model selection" tools={<Jump to={5} ds="silhouette" label="All scores"/>}><Bars rows={D.silhouette.map(r=>[r.Clusters+' clusters',r['Silhouette score'],r.Clusters===2?gold:colors[2]])} max={1} format={v=>num(v,4)}/><p>The two-cluster model has the highest saved silhouette score among k = 2–6. Higher silhouette scores indicate better-separated groups.</p><div className="filters"><a className="secondary" href={link(5,'rawCustomers')}>Raw customer inputs</a><a className="secondary" href={link(7)}>Original files</a></div></Panel>
 <Panel title="Segment comparison" tools={<Jump to={5} ds="customers" label="All profiles"/>}><Table rows={D.segments.map(s=>({Segment:segNames[s.Cluster],Customers:s.Customers,'Avg. age':num(s.Age,1),'Avg. income':usd(s.Income),'Avg. recency':num(s.Recency,1)+' days','Avg. frequency':num(s.Frequency,1),'Avg. spend':usd(s.Monetary)}))}/></Panel>
 </>
}
export function Forecast(){
 const [view,set]=useState('Forecast'),h=D.holdout,f=D.forecast,m=D.metrics,history=D.history
 return <><Head i={3} description="Compare six-month predictions on a synthetic revenue series." actions={<Export name={view} rows={view==='Forecast'?f:view==='Holdout'?h:history}/>}/>
 <div className="kpis">
 <Kpi icon={CalendarDays} label="History" value="48 months" color={gold} sub="Jan 2021 – Dec 2024"/>
 <Kpi icon={Target} label="SARIMA error" value={num(m[0].MAPE,2)+'%'} color={red} sub="Holdout MAPE"/>
 <Kpi icon={Percent} label="Random Forest error" value={num(m[1].MAPE,2)+'%'} color={amber} sub="Holdout MAPE"/>
 <Kpi icon={ChartNoAxesCombined} label="June 2025" value={usd(f[5].mean,0)} color={gold} sub="SARIMA estimate"/></div>
 <Panel title={view==='Forecast'?'Jan – Jun 2025':view==='Holdout'?'Jul – Dec 2024':'2021 – 2024'} tools={<div className="tabs">{['Forecast','Holdout','History'].map(x=><button key={x} aria-pressed={x===view} onClick={()=>set(x)}>{x}</button>)}</div>} expand>
 {view==='Forecast'?<Trend key="f" labels={f.map(x=>month(x.Period))} band={[f.map(r=>r.mean_ci_lower),f.map(r=>r.mean_ci_upper)]} lines={[{name:'SARIMA',values:f.map(r=>r.mean),color:gold},{name:'Random Forest',values:f.map(r=>r.RandomForest),color:red,dash:true}]}/>:view==='Holdout'?<Trend key="h" labels={h.map(x=>month(x.Period))} lines={[{name:'Actual',values:h.map(r=>r.Actual),color:amber},{name:'SARIMA',values:h.map(r=>r.SARIMA),color:gold},{name:'Random Forest',values:h.map(r=>r['Random Forest']),color:red,dash:true}]}/>:<Trend key="hist" labels={history.map(r=>month(r.Period)+' '+r.Period.slice(2,4))} lines={[{name:'Historical revenue',values:history.map(r=>r.Revenue),color:gold}]}/>}
 </Panel>
 <Panel title="Holdout results" tools={<Jump to={5} ds="holdout" label="See predictions"/>}><Table rows={m.map(r=>({Model:r.Period,MAE:usd(r.MAE),RMSE:usd(r.RMSE),MAPE:num(r.MAPE,2)+'%','R²':num(r.R2,3)}))}/><p>SARIMA had the lowest average absolute error on the six withheld months. The small sample and low R² limit conclusions about future performance.</p></Panel>
 <Panel title="Historical data preparation" tools={<Jump to={5} ds="rawHistory" label="Raw history"/>}><p>Two of the 48 input months have missing revenue. The processed series supplies values for both months.</p><Table rows={D.rawHistory.filter(r=>r.Revenue===null).map(r=>({Month:r.Period,Original:'Missing',Processed:usd(D.history.find(h=>h.Period===r.Period)!.Revenue)}))}/><div className="filters"><a className="secondary" href={link(5,'history')}>Processed history</a><a className="secondary" href={link(7)}>Original files</a></div></Panel>
 <Panel title="2025 forecast exercise"><Table rows={f.map(r=>({Month:month(r.Period),SARIMA:usd(r.mean),'Lower 80% bound':usd(r.mean_ci_lower),'Upper 80% bound':usd(r.mean_ci_upper),'Random Forest':usd(r.RandomForest)}))}/></Panel>
 </>
}
export function Quality(){
 const [filter,set]=useState('All flags')
 const rows=flags.filter(r=>filter==='All flags'||(filter==='Invalid email'?!r.EmailValid:filter==='Outlier'?r.OutlierFlag:r.NegativeFlag))
 return <><Head i={4} description="Follow each cleaning step and inspect the orders flagged for review." actions={<Export name="audit" rows={D.audit} label="Export audit"/>}/>
 <div className="kpis">
 <Kpi icon={Database} color={gold} label="Raw records" value={num(D.raw.length)} sub="Original export"/>
 <Kpi icon={FileCheck2} color={gold} label="Cleaned records" value={num(D.clean.length)} sub="After deduplication"/>
 <Kpi icon={CheckCheck} color={red} label="Missing values filled" value={num(sum(D.audit.slice(4,7).map(a=>a.Affected)))} sub="Amount, quantity, region"/>
 <Kpi icon={FileWarning} color={amber} label="Needs review" value={num(flags.length)} sub="Distinct flagged orders"/></div>
 <div className="major"><Panel title="Cleaning audit"><Table rows={D.audit.map(r=>({Operation:r.Step,'Affected rows':r.Affected}))}/></Panel>
 <Panel title="Missing values filled"><Bars rows={(['Amount','Quantity','Region'] as const).map(k=>[k,D.raw.filter(r=>r[k]===null).length])}/><p className="insight">No missing amounts, quantities or regions remain. Negative values and unusual amounts are preserved. Invalid email addresses need a manual check.</p><div className="filters"><Jump to={5} ds="raw" label="Raw data"/><Jump to={5} ds="clean" label="Cleaned data"/></div></Panel></div>
 <Panel title="Flagged orders" tools={<Select label="Review filter" options={['All flags','Invalid email','Outlier','Negative'].map(k=>[k,k])} set={set} value={filter}/>}>
 <div className="between filters"><span>{rows.length} orders</span><Export rows={rows} name="flagged-orders"/></div>
 <Table rows={rows.map(r=>({Order:r.OrderID,Category:r.Category,Region:r.Region,Amount:usd(r.Amount),Flag:[!r.EmailValid&&'Invalid email',r.NegativeFlag&&'Negative',r.OutlierFlag&&'Outlier'].filter(Boolean).join(', ')}))}/></Panel>
 </>
}
export function Explorer({dataset}:{dataset:Dataset}){
 const records:Row[]=D[dataset]
 const [query,set]=useState(''),[sort,order]=useState(''),[desc,reverse]=useState(false),[page,move]=useState(0)
 const rows=records.filter(r=>Object.values(r).some(v=>String(v??'').toLowerCase().includes(query.trim().toLowerCase())))
 if(sort)rows.sort((a,b)=>(desc?-1:1)*(typeof a[sort]==='number'&&typeof b[sort]==='number'?Number(a[sort])-Number(b[sort]):String(a[sort]).localeCompare(String(b[sort]))))
 const [size,resize]=useState(10),[detail,selectRow]=useState<Row|null>(null)
 const pages=Math.max(1,Math.ceil(rows.length/size))
 return <><Head i={5} description="Search, sort and export the records behind each project." actions={<Export rows={rows} name={dataset}/>}/>
 <div className="filters"><Select label="Dataset" options={Object.entries(datasets)} set={v=>go(5,v as Dataset)} value={dataset}/>
 <label className="field"><Search size={17}/><input aria-label="Search rows" placeholder="Search rows" value={query} onChange={e=>{set(e.target.value);move(0)}}/>{query&&<button className="icon" aria-label="Clear search" onClick={()=>{set('');move(0)}}><X size={16}/></button>}</label>
 {!isWorkbook(dataset)&&demo}</div>
 {datasetSource(dataset)&&<div className="snapshot-note dataset-source"><div><strong>{isWorkbook(dataset)?'Excel workbook · calculated snapshot':'Repository source · synthetic demonstration'}</strong><span>{datasetSource(dataset)!.path}</span></div><div className="source-actions"><button className="secondary" onClick={()=>downloadOriginal(datasetSource(dataset)!)}><Download size={16}/>Original file</button><a className="textlink" href={fileLink(datasetSource(dataset)!)} target="_blank" rel="noreferrer"><Github size={16}/>GitHub</a></div></div>}
 <Panel title={datasets[dataset]} tools={<><span className="sub">{num(rows.length)} records</span><Select label="Rows per page" value={String(size)} set={s=>{resize(Number(s));move(0)}} options={['10','25','50'].map(v=>[v,v+' rows'])}/></>}>
 <div className="scroll" tabIndex={0} role="region" aria-label="Scrollable data table"><table><thead><tr><th>View</th>{Object.keys(records[0]).map(k=><th key={k} aria-sort={k===sort?(desc?'descending':'ascending'):'none'}><button onClick={()=>{order(k);reverse(k===sort?!desc:false);move(0)}}>{dataset==='metrics'&&k==='Period'?'Model':k}<ArrowDownUp size={14}/></button></th>)}</tr></thead>
 <tbody>{rows.slice(page*size,page*size+size).map((r,i)=><tr className="record" onClick={()=>selectRow(r)} key={i}><td><button className="icon" aria-label={'Open row '+(i+1+page*size)}><SearchCheck size={17}/></button></td>{Object.keys(records[0]).map(k=><td key={k}>{typeof r[k]==='number'&&!Number.isInteger(r[k])?num(Number(r[k]),dataset==='metrics'?4:2):String(r[k]??'—')}</td>)}</tr>)}</tbody></table></div>
 {!rows.length&&<p className="empty">No matches. Try a different search.</p>}
 {detail&&<Modal title={datasets[dataset]} close={()=>selectRow(null)}><dl className="detail">{Object.entries(detail).map(([k,v])=><div className="between" key={k}><dt>{k}</dt><dd>{String(v??'—')}</dd></div>)}</dl><Export name={dataset+'-row'} rows={[detail]} label="Export this row"/></Modal>}
 <div className="pager"><button className="icon" aria-label="Previous page" disabled={!page} onClick={()=>move(page-1)}><ChevronLeft size={18}/></button>Page {page+1} of {pages}<button className="icon" aria-label="Next page" disabled={page+1>=pages} onClick={()=>move(page+1)}><ChevronRight size={18}/></button></div>
 </Panel></>
}
export function Methodology(){
 return <><Head i={6} description="How the four projects were built and what the numbers mean."/>
 <Panel cls="about" title="About ANALYTIX"><p>Boddapati Venkata Sumanth developed these four projects for a data analytics internship at Thiranex EduTech LLP. Each module answers a different question, from which products generated the most revenue to which records need review.</p>
 <p>React and TypeScript render the saved data and SVG charts. Vite bundles the data with the website, so opening it requires no analytics API call. The Python models run separately. Changes to the source files require a new build.</p></Panel>
 <div className="two">{projects.map(([name,tools,body],i)=><Panel cls="project" key={name} title={pageNames[i+1]} tools={<Jump to={i+1} label="Open"/>}>
 <div className="sub">{i?'Synthetic data':'2024 workbook'} · {tools}</div><p>{body}</p><a className="textlink" target="_blank" rel="noreferrer" href={source+'/tree/main/'+encodeURIComponent(name)}>View project on GitHub</a></Panel>)}</div>
 <Panel title="Repository files" tools={<Jump to={7} label="Browse library"/>}><p>All {tableCount} input, output and workbook tables are included. The library also contains exact copies of the original CSV files, workbook, chart images, scripts and documentation, plus links to the two original Power BI reports.</p><a className="secondary" href={link(7)}><FolderOpen size={17}/>Repository Library</a></Panel>
 <Panel title="Technology stack"><TechStack/></Panel>
 <Panel title="Reading the results"><details open><summary>How should I interpret the forecast?</summary><p>The sales workbook and forecast series describe different datasets. The forecast exercise covers January through June 2025. MAPE is the mean absolute percentage error. A lower value indicates a smaller average relative error. The shaded band shows the SARIMA model’s 80% prediction interval.</p></details><details><summary>How can I reproduce the analysis?</summary><p>To reproduce a Python project, install its requirements and run <code>python run.py</code> in that project folder. Model results can vary by package version.</p></details></Panel></>
}

