var txtNumero = document.getElementById("txt_numero_1");
var btnMostrar = document.getElementById("btn_mostrar_tabla");
var btnLimpiar = document.getElementById("btn_limpiar");

var colPares = document.getElementById("col_pares");
var colImpares = document.getElementById("col_impares");

btnMostrar.addEventListener("click", function (event) {

    let num = parseInt(txtNumero.value);

    let pares = "";
    let impares = "";

    // se limita para evitar que se procese una gran cantidad de numeros
    if (0 >= num || num > 1000) {
        colPares.innerHTML = "POR FAVOR INGRESE UN <br> NUMERO  VALIDO (1-1000)";
        colImpares.innerHTML = "";
        return;
    }

    for (let i = 1; i <= num; i++) {

        if (i % 2 === 0) {
            pares += `${i}<br>`;
        } else {
            impares += `${i}<br>`;
        }
    }

    colPares.innerHTML = pares;
    colImpares.innerHTML = impares;
});

btnLimpiar.addEventListener("click", function () {
    txtNumero.value = "";
    colPares.innerHTML = "";
    colImpares.innerHTML = "";
});