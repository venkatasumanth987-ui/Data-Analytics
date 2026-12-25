import {useState} from 'react'
import {Menu,X,ChevronDown,ChartColumnIncreasing,Users,ChartSpline,ShieldCheck,Table2,LayoutGrid,FolderOpen} from 'lucide-react'
import {techPaths} from './tech'
import {D,all,num,source,usd,series} from './data'
import {Modal} from './charts'
import {link} from './pages'
import {tableCount,repository} from './repository'
import mark from '../mark.svg'

const technologies=[
 ['Python','python','Runs the customer segmentation, forecasting and data cleaning scripts.'],
 ['Pandas','pandas','Groups transactions, standardizes categories and builds the tables used in each report.'],
 ['NumPy','numpy','Supports the numerical calculations behind the customer features and error metrics.'],
 ['Scikit-learn','scikitlearn','Standardizes customer features, fits K-Means clusters and trains the Random Forest forecasting model.'],
 ['Statsmodels','Sm','Fits the seasonal time series model and calculates prediction intervals for monthly revenue.'],
 ['Matplotlib','Mp','Creates the static charts included with the Python project reports.'],
 ['Excel','microsoftexcel','The sales workbook contains the 420 orders behind the regional and product breakdowns.'],
 ['Power BI','powerbi','The original project files include Power BI reports for sales and customer segmentation.'],
 ['React','react','Updates the dashboard as you switch projects, change filters and explore individual records.'],
 ['TypeScript','typescript','Defines the records, calculation inputs and chart properties used throughout the dashboard.'],
 ['Vite','vite','Packages the interface and its saved datasets together so the first view can load without a separate data request.'],
 ['GitHub','github','Hosts the four analytics projects with their source files and reports.']
]
const steps:[number,string,string][]=[
 [5,'Data Explorer',`Browse all ${tableCount} tables behind the four projects and inspect individual records.`],
 [4,'Data Cleaning','Trace duplicate orders, missing values and records flagged for review.'],
 [1,'Sales Analysis','Compare revenue across regions, product categories and quarters.'],
 [2,'Customer Segmentation','See how spending and purchase frequency differ between two customer groups.'],
 [3,'Revenue Forecasting','Compare two models against six months of observed revenue.'],
 [7,'Repository Library',`Browse ${repository.files.length} original files, data, documented results and source code.`]
]
const facts:[string,string,number][]=[
 [num(all.orders),'Sales Orders',1],[num(all.units),'Units Sold',1],[num(D.customers.length),'Customers',2],
 [num(D.segments.length),'Customer Segments',2],[num(D.history.length),'Months of History',3],[num(D.clean.length),'Cleaned Records',4]
]
export function Brand(){
 return <a href="#" className="brand" aria-label="ANALYTIX home"><img src={mark} alt=""/><span>ANALYTIX</span></a>
}
export function TechStack(){
 const [entry,show]=useState<string[]|null>(null)
 return <><div className="toolsgrid">{technologies.map(tech=>
  <button key={tech[0]} onClick={()=>show(tech)}><span className="techicon" aria-hidden="true">
   {techPaths[tech[1]]?<svg viewBox="0 0 24 24" fill="currentColor"><path d={techPaths[tech[1]]}/></svg>:tech[1]}
  </span>{tech[0]}</button>)}</div>
 {entry&&<Modal close={()=>show(null)} title={entry[0]}><p>{entry[2]}</p>{entry[1]==='github'&&<a href={source} target="_blank" rel="noreferrer" className="secondary">Open Repository</a>}</Modal>}</>
}
const monthData=series(D.sales)
const monthMax=Math.max(...monthData.map(m=>m.revenue))
function RevenuePreview(){
 const [selected,setSelected]=useState(monthData.findIndex(m=>m.revenue===monthMax))
 const month=monthData[selected]
 return <section className="revenuePreview" aria-label="Interactive monthly revenue preview">
   <div className="previewTop"><div><span className="previewLabel">2024 sales overview</span><strong>{usd(all.revenue)}</strong><p>Annual revenue · {num(all.orders)} orders</p></div><span className="previewIcon"><ChartColumnIncreasing size={23}/></span></div>
   <div className="previewReadout"><label className="previewMonth"><select aria-label="Revenue month" value={selected} onChange={e=>setSelected(Number(e.target.value))}>{monthData.map((m,i)=><option value={i} key={m.label}>{m.label} 2024</option>)}</select><ChevronDown size={15}/></label><strong key={selected} className="readoutValue" aria-live="polite">{usd(month.revenue)}</strong></div>
   <div className="miniBars" aria-label="Select a month to inspect revenue">{monthData.map((m,i)=><button key={m.label} aria-label={`${m.label} 2024: ${usd(m.revenue)}`} aria-pressed={selected===i} onMouseEnter={()=>setSelected(i)} onFocus={()=>setSelected(i)} onClick={()=>setSelected(i)}><span className="barArea"><i style={{height:(m.revenue/monthMax*100)+'%',animationDelay:i*.035+'s'}}/></span><span className="monthName">{m.label}</span></button>)}</div>
   <div className="previewFooter"><span>Source: 2024 sales workbook</span><a href={link(1)}>Explore sales</a></div>
 </section>
}
const moduleIcons=[LayoutGrid,ChartColumnIncreasing,Users,ChartSpline,ShieldCheck,Table2,FolderOpen,FolderOpen]
export function Home({motion}:{motion:boolean}){
 const [menu,open]=useState(false)
 return <div className="landing" data-motion={motion?'yes':'no'} onKeyDown={e=>{if(e.key==='Escape')open(false)}}>
  <header className="topnav"><Brand/>
   <nav aria-label="Main menu" data-open={menu} onClick={()=>open(false)}>
    <a href="#how">How It Works</a><a href={link(7)}>Repository</a><a href={link(6)}>About Project</a>
   </nav>
   <a className="secondary navlaunch" href={link(0)}>Open Dashboard</a>
   <button className="menubtn icon" aria-expanded={menu} aria-label={menu?'Close menu':'Open menu'} onClick={()=>open(!menu)}>{menu?<X/>:<Menu/>}</button>
  </header>
  <main>
   <section className="hero">
    <div className="heroinner">
     <div className="heroCopy">
      <div className="eyeline">Business intelligence workspace</div>
      <h1>Data into decisions.<span> Clarity in every insight.</span></h1>
      <p>Explore revenue, customer behaviour, forecasting and data quality in one connected analytics workspace.</p>
      <div className="heroActions"><a className="primary" href={link(0)}>Explore Dashboard</a><a className="secondary" href="#how">How It Works</a></div>
     </div>
     <RevenuePreview/>
    </div>
   </section>
   <section className="facts" aria-label="Project metrics">{facts.map(([n,label,i])=><a key={label} href={link(i)}><strong>{n}</strong><span>{label}</span></a>)}</section>
   <div className="homecontent">
    <section id="how">
     <h2>Explore the workspace</h2>
     <div className="steps">{steps.map(([i,title,text])=>{const Icon=moduleIcons[i];return <a key={i} href={link(i)}><span className="moduleIcon"><Icon size={23}/></span><b>{title}</b><p>{text}</p></a>})}</div>
    </section>
    <section id="project">
     <h2>From order records to revenue forecasts</h2>
     <div className="story">
      <article><h3>The problem</h3><p>Sales totals alone hide which products drive revenue. Duplicated orders and missing fields can also distort a report.</p></article>
      <article><h3>The approach</h3><p>We used the 2024 sales workbook for revenue analysis and separate synthetic datasets to test cleaning, segmentation and forecasting.</p></article>
      <article><h3>The results</h3><p>The workbook recorded {usd(all.revenue)} in sales. In the forecasting exercise, SARIMA averaged {num(D.metrics[0].MAPE,2)}% error over six months, compared with {num(D.metrics[1].MAPE,2)}% for Random Forest.</p></article>
     </div>
     <a className="secondary" href={link(3)}>View Model Performance</a>
    </section>
    <section><h2>Technology stack</h2><TechStack/></section>
   </div>
  </main>
  <footer><span>ANALYTIX · Boddapati Venkata Sumanth</span><a href={source} target="_blank" rel="noreferrer">GitHub Repository</a></footer>
 </div>
}
