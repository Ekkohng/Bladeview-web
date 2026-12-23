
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
 :host{border:0!important;border-radius:0!important;box-shadow:none!important;transition:width .2s ease,flex-basis .2s ease}
 :host([is-open]){background:var(--blade-bg);border-right:1px solid var(--blade-border)!important}
 .bar{height:76px!important;min-height:76px!important;padding:12px 17px 13px!important;background:var(--blade-bg)!important;color:var(--blade-fg)!important;border-bottom:1px solid var(--blade-border)!important;align-items:flex-end!important;position:relative;gap:9px}
 .bar::before{content:"BLADE / ITEM";position:absolute;top:12px;left:17px;font:500 9px var(--mono);letter-spacing:.12em;color:var(--blade-muted)}
 .bar::after{content:"";position:absolute;top:14px;right:18px;width:25px;height:4px;border-radius:1px;background:#e9c72b!important;opacity:1}
 .title{font:450 22px/1.1 var(--sans)!important;letter-spacing:-.055em!important;color:var(--blade-fg)!important}
 .bar button{all:unset!important;display:grid!important;place-items:center!important;color:var(--blade-muted)!important;width:25px!important;height:25px!important;border:1px solid var(--blade-border)!important;border-radius:2px!important;cursor:pointer!important}
 .bar button:hover{background:var(--bg2)!important;color:var(--blade-fg)!important}
 .bar button:focus-visible{outline:2px solid var(--blade-accent)!important}
 .body{padding:16px!important;background:var(--blade-bg);color:var(--blade-fg)}
 .strip{background:var(--blade-bg);color:var(--blade-fg);border-right:1px solid var(--blade-border)}
 .strip:hover{background:var(--bg2)}
 .vtitle,.strip svg{color:var(--blade-fg)!important}
 :host([collapsed]){border:0!important;border-right:1px solid var(--blade-border)!important}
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
