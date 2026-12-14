const cache={}
function generate(n){
 let ids=Array.from({length:n*n},(_,i)=>i)
 if(!cache[n]){
 let list=[]
 function visit(a){
 if(a.length<n){for(let i=0;i<n;i++)if(!a.includes(i))visit([...a,i]);return}
 let stars=a.map((x,y)=>x+y*n)
 list.push({stars,v:ids.map(i=>stars.includes(i)?-1:stars.filter(j=>near(i,j,n)).length)})
 }
 visit([]);cache[n]=list
 }
 let list=cache[n],pick=a=>a[Math.floor(Math.random()*a.length)]
 for(;;){
 let ans=pick(list),left=list,clues=[]
 let options=ids.filter(i=>ans.v[i]>=0)
 while(left.length>1){
 let i=pick(options)
 options=options.filter(j=>j!==i)
 let next=left.filter(p=>p.v[i]===ans.v[i])
 if(next.length<left.length){clues.push(i);left=next}
 }
 for(let i of [...clues]){
 let rest=clues.filter(j=>j!==i)
 if(!list.some(p=>p!==ans&&rest.every(j=>ans.v[j]===p.v[j])))clues=rest
 }
 if(n===5)clues.push(...ids.filter(i=>ans.v[i]>=0&&!clues.includes(i)).sort(()=>Math.random()-.5).slice(0,2))
 if(n===7&&clues.length>10)continue
 return {answer:ans.stars,grid:ids.map(i=>clues.includes(i)?ans.v[i]:null)}
 }
}
function near(i,j,n){return Math.abs(i%n-j%n)<=1&&Math.abs(Math.floor(i/n)-Math.floor(j/n))<=1}
