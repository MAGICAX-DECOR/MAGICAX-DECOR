// ====== Número de WhatsApp de la empresa (cámbialo SOLO aquí) ======
const NUMERO='51939627677';

// Todos los enlaces con data-wa abren el chat de WhatsApp
document.querySelectorAll('[data-wa]').forEach(a=>{
  a.href=`https://wa.me/${NUMERO}?text=${encodeURIComponent('Hola MAGICAX DECOR, quiero información sobre una decoración con globos.')}`;
});

// Botones "Pedir este pack": abren WhatsApp con el nombre del pack
document.querySelectorAll('[data-pack]').forEach(a=>{
  a.href=`https://wa.me/${NUMERO}?text=${encodeURIComponent('Hola MAGICAX DECOR, me interesa el '+a.dataset.pack+'. ¿Me das más información?')}`;
});

// El encabezado se compacta al bajar
const cab=document.querySelector('header');
const revisar=()=>cab.classList.toggle('chico',window.scrollY>40);
addEventListener('scroll',revisar,{passive:true});revisar();

// Aparición suave al hacer scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ok');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rev').forEach(el=>io.observe(el));

// Año del pie de página
const anio=document.getElementById('anio');
if(anio)anio.textContent=new Date().getFullYear();

const estrellas = document.querySelectorAll('#estrellas-input span');
const inputPuntuacion = document.getElementById('puntuacion');
const formResena = document.getElementById('form-resena');
const listaResenas = document.getElementById('lista-resenas');

// Pintar 5 estrellas por defecto al cargar
pintarEstrellas(5);

function pintarEstrellas(cantidad) {
  estrellas.forEach(estrella => {
    const valor = parseInt(estrella.getAttribute('data-valor'));
    estrella.classList.toggle('activa', valor <= cantidad);
  });
}

// Hacer clic en las estrellas
estrellas.forEach(estrella => {
  estrella.addEventListener('click', () => {
    const valor = parseInt(estrella.getAttribute('data-valor'));
    inputPuntuacion.value = valor;
    pintarEstrellas(valor);
  });
});

// Agregar la nueva reseña a la lista al enviar
formResena.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const nombre = document.getElementById('nombre-cliente').value;
  const comentario = document.getElementById('comentario-cliente').value;
  const puntos = parseInt(inputPuntuacion.value);
  const textoEstrellas = '★'.repeat(puntos) + '☆'.repeat(5 - puntos);

  const nuevaTarjeta = document.createElement('article');
  nuevaTarjeta.className = 'tarjeta-resena';
  nuevaTarjeta.innerHTML = `
    <div class="estrellas-fijas">${textoEstrellas}</div>
    <p>"${comentario}"</p>
    <h4>— ${nombre}</h4>
  `;

  listaResenas.prepend(nuevaTarjeta);
  formResena.reset();
  inputPuntuacion.value = 5;
  pintarEstrellas(5);
});

