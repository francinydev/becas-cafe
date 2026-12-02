/* ===== AVALIACOES ===== */
/* Dados e renderização dos depoimentos apresentados no site. */

/* ===== Avaliações do Google =====
   Depoimentos reais copiados do Google Maps. Cada par de fotos é do cliente de mesmo nome.
   Para adicionar outro, copie um item da lista abaixo. */
var NOTA_GERAL='', TOTAL_AVALIACOES='';
var REVIEWS=[
 {
  "nome": "Emilly Canalli",
  "nota": 5,
  "quando": "há 5 dias",
  "perfil": "https://www.google.com/maps/contrib/111517636285570671471/reviews?hl=pt-BR",
  "texto": "Realmente o ambiente que você frequenta muda muito a percepção da gente né? Que ambiente agradável que escolhi hoje pela manhã de sábado pra tomar um café ☕️ E me surpreendi pelo atendimento excelente feito pela própria dona, e rápido. Valor acessível pela região, cardápio bem explicado com valores e descrição, música ambiente para casal e amigos, mas o que me chamou atenção e merece sim ser falado aqui: o capricho dos talheres, o prato onde serve o lanche e a xícara com cores aconchegantes, como se tivesse realmente tomando café em casa... Parabéns pela ideia que trouxe em nossa cidade, em Mauá 😉👏🏼",
  "notas": "Comida 3/5 · Serviço 5/5 · Ambiente 4/5",
  "fotos": [
   "assets/avaliacoes/emilly2.jpg",
   "assets/avaliacoes/emily.jpg"
  ]
 },
 {
  "nome": "Alef Vieira Lopes de Moura",
  "nota": 5,
  "quando": "há 5 dias · Local Guide",
  "perfil": "https://www.google.com/maps/contrib/112095879405485474735/reviews?hl=pt-BR",
  "texto": "O Beca's é ótimo. Já vim umas quatro vezes e em todas as ocasiões o atendimento, a comida e o ambiente foram 10/10. PS: A Beca veio na nossa mesa e nos ofereceu uma água enquanto esperamos o pedido. Ótimo cuidado.",
  "notas": "Comida 5/5 · Serviço 5/5 · Ambiente 5/5",
  "fotos": [
   "assets/avaliacoes/alef.jpg",
   "assets/avaliacoes/alef2.jpg"
  ]
 },
 {
  "nome": "Rose Silva",
  "nota": 5,
  "quando": "há 2 meses",
  "perfil": "https://www.google.com/maps/contrib/107380174866618893501/reviews?hl=pt-BR",
  "texto": "Que lugar gostoso! Fui no domingo com uma amiga, friozinho e garoa. Ambiente aconchegante, atendimento muito bom e comidas maravilhosas. Com certeza irei voltar mais vezes.",
  "notas": "Comida 5/5 · Serviço 5/5 · Ambiente 5/5",
  "fotos": [
   "assets/avaliacoes/rose1.jpg",
   "assets/avaliacoes/rose2.jpg"
  ]
 },
 {
  "nome": "Andreza André",
  "nota": 5,
  "quando": "há 5 meses · Local Guide",
  "perfil": "https://www.google.com/maps/contrib/111517235583053356549/reviews?hl=pt-BR",
  "texto": "Parabéns pelo belo atendimento, explicação sobre a qualidade do café e qualidade dos alimentos que foram servidos. Tudo de melhor. Ambiente aconchegante 🥰 Preço justo. Voltaremos outras vezes.",
  "notas": "Comida 5/5 · Serviço 5/5 · Ambiente 5/5",
  "fotos": [
   "assets/avaliacoes/andreza1.jpg",
   "assets/avaliacoes/andreza2.jpg"
  ]
 }
];
(function(){
  var d=document, sec=d.getElementById('avaliacoes'), grid=d.getElementById('rev-grid'); if(!sec)return;
  function esc(t){var e=d.createElement('div');e.textContent=t;return e.innerHTML}
  function stars(n){return '★★★★★'.slice(0,n)+'☆☆☆☆☆'.slice(0,5-n)}
  grid.innerHTML=REVIEWS.map(function(r,i){
    var ph='<div class="rphotos">'+r.fotos.map(function(f){var pos=/rose2/.test(f)?'50% 78%':/andreza/.test(f)?'50% 60%':'50% 50%';return '<img src="'+esc(f)+'" alt="Foto enviada por '+esc(r.nome)+'" loading="lazy" style="object-position:'+pos+'">'}).join('')+'</div>';
    var nm=r.perfil?'<a href="'+esc(r.perfil)+'" target="_blank" rel="noopener">'+esc(r.nome)+'</a>':esc(r.nome);
    return '<article class="rev rv" style="--d:'+(i%2)*.1+'s"><div class="stars" role="img" aria-label="Nota '+r.nota+' de 5">'+stars(r.nota)+'</div>'+ph+'<blockquote>“'+esc(r.texto)+'”</blockquote><div class="who"><span class="ini" aria-hidden="true">'+esc(r.nome.charAt(0))+'</span><div><strong>'+nm+'</strong><small>'+esc(r.quando)+'</small><small class="nt">'+esc(r.notas)+'</small></div></div></article>';
  }).join('');
  if(NOTA_GERAL){var sc=d.getElementById('rev-score');sc.hidden=false;sc.innerHTML='<b>'+esc(NOTA_GERAL)+'</b><div><div class="stars" aria-hidden="true">★★★★★</div><small>'+esc(TOTAL_AVALIACOES)+' avaliações no Google</small></div>'}
  sec.hidden=false;
  grid.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')});
})();
