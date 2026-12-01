const BUILDS=[['stilt deck',{pole:3,driftwood:2}],['walkway',{pole:2}],['drying rack',{pole:2,rope:1}],['snare',{rope:1,leaf:1}],['signal pyre',{pole:3,leaf:2,clay:1}]];
export function build(p,w,index,x,y){const [name,cost]=BUILDS[index]||[];if(!name)return false;if(w.structures.some(s=>s.name===name))return false;for(const[k,n]of Object.entries(cost))if((p.inv[k]||0)<n)return false;for(const[k,n]of Object.entries(cost))p.inv[k]-=n;w.structures.push({name,x,y,stage:0});return name}
export {BUILDS};
