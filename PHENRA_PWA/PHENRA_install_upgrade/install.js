(() => {
  'use strict';
  let promptEvent = null, panel = null;
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const remove = () => { panel?.remove(); panel = null; };
  function show() {
    if (!promptEvent || standalone() || panel || !document.body) return;
    panel = document.createElement('section');
    panel.setAttribute('aria-label','Install PHENRA');
    panel.style.cssText='display:flex;align-items:center;gap:12px;padding:12px;margin:12px auto;width:calc(100% - 24px);max-width:760px;background:white;border:1px solid #d8e0e4;border-radius:10px;box-sizing:border-box';
    const img = document.createElement('img');
    img.src = new URL('./PHENRA_install_upgrade/phenra-icon-192.png', document.baseURI).href;
    img.alt=''; img.width=44; img.height=44; img.style.borderRadius='10px';
    img.onerror=()=>{img.onerror=null;img.src=new URL('./icon-192.png',document.baseURI).href;};
    const text=document.createElement('div'); text.style.cssText='flex:1;min-width:0;color:#123748';
    const name=document.createElement('strong'); name.textContent='PHENRA';
    const sub=document.createElement('div'); sub.textContent='Clinical research application';sub.style.cssText='font-size:12px;color:#526773';
    text.append(name,sub);
    const button=document.createElement('button');button.type='button';button.textContent='Install';button.style.cssText='background:#12675e;color:white;border:0;border-radius:7px;padding:10px 15px;font-weight:600;cursor:pointer';
    button.onclick=async()=>{const event=promptEvent;if(!event)return;promptEvent=null;button.disabled=true;try{await event.prompt();await event.userChoice;}catch(e){console.warn('Installation prompt unavailable',e);}finally{remove();}};
    panel.append(img,text,button);
    const header=document.querySelector('header');if(header)header.after(panel);else document.body.prepend(panel);
  }
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();promptEvent=event;show();});
  window.addEventListener('appinstalled',()=>{promptEvent=null;remove();});
  matchMedia('(display-mode: standalone)').addEventListener?.('change',()=>{if(standalone())remove();else show();});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show,{once:true});else show();
})();
