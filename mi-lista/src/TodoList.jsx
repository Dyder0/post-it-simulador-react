import React, { useState, useRef } from "react";
import { TodoItem } from "./TodoItem";

export function TodoList() {

  const [todos, setTodos] = useState([{// mostrar 4 post it en pantallas grandes 
      id: 1,
      titulo: "Terminar prueba",
      descripcion: "fecha limite hasta el 26 de junio",
      importante: false
    },
    {
      id: 2,
      titulo: "Estudiar",
      descripcion: "sistemas operativos y fundamentos de seguridad de la informacion",
      importante: false
    },
    {
      id: 3,
      titulo: "Enviar evaluacion",
      descripcion: "enviar la evaluacion de pan de pruebas de software",
      importante: false
    },
    {
      id: 4,
      titulo: "Comprar",
      descripcion: "alimento para gatos",
      importante: true
    }]);

  const tituloRef = useRef();
  const descripcionRef = useRef();
  const importanteRef = useRef();


  const agregarTarea = () => {

    if (descripcionRef.current.value.trim() === "") {
      alert("El campo descripción es obligatorio");// Verifica la descripción
    }

    const nueva = {
      id: Date.now(),
      titulo: tituloRef.current.value,
      descripcion: descripcionRef.current.value,
      importante: importanteRef.current.checked
    };

    setTodos([...todos, nueva]);

    tituloRef.current.value = "";
    descripcionRef.current.value = "";
    importanteRef.current.checked = false;
  };

  const eliminarTarea = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <>

      <h2 className="text-center mb-4">Post It Simulator</h2>

//para marcar si es importante
<div className="mb-3">
  <label className="form-label">Título</label>
  <input
    type="text"
    className="form-control"
    placeholder="Ingrese un título"
    ref={tituloRef}
  />
</div>

<div className="mb-3">
  <label className="form-label">Descripción</label>
  <textarea
    className="form-control"
    rows="3"
    ref={descripcionRef}
  ></textarea>
</div>

<div className="form-check mb-3">
  <input
    className="form-check-input"
    type="checkbox"
    ref={importanteRef}
    id="importante"
  />
  <label className="form-check-label" htmlFor="importante">
    Importante
  </label>
</div>

<button
  className="btn btn-primary mb-4"
  onClick={agregarTarea}
>
  Agregar

</button>

      <div className="row">

      </div>

      <div className="row">

        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            eliminarTarea={eliminarTarea}
          />
        ))}

      </div>

    </>
  );
}