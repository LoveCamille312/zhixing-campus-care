// 可选的 PNG 导出工具。npm install playwright 后设置 CHROME_PATH 指向本机浏览器。
const {chromium}=require('playwright')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..')
;(async()=>{
  const browser=await chromium.launch({executablePath: process.env.CHROME_PATH || undefined})
  try {
    for(const name of ['CDM','LDM','LDM_detail','PDM','PDM_detail']){
      const src=path.join(root,name+'.svg')
      const [,w,h]=fs.readFileSync(src,'utf-8').match(/width="(\d+)" height="(\d+)"/)
      const page=await browser.newPage({viewport:{width:+w,height:+h},deviceScaleFactor:w>3000?1.25:2})
      await page.goto(pathToFileURL(src).href)
      await page.evaluate(()=>document.fonts.ready)
      const problems=await page.evaluate(()=>{
        let list=[]
        for(const item of document.querySelectorAll('g[data-key]')){
          const box=item.querySelector('rect').getBoundingClientRect()
          const text=[...item.querySelectorAll('text')].map(t=>({txt:t.textContent,b:t.getBoundingClientRect()}))
          for(const {txt,b} of text){
            if(b.left<box.left+3||b.right>box.right-3||b.top<box.top||b.bottom>box.bottom)list.push(['out',item.id,txt])
            for(const other of text)if(b!==other.b&&Math.abs(b.y-other.b.y)<8&&b.left<other.b.right+3&&other.b.left<b.right+3)list.push(['overlap',item.id,txt,other.txt])
          }
        }
        return list
      })
      console.log(name,w,h,JSON.stringify(problems))
      if(problems.length) process.exitCode=1
      await page.screenshot({path:path.join(root,name+'.png')})
      await page.close()
    }
  }finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
