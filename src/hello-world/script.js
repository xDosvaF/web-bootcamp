const BtnAgregarTarea = document.querySelector("#btn-agregar-tarea");
let InputListarTarea = document.querySelector("#input-listar-tarea");
const ListaPadre = document.querySelector("#lista-padre");

// Lista de tareas json
let myJson = [];

// Evento para agregar tareas a la Lista
BtnAgregarTarea.addEventListener("click", () => {
  if (InputListarTarea.value.trim() === "") {
    return alert("Escribe una tarea");
  }
  AgregarTarea(InputListarTarea.value);
  InputListarTarea.value = "";
});

// Función para crear lista
function CrearLista(tarea) {

  let newList = document.createElement("li");
  newList.className = "lista-hijo";

  let dataTarea = document.createElement("p");
  dataTarea.textContent = tarea;

  newList.appendChild(dataTarea);
  BotonEliminar(newList, tarea)
  ListaPadre.appendChild(newList);

  alert("Creado con éxito!");
}

// Función para agregar la tarea en myJson
function AgregarTarea(tarea) {
  // Verificamos si myJson está vacío
  if (myJson.length > 0) {
    //Validamos que no se repita la tarea
    let TareaDuplicada = myJson.some(t => t.name === tarea);

    if (TareaDuplicada) {
      return alert("Ya existe una tarea con este nombre");
    }
  }

  let newTarea = {
    "name": tarea
  }

  myJson.push(newTarea);
  CrearLista(tarea);
  console.log(myJson)
}

function BotonEliminar(lista, tarea) {
  const Eliminar = document.createElement("button");
  Eliminar.className = "boton-eliminar";
  Eliminar.textContent = "X";

  Eliminar.addEventListener("click", () => {
    let pos = myJson.findIndex(t => t.name === tarea);
    myJson.splice(pos);

    lista.remove();
  });
  lista.appendChild(Eliminar);
}
