'use client';

import { useEffect, useRef, useState } from 'react';
import HostedProjects from '@/components/HostedProjects';
import { createHomelabScene, labCenters, labDetails, type LabView, type Material, type Vec3 } from '@/lib/homelab-scene';

const faceIndices = [[4,5,6,7], [1,2,6,5], [3,7,6,2]];
const corners = [[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]];
const shades: Record<Material, [string,string,string]> = {
  floor: ['#252525','#141414','#191919'], wall: ['#313131','#111111','#171717'],
  metal: ['#323232','#0a0a0a','#161616'], screen: ['#737373','#454545','#555555'],
  leaf: ['#666666','#242424','#393939'], wood: ['#474747','#1c1c1c','#292929'],
};

export default function HomelabMap() {
  const [view, setView] = useState<LabView>('network');
  const [paused, setPaused] = useState(false);
  const [ascii, setAscii] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engine = useRef<{select:(v:LabView)=>void;pause:(v:boolean)=>void;rotate:(v:number)=>void;style:(v:boolean)=>void}|null>(null);
  const details = labDetails[view];

  useEffect(() => {
    const canvas=canvasRef.current;
    if(!canvas) return;
    const ctx=canvas.getContext('2d');
    if(!ctx) return;
    const scene=createHomelabScene();
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced=media.matches, stopped=reduced, visible=true, dirty=true;
    setPaused(stopped);
    let selected:LabView='network';
    let width=1100,height=610,raf=0,last=0,time=0;
    let yaw=.48,targetYaw=.48,zoom=1,centerX=0,centerZ=0,focusY=0,asciiMode=false;
    const sample=document.createElement('canvas');
    const sampleCtx=sample.getContext('2d',{willReadFrequently:true});
    let dragX:number|null=null,dragStart=0,moved=false;
    const patterns: Partial<Record<Material,CanvasPattern>>={};
    for(const material of Object.keys(shades) as Material[]) {
      const tile=document.createElement('canvas');tile.width=16;tile.height=16;
      const t=tile.getContext('2d');
      if(t) {
        t.font='9px monospace';t.fillStyle=material==='screen'?'#c5c5c5':'#777';
        t.fillText(material==='screen'?'>':material==='leaf'?'+':material==='wood'?':':'.',2,9);
        const pattern=ctx.createPattern(tile,'repeat');if(pattern)patterns[material]=pattern;
      }
    }
    const select=(next:LabView)=>{selected=next;setView(next);dirty=true;};
    engine.current={select,style(value){asciiMode=value;dirty=true;},pause(value){stopped=value;dirty=true;},rotate(value){targetYaw=Math.max(.08,Math.min(1.05,targetYaw+value));dirty=true;}};
    const resize=()=>{
      const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;
      const dpr=Math.min(window.devicePixelRatio||1,2);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);dirty=true;
    };
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);
    const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=0;});intersection.observe(canvas);
    const preference=()=>{reduced=media.matches;stopped=reduced;setPaused(stopped);dirty=true;};
    media.addEventListener('change',preference);
    const down=(e:PointerEvent)=>{dragX=e.clientX;dragStart=e.clientX;moved=false;canvas.setPointerCapture(e.pointerId);};
    const move=(e:PointerEvent)=>{if(dragX===null)return;targetYaw=Math.max(.08,Math.min(1.05,targetYaw+(e.clientX-dragX)*.004));dragX=e.clientX;moved=moved||Math.abs(e.clientX-dragStart)>5;dirty=true;};
    const up=()=>{dragX=null;};
    canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
    const project=(p:Vec3):[number,number,number]=>{
      const x=p[0]-centerX,z=p[2]-centerZ;
      const rx=x*Math.cos(yaw)-z*Math.sin(yaw),depth=x*Math.sin(yaw)+z*Math.cos(yaw);
      const scale=Math.min(width/13.9,height/7.2)*zoom;
      return [width/2+rx*scale,(height*.58-focusY*height*.06)+(depth*.46-(p[1]-focusY)*.89)*scale,depth*.89+p[1]*.46];
    };
    const click=(e:MouseEvent)=>{
      if(moved)return;
      const rect=canvas.getBoundingClientRect();const x=e.clientX-rect.left,y=e.clientY-rect.top;
      for(const city of ['austin','san-antonio'] as const){const p=project(labCenters[city]);if(Math.hypot(x-p[0],y-p[1])<Math.min(width*.22,150)) {select(city);return;}}
    };
    canvas.addEventListener('click',click);
    const render=(now:number)=>{
      raf=requestAnimationFrame(render);
      if(!visible||document.hidden){last=0;return;}
      if(now-last<1000/30)return;
      const dt=last?Math.min((now-last)/1000,.08):.033;last=now;
      const target=selected==='network'?[0,0,0]:labCenters[selected];
      const targetZoom=selected==='network'?1:(width<600?2.05:1.55);
      const targetFocus=selected==='network'?0:1.3;
      const damping=reduced||stopped?1:1-Math.exp(-dt*5);
      const unsettled=Math.abs(centerX-target[0])+Math.abs(centerZ-target[2])+Math.abs(zoom-targetZoom)+Math.abs(yaw-targetYaw)+Math.abs(focusY-targetFocus)>.002;
      if(stopped&&!dirty&&!unsettled)return;
      focusY+=(targetFocus-focusY)*damping;centerX+=(target[0]-centerX)*damping;centerZ+=(target[2]-centerZ)*damping;zoom+=(targetZoom-zoom)*damping;yaw+=(targetYaw-yaw)*damping;
      if(!stopped)time+=dt;
      ctx.clearRect(0,0,width,height);
      ctx.fillStyle='#000';ctx.fillRect(0,0,width,height);
      // Faint world lattice, with discrete character-sized points.
      ctx.fillStyle='#242424';
      for(let x=-9;x<=9;x++)for(let z=-5;z<=5;z++){const p=project([x,-.87,z]);if(p[0]>0&&p[0]<width&&p[1]>0&&p[1]<height)ctx.fillRect(Math.round(p[0]),Math.round(p[1]),1.5,1.5);}
      const route:Vec3[]=[[-2.1,-.1,1.1],[-1.3,-.1,1.1],[-1.3,-.1,-.1],[1.3,-.1,-.1],[1.3,-.1,-1.1],[2.1,-.1,-1.1]];
      const projected=route.map(project);
      if(selected==='network'){
      ctx.beginPath();projected.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.strokeStyle='#777';ctx.lineWidth=1;ctx.setLineDash([3,5]);ctx.stroke();ctx.setLineDash([]);
      for(let pulse=0;pulse<3;pulse++){
        const pos=((time*.34+pulse/3)%1)*(route.length-1),segment=Math.floor(pos),fraction=pos-segment;
        const a=projected[segment],b=projected[segment+1];
        const x=a[0]+(b[0]-a[0])*fraction,y=a[1]+(b[1]-a[1])*fraction;
        ctx.fillStyle='#eee';ctx.fillRect(Math.round(x)-2,Math.round(y)-2,4,4);
      }
      }
      const visibleScene=selected==='network'?scene:scene.filter(voxel=>selected==='austin'?voxel.center[0]>0:voxel.center[0]<0);
      const faces=visibleScene.flatMap(voxel=>{
        const vertices=corners.map(c=>project(voxel.center.map((v,i)=>v+c[i]*voxel.size[i]/2) as Vec3));
        return faceIndices.map((indices,side)=>({points:indices.map(i=>vertices[i]),side,material:voxel.material,depth:indices.reduce((sum,i)=>sum+vertices[i][2],0)/4}));
      }).sort((a,b)=>a.depth-b.depth);
      for(const face of faces){
        ctx.beginPath();face.points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
        ctx.fillStyle=shades[face.material][face.side];ctx.fill();
        const texture=patterns[face.material];if(texture){ctx.fillStyle=texture;ctx.fill();}
        ctx.strokeStyle=face.material==='screen'?'#c5c5c5':face.material==='leaf'?'#777':'#686868';ctx.lineWidth=.65;ctx.stroke();
      }
      if(asciiMode&&sampleCtx){
        const cols=Math.max(76,Math.min(180,Math.floor(width/6.5))),rows=Math.floor(height/(width/cols*1.5));
        sample.width=cols;sample.height=rows;
        sampleCtx.drawImage(canvas,0,0,cols,rows);
        const pixels=sampleCtx.getImageData(0,0,cols,rows).data;
        ctx.fillStyle='#000';ctx.fillRect(0,0,width,height);
        const cell=width/cols,ramp=' .,:;=+*#%@';
        ctx.font=`${cell*1.65}px monospace`;ctx.textAlign='left';
        for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
          const light=pixels[(y*cols+x)*4];if(light<8)continue;
          const index=Math.min(ramp.length-1,Math.max(1,Math.floor(light/105*(ramp.length-1))));
          ctx.fillStyle=light>65?'#ededed':light>30?'#a0a0a0':'#656565';
          ctx.fillText(ramp[index],x*cell,(y+1)*cell*1.5);
        }
      }
      if(asciiMode&&selected==='network'){
        ctx.font='12px monospace';ctx.textAlign='center';ctx.fillStyle='#a6a6a6';
        for(let segment=0;segment<projected.length-1;segment++){
          const a=projected[segment],b=projected[segment+1],steps=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/9));
          for(let step=0;step<steps;step++)ctx.fillText('.',a[0]+(b[0]-a[0])*step/steps,a[1]+(b[1]-a[1])*step/steps);
        }
        for(let pulse=0;pulse<3;pulse++){
          const pos=((time*.34+pulse/3)%1)*(route.length-1),segment=Math.floor(pos),fraction=pos-segment;
          const a=projected[segment],b=projected[segment+1];ctx.fillStyle='#fff';ctx.fillText('#',a[0]+(b[0]-a[0])*fraction,a[1]+(b[1]-a[1])*fraction);
        }
      }
      ctx.textAlign='center';ctx.font=`${width<600?10:12}px monospace`;
      for(const city of ['san-antonio','austin'] as const){
        if(selected!=='network')continue;
        const center=labCenters[city];const p=project([center[0],-.7,center[2]+2]);
        ctx.fillStyle='#ededed';ctx.fillText(city==='austin'?'AUSTIN':'SAN ANTONIO',p[0],p[1]+10);
        ctx.font=`${width<600?9:10}px monospace`;ctx.fillStyle='#858585';ctx.fillText(city==='austin'?'Project ATLAS':'Project FADE',p[0],p[1]+29);
        ctx.font=`${width<600?10:12}px monospace`;
      }
      dirty=false;
    };
    resize();raf=requestAnimationFrame(render);
    return()=>{cancelAnimationFrame(raf);resizeObserver.disconnect();intersection.disconnect();media.removeEventListener('change',preference);canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',up);canvas.removeEventListener('click',click);engine.current=null;};
  },[]);

  return (
    <section id="homelab" className="homelab-section" aria-labelledby="homelab-title">
      <div className="section-heading"><h2 id="homelab-title">A world of my own.</h2><span className="lab-region">San Antonio ↔ Austin, TX</span></div>
      <div className="lab-toolbar">
        <div role="group" aria-label="Map view" className="lab-views">
          {([['network','Both cities'],['san-antonio','San Antonio'],['austin','Austin']] as const).map(([key,label])=><button key={key} aria-pressed={view===key} onClick={()=>engine.current?.select(key)}>{label}</button>)}
        </div>
        <div className="lab-camera"><button aria-pressed={ascii} aria-label="ASCII rendering" onClick={()=>{engine.current?.style(!ascii);setAscii(!ascii);}}>{ascii?'ASCII':'Voxel'}</button><button aria-label="Rotate map left" onClick={()=>engine.current?.rotate(-.2)}>↶</button><button aria-label="Rotate map right" onClick={()=>engine.current?.rotate(.2)}>↷</button><button onClick={()=>{engine.current?.pause(!paused);setPaused(!paused);}} aria-label={paused?'Play map animation':'Pause map animation'}>{paused?'▷ Play':'Ⅱ Pause'}</button></div>
      </div>
      <canvas ref={canvasRef} className="homelab-canvas" data-rendering={ascii ? 'ascii' : 'voxel'} role="img" aria-label="Interactive monochrome isometric map of two homelabs: a house-shaped server room in San Antonio and a desk, monitors, plants and rack in Austin. Use the view and rotation buttons to explore." />
      <div className="lab-caption"><span>Drag to orbit. Select a city to explore.</span><span>Schematic / connection animation is illustrative</span></div>
      <div className="lab-detail" aria-live="polite">
        <div><p className="lab-subtitle">{details.subtitle}</p><h3>{details.title}</h3></div>
        <div><p>{details.description}</p><ul>{details.services.map(service=><li key={service}>{service}</li>)}</ul></div>
      </div>
      <HostedProjects view={view} />
    </section>
  );
}
