// 本机浏览器使用矢量 SVG 生成三页 A2 横向打印稿。
const {chromium}=require('playwright')
const fs=require('node:fs'), path=require('node:path')
const root=path.resolve(__dirname,'..')
;(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined})
  try {
    const page=await browser.newPage({viewport:{width:2245,height:1580}})
    const svg=['CDM','LDM','PDM'].map(n=>'<article>'+fs.readFileSync(path.join(root,n+'.svg'),'utf8')+'</article>')
    await page.setContent('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>学业预警与帮扶平台三层数据模型</title><style>'+
      '@page{size:594mm 420mm;margin:0}body{margin:0}article{height:419mm;width:593mm;box-sizing:border-box;padding:6mm;display:grid;place-items:center;break-after:page}article:last-child{break-after:auto}svg{display:block;width:580mm;height:406mm;max-width:100%;max-height:100%}'+
      '</style>'+svg.join('')+'</html>')
    await page.evaluate(()=>document.fonts.ready)
    await page.pdf({path:path.join(root,'全图打印版.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true})
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
