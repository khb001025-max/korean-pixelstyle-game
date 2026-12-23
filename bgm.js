/* Background music: assets/bgm-seoul-pixel-rush.m4a (loops).
   - Browsers block sound until the first tap/key, so it starts on the first interaction.
   - Quiet by default; ducks further while an NPC voice clip or the TTS voice is speaking.
   - On/off is stored in localStorage `kq.bgm` ('off' = muted) and toggled in SETTINGS > MUSIC.
   - window.KQBGM.start() lets the presentation page (present_full.html) start it from the demo iframe. */
(()=>{
const KEY='kq.bgm',HI=.28,LO=.07;
const a=new Audio('assets/bgm-seoul-pixel-rush.m4a');a.loop=true;a.preload='auto';a.volume=0;
let voices=0;
const isOn=()=>{try{return localStorage.getItem(KEY)!=='off'}catch(_){return true}};
const setOn=v=>{try{v?localStorage.removeItem(KEY):localStorage.setItem(KEY,'off')}catch(_){}};

/* count other audio elements (NPC voice clips) that are playing, so the music can duck under them */
const op=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function(){
  if(this!==a){
    if(!this._kqh){this._kqh=()=>{if(this._kqd){this._kqd=0;voices=Math.max(0,voices-1)}};
      ['ended','pause','error','emptied'].forEach(ev=>this.addEventListener(ev,this._kqh))}
    if(!this._kqd){this._kqd=1;voices++}
  }
  return op.apply(this,arguments);
};

function start(){
  if(!isOn()||document.hidden)return;
  const p=a.play();if(p&&p.catch)p.catch(()=>{});
}
function stop(){a.pause()}
function toggle(){const v=!isOn();setOn(v);v?start():stop();return v}

/* ease the volume toward the target (louder normally, quieter while a voice is speaking) */
setInterval(()=>{
  const speaking=voices>0||(window.speechSynthesis&&speechSynthesis.speaking);
  const t=speaking?LO:HI,d=t-a.volume;
  a.volume=Math.max(0,Math.min(1,Math.abs(d)<.01?t:a.volume+d*.25));
},100);

document.addEventListener('visibilitychange',()=>{document.hidden?a.pause():start()});

/* first tap / key unlocks audio */
const unlock=()=>{
  if(!isOn())return;
  const p=a.play();
  if(p&&p.then)p.then(()=>{['pointerdown','keydown','touchstart'].forEach(ev=>document.removeEventListener(ev,unlock,true))}).catch(()=>{});
};
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,unlock,true));
addEventListener('load',start);

window.KQBGM={start,stop,toggle,isOn,state:()=>({playing:!a.paused,t:+a.currentTime.toFixed(1),vol:+a.volume.toFixed(2),dur:+a.duration.toFixed(1)||0,err:a.error&&a.error.code||0})};
})();
