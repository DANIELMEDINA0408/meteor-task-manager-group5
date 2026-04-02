import React from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { CategoriasCollection } from '../api/CategoriasCollection';
import { TareasCollection } from '../api/TareasCollection';
import { CategoriaForm } from './CategoriaForm';
import { TareaForm } from './TareaForm';

export const App = () => {
  const categorias = useTracker(() => {
    return CategoriasCollection.find({}, { sort: { createdAt: -1 } }).fetch();
  });

  const tareas = useTracker(() => {
    return TareasCollection.find({}, { sort: { createdAt: -1 } }).fetch();
  });

  return (
    <div className="app">
      <div className="app-header">
        <h1>Gestor de Tareas</h1>
        <p>
          Proyecto base en Meteor.js + React para continuar con la implementación
          completa del CRUD.
        </p>
      </div>

      <div className="grid">
        <div className="card">
          <CategoriaForm />

          <div className="seccion-completa">
            <h2>Lista de categorías</h2>

            {categorias.length === 0 ? (
              <p className="vacio">No hay categorías registradas.</p>
            ) : (
              <ul className="lista">
                {categorias.map((categoria) => (
                  <li key={categoria._id} className="item">
                    <strong>{categoria.nombre}</strong>
                    <span className="texto-secundario">
                      Color: {categoria.color}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="card">
          <TareaForm categorias={categorias} />

          <div className="seccion-completa">
            <h2>Lista de tareas</h2>

            {tareas.length === 0 ? (
              <p className="vacio">No hay tareas registradas.</p>
            ) : (
              <ul className="lista">
                {tareas.map((tarea) => {
                  const categoria = categorias.find(
                    (c) => c._id === tarea.categoriaId
                  );

                  return (
                    <li key={tarea._id} className="item">
                      <strong>{tarea.titulo}</strong>

                      <div className="texto-secundario">
                        {tarea.descripcion}
                      </div>

                      <div className="texto-secundario">
                        Categoría: {categoria ? categoria.nombre : 'Sin categoría'}
                      </div>

                      <span
                        className={`estado ${
                          tarea.estado === 'completada'
                            ? 'estado-completada'
                            : 'estado-pendiente'
                        }`}
                      >
                        {tarea.estado || 'pendiente'}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};