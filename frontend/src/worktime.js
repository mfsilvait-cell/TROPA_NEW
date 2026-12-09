const minute=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
const dayMinute=d=>Date.parse(d+'T00:00:00Z')/60000;
export function workMinutes(entries,month){
 const [y,m]=month.split('-').map(Number),lo=dayMinute(month+'-01'),hi=Date.UTC(y,m,1)/60000;
 const ranges=[];
 for(const e of entries){if(e.kind!=='income'||!e.start_time||!e.end_time)continue;const a=minute(e.start_time),b=minute(e.end_time);if(a===b)continue;const base=dayMinute(e.day),start=Math.max(lo,base+a),end=Math.min(hi,base+b+(b<a?1440:0));if(end>start)ranges.push([start,end]);}
 ranges.sort((a,b)=>a[0]-b[0]);let total=0,end=-Infinity;
 for(const [a,b] of ranges){total+=Math.max(0,b-Math.max(a,end));end=Math.max(end,b);}return total;
}
export const formatMinutes=n=>`${Math.floor(n/60)}h ${String(n%60).padStart(2,'0')}min`;
