// Turn a production build into one portable, local HTML file.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
const text=file=>readFileSync('dist/'+file,'utf8')
const assets=readdirSync('dist/assets')
const get=ext=>text('assets/'+assets.find(x=>x.endsWith(ext)))
let css=get('.css'),js=get('.js'),html=text('index.html')
for(const file of assets){
  const mime={svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2'}[file.split('.').pop()]
  if(!mime)continue
  const data='data:'+mime+';base64,'+readFileSync('dist/assets/'+file).toString('base64')
  css=css.replaceAll('./'+file,data)
  html=html.replaceAll('./assets/'+file,data)
  js=js.replaceAll('new URL("'+file+'",import.meta.url).href',JSON.stringify(data))
}
if(js.includes('import.meta.url')||css.includes('url(./'))throw Error('Unresolved external asset')
html=html.replace(/<script type="module"[^>]*><\/script>/,'').replace(/<link rel="stylesheet"[^>]*>/,()=>'<style>'+css+'</style>').replace('</body>',()=>'<script type="module">'+js.replace(/<\/script/gi,'<\\/script')+'</script></body>')
if(/(src|href)="\.\/assets\//.test(html))throw Error('Unresolved file')
writeFileSync(process.argv[2]||'ANALYTIX-Studio.html',html)

