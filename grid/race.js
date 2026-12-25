// Shared boat artwork, rasterised once rather than traced on every frame.
function paintVessel(c,x,y,size,kind,mirror=false) {
  c.save();
  c.translate(x,y);
  c.scale(mirror?-size:size,size);
  const shape=(ink,d)=>{c.fillStyle=ink;c.fill(new Path2D(d))};
  const line=(ink,n,d)=>{c.strokeStyle=ink;c.lineWidth=n;c.stroke(new Path2D(d))};
  const ivory='#fffae9', navy='#15334d', glass='#235773', teak='#c77c46';
  const span=kind==='sail'?120:kind==='launch'?160:219;
  c.fillStyle='#06354952';c.beginPath();c.ellipse(0,5,span,8,0,0,Math.PI*2);c.fill();
  for(let i=0;i<5;i++){
    const length=span*(1.9-i*.24);
    c.fillStyle=i%2?'#f4fcdd7a':'#0a526754';
    c.fillRect(-length/2+12*Math.sin(i*8),10+i*5,length,2.4);
  }
  if(kind==='sail'){
    line(navy,3,'M-12 -20V-264');
    line('#f8ebd3',1.8,'M-110 -28L-12 -254L109 -37');
    shape(ivory,'M-18 -245 Q-44 -148 -110 -58L-18 -61Z');
    shape('#f0b970','M-18 -104L-89 -95L-97 -81L-18 -87Z');
    shape('#fff6de','M-5 -237 Q65 -121 103 -53L-5 -62Z');
    shape('#b0d7d9','M-5 -237L12 -63L-5 -62Z');
    shape('#f04c44','M-11 -265l36 7 -36 6Z');
    shape(ivory,'M-113 -33L121 -40L94 -10L-90 0Z');
    shape(navy,'M-108 -25L114 -32L94 -10L-90 0Z');
    shape('#dbf2ed','M-58 -34L-36 -50H21L44 -35Z');
    line(glass,7,'M-34 -42h49');
  } else if(kind==='launch'){
    shape(teak,'M-153 -38Q-30 -32 164 -66L108 -8L-131 -1Z');
    shape(navy,'M-144 -25Q-24 -18 148 -53L108 -8L-131 -1Z');
    shape(glass,'M-32 -41L-47 -78H6L52 -47Z');
    line(ivory,5,'M-45 -43L-53 -81H6L55 -47M-152 -39Q-31 -32 164 -66');
    line('#f3c280',4,'M-65 -18L94 -32');
    line(navy,3,'M-126 -39L-133 -92');
    shape('#d83842','M-133 -93l-36 8 38 8Z');
  } else {
    line(navy,4,'M-34 -106L-52 -210M-72 -174H-9M-14 -126L8 -179');
    line(ivory,8,'M-65 -170H-21');
    shape('#f3edda','M-118 -119L-71 -140L26 -136L88 -91Z');
    shape(glass,'M-72 -130L24 -129L53 -108H-93Z');
    shape(ivory,'M-163 -99L-93 -112L51 -109L128 -65L-151 -50Z');
    shape(glass,'M-140 -93L47 -99L102 -72L-149 -70Z');
    line('#81b4c3',2,'M-12 -94L-39 -73M2 -94L-23 -73');
    line(ivory,4,'M-90 -99L-95 -68M-55 -100L-58 -67M28 -101L35 -68');
    shape('#e6e5d7','M-187 -64L193 -76L125 -46L-189 -39Z');
    line('#fffef6',5,'M-181 -68L197 -77');
    line('#406979',2,'M111 -69L111 -90L215 -98L207 -76M150 -92V-68M182 -94V-73');
    shape(ivory,'M-216 -46Q24 -39 225 -81L182 -16Q179 -10 158 -9L-182 -1Z');
    shape(navy,'M-209 -34Q15 -30 216 -69L180 -13L-182 -1Z');
    shape('#28516a','M-201 -27Q-42 -24 198 -53L155 -37Z');
    line('#f2b86e',3,'M-182 -7L174 -18');
    line('#c1e6e2',6,'M20 -28L115 -38');
    for(let i=-159;i<0;i+=24){c.fillStyle='#e7e7d4';c.beginPath();c.arc(i,-19-i*.024,3.8,0,7);c.fill()}
    line(navy,2,'M-181 -48L-189 -116');
    shape('#e74645','M-189 -116l-37 5 1 11 37 -5Z');
    shape(ivory,'M-188 -105l-37 5 1 11 37 -5Z');
  }
  c.restore();
}

// Distant buildings and nearer boats travel at different speeds.
function monacoHarbour(canvas) {
  const ctx=canvas.getContext('2d',{alpha:false});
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
    function wash(y,h,...colors){
      const g=c.createLinearGradient(0,y,0,y+h);
      colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
      rect(g,0,y,2400,h);
    }
    function tree(x,y,s){
      oval('#216563',x,y-16*s,14*s,23*s);
      oval('#459477',x-4*s,y-23*s,10*s,15*s);
      oval('#24655c',x+14*s,y-17*s,6*s,30*s);
    }
    function hotel(x,y,b,bottom,style,wall) {
      const side=b*.19, front=b-side;
      rect(wall,x,y,b,bottom-y);
      rect('#6b43563d',x+front,y,side,bottom-y);
      if(style===0)path('#c76b52',x-3,y,x+12,y-17,x+b-13,y-17,x+b+2,y);
      else rect(wall,x+9,y-10,b*.55,10);
      rect('#fff3cd',x-2,y,b+4,4);
      const n=Math.max(2,Math.round(front/17));
      const bay=front/n;
      for(let v=y+10;v<bottom-12;v+=22){
        for(let i=0;i<n;i++){
          const left=x+bay*(i+.22);
          rect(style===1?'#356077':'#405667',left,v,bay*.54,13);
          rect('#729198',left+1,v+2,2,10);
          if(style===0)rect('#fff4cd',left-2,v+13,bay*.54+4,2);
        }
        rect('#6b575681',x+front+side*.3,v,side*.37,13);
        if(style!==0){
          rect('#263f5745',x,v+12,front,7);
          rect('#fff2d6',x-3,v+12,front+4,4);
          if(style===2&&v===y+10)rect('#e77659',x-2,v-3,front+3,6);
        }
      }
    }
    if(!port) {
      wash(0,520,'#52b9e8','#bbe5eb','#fff1d3');
      for(const [x,y,a] of [[230,86,1],[831,127,.77],[1332,67,1.3],[2110,138,.92]]){
        c.save();c.translate(x,y);c.scale(a,a);
        c.fillStyle='#ffffffa3';
        c.fill(new Path2D('M-174 0Q-140 -14 -96 -12Q-60 -55 -8 -33Q39 -63 82 -18Q122 -21 183 0Z'));
        c.restore();
      }
      path('#98c5d0',0,238,240,143,318,175,472,101,730,254,915,160,1190,277,1490,167,1580,191,1760,99,1880,153,2020,115,2400,238,2400,540,0,540);
      path('#679aaa',0,313,260,184,396,239,538,181,855,332,1070,275,1320,336,1633,178,1760,216,1980,163,2195,278,2400,313,2400,540,0,540);
      path('#4c8285',0,369,268,242,410,262,730,352,1180,404,1530,288,1760,261,2180,364,2400,369,2400,550,0,550);
      const walls=['#ffe2b7','#efaa8a','#f7c895','#f9eacf','#f5c5a6'];
      for(let row=0;row<3;row++){
        for(let x=0;x<2400;){
          const b=48+Math.floor(rand()*54)+row*14;
          const ridge=Math.cos((x-324)*Math.PI/668);
          const base=365+row*68-ridge*48*(1-row*.44);
          const top=base-34-rand()*93;
          hotel(x,top,b,532,Math.floor(rand()*3),walls[Math.floor(rand()*walls.length)]);
          if(row===2)tree(x,500,.7+rand()*.9);
          x+=b;
        }
        wash(90,434,'#fff6dc00',row===2?'#fce8d31f':'#e0f0ee66');
      }
      // Waterfront casino, arched galleries and cypress gardens.
      {
        const x=640;
        oval('#365772',x,349,64,62);
        rect('#f6d69d',x-146,342,292,183);
        hotel(x-140,363,280,519,1,'#ffe3bd');
        for(const side of [-1,1]){
          const tx=x+side*123;
          rect('#ffe4af',tx-30,302,60,220);
          path('#294660',tx-35,302,tx-24,272,tx,238,tx+24,272,tx+35,302);
          path('#50778b',tx-26,293,tx,238,tx-6,293);
          rect('#ffcf7e',tx-2,221,4,24);
          oval('#ffdc83',tx,220,4,4);
          oval('#bd8155',tx,330,16,16);
          oval('#fff1c6',tx,330,12,12);
          rect('#9e684c',tx,321,2,10);rect('#9e684c',tx,330,7,2);
          for(let y=362;y<490;y+=34){
            rect('#754c48',tx-34,y,68,4);
            for(let k=-1;k<=1;k++)rect('#3d6471',tx+k*16-4,y+11,8,17);
          }
          tree(tx+side*46,511,2.1);
        }
        path('#fff1cf',x-85,364,x,324,x+85,364);
        rect('#ffe0b4',x-71,362,142,107);
        for(let k=-3;k<=3;k++){
          oval('#294f65',x+k*20,393,7,12);rect('#294f65',x+k*20-7,393,14,39);
        }
        for(let j=-5;j<=5;j++)tree(x+j*34,485,1+rand());
      }
      // Stepped hotel with roof gardens at the eastern end of the bay.
      for(let j=0;j<4;j++){
        const left=1650+86*j,top=396-51*j;
        hotel(left,top,118,500,1,['#fff0ce','#ffc99c'][j%2]);
        for(let i=0;i<4;i++)tree(left+14+i*18,top, .42+rand()*.22);
      }
      rect('#eeb481',0,496,2400,36);
      for(let x=0;x<2400;x+=40){
        oval('#2b5864',x+20,519,14,14);rect('#2b5864',x+6,519,28,14);
        if(rand()>.74)tree(x,502,.9);
      }
      rect('#ffedc5',0,495,2400,5);
      rect('#244d62',0,530,2400,7);
      wash(537,163,'#68cdbc','#2eabb0','#0d7497','#105979');
      for(let i=0;i<82;i++){
        const x=rand()*2400;
        for(let j=0;j<8;j++){
          rect(i%2?'#ffe0a84a':'#0949693d',x+rand()*22,538+j*6,10+rand()*28,2+rand()*3);
        }
      }
      for(let i=0;i<430;i++){
        const x=rand()*2400,y=544+rand()*145,len=8+rand()*77;
        path(i%3?'#d3fff645':'#12527347',x,y,x+len,y-1,x+len*.48,y+2,x+7,y+2);
      }
      return layer;
    }
    paintVessel(c,190,615,.64,'sail');
    paintVessel(c,630,649,1.14,'yacht');
    paintVessel(c,1052,621,.68,'launch',true);
    paintVessel(c,1430,651,.98,'sail',true);
    paintVessel(c,1750,598,.57,'yacht',true);
    paintVessel(c,2190,653,1.07,'launch');

    for(const x of [288,1215,1918]){
      const y=x===1215?235:320;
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
    const ratio=Math.min(1.5,devicePixelRatio,Math.sqrt(2200000/(w*h)));
    canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);
    if(!back){back=paint(false);quay=paint(true)}
  }
  resize();
  // Paint a long, seamless stretch of the circuit once. Only the road and
  // finish stripe move at full camera speed; the near kerb sweeps by faster.
  function trackLayer(near) {
    const strip=document.createElement('canvas');
    strip.width=3600; strip.height=near?60:444;
    const c=strip.getContext('2d');
    const box=(color,...args)=>{c.fillStyle=color;c.fillRect(...args)};
    if(near){
      for(let x=0;x<3600;x+=900){
        c.save();c.transform(1,0,-.8,1,x+80,0);
        box('#dfaaa088',0,0,410,39);
        box('#67354175',410,0,9,39);
        box('#c9958877',525,0,92,39);
        c.restore();
      }
      return strip;
    }
    // Long, feathered streaks travel with the road instead of flickering
    // randomly between frames.
    for(let i=0;i<270;i++){
      const x=rand()*3420,y=104+rand()*336;
      const length=36+rand()*142;
      const fade=c.createLinearGradient(x,0,x+length,0);
      fade.addColorStop(0,'transparent');
      fade.addColorStop(.4,i%3?'#1d233354':'#a9b5c134');
      fade.addColorStop(1,'transparent');
      box(fade,x,y,length,1+rand()*3);
    }
    for(let x=0;x<3600;x+=1200){
      box('#d7dcde70',x+70,267,400,6);
      box('#d7dcde64',x+210,364,270,5);
      box('#d7dcde64',x+210,364,6,46);
      box('#d7dcde64',x+210,405,270,5);
      box('#d7dcde55',x+773,146,224,4);
      box('#d7dcde55',x+773,146,5,39);
      box('#d7dcde55',x+773,181,224,4);
      box('#1b273d',x+24,8,7,60);
      c.fillStyle='#cedbe6b8';c.font='italic 900 46px Arial';
      c.fillText('MONACO',x+96,54);
      c.fillStyle='#ffa488a8';c.fillText('GP',x+336,54);
      for(let j=0;j<3;j++){
        c.save();c.translate(x+966+j*49,34);
        c.beginPath();c.moveTo(0,-18);c.lineTo(26,0);c.lineTo(0,18);
        c.lineWidth=9;c.strokeStyle='#e2dace80';c.stroke();c.restore();
      }
    }
    for(const x of [560,2510]){
      c.save();c.transform(1,0,.54,1,x,0);
      const shade=c.createLinearGradient(0,0,256,0);
      shade.addColorStop(0,'transparent');shade.addColorStop(.22,'#111a2b3a');
      shade.addColorStop(.82,'#111a2b3a');shade.addColorStop(1,'transparent');
      box(shade,0,0,256,444);c.restore();
    }
    return strip;
  }
  const road=trackLayer(false), kerb=trackLayer(true);
  return (distance,finish)=>{
    if(!canvas.clientWidth||!canvas.clientHeight)return;
    if(w!==canvas.clientWidth||h!==canvas.clientHeight)resize();
    const scale=h/1200;
    function strip(layer,speed){
      const size=2400*scale;
      for(let x=-(distance*speed)%size;x<w;x+=size)ctx.drawImage(layer,x,0,size+1,700*scale);
    }
    strip(back,.038);strip(quay,.17);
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
    for(let x=-(offset*.82)%road.width;x<span;x+=road.width)
      ctx.drawImage(road,0,0,road.width,79,x,686,road.width,79);
    for(let x=-offset%road.width;x<span;x+=road.width)
      ctx.drawImage(road,0,79,road.width,365,x,765,road.width,365);
    for(let x=-(offset*1.23)%kerb.width;x<span;x+=kerb.width)
      ctx.drawImage(kerb,x,1139);
    if(finish<span+150&&finish>-150) {
      for(let i=0;i<15;i++)for(let j=0;j<4;j++)rect((i+j)%2?'white':'#10131c',finish+j*24,783+i*24,25,25);
      rect('#16202b',finish,342,17,444);rect('#16202b',finish-126,341,264,83);
      ctx.fillStyle='white';ctx.font='italic 900 54px Arial';ctx.fillText('CIEĽ',finish-60,403);
    }
    ctx.restore();
  };
}

function startGrandPrix(current, template, flowers, musicVolume, setupPin) {
  const root=template.content.firstElementChild.cloneNode(true);
  current.replaceWith(root);
  flowers(root,true);
  const get=q=>root.querySelector(q);
  const box=get('.present'),tail=get('.tail'),stage=get('.gift-stage'),sound=get('audio');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const cars=['.us','.lando','.max'].map(get);
  const rows=[...root.querySelectorAll('.line')];
  let drag=null,started=false,stopHarbour;
  window.scrollTo(0,0);
  function enableGift() {
    get('.pin-form')?.remove();
    get('.gift-lock')?.remove();
    root.classList.remove('locked','unlocking');
    box.disabled=false;
    box.focus({preventScroll:true});
  }
  if (setupPin) {
    box.disabled=true;
    root.classList.add('locked');
    setupPin(root, () => {
      const click=new Audio('grid/unlock.wav');
      click.volume=.27;
      click.play().catch(()=>{});
      if (reduced.matches) return enableGift();
      root.classList.add('unlocking');
      setTimeout(enableGift, 920);
    });
  } else {
    enableGift();
  }
  const original=tail.getAttribute('d');
  function tug(x,y,p) {
    const ex=333+x,ey=232+y;
    tail.setAttribute('d','M208 102 Q'+(290+x*.38)+' '+(109+y*.3)+' '+(ex+22)+' '+(ey-8)+' l-28 -6 -16 29 Q'+(281+x*.4)+' '+(153+y*.3)+' 208 125Z');
    box.style.setProperty('--pinch',1-p*.72);
    box.style.setProperty('--lift',-p*9+'px');
  }
  box.onpointerdown=e=>{
    if(box.disabled||started||drag||e.button!==0||!e.isPrimary)return;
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
  get('.again').onclick=()=>{stopHarbour?.();sound.pause();startGrandPrix(root,template,flowers,musicVolume)};
  function launch(){
    if(box.disabled||started)return;
    started=true;drag=null;box.disabled=true;
    root.classList.remove('pulling');root.classList.add('unwrapping');musicVolume();
    if(reduced.matches){finish();return}
    sound.volume=.38;sound.play().catch(()=>{});
    const paint=monacoHarbour(get('canvas'));
    const clamp=v=>Math.min(1,Math.max(0,v));
    const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
    let start,previous='',lastFrame=-Infinity;
    function frame(now){
      // Bound the work on high-refresh screens without changing race timing.
      if(now-lastFrame<15){requestAnimationFrame(frame);return}
      lastFrame=now;
      start??=now;
      const t=(now-start)/1000;
      const w=root.clientWidth,h=root.clientHeight;
      const progress=ease((t-.58)/1.56);
      const exit=ease((t-11.35)/1.16);
      // Slow the tracking shot at the flag. Keep the finish stripe locked to the asphalt.
      // Accelerate on each pass, then hold the finish in view.
      const travel=t=>.88*Math.max(0,t-1.6)-.60*Math.max(0,t-10.14)
        +.36*Math.max(0,t-11.78)+.29*ease((t-3.5)/2.6)+.33*ease((t-6.95)/2.5);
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
      if(t<12.5)requestAnimationFrame(frame);
      else {
        const track=get('canvas');
        track.width=track.height=1;
        finish();
      }
    }
    requestAnimationFrame(frame);
  }
  function finish(){
    root.classList.add('finished');
    stage.hidden=true;get('.prize').hidden=false;
    stopHarbour=drawVictoryHarbour(get('.port-view'),reduced);
    get('h2').focus({preventScroll:true});
    const viewer=get('.voucher-view');
    const pair=get('.voucher-pair');
    for(const card of root.querySelectorAll('.tickets .winter-card')){
      pair.append(card.cloneNode(true));
    }
    get('.tickets').onclick=()=>viewer.showModal();
    get('.voucher-close').onclick=()=>viewer.close();
    viewer.onclick=event=>{
      if(event.target===viewer) viewer.close();
    };
  }
}
