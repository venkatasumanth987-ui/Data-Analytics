import os
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
import numpy as np,pandas as pd,matplotlib.pyplot as plt
from statsmodels.tsa.statespace.sarimax import SARIMAX
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error,mean_squared_error,r2_score
r=np.random.default_rng(42); t=np.arange(48); dates=pd.date_range('2021-01-01',periods=48,freq='MS'); y=pd.Series(40000+650*t+4500*np.sin(2*np.pi*t/12)+r.normal(0,900,48),index=dates);raw=y.copy();raw.iloc[[5,17]]=np.nan;raw.rename('Revenue').to_csv('demo_history.csv');train=raw.iloc[:-6].interpolate(method='time');test=raw.iloc[-6:];assert test.notna().all();
def sar(s):return SARIMAX(s,order=(1,1,0),seasonal_order=(1,0,0,12),enforce_stationarity=False).fit(disp=False)
def features(s,i):return [i,np.sin(2*np.pi*i/12),np.cos(2*np.pi*i/12),s[i-1],s[i-12],np.mean(s[i-3:i])]
def rf(s,h):
 v=list(s);m=RandomForestRegressor(n_estimators=200,max_depth=5,random_state=42).fit([features(v,i) for i in range(12,len(v))],v[12:]);out=[]
 for _ in range(h):
  z=m.predict([features(v,len(v))])[0];v.append(z);out.append(z)
 return out
pred={'SARIMA':sar(train).forecast(6).values,'Random Forest':rf(train,6)};metrics=pd.DataFrame({k:[mean_absolute_error(test,v),mean_squared_error(test,v)**.5,np.mean(abs((test-v)/test))*100,r2_score(test,v)] for k,v in pred.items()},index=['MAE','RMSE','MAPE','R2']).T;metrics.to_csv('metrics.csv');pd.DataFrame({'Actual':test,**pred}).to_csv('holdout.csv');clean=raw.interpolate(method='time');clean.rename('Revenue').to_csv('clean_history.csv');best=metrics.MAE.idxmin();f=sar(clean).get_forecast(6);out=f.summary_frame(alpha=.2);out['RandomForest']=rf(clean,6);out.to_csv('forecast.csv');plt.plot(clean,label='History');plt.plot(test.index,pred['SARIMA'],label='SARIMA holdout');plt.plot(test.index,pred['Random Forest'],label='RF holdout');plt.plot(out.index,out['mean'],label='SARIMA forecast');plt.plot(out.index,out.RandomForest,label='RF forecast');plt.legend();plt.tight_layout();plt.savefig('forecast.png');print(metrics);open('RESULTS.md','w').write('# Forecasting demonstration\nSynthetic monthly history, not original report data. Missing training values interpolated before fitting; final six months held out; RF forecasts recursively without actual holdout values.\n\n'+metrics.to_string()+'\n\nLowest MAE: '+best+'. Forecast is Jan-Jun 2025, a historical exercise. SARIMA intervals are model-based 80% intervals; use uncertainty for planning.')
