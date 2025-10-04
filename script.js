let frutas = JSON.parse(localStorage.getItem('frutas')) || []

const input = document.getElementById("fruta")
const boton = document.getElementById("agregar")
const lista = document.getElementById("lista")

function guardarEnLocalStorage() {
    localStorage.setItem('frutas', JSON.stringify(frutas))
}

function renderizarTabla() {
    lista.innerHTML = ''

    frutas.forEach((fruta, index) => {
        const tr = document.createElement("tr")

        const tdIndex = document.createElement("td")
        tdIndex.textContent = index

        const tdValor = document.createElement("td")
        tdValor.textContent = fruta

        const tdAcciones = document.createElement("td")

        const btnEliminar = document.createElement("button")
        btnEliminar.textContent = "Eliminar"
        btnEliminar.className = "btn-eliminar"
        btnEliminar.addEventListener("click", () => eliminarFruta(index))

        const btnEditar = document.createElement("button")
        btnEditar.textContent = "Editar"
        btnEditar.className = "btn-editar"
        btnEditar.addEventListener("click", () => editarFruta(index))

        tdAcciones.appendChild(btnEliminar)
        tdAcciones.appendChild(btnEditar)

        tr.appendChild(tdIndex)
        tr.appendChild(tdValor)
        tr.appendChild(tdAcciones)

        lista.appendChild(tr)
    })    
}

boton.addEventListener("click", () => {
    const fruta = input.value.trim()

    if (fruta) {
        frutas.push(fruta)
        guardarEnLocalStorage()
        renderizarTabla()
        input.value = ''
    }
})

function eliminarFruta(index) {
    frutas.splice(index, 1)
    guardarEnLocalStorage()
    renderizarTabla()
}

function editarFruta(index) {
    const nuevoValor = prompt('Editar fruta:', frutas[index])

    if (nuevoValor && nuevoValor.trim()) {
        frutas.splice(index, 1, nuevoValor.trim())
        guardarEnLocalStorage()
        renderizarTabla()
    }
}

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        boton.click()
    }
})

// Renderizar la tabla inicial con los datos guardados
renderizarTabla()
renderizarTabla()
