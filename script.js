// BOTÓN SUBIR

let topBtn = document.getElementById("topBtn");

window.onscroll = function(){

if(document.body.scrollTop > 300 || document.documentElement.scrollTop > 300){

topBtn.style.display = "block";

}else{

topBtn.style.display = "none";

}

};

topBtn.onclick = function(){

window.scrollTo({
top:0,
behavior:"smooth"
});

};

// EFECTO MOVIMIENTO EN TÍTULO

const titulo = document.querySelector('.hero h1');

window.addEventListener('mousemove', (e) => {

let x = (window.innerWidth / 2 - e.pageX) / 40;
let y = (window.innerHeight / 2 - e.pageY) / 40;

titulo.style.transform = `translate(${x}px, ${y}px)`;

});

// EFECTO APARICIÓN TARJETAS

const cards = document.querySelectorAll('.card');

window.addEventListener('scroll', ()=>{

cards.forEach(card => {

const posicion = card.getBoundingClientRect().top;
const pantalla = window.innerHeight / 1.2;

if(posicion < pantalla){
card.style.opacity = "1";
card.style.transform = "translateY(0px)";
}

});

});

cards.forEach(card => {
card.style.opacity = "0";
card.style.transform = "translateY(50px)";
card.style.transition = "0.8s";
});