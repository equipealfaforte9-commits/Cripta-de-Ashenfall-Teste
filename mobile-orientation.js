(() => {
  if (!matchMedia('(pointer: coarse)').matches) return;
  const hint=document.querySelector('#rotate');
  async function tryLandscape(){
    try { if(!document.fullscreenElement && document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen(); } catch(_){}
    try { if(screen.orientation?.lock) await screen.orientation.lock('landscape'); } catch(_){}
    sync();
  }
  function sync(){
    const landscape=screen.orientation?.type?.startsWith('landscape') || innerWidth>innerHeight;
    if(hint){hint.setAttribute('aria-hidden',landscape?'true':'false');hint.textContent=landscape?'':'Gire o celular para jogar na horizontal. Toque na tela para tentar tela cheia.'}
  }
  document.addEventListener('pointerdown',tryLandscape,{once:true});
  document.addEventListener('touchstart',tryLandscape,{once:true,passive:true});
  addEventListener('resize',sync);addEventListener('orientationchange',sync);sync();
})();
