export class Sound {
 constructor(){this.ctx=null;this.muted=true;this.timer=null;this.step=0;}
 async wake(){
  try{if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;this.ctx=new AC();}if(this.ctx.state==='suspended')await this.ctx.resume();}catch{}
 }
 tone(freq,time=0.12,volume=0.03,delay=0,type='triangle'){
  if(this.muted||!this.ctx||this.ctx.state!=='running')return;
  try{const t=this.ctx.currentTime+delay,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+time);o.connect(g);g.connect(this.ctx.destination);o.start(t);o.stop(t+time+0.02);}catch{}
 }
 setMuted(muted){this.muted=muted;if(muted)this.stop();else{void this.wake().then(()=>this.start());}}
 start(){if(this.timer||this.muted)return;const notes=[392,0,493.88,587.33,523.25,0,440,392,329.63,392,440,0,493.88,440,392,0];this.timer=setInterval(()=>{if(document.hidden||this.muted)return;const n=notes[this.step++%notes.length];if(n)this.tone(n,0.14,0.018);if(this.step%4===0)this.tone(130.81,0.2,0.015,0,'sine');},270);}
 stop(){clearInterval(this.timer);this.timer=null;}
 tap(){this.tone(660,0.08,0.025);}
 action(){[294,392,587,784].forEach((n,i)=>this.tone(n,0.12,0.035,i*0.08,'square'));}
 finish(){[523,659,784,1046].forEach((n,i)=>this.tone(n,0.3,0.04,i*0.1));}
}
