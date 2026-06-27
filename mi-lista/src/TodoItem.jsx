import React from "react";

export function TodoItem({ todo, eliminarTarea }) {

  return (

    <div className="col-md-3 mb-4">
      <div
        className="card h-100"
        style={{
          backgroundColor: todo.importante ? "#EC7063" : "#FFFFCC"
        }}
      >

        <div className="card-body d-flex justify-content-end">

          <button // Botón para eliminar el Post-it
            className="btn btn-danger btn-sm"
            style={{
              width: "35px",
              height: "35px",
              padding: 0
            }}
            onClick={() => eliminarTarea(todo.id)}
          >
            X
          </button>

        </div>

        <div className="card-body">

          <h5>{todo.titulo}</h5>

          <p>{todo.descripcion}</p>

        </div>

      </div>

    </div>

  );
}