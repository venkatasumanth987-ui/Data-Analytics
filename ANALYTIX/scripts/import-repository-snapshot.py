"""Build the frontend's repository snapshot from a verified local GitHub checkout.

Usage: python scripts/import-repository-snapshot.py <repository-directory> <commit-sha>
Requires openpyxl. Only reads CSV, Excel and text; never executes repository scripts.
"""
import ast
import base64
import csv
from decimal import Decimal
import hashlib
import json
from pathlib import Path
import re
import sys
from collections import defaultdict
from datetime import datetime, date

if len(sys.argv)!=3 or '--help' in sys.argv or '-h' in sys.argv:
    print(__doc__.strip())
    sys.exit(0 if '--help' in sys.argv or '-h' in sys.argv else 2)

import openpyxl

root=Path(sys.argv[1]); commit=sys.argv[2]; output=Path(__file__).resolve().parent.parent/'src'
assert re.fullmatch(r'[0-9a-f]{40}',commit),'Use the pinned GitHub commit SHA'
SALES='Sales & Revenue Analysis Dashboard'; CUSTOMERS='Customer Segmentation Project'; FORECAST='Predictive Analytics Using Historical Data'; QUALITY='Data Cleaning & Reporting Automation'
project_names={SALES:'Sales',CUSTOMERS:'Customers',FORECAST:'Forecasting',QUALITY:'Data quality'}
source='https://github.com/venkatasumanth987-ui/Data-Analytics'

def scalar(value):
    if value is None or value=='': return None
    if value=='True':return True
    if value=='False':return False
    if re.fullmatch(r'-?\d+',str(value)):return int(value)
    if re.fullmatch(r'-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?',str(value)):return float(value)
    return value

def csv_rows(project,filename):
    with (root/project/filename).open(encoding='utf-8-sig',newline='') as f:
        return [{(key or 'Period'):scalar(value) for key,value in row.items()} for row in csv.DictReader(f)]

def dollars(x): return float(x.quantize(Decimal('0.01')))
workbook=root/SALES/'Sales_Dashboard.xlsx'; wb=openpyxl.load_workbook(workbook,data_only=False,read_only=True)
assert wb.sheetnames==['Dashboard','Raw Data','Summary']
raw=list(wb['Raw Data'].values); header=list(raw[0]); sales=[]
selected_region=wb['Dashboard']['B2'].value
for x in raw[1:]:
    r=dict(zip(header,x)); r['Date']=r['Date'].date().isoformat(); r['Revenue']=dollars(Decimal(str(r['Unit Price']))*r['Units Sold']);r['Selected region']=int(selected_region=='All' or r['Region']==selected_region);sales.append(r)
active=[r for r in sales if r['Selected region']]; total=sum(Decimal(str(r['Revenue'])) for r in active); units=sum(r['Units Sold'] for r in active); orders=len(active)
# These are recalculated formula outputs, not cached Excel cells.
sales_dashboard=[{'Metric':'Region','Value':selected_region},{'Metric':'Revenue (USD)','Value':dollars(total)},{'Metric':'Units','Value':units},{'Metric':'Orders','Value':orders},{'Metric':'Average order value (USD)','Value':dollars(total/orders)}]
summary=[]
for label,idx,field in [('Month',0,'Date'),('Product',3,'Product'),('Category',6,'Category'),('Region',9,'Region')]:
    values=list(wb['Summary'].values)[1:]
    for r in values:
        key=r[idx]
        if key is None:continue
        if label=='Month':key=key.strftime('%Y-%m'); group=[x for x in active if x[field][:7]==key]
        else:group=[x for x in active if x[field]==key]
        revenue=sum((Decimal(str(x['Revenue'])) for x in group),Decimal(0));summary.append({'Group':label,'Label':key,'Revenue (USD)':dollars(revenue)})
assert len(sales)==420 and len(summary)==33, (len(sales),len(summary))
results=(root/CUSTOMERS/'RESULTS.md').read_text(encoding='utf-8')
scores=ast.literal_eval(re.search(r'^Scores:\s*(\{.*\})',results,re.M).group(1));silhouette=[{'Clusters':k,'Silhouette score':v} for k,v in sorted(scores.items())]
files_to_tables={
 f'{SALES}/Sales_Dashboard.xlsx':['sales','salesDashboard','salesSummary'],
 f'{CUSTOMERS}/demo_customers.csv':['rawCustomers'],f'{CUSTOMERS}/segmented_customers.csv':['customers'],f'{CUSTOMERS}/segment_summary.csv':['segments'],f'{CUSTOMERS}/RESULTS.md':['silhouette'],
 f'{FORECAST}/demo_history.csv':['rawHistory'],f'{FORECAST}/clean_history.csv':['history'],f'{FORECAST}/forecast.csv':['forecast'],f'{FORECAST}/holdout.csv':['holdout'],f'{FORECAST}/metrics.csv':['metrics'],
 f'{QUALITY}/demo_raw.csv':['raw'],f'{QUALITY}/cleaned.csv':['clean'],f'{QUALITY}/audit.csv':['audit']}
workspace={'sales':sales,'customers':csv_rows(CUSTOMERS,'segmented_customers.csv'),'segments':csv_rows(CUSTOMERS,'segment_summary.csv'),'history':csv_rows(FORECAST,'clean_history.csv'),'forecast':csv_rows(FORECAST,'forecast.csv'),'holdout':csv_rows(FORECAST,'holdout.csv'),'metrics':csv_rows(FORECAST,'metrics.csv'),'audit':csv_rows(QUALITY,'audit.csv'),'raw':csv_rows(QUALITY,'demo_raw.csv'),'clean':csv_rows(QUALITY,'cleaned.csv'),'rawCustomers':csv_rows(CUSTOMERS,'demo_customers.csv'),'rawHistory':csv_rows(FORECAST,'demo_history.csv'),'salesDashboard':sales_dashboard,'salesSummary':summary,'silhouette':silhouette}
kind={'.csv':'Dataset','.xlsx':'Workbook','.pbix':'Power BI','.png':'Chart','.md':'Documentation','.py':'Script','.txt':'Requirements'}
desc={
 'Sales_Dashboard.xlsx':'Excel workbook with Dashboard, Raw Data and Summary sheets. Formula outputs recalculated from 420 transaction rows.',
 'Original_Sales.pbix':'Original sales Power BI report. Opens from GitHub; requires Power BI Desktop.',
 'Original_Customer.pbix':'Original customer Power BI report, separate from the synthetic clustering data. Opens from GitHub; requires Power BI Desktop.',
 'demo_customers.csv':'Original synthetic customer features before clustering.', 'segmented_customers.csv':'Customer features with assigned K-Means cluster.','segment_summary.csv':'Cluster profiles and average customer characteristics.',
 'demo_history.csv':'Synthetic monthly revenue input, including its original missing values.','clean_history.csv':'Processed monthly revenue history.','forecast.csv':'SARIMA interval and Random Forest forecasts for Jan–Jun 2025.','holdout.csv':'Actual and predicted revenue on six withheld months.','metrics.csv':'Model evaluation metrics: MAE, RMSE, MAPE and R².',
 'demo_raw.csv':'Original synthetic orders with intentionally introduced quality issues.','cleaned.csv':'Processed orders with review flags.','audit.csv':'Cleaning operation counts.',
 'segments.png':'Original customer segmentation visualization.','quality.png':'Original data-quality visualization.','forecast.png':'Original forecasting visualization.',
 'RESULTS.md':'Saved analytical findings and model results.','README.md':'Project documentation, workflow, sources and limitations.','run.py':'Python analysis script; supplied as source, not executed by the website.','requirements.txt':'Python dependencies for reproducing the project offline.'}
records=[]
source_files=[root/'README.md']+[f for project in project_names for f in (root/project).rglob('*') if f.is_file()]
for f in sorted(source_files):
    if not f.is_file():continue
    rel=f.relative_to(root).as_posix(); suffix=f.suffix.lower(); data=f.read_bytes(); assert suffix in kind,(rel,suffix)
    rec={'path':rel,'name':f.name,'project':project_names.get(rel.split('/')[0],'Repository'),'kind':kind[suffix],'size':len(data),'sha':hashlib.sha1(f'blob {len(data)}\0'.encode()+data).hexdigest(),'description':desc[f.name],'datasets':files_to_tables.get(rel,[])}
    # Do not mirror embedded PBIX data models: they are original, unverified reports.
    # Their exact pinned source links remain available in the resource library.
    if suffix!='.pbix':rec['base64']=base64.b64encode(data).decode('ascii')
    records.append(rec)
assert len(records)==31 and len(workspace)==15
(output/'workspace.json').write_text(json.dumps(workspace,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
(output/'repository.json').write_text(json.dumps({'repo':source,'commit':commit,'branch':'main','files':records},ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
print('Tables:',{k:len(v) for k,v in workspace.items()});print('Files:',len(records),'with local copies:',sum('base64' in f for f in records))
