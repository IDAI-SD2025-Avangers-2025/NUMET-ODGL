function calcularTotal() {
    let total = 0;

    if (document.getElementById("consulta_1").checked) {
        total = total + 850;
    } else if (document.getElementById("consulta_2").checked) {
        total = total + 700;
    } else if (document.getElementById("consulta_3").checked) {
        total = total + 2000;
    } else if (document.getElementById("consulta_4").checked) {
        total = total + 5000;
    
    }

    let otros = document.querySelector("select").value;
    total = total + Number(otros);

    if (document.getElementById("recetas").checked) {
        total = total + 1000;
    } else {
        total = total + 0;
    }

    if (document.getElementById("ejercicios").checked) {
        total = total + 1000;
    } else {
        total = total + 0;
    }

    if (document.getElementById("revista").checked) {
        total = total + 150;
    } else {
        total = total + 0;
    }

    let pago = document.querySelectorAll("select")[1].value;

    if (pago == "Efectivo  +0%") {
        total = total;
    } else if (pago == "Tarjeta de Credito o Debito +6%") {
        total = total + (total * 0.06);
    } else if (pago == "Transferencia Electronica + 3%") {
        total = total + (total * 0.03);
    
    }

    let nombre = document.getElementById("nombre").value;
    let domicilio = document.getElementById("domicilio").value;
    let factura = document.getElementById("factura").value;

    document.getElementById("resultado").value = total;
    alert("Nombre: " + nombre + " Domicilio: " + domicilio + " Factura: " + factura + " Total: $" + total);
}
