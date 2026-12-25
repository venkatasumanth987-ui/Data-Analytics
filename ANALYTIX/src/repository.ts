import snapshot from './repository.json'
import type {Dataset} from './data'
export type FileKind='Dataset'|'Workbook'|'Power BI'|'Chart'|'Documentation'|'Script'|'Requirements'
export interface RepositoryFile{path:string;name:string;project:string;kind:FileKind;size:number;sha:string;description:string;datasets:Dataset[];base64?:string}
export const repository={...snapshot,files:snapshot.files as RepositoryFile[]}
export const repositoryProjects=['Sales','Customers','Forecasting','Data quality','Repository']
export const tableCount=repository.files.reduce((n,f)=>n+f.datasets.length,0)
export const fileLink=(f:RepositoryFile)=>`${repository.repo}/blob/${repository.commit}/${f.path.split('/').map(encodeURIComponent).join('/')}`
export const datasetSource=(dataset:Dataset)=>repository.files.find(f=>f.datasets.includes(dataset))
export const isWorkbook=(dataset:Dataset)=>datasetSource(dataset)?.kind==='Workbook'
const mimeType=(f:RepositoryFile)=>f.kind==='Workbook'?'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':f.kind==='Chart'?'image/png':f.kind==='Dataset'?'text/csv;charset=utf-8':'text/plain;charset=utf-8'
function bytes(f:RepositoryFile){const s=atob(f.base64||'');const out=new Uint8Array(s.length);for(let i=0;i<s.length;i++)out[i]=s.charCodeAt(i);return out}
export const sourceText=(f:RepositoryFile)=>new TextDecoder().decode(bytes(f))
export const chartImage=(f:RepositoryFile)=>'data:image/png;base64,'+f.base64
export function downloadOriginal(f:RepositoryFile){
 if(!f.base64)return
 const arr=bytes(f),url=URL.createObjectURL(new Blob([arr],{type:mimeType(f)}));const a=document.createElement('a');a.href=url;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
export function fileSize(size:number){return size<1024?`${size} B`:`${(size/1024).toFixed(1)} KB`}
