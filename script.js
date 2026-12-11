const imagen = document.getElementById('imagen-downforce');

imagen.addEventListener('mouseover', function() {
    imagen.src = 'https://www.aerodinamicaf1.com/wp-content/uploads/2019/09/lift_drag-1.png';
});

imagen.addEventListener('mouseout', function() {
    imagen.src = 'https://tecnicaf1.wordpress.com/wp-content/uploads/2011/12/img_01.jpg';
});

const boton = document.getElementById('mi-boton');
const nombre = document.getElementById('nombre');
const saludo = document.getElementById('saludo');

boton.addEventListener('click', function() {
    if (nombre.value == '') {
        saludo.textContent = 'Escribe tu nombre';
    } else {
        saludo.textContent = 'Hola ' + nombre.value + ', bienvenido a Física en la Fórmula 1';
    }
});

const temporizador = document.getElementById('temporizador');
let segundos = 0;

setInterval(function() {
    segundos = segundos + 1;
    temporizador.textContent = segundos;
}, 1000);