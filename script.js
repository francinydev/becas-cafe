/* ===== FUNCIONALIDADES GERAIS E INICIALIZACAO ===== */
/* Header, navegação principal, efeitos ao rolar, horários e lightbox. */

(function(){
  var d=document, root=d.documentElement;
  root.classList.add('js');
  d.getElementById('yr').textContent=new Date().getFullYear();

  /* menu móvel */
  var burger=d.querySelector('.burger'), nav=d.getElementById('menu');
  function closeMenu(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Abrir menu')}
  burger.addEventListener('click',function(){
    var o=nav.classList.toggle('open');
    burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');
  });
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});

  /* header + link ativo */
  var head=d.getElementById('top');
  addEventListener('scroll',function(){head.classList.toggle('scrolled',scrollY>8)},{passive:true});
  var links={};nav.querySelectorAll('a.lnk').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){Object.keys(links).forEach(function(k){links[k].classList.toggle('on',k===e.target.id)})}
    })},{rootMargin:'-45% 0px -50% 0px'});
    Object.keys(links).forEach(function(k){var s=d.getElementById(k);if(s)so.observe(s)});

    /* reveal ao rolar */
    var ro=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}
    })},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    d.querySelectorAll('.rv').forEach(function(el){ro.observe(el)});
  }else{d.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')})}

  /* progresso da linha do tempo */
  var tl=d.getElementById('timeline');
  function prog(){
    var r=tl.getBoundingClientRect(), vh=innerHeight;
    var p=(vh*0.6-r.top)/r.height; p=Math.max(0,Math.min(1,p));
    tl.querySelector('.rail').style.setProperty('--p',(p*100).toFixed(1)+'%');
  }
  addEventListener('scroll',prog,{passive:true});addEventListener('resize',prog);prog();

  /* aberto agora (horário de Brasília) */
  var H={0:[9,13],1:null,2:[12,19],3:[12,19],4:[9,19],5:[9,19],6:[9,18]};
  var NM=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
  function fmt(h){return (h<10?'0':'')+h+'h'}
  try{
    var now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Sao_Paulo'}));
    var day=now.getDay(), hr=now.getHours()+now.getMinutes()/60;
    var row=d.querySelector('#hours tr[data-d="'+day+'"]'); if(row)row.classList.add('today');
    var st=d.getElementById('status'), t=H[day], msg, cls;
    if(t && hr>=t[0] && hr<t[1]){msg='Aberto agora · até '+fmt(t[1]);cls='open'}
    else{
      var nd=null,add=0;
      if(t && hr<t[0]){nd=day;add=0}
      else{for(var i=1;i<=7;i++){var k=(day+i)%7;if(H[k]){nd=k;add=i;break}}}
      var when=add===0?'hoje':(add===1?'amanhã':NM[nd]);
      msg='Fechado agora · abre '+when+' às '+fmt(H[nd][0]);cls='closed';
    }
    st.textContent=msg;st.className='status '+cls;st.hidden=false;
  }catch(e){}

  /* lightbox */
  var lb=d.getElementById('lb'), lbi=lb.querySelector('img');
  d.querySelectorAll('.tile').forEach(function(t){
    t.addEventListener('click',function(){
      lbi.src=t.dataset.full;lbi.alt=t.dataset.alt;
      if(lb.showModal)lb.showModal();else lb.setAttribute('open','');
    });
  });
  lb.querySelector('button').addEventListener('click',function(){lb.close?lb.close():lb.removeAttribute('open')});
  lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
})();
