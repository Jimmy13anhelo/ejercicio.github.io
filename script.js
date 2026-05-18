function calcularYMostrar() {
    // Obtener los datos del HTML
    const txtNombre = document.getElementById('nombre').value;
    const numSueldo = parseFloat(document.getElementById('sueldo').value);

    // Validar que los campos no estén vacíos ni sean negativos
    if (txtNombre.trim() === "" || isNaN(numSueldo) || numSueldo < 0) {
        alert("Por favor, complete los campos con datos válidos.");
        return;
    }

    // Variables de cálculo
    let tasa = 0;
    let estadoTributario = "";

    // Evaluar los rangos solicitados
    if (numSueldo <= 1500) {
        tasa = 0;
        estadoTributario = "Exonerado";
    } else if (numSueldo <= 3000) {
        tasa = 0.05;
        estadoTributario = "Impuesto bajo";
    } else if (numSueldo <= 5000) {
        tasa = 0.10;
        estadoTributario = "Impuesto medio";
    } else if (numSueldo <= 8000) {
        tasa = 0.15;
        estadoTributario = "Impuesto alto";
    } else {
        tasa = 0.20;
        estadoTributario = "Impuesto muy alto";
    }

    // Operaciones matemáticas
    const calculoImpuesto = numSueldo * tasa;
    const calculoSueldoNeto = numSueldo - calculoImpuesto;

    // Enviar los resultados a la tabla del HTML
    document.getElementById('outNombre').innerText = txtNombre;
    document.getElementById('outSueldo').innerText = "S/ " + numSueldo.toFixed(2);
    document.getElementById('outPorcentaje').innerText = (tasa * 100) + "%";
    document.getElementById('outMontoImpuesto').innerText = "S/ " + calculoImpuesto.toFixed(2);
    document.getElementById('outSueldoNeto').innerText = "S/ " + calculoSueldoNeto.toFixed(2);
    document.getElementById('outEstado').innerText = estadoTributario;

    // Hacer visible la tabla de resultados
    document.getElementById('tablaResultados').style.display = 'table';
}