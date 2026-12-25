import os
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
import numpy as np,pandas as pd,matplotlib.pyplot as plt
r=np.random.default_rng(42)
def demo():
 n=520;d=pd.DataFrame({'OrderID':range(1,n+1),'Category':r.choice(['Electronics',' apparel ','SPORTS','Beauty','Home'],n),'Region':r.choice(['East','West','North','South'],n),'Amount':r.uniform(10,150,n).round(2),'Quantity':r.integers(1,10,n),'Email':[f'user{i}@example.com' for i in range(n)]});d.loc[:23,'Amount']=np.nan;d.loc[24:39,'Quantity']=np.nan;d.loc[40:47,'Region']=None;d.loc[48:74,'Email']='invalid';d.loc[75:99,'Amount']=-50;d.loc[100:117,'Amount']=1000;d=pd.concat([d,d.iloc[-22:]],ignore_index=True);d.to_csv('demo_raw.csv',index=False)
def clean_and_report(input_csv,output_dir):
 out=Path(output_dir);out.mkdir(exist_ok=True,parents=True);d=pd.read_csv(input_csv);before=d.isna().sum();log=[]
 def record(step,count):log.append({'Step':step,'Affected':int(count)})
 n=len(d);d=d.drop_duplicates().copy();record('Exact duplicates removed',n-len(d));old=d.Category.copy();d.Category=d.Category.str.strip().str.title();record('Category standardized',(old!=d.Category).sum());d.Amount=pd.to_numeric(d.Amount.astype(str).str.replace(r'[$,]','',regex=True),errors='coerce');d['NegativeFlag']=d.Amount.lt(0);record('Negative amounts flagged, preserved',d.NegativeFlag.sum());q1,q3=d.Amount.quantile([.25,.75]);d['OutlierFlag']=~d.Amount.between(q1-1.5*(q3-q1),q3+1.5*(q3-q1)) & d.Amount.notna();record('Outliers flagged',d.OutlierFlag.sum());
 for c in ['Amount','Quantity']:
  record(c+' missing imputed',d[c].isna().sum());d[c]=d[c].fillna(d.groupby('Category')[c].transform('median')).fillna(d[c].median())
 record('Region missing labeled',d.Region.isna().sum());d.Region=d.Region.fillna('Unknown');d['EmailValid']=d.Email.str.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+',na=False);record('Invalid emails flagged',(~d.EmailValid).sum());d.to_csv(out/'cleaned.csv',index=False);pd.DataFrame(log).to_csv(out/'audit.csv',index=False);pd.DataFrame({'Before':before,'After':d.isna().sum().reindex(before.index)}).plot.bar();plt.tight_layout();plt.savefig(out/'quality.png');plt.close();assert not d.duplicated().any();assert d[['Amount','Quantity','Region']].notna().all().all();print(log);return d
if __name__=='__main__':
 import sys
 if len(sys.argv)>1:clean_and_report(sys.argv[1],sys.argv[2] if len(sys.argv)>2 else '.')
 else:demo();clean_and_report('demo_raw.csv','.')
