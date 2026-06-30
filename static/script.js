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

const boton = document.getElementById("btnGuardar");

boton.addEventListener("click", async function () {

    const entrenamiento = {
        fecha: document.getElementById("fecha").value,
        minutos: document.getElementById("minutos").value,
        saltos: document.getElementById("saltos").value,
        peso: document.getElementById("peso").value,
        estado: document.getElementById("estado").value,
        observaciones: document.getElementById("observaciones").value
    };

    const respuesta = await fetch("/guardar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(entrenamiento)
    });

    const datos = await respuesta.json();

    alert(datos.mensaje);

    mostrarEntrenamiento(entrenamiento);

    document.getElementById("fecha").value = "";
    document.getElementById("minutos").value = "";
    document.getElementById("saltos").value = "";
    document.getElementById("peso").value = "";
    document.getElementById("estado").value = "Excelente";
    document.getElementById("observaciones").value = "";
});