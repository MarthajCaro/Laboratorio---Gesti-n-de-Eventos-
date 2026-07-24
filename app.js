const turnos = [
    {
        codigo: "A-001",
        nombre: "Maria",
        tramite: "Vacunacion",
        modulo: "Modulo 1",
        atendido: false
    },
    {
        codigo: "A-002",
        nombre: "Nicolas",
        tramite: "Medicina General",
        modulo: "Modulo 2",
        atendido: false
    },
    {
        codigo: "A-003",
        nombre: "Santiago",
        tramite: "Laboratorio",
        modulo: "Modulo 3",
        atendido: false
    },
    {
        codigo: "A-004",
        nombre: "Jose",
        tramite: "Rayos X",
        modulo: "Modulo 4",
        atendido: false
    },
    {
        codigo: "A-005",
        nombre: "Elsa",
        tramite: "Ecografía",
        modulo: "Modulo 5",
        atendido: false
    },
    {
        codigo: "A-006",
        nombre: "Diego",
        tramite: "Endocrino",
        modulo: "Modulo 6",
        atendido: false
    }
];

const visorNumero = document.getElementById("visornumero");
const visorModulo = document.getElementById("visorModulo");
const contadorFila = document.getElementById("contadorFila");
const listaEspera = document.getElementById("listaEspera");
const btnLlamar = document.getElementById("btnLlamar");

btnLlamar.addEventListener("click", llamarSiguiente);

function llamarSiguiente() {
    if (turnos.length === 0) return;

    const turno = turnos.shift();

    visorNumero.textContent = turno.codigo;
    visorModulo.textContent = turno.modulo;

    actualizarLista();
}

function actualizarLista() {
    listaEspera.innerHTML = "";

    for (let t of turnos) {
        const li = document.createElement("li");
        li.textContent = t.codigo + " - " + t.nombre;
        listaEspera.appendChild(li);
    }

    contadorFila.textContent = turnos.length;
}


actualizarLista();