function iniciarJuego() {
    let botonMascotaJugador = document.getElementById("boton-seleccionar-mascota") 
    botonMascotaJugador.addEventListener("click", seleccionarMascotaJugador)
}

function seleccionarMascotaJugador() {
    alert("Seleccionaste a tu mascota")
}

window.addEventListener("load", iniciarJuego)
