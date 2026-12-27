(function(g){
  'use strict';
  const finite=(...xs)=>xs.every(Number.isFinite);
  const uncertainty=(truth,bias,u,L)=>{
    if(!finite(truth,bias,u,L)||u<0) throw new Error('Enter finite values and nonnegative uncertainty.');
    const observed=truth+bias, low=observed-u, high=observed+u;
    return {observed,low,high,decision:high<=L?'SUPPORTED: favorable':low>L?'SUPPORTED: unfavorable':'WITHHELD: interval crosses limit'};
  };
  const exposure=(a,ta,b,tb,room)=>{
    if(!finite(a,ta,b,tb,room)||Math.min(a,ta,b,tb,room)<0||ta+tb<=0)throw new Error('Enter nonnegative finite values and positive total duration.');
    return {mean:(a*ta+b*tb)/(ta+tb),room,duration:ta+tb};
  };
  const composite=(values,weights)=>{
    if(values.length!==4||weights.length!==4||!finite(...values,...weights)||values.some(x=>x<0||x>1)||weights.some(x=>x<0)||weights.reduce((a,b)=>a+b,0)<=0)throw new Error('Scores must be 0–1; weights must be nonnegative with positive total.');
    return {mean:values.reduce((s,v,i)=>s+v*weights[i],0)/weights.reduce((a,b)=>a+b,0),min:Math.min(...values)};
  };
  const api={uncertainty,exposure,composite};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else g.IEHI=api;
})(typeof globalThis!=='undefined'?globalThis:this);
