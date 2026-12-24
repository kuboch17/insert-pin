// A repeating hand-drawn panorama, painted once per viewport size.
function monacoHarbour(canvas) {
  const ctx=canvas.getContext('2d');
  let w,h,back,quay,seed=82;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function paint(port) {
    const layer=document.createElement('canvas');
    layer.width=2400; layer.height=700;
    const c=layer.getContext('2d');
    const rect=(color,...args)=>{c.fillStyle=color;c.fillRect(...args)};
    const path=(color,...points)=>{
      c.fillStyle=color; c.beginPath();
      for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);
      c.closePath();c.fill();
    };
    const oval=(color,x,y,a,b)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()};
    if(!port) {
      for(let x=0;x<2400;x+=400){
        const y=40+rand()*120;
        for(let i=0;i<8;i++) oval('#fff9ec88',x+70+i*32,y-rand()*12,50,5+rand()*9);
      }
      path('#98c3ce',0,231,300,115,360,144,480,91,790,222,1070,172,1400,270,1690,85,1800,127,2010,75,2400,231,2400,540,0,540);
      path('#557f91',0,289,290,177,390,230,490,190,810,323,1250,320,1520,260,1750,202,1820,240,2010,138,2240,265,2400,289,2400,540,0,540);
      for(let row=0;row<4;row++) {
        for(let x=0;x<2400;) {
          let width=Math.min(2400-x,27+rand()*38+row*9);
          const base=365+row*56-74*Math.sin(x*Math.PI/800)*(1-row/3);
          let y=base-50-rand()*107;
          const color=['#f8deb4','#ffeccc','#ffa978','#ffd3b8','#f2e7d4','#ffcb92'][Math.floor(rand()*6)];
          rect(color,x,y,width,base-y+35);
          rect('#99585566',x+width*.73,y,width*.27,base-y+35);
          rect('#b85841',x,y-5,width,6);
          rect('#fff4d8',x+width*.25,y-11,width*.42,6);
          for(let k=y+7;k<base+15;k+=14+row*2) {
            for(let j=x+5;j<x+width-7;j+=11+row*2)rect('#294955',j,k,6+row,9+row);
            rect('#fff1cd',x,k+9+row,width,3);
            rect('#73433677',x,k+12+row,width,2);
          }
          if(rand()>.42)oval('#226357',x+width*.5,base+8,12,24);
          x+=width;
        }
        rect('#d5e6ed33',0,130,2400,435);
      }
      rect('#1f898e',0,546,2400,154);
      for(let i=0;i<1600;i++)rect(i%3?'#ade3d768':'#fff3bbad',rand()*2400,550+rand()*150,rand()*65,2);
      return layer;
    }
    function yacht(x,y,size) {
      c.save();c.translate(x,y);c.scale(size,size);
      rect('#455963',143,-219,4,162);
      rect('#243948',122,-186,51,4);
      rect('#e82f40',147,-216,46,13);rect('white',147,-203,46,13);
      path('#fff9e6',8,-39,401,-59,362,-7,44,0);
      path('#22374a',22,-24,385,-43,362,-7,44,0);
      for(let i=0;i<3;i++){
        c.save();c.translate(49+i*29,-42-i*29);
        path('#fffbee',0,0,10,-35,217-i*40,-35,280-i*48,-6);
        path('#235065',28,-11,39,-28,214-i*40,-28,249-i*48,-13);
        for(let j=68;j<213-i*40;j+=47)rect('#fff8e7',j,-32,4,25);
        c.restore();
      }
      for(let j=63;j<344;j+=29)oval('#eec680',j,-18-j*.032,6,3);
      rect('#eaf9f0',0,2,410,3);c.restore();
    }
    yacht(0,636,.78);yacht(370,666,1.14);yacht(970,618,.57);
    yacht(1280,655,1.22);yacht(1830,604,.49);yacht(2010,675,.95);
    for(const x of [344,1220,1945]){
      const y=x===1220?235:320;
      path('#644638',x,700,x+42,y,x+51,y,x+20,700);
      for(let i=0;i<11;i++){
        c.save();c.translate(x+46,y);c.rotate((i%2===0?0:Math.PI)+(i-5)*.24);c.scale(.66+rand()*.45, i%2===0?1:-1);
        c.fillStyle=['#145047','#397352','#276348'][i%3];
        c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(90,-85,158,39);
        for(let j=9;j>=1;j--){
          const u=j/10;
          const yy=-105*u*(1-u)+39*u*u;
          c.lineTo(158*u,yy);c.lineTo(158*u-10,yy+11);
        }
        c.fill();c.restore();
      }
    }
    return layer;
  }
  function resize(){
    w=canvas.clientWidth;h=canvas.clientHeight;
    const ratio=Math.min(1.5,devicePixelRatio);
    canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);
    if(!back){back=paint(false);quay=paint(true)}
  }
  resize();
  return (distance,finish)=>{
    if(!canvas.clientWidth||!canvas.clientHeight)return;
    if(w!==canvas.clientWidth||h!==canvas.clientHeight)resize();
    const scale=h/1200;
    function strip(layer,speed){
      const size=2400*scale;
      for(let x=-(distance*speed)%size;x<w;x+=size)ctx.drawImage(layer,x,0,size+1,700*scale);
    }
    const sky=ctx.createLinearGradient(0,0,0,h*.45);
    sky.addColorStop(0,'#52b9e8');sky.addColorStop(1,'#fff6d8');
    ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    strip(back,.025);strip(quay,.115);
    ctx.save();ctx.scale(scale,scale);
    const span=w/scale, offset=distance/scale;
    const rect=(color,...args)=>{ctx.fillStyle=color;ctx.fillRect(...args)};
    rect('#3d424e',0,697,span,510);
    for(let i=0;i<3;i++)rect('#62697655',0,815+i*127,span,17);
    // Continuous paint and guardrails avoid rapid red/white alternation.
    rect('#22354a',0,686,span,79);
    rect('#bac5cc',0,686,span,7);
    rect('#42556a',0,696,span,17);
    rect('#354a60',0,717,span,15);
    rect('#a24851',0,743,span,9);
    rect('#182737',0,757,span,9);
    rect('#b4b1a9',0,766,span,8);
    rect('#a75457',0,774,span,13);
    rect('#c8c7be',0,1129,span,10);
    rect('#a64d51',0,1139,span,39);
    rect('#266f72',0,1178,span,22);
    for(let x=-offset%1500;x<span;x+=1500){
      rect('#dce5eb33',x,948,330,5);
      rect('#12293c55',x,693,7,63);
    }
    if(finish<span+150&&finish>-150) {
      for(let i=0;i<15;i++)for(let j=0;j<4;j++)rect((i+j)%2?'white':'#10131c',finish+j*24,783+i*24,25,25);
      rect('#16202b',finish,342,17,444);rect('#16202b',finish-126,341,264,83);
      ctx.fillStyle='white';ctx.font='italic 900 54px Arial';ctx.fillText('CIEĽ',finish-60,403);
    }
    ctx.restore();
  };
}

function startGrandPrix(current, template, flowers, musicVolume, celebrate) {
  const root=template.content.firstElementChild.cloneNode(true);
  current.replaceWith(root);
  flowers(root,true);
  const get=q=>root.querySelector(q);
  const box=get('.present'),tail=get('.tail'),stage=get('.gift-stage'),sound=get('audio');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const cars=['.us','.lando','.max'].map(get);
  const rows=[...root.querySelectorAll('.line')];
  let drag=null,started=false;
  box.focus({preventScroll:true});window.scrollTo(0,0);
  const original=tail.getAttribute('d');
  function tug(x,y,p) {
    const ex=333+x,ey=232+y;
    tail.setAttribute('d','M208 102 Q'+(290+x*.38)+' '+(109+y*.3)+' '+(ex+22)+' '+(ey-8)+' l-28 -6 -16 29 Q'+(281+x*.4)+' '+(153+y*.3)+' 208 125Z');
    box.style.setProperty('--pinch',1-p*.72);
    box.style.setProperty('--lift',-p*9+'px');
  }
  box.onpointerdown=e=>{
    if(started||drag||e.button!==0||!e.isPrimary)return;
    const r=box.getBoundingClientRect();
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,k:400/r.width};
    box.setPointerCapture(e.pointerId);root.classList.add('pulling');musicVolume();
  };
  box.onpointermove=e=>{
    if(e.pointerId!==drag?.id)return;
    const dx=(e.clientX-drag.x)*drag.k,dy=(e.clientY-drag.y)*drag.k;
    const p=Math.min(1,Math.hypot(dx,dy)/89);
    tug(dx,dy,p);
    if(p===1)launch();
  };
  box.onlostpointercapture=()=>{
    if(!drag)return;
    drag=null;root.classList.remove('pulling');tail.setAttribute('d',original);
    box.style.cssText='';musicVolume();
  };
  box.onclick=e=>{if(e.detail===0)launch()};
  get('.again').onclick=()=>{sound.pause();startGrandPrix(root,template,flowers,musicVolume,celebrate)};
  function launch(){
    if(started)return;
    started=true;drag=null;box.disabled=true;
    root.classList.remove('pulling');root.classList.add('unwrapping');musicVolume();
    if(reduced.matches){finish();return}
    sound.volume=.38;sound.play().catch(()=>{});
    const paint=monacoHarbour(get('canvas'));
    const clamp=v=>Math.min(1,Math.max(0,v));
    const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
    let start,previous='';
    function frame(now){
      start??=now;
      const t=(now-start)/1000;
      const w=root.clientWidth,h=root.clientHeight;
      const progress=ease((t-.58)/1.56);
      const exit=ease((t-11.35)/1.16);
      // Slow the tracking shot at the flag. Keep the finish stripe locked to the asphalt.
      const travel=t=>.78*Math.max(0,t-1.6)-.50*Math.max(0,t-10.14)+.36*Math.max(0,t-11.78);
      const distance=w*travel(t);
      const line=w*(travel(11.05)-travel(t)+.63)+Math.min(w*.37,h*.71)*.49;
      paint(distance,line*1200/h);
      const size=Math.min(w*.37,h*.71);
      const s=size*(1+.33*(1-progress));
      const x=w*(.5-.30*ease((t-1.26)/1.28)+.14*ease((t-3.1)/3.3)+.29*ease((t-6.65)/3.25)+.69*exit);
      const positions=[x,w*(1.16-.37*ease((t-1.4)/1.5)-.28*ease((t-6.6)/3.2)-.08*ease((t-10)/2)+.32*exit),
        w*(1.14-.54*ease((t-1.6)/1.5)-.48*ease((t-3.3)/3.7)+.34*exit)];
      const lane=[.935,.812,.727];
      const jump=Math.sin(progress*Math.PI);
      cars.forEach((car,i)=>{
        const width=i?size*(i===1?.79:.67):s;
        const y=h*(i?lane[i]:.595+.34*progress-.29*jump);
        car.style.width=width+'px';
        car.style.transform='translate3d('+(positions[i]-width/2)+'px,'+(y-width*242/480+Math.sin(t*12+i)*.45)+'px,0) rotate('+(i?0:-14*jump)+'deg) scale('+(i?1:.08+.92*ease((t-.58)/.58))+')';
        car.style.opacity=i||t>.58?1:0;
      });
      const nose=positions.map((center,i)=>center+size*[1,.79,.67][i]*.49);
      const order=[0,1,2].sort((a,b)=>nose[b]-nose[a]);
      if(previous!==order.join()){
        previous=order.join();
        order.forEach((i,j)=>{
          rows[i].style.transform='translateY('+j*100+'%)';
          rows[i].dataset.rank=j+1;
        });
      }
      if(t>11.05)get('.lap span').textContent='CIEĽ';
      if(t<12.5)requestAnimationFrame(frame);else finish();
    }
    requestAnimationFrame(frame);
  }
  function finish(){
    root.classList.add('finished');
    stage.hidden=true;get('.prize').hidden=false;
    get('h2').focus({preventScroll:true});
    if(!reduced.matches)celebrate(root,22);
  }
}
