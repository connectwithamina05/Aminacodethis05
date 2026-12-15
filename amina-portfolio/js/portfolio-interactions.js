(() => {
  const stage = document.querySelector('#about-interactive.about-coffee');
  if (!stage) return;
  const character = stage.querySelector('.about-coffee-character');
  const bubble = stage.querySelector('.about-coffee-bubble');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let hovered = false, pinned = false, dismissed = false;
  function render() {
    const active = (hovered || pinned) && !dismissed;
    stage.classList.toggle('is-coffee-active', active);
    character.setAttribute('aria-expanded', String(active));
    bubble.setAttribute('aria-hidden', String(!active));
  }
  function resetTilt() {
    for (const name of ['--coffee-rx','--coffee-ry','--coffee-x','--coffee-y']) {
      stage.style.removeProperty(name);
    }
  }
  character.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
      hovered = true; dismissed = false; render();
    }
  });
  character.addEventListener('pointermove', e => {
    if (!hovered || reduced.matches || dismissed) return;
    const rect = character.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (e.clientX - rect.left) / rect.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (e.clientY - rect.top) / rect.height * 2 - 1));
    stage.style.setProperty('--coffee-rx', (-y * 5).toFixed(2) + 'deg');
    stage.style.setProperty('--coffee-ry', (x * 6).toFixed(2) + 'deg');
    stage.style.setProperty('--coffee-x', (x * 5).toFixed(2) + 'px');
    stage.style.setProperty('--coffee-y', (y * 4).toFixed(2) + 'px');
  });
  character.addEventListener('pointerleave', () => {
    hovered = false; dismissed = false; resetTilt(); render();
  });
  character.addEventListener('pointercancel', () => {
    hovered = false; resetTilt(); render();
  });
  character.addEventListener('click', e => {
    // Mouse hover is already active; touch and keyboard use the button as a toggle.
    if (hovered && e.detail !== 0) return;
    pinned = !pinned; dismissed = false; render();
  });
  document.addEventListener('pointerdown', e => {
    if (!character.contains(e.target)) {
      pinned = false; resetTilt(); render();
    }
  });
  character.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      pinned = false; dismissed = true; resetTilt(); render();
    }
  });
  character.addEventListener('blur', () => {
    pinned = false; render();
  });
  reduced.addEventListener('change', resetTilt);
  // Pause the idle movement whenever this section is off-screen.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      stage.classList.toggle('is-offscreen', !entry.isIntersecting);
    }).observe(stage);
  }
})();

// Hero portrait: mouse tilt, keyboard/touch toggle, reduced-motion support.
(() => {
  const stage = document.getElementById('hero-interactive');
  if (!stage) return;
  const character = stage.querySelector('.hero-character');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let hovered = false, pinned = false;
  function render() {
    stage.classList.toggle('is-active', hovered || pinned);
    character.setAttribute('aria-pressed', String(pinned));
  }
  function resetTilt() {stage.style.setProperty('--hero-rx','0deg');stage.style.setProperty('--hero-ry','0deg');}
  stage.addEventListener('pointerenter', e => {if(e.pointerType==='mouse'){hovered=true;render();}});
  stage.addEventListener('pointermove', e => {
    if(e.pointerType!=='mouse'||reduced.matches)return;
    const rect=stage.getBoundingClientRect();
    stage.style.setProperty('--hero-rx',`${-((e.clientY-rect.top)/rect.height-.5)*12}deg`);
    stage.style.setProperty('--hero-ry',`${((e.clientX-rect.left)/rect.width-.5)*12}deg`);
  });
  stage.addEventListener('pointerleave',()=>{hovered=false;resetTilt();render();});
  stage.addEventListener('pointercancel',()=>{hovered=false;resetTilt();render();});
  character.addEventListener('blur',()=>{pinned=false;render();});
  character.addEventListener('click', e => {if(e.detail && matchMedia('(hover: hover) and (pointer: fine)').matches && hovered)return; pinned=!pinned;render();});
  document.addEventListener('pointerdown',e=>{if(!stage.contains(e.target)&&pinned){pinned=false;resetTilt();render();}});
  character.addEventListener('keydown',e=>{if(e.key==='Escape'){pinned=hovered=false;resetTilt();render();}});
  reduced.addEventListener('change',resetTilt);
})();
