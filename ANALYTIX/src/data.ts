import D from './workspace.json'
export { D }
export type Sale = (typeof D.sales)[number]
export type Row = Record<string, string | number | null | boolean>
export const datasets = {
  sales:'Sales transactions · Raw Data', salesDashboard:'Sales workbook · Dashboard', salesSummary:'Sales workbook · Summary',
  rawCustomers:'Raw customer inputs',customers:'Segmented customer records',segments:'Segment profiles',silhouette:'K-Means silhouette scores',
  rawHistory:'Raw monthly revenue input',history:'Processed revenue history',forecast:'Revenue forecast',holdout:'Holdout predictions',
  metrics:'Model metrics',raw:'Raw orders',clean:'Cleaned orders',audit:'Cleaning audit'
}
export type Dataset = keyof typeof datasets
export const source='https://github.com/venkatasumanth987-ui/Data-Analytics'
export const projects=[
  ['Sales & Revenue Analysis Dashboard','Excel · Power BI','Each row represents an order. Units sold multiplied by unit price gives revenue. The dashboard groups those amounts by month, category, product and region. Average order value uses distinct order IDs.'],
  ['Customer Segmentation Project','Python · pandas · NumPy · scikit-learn','K-Means grouped standardized age, income, recency, purchase frequency and spend. Two clusters had the highest silhouette score among the tested choices of two through six. Segment names describe the saved cluster averages.'],
  ['Predictive Analytics Using Historical Data','Python · statsmodels · scikit-learn','The first 42 months train the models. Predictions for July through December 2024 are scored against six withheld observations. Random Forest uses past revenue and calendar features. Both models were then refit on all 48 months for the 2025 exercise.'],
  ['Data Cleaning & Reporting Automation','Python · pandas · NumPy · Matplotlib','The pipeline removes exact duplicates and standardizes category labels. Category medians fill missing amounts and quantities, with an overall median as fallback. Missing regions become Unknown. Flagged values stay available for review.']
]
export const num=(v:number,d=0)=>v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})
export const usd=(v:number,d=2)=>'$'+num(v,d)
export const short=(v:number)=>v>=1000?'$'+num(v/1000,1)+'K':usd(v,0)
export const pct=(v:number)=>num(v,1)+'%'
export const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
export const month=(s:string)=>months[Number(s.slice(5,7))-1]
export const sum=(a:number[])=>a.reduce((s,x)=>s+x,0)
export const avg=(a:number[])=>sum(a)/(a.length||1)
export function stats(rows:Sale[]){
  const revenue=sum(rows.map(x=>Math.round(x.Revenue*100)))/100
  const orders=new Set(rows.map(x=>x['Order ID'])).size
  return {revenue,orders,units:sum(rows.map(x=>x['Units Sold'])),aov:revenue/(orders||1)}
}
export function by(rows:Sale[],key:'Category'|'Region'|'Product'|'Sales Rep'){
  const groups = [...new Set(rows.map(r=>r[key]))]
  return groups.map(label=>({label,...stats(rows.filter(r=>r[key]===label))})).sort((a,b)=>b.revenue-a.revenue)
}
export function series(rows:Sale[],q=false){
  return (q?['Q1','Q2','Q3','Q4']:months).map((label,i)=>({
    label,...stats(rows.filter(x=>Math.floor((Number(x.Date.slice(5,7))-1)/(q?3:1))===i))
  }))
}
export const errors=D.holdout.map(x=>Math.abs(x.Actual-x.SARIMA)/x.Actual*100)
export const flags = D.clean.filter(x=>!x.EmailValid||x.OutlierFlag||x.NegativeFlag)
export const segNames=['Occasional','High-value']
export const colors=['#58dcc7','#9ea8ff','#54a7ef','#f1be78','#ed8dbb']
export function download(rows:Row[],file:string){
  if(!rows.length)return
  const fields=Object.keys(rows[0])
  const quote=(x:unknown)=>'"'+String(x??'').replaceAll('"','""')+'"'
  const csv=[fields.map(quote).join(','),...rows.map(row=>fields.map(k=>quote(row[k])).join(','))].join('\r\n')
  const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'}))
  const a=document.createElement('a')
  a.href=url
  a.download='analytix-'+file+'.csv'
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.dispatchEvent(new CustomEvent("analytix:export",{detail:rows.length}))
  setTimeout(()=>URL.revokeObjectURL(url),5000)
}
export const all=stats(D.sales)
export function report(){
  const records = [
    ['Sales','Total revenue (USD)',all.revenue],['Sales','Orders',all.orders],['Sales','Units sold',all.units],
    ['Sales','Average order value (USD)',Number(all.aov.toFixed(2))],
    ...series(D.sales).map(x=>['Sales',x.label+' 2024 revenue (USD)',x.revenue]),
    ...by(D.sales,'Category').map(x=>['Sales',x.label+' revenue (USD)',x.revenue]),
    ...D.segments.map(s=>['Customers',segNames[s.Cluster]+' customers',s.Customers]),
    ...D.metrics.map(m=>['Forecasting',m.Period+' MAPE (%)',m.MAPE]),
    ['Data quality','Raw rows',D.raw.length],['Data quality','Clean rows',D.clean.length],
    ...D.audit.map(a=>['Data quality',a.Step,a.Affected])
  ]
  return records.map(([Project,Metric,Value])=>({Project,Metric,Value,Source:Project==='Sales'?'Sales workbook':'Synthetic demonstration'}))
}

