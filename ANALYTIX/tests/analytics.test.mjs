import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'vite'

const d = JSON.parse(readFileSync(new URL('../src/workspace.json',import.meta.url)))
test('Sales cards, filters and chart totals agree with the workbook',async()=>{
  const vite = await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'})
  try {
    const {stats,series,by,report}=await vite.ssrLoadModule('/src/data.ts')
    const all=stats(d.sales)
    assert.deepEqual(all,{revenue:174720.08,orders:420,units:2992,aov:174720.08/420})
    const eastBooks=stats(d.sales.filter(x=>x.Region==='East'&&x.Category==='Books'))
    assert.deepEqual(eastBooks,{revenue:674.55,orders:7,units:45,aov:674.55/7})
    for(const groups of [series(d.sales),series(d.sales,true),by(d.sales,'Region'),by(d.sales,'Category')]){
      assert.equal(groups.reduce((a,b)=>a+Math.round(b.revenue*100),0),17472008)
    }
    assert.equal(report()[0].Value,all.revenue)
  } finally {await vite.close()}
})
test('Segment counts and mean spend agree with customer rows',()=>{
  assert.equal(d.customers.length,360)
  for(const s of d.segments){
    const rows=d.customers.filter(c=>c.Cluster===s.Cluster)
    assert.equal(rows.length,s.Customers)
    assert.ok(Math.abs(rows.reduce((sum,c)=>sum+c.Monetary,0)/rows.length-s.Monetary)<0.00001)
  }
})
test('Forecast errors match the six held-out months',()=>{
  assert.equal(d.history.length,48)
  assert.equal(d.forecast.length,6)
  assert.equal(d.holdout.length,6)
  for(const m of d.metrics){
    const mape=d.holdout.reduce((a,r)=>a+Math.abs((r.Actual-r[m.Period])/r.Actual),0)*100/6
    assert.ok(Math.abs(mape-m.MAPE)<0.00001)
  }
})
test('Cleaning totals and distinct flagged orders match',()=>{
  assert.equal(d.raw.length,542)
  assert.equal(d.clean.length,520)
  assert.equal(d.raw.length-d.clean.length,d.audit[0].Affected)
  const flagged=d.clean.filter(r=>r.NegativeFlag||r.OutlierFlag||!r.EmailValid)
  assert.equal(new Set(flagged.map(r=>r.OrderID)).size,70)
})

test('Repository snapshot includes every file and byte-exact original downloads',async()=>{
  const {createHash}=await import('node:crypto')
  const repo=JSON.parse(readFileSync(new URL('../src/repository.json',import.meta.url)))
  assert.equal(repo.commit,'60b411b1b6678802335ebae35bc1dcec2c2d3e86')
  assert.equal(repo.files.length,31)
  assert.equal(new Set(repo.files.map(f=>f.path)).size,31)
  assert.equal(repo.files.filter(f=>f.kind==='Dataset').length,11)
  assert.equal(repo.files.filter(f=>f.base64).length,29)
  for(const f of repo.files){
    if(f.kind==='Power BI'){assert.equal(f.base64,undefined);continue}
    const bytes=Buffer.from(f.base64,'base64')
    assert.equal(bytes.length,f.size,f.path)
    const sha=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')
    assert.equal(sha,f.sha,f.path)
  }
  const keys=repo.files.flatMap(f=>f.datasets).sort()
  assert.deepEqual(keys,Object.keys(d).sort())
  assert.equal(keys.length,15)
  assert.equal(Object.values(d).reduce((n,rows)=>n+rows.length,0),2365)
})
test('Imported raw records, workbook outputs and model selection are consistent',()=>{
  assert.equal(d.rawCustomers.length,360)
  assert.deepEqual(d.customers.map(({Cluster,...row})=>row),d.rawCustomers)
  assert.equal(d.rawHistory.filter(r=>r.Revenue===null).length,2)
  assert.equal(d.history.filter(r=>r.Revenue===null).length,0)
  const metrics=Object.fromEntries(d.salesDashboard.map(r=>[r.Metric,r.Value]))
  assert.equal(metrics.Region,'All')
  assert.equal(metrics['Revenue (USD)'],174720.08)
  assert.equal(metrics.Units,2992)
  assert.equal(metrics.Orders,420)
  for(const group of new Set(d.salesSummary.map(r=>r.Group))){
    assert.equal(d.salesSummary.filter(r=>r.Group===group).reduce((sum,r)=>sum+Math.round(r['Revenue (USD)']*100),0),17472008,group)
  }
  assert.equal(d.silhouette.length,5)
  assert.equal(d.silhouette.reduce((a,b)=>a['Silhouette score']>b['Silhouette score']?a:b).Clusters,2)
})
