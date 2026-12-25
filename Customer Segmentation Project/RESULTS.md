# Customer segmentation
Synthetic demonstration data, not extracted from original PBIX. Standardized age, income and RFM features; selected k by silhouette.

Scores: {2: 0.5146117932666382, 3: 0.49191934603021986, 4: 0.47156422368475165, 5: 0.45655316835693144, 6: 0.46572363242930953}

         Customers        Age        Income  Recency  Frequency     Monetary
Cluster                                                                     
0              240  42.479167  50112.277000  61.0125   7.879167   518.485958
1              120  41.125000  95123.118833  14.6750  23.900000  2193.625583

Target high monetary/frequency groups with loyalty offers; high recency groups with win-back campaigns. Import segmented_customers.csv into Power BI and use averages for characteristics, distinct count for IDs. Original PBIX is unchanged and unverified in Desktop.