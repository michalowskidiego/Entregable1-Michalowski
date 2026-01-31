const deportes = ["futbol", "padel", "escalada"]
const precios = [5000, 12000, 15000]

let deportesJugados = []
let total = 0

function mostrarDeportes() {
    let mensaje = "Deportes disponibles:\n";

    for (const deporte of deportes) {
        mensaje += (deporte + "\n")
    }

    alert(mensaje)
}

function seleccionarDeporte() {
    let menu = parseInt(prompt("Elija una opcion: \n 1-futbol \n 2-padel \n 3-escalada"))

    switch(menu) {
        case 1:
                alert("Usted selecciono futbol")
                total += precios[0]
                deportesJugados.push("futbol")
                break
        case 2:
                alert("Usted selecciono padel")
                total += precios[1]
                deportesJugados.push("padel")
                break
        case 3:
                alert("Usted selecciono escalada")
                total += precios[2]
                deportesJugados.push("escalada")
                break
        default:
            alert("Ingresó una opcion inválida")
    }

}

function mostrarResumen() {

    let cierre = ""

    for (const deporte of deportesJugados) {
        cierre += "- " + deporte + "\n"
    }

    alert("Deportes jugados:\n" + cierre)

    alert("Cantidad de deportes jugados: " + deportesJugados.length + "\n  Total a pagar: " + total)
}

alert("Bienvenido al club de deportes")

let continuar = true

while (continuar) {
    mostrarDeportes()
    seleccionarDeporte()
    continuar = confirm("¿Desea jugar otro deporte?")
}

mostrarResumen()