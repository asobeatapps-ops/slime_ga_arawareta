const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
const ink='#172c37';
export class Scene {
 constructor(canvas){this.canvas=canvas;try{this.ctx=canvas.getContext('2d',{alpha:false});}catch{this.ctx=null;}this.w=0;this.h=0;this.phase='title';this.effect='';this.progress=0;this.reduced=false;this.seed=0;this.time=0;}
 set(phase,effect='',progress=0){this.phase=phase;this.effect=effect;this.progress=progress;}
 resize(){if(!this.ctx)return;const box=this.canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);if(box.width<1||box.height<1)return;this.w=box.width;this.h=box.height;if(this.canvas.width!==Math.round(box.width*dpr)||this.canvas.height!==Math.round(box.height*dpr)){this.canvas.width=Math.round(box.width*dpr);this.canvas.height=Math.round(box.height*dpr);}this.ctx.setTransform(dpr,0,0,dpr,0,0);}
 rect(x,y,w,h,color){this.ctx.fillStyle=color;this.ctx.fillRect(x,y,w,h);}
 round(x,y,w,h,r,color,stroke=ink,lw=3){const c=this.ctx;c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
 text(text,x,y,size=18,color='#f6f2dd',align='center'){const c=this.ctx;c.font=`700 ${size}px system-ui, sans-serif`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(text,x,y);}
 line(points,color,width=3){const c=this.ctx;c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();}
 slime(x,y,s=1,mood='normal',rotation=0){
 const c=this.ctx;c.save();c.translate(x,y);c.rotate(rotation);c.scale(s,s);
 c.fillStyle='#062b2640';c.beginPath();c.ellipse(0,3,82,13,0,0,Math.PI*2);c.fill();
 const p=c.createLinearGradient(0,-120,0,4);p.addColorStop(0,mood==='blush'?'#ffb8bb':'#b2f5bb');p.addColorStop(0.5,mood==='blush'?'#f296a7':'#6cdaa6');p.addColorStop(1,mood==='blush'?'#e77f9c':'#36ac91');
 c.beginPath();c.moveTo(-78,-6);c.bezierCurveTo(-88,-30,-68,-56,-55,-74);c.bezierCurveTo(-43,-108,-21,-120,2,-103);c.bezierCurveTo(24,-127,61,-100,66,-69);c.bezierCurveTo(83,-50,90,-19,75,-7);c.bezierCurveTo(51,7,23,-2,2,0);c.bezierCurveTo(-27,8,-48,7,-78,-6);c.closePath();c.fillStyle=p;c.fill();c.lineWidth=4;c.strokeStyle=ink;c.stroke();
 c.save();c.globalAlpha=.55;c.fillStyle='#ecffd9';c.beginPath();c.ellipse(-32,-80,20,8,-.65,0,Math.PI*2);c.fill();c.beginPath();c.arc(-52,-57,4,0,Math.PI*2);c.fill();c.restore();
 if(mood==='sleep'||mood==='soft'){
  this.line([[-32,-45],[-24,-50],[-15,-45]],ink,4);this.line([[14,-45],[23,-50],[32,-45]],ink,4);
 }else{
  for(const ex of [-24,24]){c.fillStyle='#f5fff2';c.beginPath();c.ellipse(ex,-51,12,15,0,0,Math.PI*2);c.fill();c.fillStyle=ink;c.beginPath();c.ellipse(ex+2,-49,5,8,0,0,Math.PI*2);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ex+3,-53,2,0,Math.PI*2);c.fill();}
 }
 this.line([[-8,-27],[0,-23],[8,-27]],ink,3);
 c.fillStyle='#ffb0ad';c.globalAlpha=.5;for(const ex of [-42,42]){c.beginPath();c.ellipse(ex,-33,9,5,0,0,Math.PI*2);c.fill();}c.globalAlpha=1;
 if(mood==='wise'){c.fillStyle='#fff2d4';c.beginPath();c.moveTo(-24,-28);c.quadraticCurveTo(0,-42,24,-28);c.lineTo(0,10);c.closePath();c.fill();c.strokeStyle=ink;c.lineWidth=2;c.stroke();}
 c.restore();
 }
 hero(x,y,s=1,opts={}){
 const c=this.ctx;c.save();c.translate(x,y);c.scale(s,s);if(opts.rotate)c.rotate(opts.rotate);
 c.fillStyle='#061b2940';c.beginPath();c.ellipse(0,4,35,10,0,0,Math.PI*2);c.fill();
 const skin=opts.burn?'#b87840':'#f5c9a4',armor=opts.burn?'#9b653d':'#e1ebda';
 this.rect(-22,-20,16,25,'#283742');this.rect(6,-20,16,25,'#283742');this.rect(-26,-2,23,9,ink);this.rect(5,-2,24,9,ink);
 this.round(-28,-72,56,56,10,opts.light?'#6fa9af':armor,ink,4);
 this.rect(-26,-35,52,8,'#756348');this.round(-4,-37,12,12,2,'#ebc557',ink,2);
 if(!opts.light)this.line([[-13,-65],[-13,-44],[15,-44],[15,-65]],'#afc5b4',4);
 this.round(-39,-66,15,35,5,skin,ink,3);this.round(24,-66,15,35,5,skin,ink,3);
 this.round(-26,-112,52,45,13,skin,ink,3);
 if(opts.bald){c.fillStyle=skin;c.beginPath();c.arc(0,-110,25,Math.PI,0);c.fill();c.strokeStyle=ink;c.lineWidth=3;c.stroke();}
 else if(opts.light){this.rect(-24,-115,48,13,'#553b36');this.rect(-24,-104,8,15,'#553b36');}
 else{this.round(-30,-132,60,36,10,armor,ink,4);this.rect(-34,-108,68,12,armor);this.line([[-31,-107],[31,-107]],ink,4);this.rect(-4,-128,8,20,'#a9bdae');this.line([[0,-130],[1,-149],[15,-148]],'#eb8369',7);}
 this.rect(-12,-91,5,6,ink);this.rect(9,-91,5,6,ink);this.line([[-4,-78],[4,-78]],ink,2);
 if(!opts.noSword){c.save();c.translate(40,-46);c.rotate(.25);this.rect(-3,-45,8,54,ink);this.rect(-1,-45,4,44,'#c7e2e1');this.rect(-10,-4,21,7,'#d7b449');this.rect(-2,4,7,16,'#80594b');c.restore();}
 c.restore();
 }
 heart(x,y,s){const c=this.ctx;c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#f589a8';c.beginPath();c.moveTo(0,7);c.bezierCurveTo(-20,-5,-10,-19,0,-10);c.bezierCurveTo(11,-19,20,-4,0,7);c.fill();c.restore();}
 star(x,y,s,color='#f3d56d'){const c=this.ctx;c.save();c.translate(x,y);c.fillStyle=color;c.beginPath();for(let i=0;i<8;i++){const r=i%2?s*.3:s,a=i*Math.PI/4;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fill();c.restore();}
 plant(x,y,s,tall=false){const c=this.ctx;this.line([[x,y],[x+s*4,y-s*(tall?150:65)]],tall?'#4c7862':'#73b881',tall?12*s:4*s);for(let i=0;i<(tall?5:3);i++){const yy=y-s*(20+i*(tall?25:18)),side=i%2?-1:1;c.fillStyle=tall?'#438d72':'#97cc7b';c.beginPath();c.ellipse(x+side*17*s,yy,25*s,10*s,side*.6,0,Math.PI*2);c.fill();}}
 draw(time){
 if(!this.ctx||!this.w||!this.h)return;const c=this.ctx,w=this.w,h=this.h,u=Math.min(w/500,h/290,1.4),effect=this.effect;
 const p=this.phase==='resolve'?(this.reduced?1:smooth(this.progress)):this.phase==='result'?1:0;
 const t=this.reduced?0:time/1000,ground=h*.79;
 c.save();c.clearRect(0,0,w,h);const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#172e3b');sky.addColorStop(1,'#35594f');c.fillStyle=sky;c.fillRect(0,0,w,h);
 for(let i=0;i<19;i++){const x=((i*113+21)%997)/997*w,y=((i*67+31)%211)/211*h*.5;c.globalAlpha=.22+.12*Math.sin(t*.7+i);this.star(x,y,2,'#c9ddc1');}c.globalAlpha=1;
 const bend=effect==='bend'?p:0;
 c.save();if(bend){c.translate(w*.5,h*.5);c.rotate(Math.sin(p*2.3)*.14*p);c.translate(-w*.5,-h*.5);}
 c.fillStyle='#294d4b';c.beginPath();c.moveTo(-80,h*.69);for(let i=0;i<=8;i++)c.lineTo(i*w/7,h*(i%2?.44:.62));c.lineTo(w+80,h);c.lineTo(-80,h);c.fill();
 c.fillStyle='#3e6853';c.beginPath();c.moveTo(-40,h*.79);c.quadraticCurveTo(w*.2,h*.52,w*.5,h*.72);c.quadraticCurveTo(w*.8,h*.51,w+40,h*.73);c.lineTo(w+40,h+60);c.lineTo(-40,h+60);c.fill();
 c.fillStyle='#3d7055';c.beginPath();c.moveTo(-50,ground);c.quadraticCurveTo(w*.5,ground-bend*100,w+50,ground);c.lineTo(w+50,h+80);c.lineTo(-50,h+80);c.fill();
 this.line([[-20,ground],[w+20,ground]],'#83a87c',2);
 for(let i=0;i<34;i++){const x=((i*149)%937)/937*w,y=ground+8+((i*53)%137)/137*(h-ground);this.line([[x-3,y+3],[x,y],[x+3,y+3]],i%2?'#6d9864':'#2f604c',1.5);}
 let hx=w*.29,sx=w*.7,hy=ground,sy=ground,hs=u,ss=u,rot=0,mood='normal';const hero={};
 if(!p&&!this.reduced)ss*=1+Math.sin(t*2.7)*.025;
 if(effect==='run'&&p){hx-=p*w*.13;sx-=p*w*.15;hy-=Math.abs(Math.sin(p*35))*7*u;sy-=Math.abs(Math.sin(p*35+1))*8*u;hero.rotate=-.08*p;}
 if(effect==='throw'&&p){sx=mix(w*.7,w*.87,p);sy=ground-Math.sin(p*Math.PI*.6)*h*.6;ss=u*(1-p*.8);rot=p*12;}
 if(effect==='lower'&&p){ss=u*mix(1,.2,p);sy=ground;}
 if(effect==='burn'&&p)hero.burn=true;
 if(effect==='shine'&&p){hero.bald=true;c.save();c.translate(hx,hy-122*u);c.rotate(t*.15);for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.fillStyle='#f5da7622';c.beginPath();c.moveTo(0,0);c.lineTo(150*p,-16*p);c.lineTo(150*p,16*p);c.closePath();c.fill();}c.restore();}
 if(effect==='heart'&&p)mood='blush';
 if(effect==='spa'&&p)hero.light=true;
 if(effect==='armor'&&p){hero.light=true;c.save();c.translate(hx-p*80*u,hy-60*u-p*70*u);c.rotate(-p*3);this.round(-22*u,-24*u,44*u,44*u,8*u,'#dfe6d8',ink,3);c.restore();}
 if(effect==='break'&&p){hero.noSword=true;c.save();c.translate(hx+60*u+p*70*u,ground-50*u-Math.sin(p*Math.PI)*80*u);c.rotate(p*7);this.rect(-3*u,-45*u,7*u,50*u,'#d5ebe9');c.restore();}
 if(effect==='soft'&&p){ss=u*mix(1,.75,p);mood='soft';}
 if(effect==='beard'&&p)mood='wise';
 if(effect==='night'&&p)mood='sleep';
 if(effect==='peace'&&p)mood='soft';
 if(effect==='hammer'&&p){hero.noSword=true;sx=hx+63*u;sy=ground-110*u;ss=u*.5;rot=Math.sin(p*7)*.25;this.line([[hx+35*u,ground-35*u],[sx,sy+3*u]],'#b79667',10*u);}
 this.hero(hx,hy,hs,hero);
 if(effect==='run'&&p){for(let i=0;i<5;i++)this.line([[hx+45*u+i*7*u,hy-20*u-i*10*u],[hx+65*u+i*7*u,hy-20*u-i*10*u]],'#e3d89988',2*u);}
 if(effect==='break'&&p){this.rect(hx+35*u,hy-48*u,7*u,18*u,'#bb9a5f');}
 if(effect==='lower'&&p){c.save();c.translate(sx,sy);c.scale(u*(1+p*.3),u*mix(1,.14,p));this.slime(0,0,1,'soft');c.restore();}
 else this.slime(sx,sy,ss,mood,rot);
 if(effect==='gift'&&p){const x=w*.5,y=ground-12*u;this.round(x-24*u,y-26*u,48*u,26*u,5*u,'#f3daba',ink,3);this.round(x-12*u,y-44*u,25*u,26*u,9*u,'#fff1cc',ink,2);this.rect(x-3*u,y-30*u,9*u,12*u,'#33584c');}
 if(effect==='crown'&&p){c.save();c.translate(hx,hy-140*u);c.scale(u*p,u*p);c.fillStyle='#eed16e';c.beginPath();c.moveTo(-27,0);c.lineTo(-32,-26);c.lineTo(-12,-12);c.lineTo(0,-34);c.lineTo(12,-12);c.lineTo(32,-26);c.lineTo(27,0);c.closePath();c.fill();c.strokeStyle=ink;c.lineWidth=3;c.stroke();c.restore();}
 if(effect==='confused'&&p){this.text('？',hx,hy-172*u,30*u,'#f3da88');this.text('？',sx,sy-155*u,35*u,'#f3da88');}
 if(effect==='many'&&p){for(let i=0;i<Math.floor(p*24);i++){const xx=((i*173+57)%971)/971*w,yy=ground+((i*29)%101)/101*(h-ground-10);this.slime(xx,yy,u*.36,i%3?'normal':'soft',Math.sin(t+i)*.06);}}
 if(effect==='forest'&&p){for(let i=0;i<14;i++){const xx=i*w/13+Math.sin(i)*15;this.plant(xx,ground+25+(i%3)*15,u*p*(.7+i%2*.3),i%3===0);}}
 if(effect==='target'&&p){const x=w*.5,y=h*.25,size=36*u;c.strokeStyle='#f2c16d';c.lineWidth=3;c.strokeRect(x-size,y-size,size*2,size*2);this.line([[x-size-12,y],[x-size+8,y]],'#f2c16d');this.line([[x+size-8,y],[x+size+12,y]],'#f2c16d');this.text('そこは コマンドらん！',x,y+size+25,14,'#fff0ca');}
 if(effect==='spa'&&p){c.fillStyle='#8edfd26a';c.beginPath();c.ellipse(w*.5,ground+7*u,w*.38,24*u,0,0,Math.PI*2);c.fill();for(let i=0;i<5;i++){const x=w*(.2+i*.15),y=ground-25*u;c.strokeStyle='#e7f5dd99';c.lineWidth=4*u*p;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+20*u,y-30*u,x-20*u,y-45*u,x+Math.sin(t+i)*12*u,y-80*u);c.stroke();}}
 if(['heart','peace'].includes(effect)&&p){for(let i=0;i<7;i++){const x=w*(.17+i*.11),y=ground-135*u-((t*13+i*21)%65)*p;if(effect==='heart')this.heart(x,y,u*.8*p);else{this.star(x,y,7*u*p,i%2?'#e5a8ae':'#f4d48c');}}}
 if(['throw','crown','burn','shine','break','hammer'].includes(effect)&&p){for(let i=0;i<12;i++){const x=w*.5+Math.cos(i*2.4)*p*w*.36,y=ground-70*u+Math.sin(i*2.4)*p*h*.3;this.star(x,y,(3+i%3)*u*(1-p*.4),i%2?'#e9bc70':'#d1ebc0');}}
 c.restore();
 if(effect==='night'&&p){this.rect(0,0,w,h,`rgba(6,16,35,${p*.55})`);c.fillStyle='#efe6b6';c.beginPath();c.arc(w*.77,h*.18,20*u,0,Math.PI*2);c.fill();this.text('すや……',w*.65,ground-130*u,16,'#e7eadb');}
 // Small corner details belong to the landscape, without decorative English UI.
 this.rect(12,12,18,3,'#8ab39d');this.rect(12,12,3,18,'#8ab39d');this.rect(w-30,12,18,3,'#8ab39d');this.rect(w-15,12,3,18,'#8ab39d');
 c.restore();
 }
}
