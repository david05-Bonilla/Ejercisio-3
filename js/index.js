function Operacion() {

    
    let operacion = document.getElementById("operacion").value
    let number1 = document.getElementById("number1").value
    let number2 = document.getElementById("number2").value
    
    document.getElementById("resultado").textContent = "wjhbfvfbvhhrfvr"

    if (operacion === "suma") {
        number1 + number2
        document.getElementById("resultado").textContent = "el resulado es " + operacion
    } else {
        document.getElementById("resultado").textContent = "ingrese una opercion correcta "
    }
}