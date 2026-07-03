
let miTitulo = document.getElementById("titulo");


miTitulo.onmouseover = function() {
    miTitulo.style.color = "red";
};


miTitulo.onmouseout = function() {
    miTitulo.style.color = "black";
};




let pantallaTiempo = document.getElementById("tiempo");
let btnIniciar = document.getElementById("btnIniciar");
let btnPausar = document.getElementById("btnPausar");
let btnReiniciar = document.getElementById("btnReiniciar");


let minutos = 0;
let segundos = 0;
let milisegundos = 0;
let temporizador;


btnIniciar.onclick = function() {
    clearInterval(temporizador); 
    

    btnIniciar.style.display = "inline-block";
    btnPausar.style.display = "inline-block";
    btnReiniciar.style.display = "inline-block";

    temporizador = setInterval(function() {
        milisegundos += 10;
        if (milisegundos >= 1000) { milisegundos = 0; segundos++; }
        if (segundos >= 60) { segundos = 0; minutes++; } 

        let minTxt = String(minutos).padStart(2, '0');
        let segTxt = String(segundos).padStart(2, '0');
        let milTxt = String(milisegundos).padStart(2, '0');

        pantallaTiempo.innerHTML = minTxt + ":" + segTxt + ":" + milTxt;
    }, 10);
};


btnPausar.onclick = function() { 
    clearInterval(temporizador); 
   
};


btnReiniciar.onclick = function() {
    clearInterval(temporizador);
    minutos = 0; segundos = 0; milisegundos = 0;
    pantallaTiempo.innerHTML = "00:00:000";

    btnIniciar.style.display = "inline-block";
    btnPausar.style.display = "none";
    btnReiniciar.style.display = "none";
};


let cajaTexto = document.getElementById("cajaTexto");
let btnMover = document.getElementById("btnMover");
let resultadoDerecha = document.getElementById("resultadoDerecha");

btnMover.onclick = function() {
    resultadoDerecha.innerHTML = cajaTexto.value; 
    cajaTexto.value = ""; 
};