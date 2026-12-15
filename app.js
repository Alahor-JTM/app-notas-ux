const formNota = document.getElementById("form-nota");
const tituloInput = document.getElementById("titulo-nota");
const categoriaSelect = document.getElementById("categoria-nota");
const contenidoTextarea = document.getElementById("contenido-nota");
const btnLimpiar = document.getElementById("btn-limpiar");
const btnDeshacer = document.getElementById("btn-deshacer");
const listaNotas = document.getElementById("lista-notas");
const estadoApp = document.getElementById("estado-app");

let notas = [];
let ultimaNotaEliminada = null;

function setEstado(texto, tipo = "info") {
  estadoApp.textContent = texto;
  estadoApp.className = `mensaje ${tipo}`;
}

function renderizarNotas() {
  listaNotas.innerHTML = "";

  if (notas.length === 0) {
    const vacio = document.createElement("li");
    vacio.className = "ayuda";
    vacio.textContent = "Aún no tienes notas guardadas.";
    listaNotas.appendChild(vacio);
    return;
  }

  notas.forEach((nota) => {
    const item = document.createElement("li");
    item.className = "nota-item";

    const info = document.createElement("div");

    const meta = document.createElement("p");
    meta.className = "nota-meta";
    meta.textContent = `Categoría: ${nota.categoria}`;

    const titulo = document.createElement("h3");
    titulo.className = "nota-titulo";
    titulo.textContent = nota.titulo;

    const texto = document.createElement("p");
    texto.className = "nota-texto";
    texto.textContent = nota.contenido;

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.className = "btn-eliminar";
    btnEliminar.textContent = "Eliminar";
    btnEliminar.setAttribute("aria-label", `Eliminar nota ${nota.titulo}`);

    btnEliminar.addEventListener("click", () => {
      const confirmar = confirm(`¿Deseas eliminar la nota "${nota.titulo}"?`);
      if (!confirmar) {
        setEstado("Eliminación cancelada.", "info");
        return;
      }

      ultimaNotaEliminada = nota;
      notas = notas.filter((n) => n.id !== nota.id);
      btnDeshacer.hidden = false;
      renderizarNotas();
      setEstado(`Nota "${nota.titulo}" eliminada. Puedes deshacer esta acción.`, "info");
    });

    info.appendChild(meta);
    info.appendChild(titulo);
    info.appendChild(texto);
    item.appendChild(info);
    item.appendChild(btnEliminar);
    listaNotas.appendChild(item);
  });
}

formNota.addEventListener("submit", (evento) => {
  evento.preventDefault();
  formNota.classList.add("validado");

  const titulo = tituloInput.value.trim();
  const categoria = categoriaSelect.value.trim();
  const contenido = contenidoTextarea.value.trim();

  if (!titulo || !categoria || !contenido) {
    setEstado("No se puede guardar una nota vacía. Completa título, categoría y contenido.", "error");
    if (!titulo) tituloInput.focus();
    else if (!categoria) categoriaSelect.focus();
    else contenidoTextarea.focus();
    return;
  }

  const nuevaNota = {
    id: Date.now(),
    titulo,
    categoria,
    contenido
  };

  notas.unshift(nuevaNota);
  formNota.reset();
  formNota.classList.remove("validado");
  renderizarNotas();
  setEstado("Nota agregada.", "exito");
});

btnLimpiar.addEventListener("click", () => {
  const tieneTexto =
    tituloInput.value.trim() !== "" ||
    categoriaSelect.value.trim() !== "" ||
    contenidoTextarea.value.trim() !== "";

  if (tieneTexto && !confirm("¿Seguro que deseas limpiar los campos actuales?")) {
    setEstado("Limpieza cancelada.", "info");
    return;
  }

  formNota.reset();
  formNota.classList.remove("validado");
  setEstado("Campos limpiados.", "info");
});

btnDeshacer.addEventListener("click", () => {
  if (!ultimaNotaEliminada) return;

  notas.unshift(ultimaNotaEliminada);
  const restaurada = ultimaNotaEliminada.titulo;
  ultimaNotaEliminada = null;
  btnDeshacer.hidden = true;
  renderizarNotas();
  setEstado(`Nota "${restaurada}" restaurada.`, "exito");
});

renderizarNotas();