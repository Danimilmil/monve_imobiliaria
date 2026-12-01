const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));

const cards=[...document.querySelectorAll('.property-card')];
const filterButtons=[...document.querySelectorAll('.filter')];
const resultCount=document.getElementById('resultCount');
const emptyState=document.getElementById('emptyState');
let activeFilter='Todos';
function applyFilters(){
 const purpose=document.getElementById('purpose').value;
 const type=document.getElementById('type').value;
 const location=document.getElementById('location').value.trim().toLocaleLowerCase('pt-BR');
 let visible=0;
 cards.forEach(card=>{
  const matchesFilter=activeFilter==='Todos'||(activeFilter==='Exclusivo'?card.dataset.exclusive==='true':card.dataset.purpose===activeFilter);
  const matchesPurpose=purpose==='todos'||card.dataset.purpose===purpose;
  const matchesType=type==='todos'||card.dataset.type===type;
  const matchesLocation=!location||card.dataset.location.toLocaleLowerCase('pt-BR').includes(location);
  const show=matchesFilter&&matchesPurpose&&matchesType&&matchesLocation;
  card.hidden=!show;if(show)visible++;
 });
 resultCount.textContent=`${String(visible).padStart(2,'0')} ${visible===1?'imóvel encontrado':'imóveis encontrados'}`;
 emptyState.hidden=visible!==0;
}
filterButtons.forEach(button=>button.addEventListener('click',()=>{filterButtons.forEach(b=>b.classList.remove('active'));button.classList.add('active');activeFilter=button.dataset.filter;applyFilters()}));
document.getElementById('searchForm').addEventListener('submit',event=>{event.preventDefault();activeFilter='Todos';filterButtons.forEach(b=>b.classList.toggle('active',b.dataset.filter==='Todos'));applyFilters();document.getElementById('imoveis').scrollIntoView({behavior:'smooth'})});

document.querySelectorAll('.favorite').forEach(button=>button.addEventListener('click',event=>{event.preventDefault();button.classList.toggle('saved');button.textContent=button.classList.contains('saved')?'♥':'♡';showToast(button.classList.contains('saved')?'Imóvel adicionado aos favoritos.':'Imóvel removido dos favoritos.')}));
const toast=document.getElementById('toast');let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2800)}

document.getElementById('contactForm').addEventListener('submit',event=>{event.preventDefault();const data=new FormData(event.currentTarget);const name=data.get('name');const subject=encodeURIComponent('Contato pelo site MONVÉ');const body=encodeURIComponent(`Olá, sou ${name}.\nE-mail: ${data.get('email')}\nTelefone: ${data.get('phone')||'Não informado'}\nInteresse: ${data.get('interest')}\nMensagem: ${data.get('message')||'Gostaria de receber mais informações.'}`);showToast('Abrindo seu aplicativo de e-mail para concluir o contato.');window.location.href=`mailto:contato@monve.com.br?subject=${subject}&body=${body}`});

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));
document.getElementById('year').textContent=new Date().getFullYear();


// Atalhos de bairros: preenchem a busca e exibem os imóveis correspondentes.
document.querySelectorAll('[data-location]').forEach(link=>link.addEventListener('click',()=>{
 const field=document.getElementById('location');
 if(field){field.value=link.dataset.location;applyFilters();}
}));

document.querySelectorAll('[data-purpose-link]').forEach(link=>link.addEventListener('click',()=>{
 const purpose=document.getElementById('purpose');
 if(purpose){purpose.value=link.dataset.purposeLink;applyFilters();}
}));
