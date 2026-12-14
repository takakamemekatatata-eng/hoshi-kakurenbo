function paint(){
 let c=document.querySelector('canvas'),g=c.getContext('2d'),w=c.width=Math.ceil(innerWidth/2.5),h=c.height=Math.ceil(innerHeight/2.5),s=753
 let rand=()=>((s=s*16807%2147483647)/2147483647)
 let bg=g.createLinearGradient(0,0,0,h)
 ;['#090f2a','#182358','#3e4790','#a878ac','#f1ad95'].forEach((x,i)=>bg.addColorStop(i/4,x))
 g.fillStyle=bg;g.fillRect(0,0,w,h)
 function rect(x,y,a,b,color){g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),a,b)}
 for(let i=0;i<w*h/300;i++){
 let x=rand()*w,y=rand()*h*.8
 rect(x,y,1,1,rand()<.6?'#ffffff66':'#fff4df')
 if(rand()<.07){rect(x-1,y,3,1,'#fff2cd');rect(x,y-2,1,5,'#fff2cd')}
 }
 let mx=Math.round(.81*w),my=Math.round(.19*h)
 g.shadowBlur=18;g.shadowColor='#ffe295'
 for(let y=-15;y<=15;y++)for(let x=-15;x<=15;x++)if(x*x+y*y<=220&&(x-7)**2+(y+5)**2>182)rect(mx+x,my+y,1,1,'#ffe7a1')
 g.shadowBlur=0
 for(let i=0;i<3;i++)for(let j=0;j<21;j++)rect(w*[.1,.25,.87][i]+j,h*[.31,.12,.44][i]-j*.47,2,1,'rgba(185,213,255,'+(1-j/21)+')')
 for(let l=0;l<4;l++){
 let a=0
 for(let x=0;x<w;x++){
 a=a*.96+rand()*2-1
 let y=h*(.71+.073*l+.062*Math.sin(x*.025+4*l)+.028*Math.sin(x*.062+l))+a
 let col=['#57528e','#393c77','#202956','#0b1435'][l]
 rect(x,y,1,h,col)
 if(l>1&&rand()<.17){
 let t=rand()*(l===3?47:13)+4
 for(let k=0;k<t;k++){let r=Math.floor(k*(.1+.13*(k%8)/8));rect(x-r,y-t+k+2,2*r+1,2,col)}
 }
 }
 }
}
paint();onresize=paint
