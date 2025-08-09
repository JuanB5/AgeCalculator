function mostrarFecha() {
    const fechaInput = document.getElementById("fecha").value;

    if (!fechaInput) {
    document.getElementById("fechaTexto").textContent = "Hi! Send ur birthday.";
    return;
    }

    const fechaNacimiento = new Date(fechaInput);
    const fechaActual = new Date();

    let anios = fechaActual.getFullYear() - fechaNacimiento.getFullYear();

    let meses = fechaActual.getMonth() - fechaNacimiento.getMonth();

    if (meses < 0 || (meses === 0 && fechaActual.getDate() < fechaNacimiento.getDate())) {
        anios--;
        meses += 12;
    } 

    document.getElementById("fechaTexto").textContent = `You are ${anios} years ${meses} months old`;
}