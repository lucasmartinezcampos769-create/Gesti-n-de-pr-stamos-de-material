let prestamos = [];
let editando = false;
let indiceEditar = null;

const form = document.getElementById("formPrestamo");
const lista = document.getElementById("listaPrestamos");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombreAlumno = document.getElementById("nombreAlumno").value;
    const material = document.getElementById("material").value;
    const turno = document.querySelector('input[name="turno"]:checked').value;
    const devuelto = document.getElementById("devuelto").checked;

    const prestamo = {
        nombreAlumno,
        material,
        turno,
        devuelto
    };

    if (editando) {
        prestamos[indiceEditar] = prestamo;
        editando = false;
        indiceEditar = null;
    } else {
        prestamos.push(prestamo);
    }

    form.reset();
    mostrarPrestamos();
});

function mostrarPrestamos() {
    lista.innerHTML = "";

    if (prestamos.length === 0) {
        lista.innerHTML = "<p>No hay préstamos registrados</p>";
        return;
    }

    prestamos.forEach((p, index) => {
        const div = document.createElement("div");
        div.classList.add("prestamo");

        div.innerHTML = `
            <p><strong>Alumno:</strong> ${p.nombreAlumno}</p>
            <p><strong>Material:</strong> ${p.material}</p>
            <p><strong>Turno:</strong> ${p.turno}</p>
            <p><strong>Devuelto:</strong> ${p.devuelto ? "Sí" : "No"}</p>

            <div class="botones">
                <button class="editar" onclick="editarPrestamo(${index})">Editar</button>
                <button class="borrar" onclick="borrarPrestamo(${index})">Borrar</button>
            </div>
        `;

        lista.appendChild(div);
    });
}

function borrarPrestamo(index) {
    prestamos.splice(index, 1);
    mostrarPrestamos();
}

function editarPrestamo(index) {
    const p = prestamos[index];

    document.getElementById("nombreAlumno").value = p.nombreAlumno;
    document.getElementById("material").value = p.material;
    document.querySelector(`input[name="turno"][value="${p.turno}"]`).checked = true;
    document.getElementById("devuelto").checked = p.devuelto;

    editando = true;
    indiceEditar = index;
}