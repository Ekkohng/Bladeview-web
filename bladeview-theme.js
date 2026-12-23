
/* Theme controls and PCB-inspired Blade Item shadow styling. */
(()=>{
 const root=document.documentElement;
 const modes=['light','dark','system'];
 const preferred=()=>window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
 let mode='system';
 try{const saved=localStorage.getItem('bladeview-theme');if(modes.includes(saved))mode=saved;}catch(_){}
 const themeNav=document.createElement('div');
 themeNav.className='theme-switch';
 themeNav.setAttribute('role','group');
 themeNav.setAttribute('aria-label','Color theme');
 modes.forEach(name=>{
   const button=document.createElement('button');
   button.type='button';button.textContent=name[0].toUpperCase()+name.slice(1);
   button.dataset.themeChoice=name;
   button.addEventListener('click',()=>{mode=name;try{localStorage.setItem('bladeview-theme',mode)}catch(_){}render()});
   themeNav.appendChild(button);
 });
 document.querySelector('nav.top').appendChild(themeNav);
 function render(){
   root.dataset.theme=mode==='system'?preferred():mode;
   root.dataset.themePreference=mode;
   themeNav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===mode)));
 }
 window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(mode==='system')render()});
 render();

 const style=`
 :host{border-radius:3px;transition:width .22s ease,flex-basis .22s ease;--board-ink:var(--fg)}
 :host([is-open]){border:1px solid var(--blade-border);background:var(--blade-bg)}
 .bar{height:92px!important;min-height:92px!important;padding:16px 16px 12px!important;background:var(--pcb)!important;color:var(--pcb-ink)!important;border-bottom:3px solid var(--signal)!important;align-items:flex-end!important;position:relative;gap:10px}
 .bar::before{content:"REFERENCE  ·  BLADE ITEMS";position:absolute;left:16px;top:13px;font:500 9px var(--mono);letter-spacing:.12em;color:var(--pcb-ink);opacity:.8}
 .bar::after{content:"";position:absolute;top:13px;right:18px;width:20px;height:3px;background:var(--signal)}
 .title{font-size:24px!important;font-weight:500!important;letter-spacing:-.055em!important;line-height:1.05}
 .bar button{color:var(--pcb-ink)!important;border:1px solid #ffffff38!important;border-radius:2px!important;width:27px!important;height:27px!important}
 .bar button:hover{background:#ffffff2a!important}
 .body{background:var(--blade-bg);color:var(--blade-fg);padding:19px!important}
 .strip{background:var(--pcb);color:var(--pcb-ink)}
 .vtitle,.strip svg{color:var(--pcb-ink)!important}
 :host([collapsed]){border:1px solid var(--blade-border)}
 `;
 function styleBlade(el){
   if(!el.shadowRoot||el.shadowRoot.querySelector('[data-board-theme]'))return;
   const sheet=document.createElement('style');sheet.dataset.boardTheme='';sheet.textContent=style;el.shadowRoot.appendChild(sheet);
 }
 document.querySelectorAll('blade-item').forEach(styleBlade);
 new MutationObserver(records=>{
   for(const record of records)for(const node of record.addedNodes){
     if(node.nodeType!==1)continue;
     if(node.matches?.('blade-item'))styleBlade(node);
     node.querySelectorAll?.('blade-item').forEach(styleBlade);
   }
 }).observe(document.getElementById('bv'),{childList:true,subtree:true});
})();
