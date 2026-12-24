// The harbour is painted once per size. Only the water, birds and terraces move.
function drawVictoryHarbour(canvas, reduced) {
  const view = canvas.getContext('2d', {alpha:false});
  const landscape = document.createElement('canvas');
  const paint = landscape.getContext('2d');
  let c, w, scale, sun, seed, fans, glints, raf, last = -Infinity;
  const start = performance.now();
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  const {sin,cos,PI} = Math;
  function rect(color,...coords) { c.fillStyle=color; c.fillRect(...coords); }
  function poly(color,...xy) {
    c.beginPath();
    for(let i=0;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);
    c.closePath(); c.fillStyle=color; c.fill();
  }
  function stroke(color,width,...xy) {
    c.beginPath(); c.lineCap='round'; c.lineJoin='round';
    for(let i=0;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);
    c.strokeStyle=color; c.lineWidth=width; c.stroke();
  }
  function oval(color,x,y,a,b=a) {
    c.beginPath(); c.ellipse(x,y,a,b,0,0,2*PI); c.fillStyle=color;c.fill();
  }
  function wash(y,h,...colors) {
    const grad=c.createLinearGradient(0,y,0,y+h);
    colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v));
    rect(grad,0,y,w,h);
  }
  function scenery() {
    seed=563; fans=[]; glints=[];
    // Midday Riviera: broad colour planes keep the photos in focus.
    sun=w*(w<800?.095:.19);
    wash(0,600,'#72c6ee','#ace3f5','#e3f5ef','#ffedcf');
    const r=Math.min(68,w*.067);
    const haze=c.createRadialGradient(sun,244,r,sun,244,r*3.1);
    haze.addColorStop(0,'#fff0ada8');haze.addColorStop(1,'#fff4bf00');
    rect(haze,0,0,w,555);
    oval('#fff1a7',sun,244,r);
    // Flat cloud banks echo the silhouettes of the headlands.
    for(const [x,y,size] of [[.038,292,.9],[.285,195,.57],[.748,175,.83],[.958,327,1.1]]){
      const s=size*Math.min(1,w/1240);
      c.save();c.translate(x*w,y);c.scale(s,s);
      c.fillStyle='#fffcf0b0';c.beginPath();c.moveTo(-145,0);
      c.quadraticCurveTo(-128,-12,-81,-11);
      c.bezierCurveTo(-48,-54,-9,-41,10,-22);
      c.quadraticCurveTo(51,-35,76,-9);
      c.quadraticCurveTo(130,-8,158,0);
      c.fill();c.restore();
    }
    function ridge(color, points){
      c.beginPath();c.moveTo(0,595);c.lineTo(0,points[0]);
      for(let i=1;i<points.length;i+=4){
        c.quadraticCurveTo(points[i]*w,points[i+1],points[i+2]*w,points[i+3]);
      }
      c.lineTo(w,595);c.closePath();c.fillStyle=color;c.fill();
    }
    ridge('#95c9d4',[374,.11,300,.29,410,.46,511,.64,370,.78,244,.87,274,.94,292,1,206]);
    ridge('#579bb1',[350,.12,384,.22,453,.38,565,.60,458,.77,390,.88,356,.97,325,1,292]);
    ridge('#287c82',[446,.10,395,.26,519,.42,615,.61,528,.8,465,.93,401,.98,389,1,363]);

    // Simple waterfront façades, with a pair of roof turrets.
    const unit=w/23;
    wash(362,225,'#fff4d400','#fff1d555');
    for(let i=0;i<23;i++){
      const x=i*unit, y=532+Math.sin(i*.65)*16-Math.max(0,i-12)*8;
      rect(['#fff1c8','#f0b593','#f9d99d'][i%3],x,y,unit+1,595-y);
      rect('#934f513f',x+unit*.72,y,unit*.28,595-y);
      rect('#be6754',x,y,unit+1,6);
      rect('#fff4d7',x,y+6,unit,3);
      if(i===18||i===20){
        rect('#ffedc5',x,y-40,unit,45);
        poly('#284e68',x-3,y-40,x+unit/2,y-87,x+unit+3,y-40);
      }
      for(let floor=y+16;floor<564;floor+=26){
        for(let k=0;k<3;k++){
          const left=x+unit*(.12+k*.3);
          rect('#40657a',left,floor,unit*.13,13);
          rect('#fff4cf',left-1,floor+13,unit*.13+2,2);
        }
      }
      if(i%3===0 && i!==9){
        oval('#226966',x,y+8,unit*.13,25);
        oval('#35847b',x+unit*.19,y+18,unit*.09,19);
      }
    }
    rect('#f8dfbe',0,577,w,5);
    rect('#456b78',0,582,w,10);
    wash(592,294,'#60cec0','#1ca5af','#176c8e','#113f62');
    for(let i=0;i<115;i++){
      const y=593+random()*219;
      const x=random()*w;
      rect(i%2?'#065b741e':'#f5fff329',x,y,12+random()*69,1+random()*3);
    }
    for(let i=0;i<39;i++){
      const y=597+random()*232;
      glints.push({x:sun+(random()-.5)*(y-420)*.64,y,b:8+random()*42,p:random()*7});
    }
    for(let i=0;i<35;i++)glints.push({
      x:random()*w,y:605+random()*204,b:12+random()*74,p:random()*7
    });
    // Palm leaves frame the upper corners without covering the title.
    for(const side of [-1,1]){
      c.save();c.translate(side===1?0:w,0);
      const k=Math.min(w/1650,1.08);c.scale(k*side,k);
      // Tapering fronds in two tones, kept clear of the headline.
      for(let i=0;i<6;i++){
        c.save();c.rotate(i*.303-.15);
        const length=[260,237,204,205,232,272][i];
        c.scale(length/245,1);
        c.beginPath();c.moveTo(-13,-12);
        c.quadraticCurveTo(152,-54,245,80);
        for(let n=13;n>0;n--){
          const t=n/14;
          const y=-30*t+110*t*t;
          c.lineTo(t*245,y);
          c.quadraticCurveTo(t*245-4,y+12*sin(t*PI),t*245-25,y+36*sin(t*PI));
        }
        c.lineTo(0,12);c.closePath();
        c.fillStyle=i%2?'#145e60':'#0d4351';c.fill();
        c.beginPath();c.moveTo(0,-6);c.quadraticCurveTo(138,-32,236,72);
        c.strokeStyle='#89bea457';c.lineWidth=2;c.stroke();c.restore();
      }
      c.restore();
    }
    const size=Math.min(1,w/850+.2);
    for(let x=0;x<w+24;x+=25*size){
      fans.push({x,y:843+random()*14,scale:size,shift:random()*6,speed:2+random(),pose:random()});
    }
  }
  function yacht(x,y,size) {
    c.save();c.translate(x,y);c.scale(size,size);
    stroke('#ffe1b3',3,-20,-123,-20,-56);
    poly('#ea3952',-20,-121,17,-112,-20,-104);
    for(let j=2;j>=0;j--){
      c.save();c.translate(0,-j*19);
      poly('#ffe1b3',-95+j*22,-20,-83+j*22,-46,48-j*19,-46,83-j*21,-20);
      poly('#413459',-76+j*22,-40,48-j*19,-40,63-j*20,-31,-80+j*22,-31);
      c.restore();
    }
    poly('#fff0c8',-136,-26,147,-35,115,-5,-112,0);
    poly('#2b2442',-125,-14,131,-21,115,-5,-112,0);
    for(let i=-87;i<107;i+=20)oval('#ffc575',i,-10-i*.025,2.6);
    oval('#ffd39888',0,3,121,2);c.restore();
  }
  function spectator(f,t){
    const sway=sin(t*f.speed+f.shift);
    const ink='#103651';
    c.save();c.translate(f.x+1.6*sway,f.y-4*sway);c.scale(f.scale,f.scale);
    for(const i of [-1,1]){
      if(f.pose>.72 || (i===1 && f.pose>.45)){
        stroke(ink,6,i*11,18,i*20,0,i*(22+sway*6),-20-6*sway);
      }
    }
    poly(ink,-12,12,12,12,16,56,-16,56);
    rect(ink,-5,4,10,12);
    oval(ink,0,1,10,12);
    c.restore();
  }
  function flag(x,y,t,flip,checkered){
    c.save();c.translate(x,y);
    const s=Math.min(.48,w/2250);
    c.scale(s*flip,s);c.rotate(-.16+.1*sin(t*2.7+x));
    stroke('#e6bc8b',4,0,0,0,-136);
    const wave=u=>-136+u*(8*sin(u*.10-t*4)+.04*u)/78;
    for(let u=0;u<84;u+=7){
      const size=checkered?14:28;
      for(let j=0;j<56;j+=size){
        const dark=checkered?(Math.floor(u/14)+j/14)%2:j===0;
        poly(dark?(checkered?'#211d37':'#e93349'):'#fff0cd',u,wave(u)+j,u+7.5,wave(u+7)+j,u+7.5,wave(u+7)+j+size+.4,u,wave(u)+j+size+.4);
      }
    }
    c.restore();
  }
  function gull(t) {
    // A long glide between short bursts of wing beats.
    const pass=Math.floor(t/13), u=(t%13)/6.7;
    if(u>1)return;
    const dir=pass%2?-1:1;
    const x=(dir===1?u:1-u)*(w+160)-80;
    const y=205+58*sin(u*PI*2+.24)+19*cos(u*PI*3)+pass%3*8;
    const flap=sin(t*9)*Math.max(0,cos(t*2.7));
    const s=Math.min(1,w/970)*(.74+.32*sin(u*PI));
    c.save();c.translate(x,y);c.scale(dir*s,s);c.rotate(-.07+.12*cos(u*PI*2));
    poly('#382e48',-5,0,-12,-12+flap*18,16,-24+flap*32,0,-8+flap*16,6,3);
    poly('#fff1cf',-22,1,-9,-1,12,-4,18,0,7,5,-11,4,-21,7);
    oval('#fff1cf',12,-3,6,5);oval('#27223f',14,-4,1.1);
    poly('#cb6339',17,-4,26,-1,17,0);
    poly('#43344e',4,1,-16,-14-flap*16,-48,-17-flap*36,-18,-6-flap*15,-8,4);
    poly('#fff3d4',4,1,-16,-14-flap*16,-36,-16-flap*29,-20,-9-flap*17,-8,3);
    c.restore();
  }
  function draw(t) {
    c=view;c.drawImage(landscape,0,0,w,1000);
    for(const g of glints){
      const a=sin(g.p+t*1.6);
      c.globalAlpha=.48+.23*a;
      rect('#ddfffb',g.x+6*a,g.y,g.b*(1+.2*a),2);
    }
    c.globalAlpha=1;
    const boat=Math.min(1,w/1250);
    yacht(w*(w<800?.12:.368),(w<800?639:727)+sin(t*1.6)*2,.31*boat);
    yacht(w*.672,(w<800?637:673)+cos(t*1.65)*2,.41*boat);
    gull(t);
    rect('#103651',0,862,w,138);
    for(const f of fans)spectator(f,t);
    wash(868,132,'#103651','#082840','#071f35');
    rect('#eebf774d',0,889,w,2);
    oval('#04152666',w*(w<800?.31:.5),918,Math.min(305,w*.224),13);
    if(w>820){
      flag(w*.13,857,t,1,false);
      flag(w*.694,853,t+.6,-1,true);
    }
  }
  function resize(){
    const {clientWidth:width,clientHeight:height}=canvas;
    if(!width||!height)return;
    w=1000*width/height;
    scale=Math.min(1.6,devicePixelRatio)*height/1000;
    canvas.width=landscape.width=Math.round(w*scale);
    canvas.height=landscape.height=Math.round(1000*scale);
    for(const context of [paint,view])context.setTransform(canvas.width/w,0,0,canvas.height/1000,0,0);
    c=paint;scenery();draw(reduced.matches?0:(performance.now()-start)/1000);
  }
  function animate(now){
    if(!canvas.isConnected||reduced.matches)return;
    if(now-last>=1000/30-1){draw((now-start)/1000);last=now}
    raf=requestAnimationFrame(animate);
  }
  function motion(){
    cancelAnimationFrame(raf);
    if(reduced.matches)draw(0);
    else raf=requestAnimationFrame(animate);
  }
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);
  reduced.addEventListener('change',motion);
  resize();motion();
  return ()=>{
    observer.disconnect();cancelAnimationFrame(raf);
    reduced.removeEventListener('change',motion);
  };
}
