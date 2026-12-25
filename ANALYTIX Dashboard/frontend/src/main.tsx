import React, {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import shell from './shell.html?raw';
import {mountDashboard} from './dashboard.js';
import './style.css';
const api=(import.meta.env.VITE_API_URL || '').replace(/\/$/,'');
function Workspace(){const ref=useRef<HTMLDivElement>(null);const [error,setError]=useState('');const [loading,setLoading]=useState(true);useEffect(()=>{let active=true;let cleanup:(()=>void)|undefined;const controller=new AbortController();fetch(api+'/api/workspace',{signal:controller.signal}).then(r=>{if(!r.ok)throw Error('API returned '+r.status);return r.json()}).then(data=>{if(!active||!ref.current)return;ref.current.innerHTML=shell.replace('OFFLINE ANALYTICS WORKSPACE','API-CONNECTED ANALYTICS WORKSPACE');cleanup=mountDashboard(data);setLoading(false)}).catch(e=>{if(active){setError(String(e));setLoading(false)}});return()=>{active=false;controller.abort();cleanup?.()};},[]);return <>{loading&&<div style={{padding:32}}>Loading ANALYTIX workspace…</div>}{error&&<div style={{padding:32}} role="alert">Unable to load analytics: {error} <button onClick={()=>location.reload()}>Retry</button></div>}<div ref={ref}/></>};
createRoot(document.getElementById('root')!).render(<Workspace/>);
