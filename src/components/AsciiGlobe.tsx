'use client';

import { useEffect, useRef, useState } from 'react';
import landMask from '@/lib/earth-land.json';
import { globeCities, projectLocation, surfaceLocation, connectionPoints, type GlobeCity } from '@/lib/globe';

export function AsciiGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engine = useRef<{select:(city:GlobeCity|null)=>void;pause:(value:boolean)=>void;rotate:(amount:number)=>void}|null>(null);
  const [selected,setSelected] = useState<GlobeCity|null>(null);
  const [paused,setPaused] = useState(false);
  const city = globeCities.find(item=>item.id===selected);

  useEffect(()=>{
    const canvas=canvasRef.current,ctx=canvas?.getContext('2d');
    if(!canvas||!ctx)return;
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced=media.matches,stopped=reduced,visible=true,dirty=true;
    setPaused(stopped);
    const hub=globeCities.find(city=>city.id==='austin')!;
    const routes=globeCities.filter(city=>city.id!==hub.id).map(city=>({city,points:connectionPoints(hub,city)}));
    let focus:GlobeCity|null=null;
    let longitude=-105,latitude=20,targetLongitude=-105,targetLatitude=20;
    let width=600,height=470,frame=0,last=0,time=0,hold=0,dragX:number|null=null,dragY=0;
    const select=(id:GlobeCity|null)=>{
      const target=globeCities.find(item=>item.id===id);
      const next=target?.longitude??-105;
      targetLongitude=longitude+((next-longitude+540)%360)-180;
      targetLatitude=target?.latitude??20;hold=4;dirty=true;focus=id;setSelected(id);
    };
    engine.current={select,pause(value){stopped=value;dirty=true;},rotate(amount){targetLongitude+=amount;hold=4;dirty=true;}};
    const resize=()=>{
      const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;
      const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);dirty=true;
    };
    const observer=new ResizeObserver(resize);observer.observe(canvas);
    const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=0;});intersection.observe(canvas);
    const preference=()=>{reduced=media.matches;stopped=reduced;setPaused(stopped);dirty=true;};media.addEventListener('change',preference);
    const down=(event:PointerEvent)=>{dragX=event.clientX;dragY=event.clientY;canvas.setPointerCapture(event.pointerId);hold=4;};
    const move=(event:PointerEvent)=>{
      if(dragX===null)return;
      targetLongitude-=(event.clientX-dragX)*.35;
      targetLatitude=Math.max(-65,Math.min(65,targetLatitude+(event.clientY-dragY)*.25));
      dragX=event.clientX;dragY=event.clientY;hold=4;dirty=true;
    };
    const up=()=>{dragX=null;};
    canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
    const draw=(now:number)=>{
      frame=requestAnimationFrame(draw);
      if(document.hidden||!visible){last=0;return;}
      if(now-last<1000/24)return;
      const dt=last?Math.min((now-last)/1000,.08):0;last=now;
      const settling=Math.abs(targetLongitude-longitude)+Math.abs(targetLatitude-latitude)>.005;
      if(stopped&&!dirty&&!settling)return;
      if(!stopped){time+=dt;hold=Math.max(0,hold-dt);if(hold===0&&dragX===null)targetLongitude+=dt*8;}
      const ease=reduced||stopped?1:1-Math.exp(-dt*5);
      longitude+=(targetLongitude-longitude)*ease;latitude+=(targetLatitude-latitude)*ease;
      // Keep angles bounded after many revolutions, without a discontinuity.
      if(longitude>180){longitude-=360;targetLongitude-=360;}if(longitude< -180){longitude+=360;targetLongitude+=360;}
      const radius=Math.min(width*.365,height*.445),cx=width/2,cy=height*.51;
      const cell=width<450?4.5:6.2,line=cell*1.55;
      ctx.clearRect(0,0,width,height);ctx.font=`${cell*1.65}px 'Courier New',monospace`;ctx.textAlign='center';
      for(let row=-Math.ceil(radius/line);row<=Math.ceil(radius/line);row++){
        for(let col=-Math.ceil(radius/cell);col<=Math.ceil(radius/cell);col++){
          const x=col*cell/radius,y=-row*line/radius;if(x*x+y*y>1)continue;
          const point=surfaceLocation(x,y,latitude,longitude);
          const gx=Math.min(359,Math.max(0,Math.floor(point.longitude+180))),gy=Math.min(179,Math.max(0,Math.floor(90-point.latitude)));
          const land=landMask[gy][gx]==='1';
          if(land){
            const shade=Math.max(0,Math.min(1,.3+point.depth*.65-x*.18));
            const ramp=':;=+*#%@';ctx.fillStyle=`rgb(${Math.round(90+shade*135)},${Math.round(90+shade*135)},${Math.round(90+shade*135)})`;
            ctx.fillText(ramp[Math.floor(shade*(ramp.length-1))],cx+col*cell,cy+row*line);
          }else{
            const grid=Math.abs(point.latitude%30)<1.3||Math.abs(point.longitude%30)<1.3;
            if(grid||(row+col)%3===0){ctx.fillStyle=grid?'#414141':'#222222';ctx.fillText(grid?'+':'.',cx+col*cell,cy+row*line);}
          }
        }
      }
      ctx.beginPath();ctx.ellipse(cx,cy,radius+5,radius+5,0,0,Math.PI*2);ctx.strokeStyle='#1c1c1c';ctx.lineWidth=1;ctx.stroke();
      for(const route of routes){
        ctx.beginPath();ctx.strokeStyle=route.city.planned?'#eed074':'#73e2a7';ctx.globalAlpha=focus===route.city.id?1:.65;ctx.lineWidth=1;ctx.setLineDash(route.city.planned?[2,3]:[]);
        let pen=false;
        for(const point of route.points){
          const p=projectLocation(point.latitude,point.longitude,latitude,longitude);
          if(p.depth<.025){pen=false;continue;}
          const x=cx+p.x*radius*point.lift,y=cy-p.y*radius*point.lift;
          if(pen)ctx.lineTo(x,y);else ctx.moveTo(x,y);pen=true;
        }
        ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
      }
      for(const marker of globeCities){
        const p=projectLocation(marker.latitude,marker.longitude,latitude,longitude);if(p.depth<.08)continue;
        const x=cx+p.x*radius,y=cy-p.y*radius;
        const color=marker.planned?'#eed074':'#73e2a7';
        ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=1;
        if(!marker.planned){
          const phase=(time*.5+(marker.id==='austin'?.35:0))%1;
          if(!stopped){ctx.globalAlpha=(1-phase)*.55;ctx.beginPath();ctx.arc(x,y,5+phase*13,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;}
          ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fill();
        }else{ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fill();}
        // Label existing Texas sites and the focused destination; other planned dots
        // remain uncluttered and can be selected from the city controls.
        if(marker.planned&&focus!==marker.id)continue;
        const sf=marker.planned,label=sf?`${marker.name} / planned`:`${marker.name} / ${marker.count}`;
        const font=width<450?9:10;ctx.font=`${font}px monospace`;ctx.textAlign='left';
        const textWidth=ctx.measureText(label).width;
        const lx=Math.max(6,Math.min(width-textWidth-6,x+(sf?-textWidth-35:37)));
        const ly=y+(sf?-39:marker.id==='austin'?-26:36);
        ctx.strokeStyle=marker.planned?'#ae9756':'#4b916d';ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(sf?lx+textWidth+7:lx-8,ly-4);ctx.stroke();ctx.globalAlpha=1;
        ctx.fillStyle='#000';ctx.fillRect(lx-4,ly-font-3,textWidth+8,font+8);
        ctx.fillStyle=color;ctx.fillText(label,lx,ly);
      }
      dirty=false;
    };
    resize();frame=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();media.removeEventListener('change',preference);canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',up);engine.current=null;};
  },[]);

  return (
    <div className="globe">
      <div className="globe-heading"><span>3 labs / 7 planned cities</span></div>
      <canvas ref={canvasRef} className="globe-canvas" role="img" aria-label="Rotating ASCII Earth. Two existing homelabs in San Antonio and one in Austin have green markers. Yellow planned markers in San Francisco, NYC, Seattle, Bombay, New Delhi, Zurich and Valencia connect to Austin by dashed arcs. City locations are approximate, not home addresses." />
      <div className="globe-cities" role="group" aria-label="Focus globe on a city">
        {globeCities.map(item=><button key={item.id} aria-label={`${item.name} ${item.planned ? 'planned' : `×${item.count}`}`} aria-pressed={selected===item.id} onClick={()=>engine.current?.select(item.id)}><span className={item.planned?'globe-dot planned':'globe-dot'} aria-hidden="true" />{item.name}<span className="globe-count">{item.planned?'planned':`×${item.count}`}</span></button>)}
      </div>
      <div className="globe-controls"><span>Drag to explore</span><div><button aria-label="Rotate globe west" onClick={()=>engine.current?.rotate(-25)}>↶</button><button aria-label="Rotate globe east" onClick={()=>engine.current?.rotate(25)}>↷</button><button onClick={()=>{engine.current?.select(null);}}>Reset</button><button aria-label={paused?'Play globe animation':'Pause globe animation'} onClick={()=>{engine.current?.pause(!paused);setPaused(!paused);}}>{paused?'▷ Play':'Ⅱ Pause'}</button></div></div>
      <p className="globe-story" aria-live="polite">{city?city.planned?`${city.name} is on the map. A future part of the network, not deployed yet.`:`${city.count} ${city.count===1?'homelab':'homelabs'} in ${city.name}. Part of a network I’m building one place at a time.`:'One network, wherever my friends call home. Starting with three labs in Texas.'}</p>
      <p className="globe-legend"><span><i className="globe-dot" />Existing labs</span><span><i className="globe-dot planned" />Planned</span><span>Dashed links are planned</span></p>
    </div>
  );
}
