import numpy as np,pandas as pd,matplotlib.pyplot as plt
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent)
r=np.random.default_rng(42); n=360; g=np.repeat(np.arange(3),120)
d=pd.DataFrame({'CustomerID':np.arange(1,n+1),'Age':r.integers(20,65,n),'AnnualIncome':np.round(r.normal(np.take([35000,65000,95000],g),7000),2),'Recency':r.integers(1,30,n)+np.take([65,25,0],g),'Frequency':r.integers(1,8,n)+np.take([0,8,20],g),'Monetary':np.round(r.normal(np.take([180,850,2200],g),80),2)})
d.to_csv('demo_customers.csv',index=False); x=StandardScaler().fit_transform(d.iloc[:,1:]); scores={k:silhouette_score(x,KMeans(n_clusters=k,n_init=10,random_state=42).fit_predict(x)) for k in range(2,7)}; k=max(scores,key=scores.get);d['Cluster']=KMeans(n_clusters=k,n_init=10,random_state=42).fit_predict(x);d.to_csv('segmented_customers.csv',index=False);s=d.groupby('Cluster').agg(Customers=('CustomerID','nunique'),Age=('Age','mean'),Income=('AnnualIncome','mean'),Recency=('Recency','mean'),Frequency=('Frequency','mean'),Monetary=('Monetary','mean'));s.to_csv('segment_summary.csv');
for c,b in d.groupby('Cluster'):plt.scatter(b.Frequency,b.Monetary,label=str(c),alpha=.6)
plt.xlabel('Purchase frequency');plt.ylabel('Monetary value');plt.legend(title='Cluster');plt.tight_layout();plt.savefig('segments.png');print(scores,s);open('RESULTS.md','w').write('# Customer segmentation\nSynthetic demonstration data, not extracted from original PBIX. Standardized age, income and RFM features; selected k by silhouette.\n\nScores: '+str(scores)+'\n\n'+s.to_string()+'\n\nTarget high monetary/frequency groups with loyalty offers; high recency groups with win-back campaigns. Import segmented_customers.csv into Power BI and use averages for characteristics, distinct count for IDs. Original PBIX is unchanged and unverified in Desktop.')
