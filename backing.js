// Add a paper backing behind enclosed areas of the printed linework.
// Inline the PNG source so canvas can read its outline even on file://.
const cutouts = new Map()
function mountPrint(node,img,src){
  if(src.startsWith('waves-'))return mountWave(node,src)
  const url=img.src
  if(!cutouts.has(src)){
    cutouts.set(src,(async()=>{
      const data=await (await fetch(url)).blob()
      const bitmap=await createImageBitmap(data)
      const w=bitmap.width,h=bitmap.height
      const c=document.createElement('canvas')
      c.width=w;c.height=h
      const ctx=c.getContext('2d')
      ctx.drawImage(bitmap,0,0)
      bitmap.close()
      const pixels=ctx.getImageData(0,0,w,h)
      const a=pixels.data,N=w*h
      const blocked=new Uint8Array(N),q=new Int32Array(N)
      const r=Math.max(1,Math.round(Math.min(w,h)*.004))
      // Bridge tiny breaks in the ink before tracing the exterior.
      for(let y=0;y<h;y++){
        let last=-r*3
        for(let x=0;x<w;x++){
          const i=y*w+x
          if(a[4*i+3]>70)last=x
          if(x>=r&&x-last<=2*r)blocked[i-r]=1
        }
      }
      const state=new Uint8Array(N)
      for(let x=0;x<w;x++){
        let last=-r*3
        for(let y=0;y<h;y++){
          const i=y*w+x
          if(blocked[i])last=y
          if(y>=r&&y-last<=2*r)state[i-r*w]=1
        }
      }
      let head=0,tail=0
      function mark(i){if(state[i]===0){state[i]=2;q[tail++]=i}}
      for(let x=0;x<w;x++){mark(x);mark(N-w+x)}
      for(let y=0;y<h;y++){mark(w*y);mark(w*y+w-1)}
      while(head<tail){
        const i=q[head++]
        if(i%w)mark(i-1)
        if(i%w!==w-1)mark(i+1)
        mark(i-w);mark(i+w)
      }
      if(src==='cranes-2'){
        // Clear the triangular opening between the standing and bent legs.
        mark(Math.floor(.63*h)*w+Math.floor(.49*w))
        while(head<tail){
          const i=q[head++]
          mark(i-1);mark(i+1);mark(i-w);mark(i+w)
        }
      }
      // Keep open gaps between limbs, loose foam and branches transparent.
      for(let i=0;i<N;i++){
        const j=i*4
        a[j]=255;a[j+1]=248;a[j+2]=231;a[j+3]=state[i]===0?255:0
      }
      ctx.putImageData(pixels,0,0)
      const layer=document.createElement('canvas')
      layer.width=w;layer.height=h
      const brush=layer.getContext('2d')
      // Expand continuously along both axes so small foam shapes stay solid.
      for(let x=-r;x<=r;x++)brush.drawImage(c,x,0)
      ctx.clearRect(0,0,w,h)
      for(let y=-r;y<=r;y++)ctx.drawImage(layer,0,y)
      return new Promise(resolve=>c.toBlob(blob=>resolve(URL.createObjectURL(blob))))
    })())
  }
  cutouts.get(src).then(mask=>{
    node.style.background='url('+mask+') center/100% 100% no-repeat'
  })
}

// Register the original printed sheet beneath the transparent foam.
// The continuous curves follow the inside of the outer ink outline.
// Spray and the sea beyond the crest retain the cutout's transparency.
const waves={
 'waves-1':[26,68,999,722,`M14 263L14 219Q18 202 26 191Q30 160 47 157Q58 160 95 120Q119 79 156 65Q172 46 190 46L209 39L225 35Q242 23 253 39Q277 37 284 54Q296 66 282 73Q280 86 300 82Q299 94 313 93Q322 93 323 103Q340 104 337 111Q350 114 348 120Q360 123 350 132Q341 140 346 149Q343 159 336 150Q340 145 333 144Q324 144 322 136Q315 136 318 128Q316 121 311 124Q305 132 305 142Q299 138 303 131Q300 126 294 129Q289 124 293 119Q285 113 286 125Q279 128 276 121Q279 116 272 116L269 108Q243 126 249 169Q256 213 311 236L325 246Q345 231 358 253L367 280L382 296H67Q39 295 34 279Z`],
 'waves-2':[1095,68,927,722,`M432 293L441 269Q451 244 473 251L493 243Q534 219 540 187Q553 129 510 109Q507 122 501 116Q498 126 493 125Q490 113 484 118Q490 126 482 130Q474 127 475 142Q468 143 465 125Q458 121 457 130Q462 139 451 137Q445 142 444 149Q434 163 432 150Q439 138 427 135Q417 127 423 120Q432 116 430 112Q440 106 448 105Q459 102 458 94Q467 100 476 90Q484 82 491 81L493 66L500 48Q515 39 529 38Q540 22 560 35L591 46Q611 45 625 64Q662 78 698 142L730 181Q750 172 749 200Q767 211 766 242Q772 296 729 297H437Z`],
 'waves-3':[32,841,1990,256,`M16 397Q16 377 35 377Q42 363 56 359Q71 335 91 353L104 365L116 369Q138 361 145 351Q153 340 169 340Q176 329 189 329Q211 313 217 338Q232 340 232 355L220 358L214 351Q206 361 222 374Q247 374 268 353Q276 344 280 344Q300 315 321 344Q344 352 342 373Q368 380 406 363L432 346Q443 333 454 332Q478 315 488 338Q500 337 494 356L480 351Q480 367 496 373L517 368Q551 391 572 359Q586 344 602 344Q628 309 652 346L651 353Q670 361 678 374Q702 336 724 362L736 376Q767 365 766 400Q763 415 753 414L25 413Z`]
}
function mountWave(node,src){
 const [x,y,w,h,path]=waves[src]
 const ns='http://www.w3.org/2000/svg'
 const svg=document.createElementNS(ns,'svg')
 svg.setAttribute('viewBox',[x,y,w,h].join(' '))
 svg.setAttribute('preserveAspectRatio','none')
 svg.setAttribute('aria-hidden','true')
 svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:-1'
 const id='foam-'+document.querySelectorAll('clipPath').length
 svg.innerHTML='<defs><clipPath id="'+id+'"><path transform="scale(2.625641)" d="'+path+'"/></clipPath></defs><image href="art/wave-print.webp" width="2048" height="1152" clip-path="url(#'+id+')"/>'
 node.prepend(svg)
}
