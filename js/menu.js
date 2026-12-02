/* ===== MENU, CATEGORIAS E NAVEGACAO DO CARDAPIO ===== */
/* Grupos, abas/categorias e seleção dos painéis do menu. */

(function(){
  var d=document, nav=d.getElementById('mnav'); if(!nav)return;
  var gbtn=nav.querySelectorAll('.mg'), chips=[].slice.call(nav.querySelectorAll('.mchip')), panels=d.getElementById('mpanels');
  function show(id,focus){
    chips.forEach(function(c){var on=c.dataset.p===id;c.setAttribute('aria-selected',on);c.tabIndex=on?0:-1;if(on&&focus)c.focus();});
    if(window.becasWarmPanel)window.becasWarmPanel(id);   /* fotos da categoria prontas antes do clique no produto */
    panels.querySelectorAll('.mpanel').forEach(function(p){p.hidden=p.id!==id});
    var r=panels.getBoundingClientRect();
    if(r.top<150){window.scrollTo({top:scrollY+r.top-210,behavior:'auto'})}
  }
  function centerChip(c){
    var box=nav.querySelector('.mchips'); if(!box)return;
    var br=box.getBoundingClientRect(), cr=c.getBoundingClientRect();
    var left=box.scrollLeft+(cr.left-br.left)-(box.clientWidth-cr.width)/2;
    box.scrollTo({left:Math.max(0,left),behavior:'smooth'});
  }
  function group(g){
    gbtn.forEach(function(b){var on=b.dataset.g===g;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
    var first=null;
    chips.forEach(function(c){var m=c.dataset.g===g;c.hidden=!m;if(m&&!first)first=c});
    nav.querySelector('.mchips').scrollLeft=0;
    if(first)show(first.dataset.p,false);
  }
  gbtn.forEach(function(b){b.addEventListener('click',function(){group(b.dataset.g)})});
  chips.forEach(function(c){
    c.addEventListener('pointerenter',function(){if(window.becasWarmPanel)window.becasWarmPanel(c.dataset.p)});
    c.addEventListener('click',function(){show(c.dataset.p,false);centerChip(c)});
    c.addEventListener('keydown',function(e){
      var vis=chips.filter(function(x){return !x.hidden}), i=vis.indexOf(c), n=null;
      if(e.key==='ArrowRight')n=vis[(i+1)%vis.length];
      else if(e.key==='ArrowLeft')n=vis[(i-1+vis.length)%vis.length];
      else if(e.key==='Home')n=vis[0];
      else if(e.key==='End')n=vis[vis.length-1];
      if(n){e.preventDefault();show(n.dataset.p,true)}
    });
  });
})();
