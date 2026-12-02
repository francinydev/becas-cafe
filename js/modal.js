/* ===== MODAL DE DETALHES DOS PRODUTOS ===== */
/* Abre, preenche e fecha o modal de produtos do cardápio. */

/* ===== Modal do produto ===== */
(function(){
  var d=document, pm=d.getElementById('pm'); if(!pm)return;
  var img=d.getElementById('pm-img'), ill=d.getElementById('pm-ill');
  img.decoding='async'; img.loading='eager'; img.fetchPriority='high';
  var FOTOS={
    m1:['assets/menu/produtos/coadinho.png','assets/menu/produtos/coado-especial.png','assets/menu/produtos/experienciaglobinho.png','assets/menu/produtos/expresso.png','assets/menu/produtos/cafecomleite.png','assets/menu/produtos/capuccino-barista.png','assets/menu/produtos/capuccinotradicional.png','assets/menu/produtos/capuccino-nutella.png','assets/menu/produtos/capuccino-doce-leite.png','assets/menu/produtos/chocolate-quente.png','assets/menu/produtos/chocolate-cremoso.png','assets/menu/produtos/choconhaque.png','assets/menu/produtos/moccacino.png','assets/menu/produtos/cha-sidreira-mate.webp','assets/menu/produtos/cha-twinnings.png','assets/menu/produtos/cha-latte.png'],
    m2:['assets/menu/produtos/refrigerante.png','assets/menu/produtos/agua.png'],
    m3:[null,null],
    m4:['assets/menu/produtos/pink-lemonade.png','assets/menu/produtos/limoneto-becas.webp','assets/menu/produtos/limonada-suica.png','assets/menu/produtos/caramel-iced-latte.webp','assets/menu/produtos/avela-iced-latte.png','assets/menu/produtos/cha-gelado.webp','assets/menu/produtos/expresso-verao.webp'],
    m5:['assets/menu/produtos/laranja-doffee.webp','assets/menu/produtos/iced-coffee.webp','assets/menu/produtos/brasileirinha.webp','assets/menu/produtos/affogato.webp','assets/menu/produtos/chocolatao.webp'],
    m6:['assets/menu/produtos/choconcino.webp','assets/menu/produtos/frutas-vermelhas.webp','assets/menu/produtos/maca-verde.webp'],
    m7:['assets/menu/produtos/soda-italiana.webp','assets/menu/produtos/suco-laranja.webp'],
    m8:['assets/menu/produtos/pao-de-queijo-vovo.webp','assets/menu/produtos/minirinho-becas.webp'],
    m9:['assets/menu/produtos/pao-manteiga.webp','assets/menu/produtos/pao-requelao.webp','assets/menu/produtos/pao-2queijos.webp','assets/menu/produtos/ovos-cremosos.webp'],
    m10:['assets/menu/produtos/croque-le-becas.webp','assets/menu/produtos/croque-signature.webp','assets/menu/produtos/croque-madame.webp','assets/menu/produtos/croque-monsieur.webp'],
    m11:['assets/menu/produtos/tostex.webp','assets/menu/produtos/tostex-pomodoro.webp'],
    m12:['assets/menu/produtos/panini-salame.webp','assets/menu/produtos/honey.webp','assets/menu/produtos/queijo-branco.webp'],
    m13:['assets/menu/produtos/so-menu.webp'],
    m14:['assets/menu/produtos/nutella-frutas.webp','assets/menu/produtos/bacon-doceleite.webp','assets/menu/produtos/banoffee.webp','assets/menu/produtos/docedeleite.webp'],
    m15:['assets/menu/produtos/bolo-vo.webp','assets/menu/produtos/cookie.webp','assets/menu/produtos/brownie.webp','assets/menu/produtos/brownie-sorvete.webp','assets/menu/produtos/iorgute-granola.webp'],
    m16:['assets/menu/produtos/Waffle-docedeleite.webp','assets/menu/produtos/waffle-nutela.webp','assets/menu/produtos/waffle-nutela-sorvete.webp'],
  };

  /* ---- Pré-carregamento: as fotos já estão decodificadas quando o modal abre ---- */
  var cache={}, FALLBACKS=['assets/det-cafe.jpg','assets/det-doce.jpg','assets/det-salgado.jpg'];
  function warm(url){
    if(!url||cache[url])return cache[url];
    var im=new Image(); im.decoding='async'; im.src=url;
    cache[url]={img:im,done:false};
    var fin=function(){cache[url].done=true};
    (im.decode?im.decode():Promise.reject()).then(fin,function(){
      if(im.complete)fin(); else {im.onload=fin;im.onerror=fin}
    });
    return cache[url];
  }
  function warmPanel(id){(FOTOS[id]||[]).forEach(warm)}
  window.becasWarmPanel=warmPanel;
  var saveData=navigator.connection&&navigator.connection.saveData;
  var queue=Object.keys(FOTOS).reduce(function(a,k){return a.concat((FOTOS[k]||[]).filter(Boolean))},[]).concat(FALLBACKS);
  function idle(fn){(window.requestIdleCallback||function(f){setTimeout(f,200)})(fn,{timeout:2500})}
  function drain(){
    var url=queue.shift(); if(!url)return;
    var c=warm(url), im=c.img;
    var next=function(){idle(drain)};
    if(c.done||im.complete)next(); else {im.addEventListener('load',next);im.addEventListener('error',next)}
  }
  function startWarmup(){
    warmPanel('m1');                       /* categoria visível primeiro */
    if(!saveData)idle(drain);              /* demais categorias, uma por vez, sem competir com a página */
  }
  if(document.readyState==='complete')startWarmup(); else addEventListener('load',startWarmup);
  /* ao aproximar-se do cardápio, antecipa a categoria aberta */
  if('IntersectionObserver' in window){
    var mp=d.getElementById('mpanels');
    if(mp){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){warmPanel('m1');io.disconnect()}},{rootMargin:'600px 0px'});io.observe(mp)}
  }

  function slug(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
  var last=null, tk=0;

  function open(li){
    var panel=li.closest('.mpanel'), nome=li.querySelector('h4').textContent.trim();
    var preco=li.querySelector('.price'), p=li.querySelector('p');
    d.getElementById('pm-cat').textContent=panel.querySelector('h3').textContent;
    d.getElementById('pm-t').textContent=nome;
    var pe=d.getElementById('pm-price');pe.textContent=preco?preco.textContent.replace(/\s+/g,' ').trim():'';pe.hidden=!preco;
    var de=d.getElementById('pm-desc');de.textContent=p?p.textContent:'';de.hidden=!p;
    var itens=FOTOS[panel.id]||[], indice=[].slice.call(panel.querySelectorAll('.mi')).indexOf(li);
    var real=itens[indice]||li.dataset.foto||null;
    var fb='assets/'+(panel.id==='m1'?'det-cafe':panel.id==='m2'?'det-cafe':panel.id==='m3'?'det-doce':panel.id==='m4'||panel.id==='m5'||panel.id==='m6'||panel.id==='m7'?'det-cafe':panel.id==='m8'||panel.id==='m9'||panel.id==='m10'||panel.id==='m11'||panel.id==='m12'||panel.id==='m13'?'det-salgado':'det-doce')+'.jpg';

    // O aviso acompanha a imagem ampliada, inclusive quando usamos uma foto ilustrativa.
    img.alt = 'Imagem ilustrativa de ' + nome;
    ill.hidden = false;

    var token = ++tk, src = real || fb;
    function reveal(){ if(token!==tk)return; img.classList.remove('is-loading'); }
    function setSrc(u, isFb){
      img.onload = img.onerror = null;
      var c = cache[u] || warm(u);
      if(c && c.done && !isFb){            /* já em memória e decodificada: troca instantânea */
        img.classList.remove('is-loading'); img.src = u; return;
      }
      img.classList.add('is-loading');     /* esconde a foto anterior / área vazia até a nova estar pronta */
      img.onload = function(){
        img.onload = img.onerror = null;
        (img.decode ? img.decode() : Promise.resolve()).then(reveal, reveal);
      };
      img.onerror = function(){
        img.onload = img.onerror = null;
        if(isFb){ reveal(); return; }
        setSrc(fb, true);
      };
      img.src = u;
      if(img.complete && img.naturalWidth) img.onload();
    }
    setSrc(src, false);

    last=li; pm.showModal?pm.showModal():pm.setAttribute('open','');
  }

  d.querySelectorAll('.mi').forEach(function(li){
    li.tabIndex=0;li.setAttribute('role','button');
    li.setAttribute('aria-label','Ver detalhes de '+li.querySelector('h4').textContent.trim());
    li.addEventListener('click',function(){open(li)});
    li.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(li)}});
  });

  function close(){pm.close?pm.close():pm.removeAttribute('open');if(last)last.focus()}
  pm.querySelector('.pm-x').addEventListener('click',close);
  d.getElementById('pm-go').addEventListener('click',function(){pm.close&&pm.close()});
  pm.addEventListener('click',function(e){if(e.target===pm)close()});
})();