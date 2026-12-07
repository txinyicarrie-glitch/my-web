// Scroll poses for the actual Three.js tapes; artwork and project selection stay shared.
(() => {
  const clamp=n=>Math.max(0,Math.min(1,n));
  const smooth=n=>{const t=clamp(n);return t*t*(3-2*t)};
  function progress(rect,viewport,header){
    const enter=smooth((viewport*.90-rect.top)/Math.max(1,viewport*.45));
    const leave=1-smooth((header-20-rect.top)/Math.max(1,rect.height*.9));
    return enter*leave;
  }
  function pose(d,selected,hover,drag,mobile,spread){
    const p=clamp(spread),mix=(a,b)=>a+(b-a)*p;
    return {
      x:mix(d*1.15,d*(mobile?2.8:2.75))+drag,
      y:mix(0,selected?.03:-.12)+(hover?.09:0)*p,
      z:mix(-Math.abs(d)*.035,selected?.55:-.45-Math.abs(d)*.25),
      scale:mix(1.10,selected?1.27:1.02),
      tilt:mix(Math.PI/2,selected?0:-d*.11),
      ry:mix(.88,selected?0:-d*.16),
      floor:mix(-1.62,-1.18)
    };
  }
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  function box(p,half){
    const cy=Math.cos(p.ry),sy=Math.sin(p.ry),cz=Math.cos(p.tilt),sz=Math.sin(p.tilt);
    return {p,axes:[[cy*cz,sz,-sy*cz],[-cy*sz,cz,sy*sz],[sy,0,cy]],half:half.map(v=>v*p.scale)};
  }
  function intersects(a,b){
    const delta=[b.p.x-a.p.x,b.p.y-a.p.y,b.p.z-a.p.z];
    const axes=[...a.axes,...b.axes];
    for(const u of a.axes)for(const v of b.axes)axes.push(cross(u,v));
    for(const axis of axes){
      const length=Math.hypot(...axis);if(length<1e-8)continue;
      let radius=0;
      for(let i=0;i<3;i++)radius+=Math.abs(dot(a.axes[i],axis))*a.half[i]+Math.abs(dot(b.axes[i],axis))*b.half[i];
      if(Math.abs(dot(delta,axis))>radius+.018*length)return false;
    }
    return true;
  }
  // Resolve actual, already-interpolated meshes, including rapid carousel reversals.
  // Move rear tapes back only as far as needed; never disable their depth testing.
  function separate(poses,half){
    const placed=[];
    for(const p of [...poses].sort((a,b)=>a.rank-b.rank)){
      const current=box(p,half);
      for(let step=0;step<240&&placed.some(other=>intersects(current,other));step++)p.z-=.04;
      placed.push(current);
    }
    return poses;
  }
  window.radioArchiveMotion={progress,pose,separate,box,intersects};
})();
