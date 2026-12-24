const reel=document.querySelector('#reel'),scene=document.querySelector('#view')
let previousOpening=-1
function unroll(progress,width,height){
 if(progress===previousOpening)return
 previousOpening=progress
 if(progress>=1){
   document.querySelector('#hero').style.visibility=''
   scene.style.clipPath='none'
   scene.style.transform='none'
   reel.hidden=true
   return
 }
 reel.hidden=false
 // The paper keeps its proportions. Only the exposed span changes between the two axles.
 const open=ease(progress/.65),zoom=ease((progress-.49)/.51)
 const scale=(width<height ? .51 : .56)+(width<height ? .49 : .44)*zoom
 const diameter=height*scale*.16
 const span=open*width*scale+ease((progress-.79)/.21)*diameter*1.4
 const crop=Math.max(0,50-50*span/(width*scale))
 scene.style.transform='scale('+scale+')'
 scene.style.clipPath='inset(0 '+crop+'%)'
 reel.style.setProperty('--height',height*scale+'px')
 reel.style.setProperty('--sheet',span+'px')
 reel.style.opacity=1-ease((progress-.85)/.15)
}
