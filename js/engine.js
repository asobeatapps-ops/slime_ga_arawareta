import {parseLetter} from './endings.js';
import {discover} from './storage.js';
export class Adventure {
 constructor(record){this.record=record;this.phase='title';this.choice=null;this.elapsed=0;this.duration=3100;this.lastResult=null;}
 battle(){this.phase='battle';this.choice=null;this.elapsed=0;}
 choose(value,reduced=false){
  if(this.phase!=='battle')return {ok:false,error:'今の冒険が終わってから、もう一度試してください。'};
  const choice=parseLetter(value);if(!choice.ok)return choice;
  this.choice=choice;this.elapsed=0;this.duration=reduced?600:3100;this.phase='resolve';return choice;
 }
 advance(ms,paused=false){
  if(this.phase!=='resolve'||paused)return null;
  this.elapsed=Math.min(this.duration,this.elapsed+Math.max(0,Math.min(ms,80)));
  return this.elapsed>=this.duration?this.finish():null;
 }
 finish(){
  if(this.phase!=='resolve'||!this.choice)return null;
  const result=discover(this.record,this.choice.ending.id);this.record=result.record;this.phase='result';this.lastResult={...result,choice:this.choice};return this.lastResult;
 }
 title(){this.phase='title';this.choice=null;this.elapsed=0;}
}
