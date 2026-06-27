function mostrarEntrenamiento(entrenamiento) {

    const lista = document.getElementById("listaEntrenamientos");

    const tarjeta = document.createElement("div");

    tarjeta.innerHTML = `
        <h3>⚽ Entrenamiento</h3>

        <p>📅 Fecha: ${entrenamiento.fecha}</p>
        <p>⏱️ Minutos: ${entrenamiento.minutos}</p>
        <p>🔢 Saltos: ${entrenamiento.saltos}</p>
        <p>⚖️ Peso: ${entrenamiento.peso} kg</p>
        <p>😊 Estado: ${entrenamiento.estado}</p>
        <p>📝 Observaciones: ${entrenamiento.observaciones}</p>
    `;

    tarjeta.style.background = "#2a2a2a";
    tarjeta.style.padding = "15px";
    tarjeta.style.marginTop = "15px";
    tarjeta.style.borderRadius = "10px";

    lista.appendChild(tarjeta);
}


function actualizarEstadisticas() {

    let entrenamientos =
        JSON.parse(localStorage.getItem("entrenamientos")) || [];

    let totalEntrenamientos = entrenamientos.length;
    let totalSaltos = 0;
    let totalMinutos = 0;
    let ultimoPeso = 0;

    for (let entrenamiento of entrenamientos) {

        totalSaltos += Number(entrenamiento.saltos);
        totalMinutos += Number(entrenamiento.minutos);

        ultimoPeso = entrenamiento.peso;
    }

    document.getElementById("totalEntrenamientos").textContent =
        "Entrenamientos: " + totalEntrenamientos;

    document.getElementById("totalSaltos").textContent =
        "Saltos acumulados: " + totalSaltos;

    document.getElementById("totalMinutos").textContent =
        "Minutos acumulados: " + totalMinutos;

    document.getElementById("ultimoPeso").textContent =
        "Último peso: " + ultimoPeso + " kg";
}


// Cargar entrenamientos guardados
let entrenamientosGuardados =
    JSON.parse(localStorage.getItem("entrenamientos")) || [];

for (let entrenamiento of entrenamientosGuardados) {
    mostrarEntrenamiento(entrenamiento);
}

actualizarEstadisticas();


// Botón Guardar
const boton = document.getElementById("btnGuardar");

boton.addEventListener("click", function() {

    const fecha = document.getElementById("fecha").value;
    const minutos = document.getElementById("minutos").value;
    const saltos = document.getElementById("saltos").value;
    const peso = document.getElementById("peso").value;
    const estado = document.getElementById("estado").value;
    const observaciones =
        document.getElementById("observaciones").value;

    const entrenamiento = {
        fecha: fecha,
        minutos: minutos,
        saltos: saltos,
        peso: peso,
        estado: estado,
        observaciones: observaciones
    };

    let entrenamientos =
        JSON.parse(localStorage.getItem("entrenamientos")) || [];

    entrenamientos.push(entrenamiento);

    localStorage.setItem(
        "entrenamientos",
        JSON.stringify(entrenamientos)
    );

    mostrarEntrenamiento(entrenamiento);

    actualizarEstadisticas();

    document.getElementById("fecha").value = "";
    document.getElementById("minutos").value = "";
    document.getElementById("saltos").value = "";
    document.getElementById("peso").value = "";
    document.getElementById("estado").value = "Excelente";
    document.getElementById("observaciones").value = "";

});


// Botón Borrar
const btnBorrar = document.getElementById("btnBorrar");

btnBorrar.addEventListener("click", function() {

    if (confirm("¿Seguro que quieres borrar todos los entrenamientos?")) {

        localStorage.removeItem("entrenamientos");

        document.getElementById("listaEntrenamientos").innerHTML = "";

        actualizarEstadisticas();

        alert("Entrenamientos borrados correctamente");
    }

});
