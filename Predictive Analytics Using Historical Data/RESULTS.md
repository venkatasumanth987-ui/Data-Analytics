# Forecasting demonstration
Synthetic monthly history, not original report data. Missing training values interpolated before fitting; final six months held out; RF forecasts recursively without actual holdout values.

                       MAE         RMSE      MAPE        R2
SARIMA          747.590013  1196.834886  1.117065  0.090568
Random Forest  2217.498555  2395.156090  3.369858 -2.642246

Lowest MAE: SARIMA. Forecast is Jan-Jun 2025, a historical exercise. SARIMA intervals are model-based 80% intervals; use uncertainty for planning.