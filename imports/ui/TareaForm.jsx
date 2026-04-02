import React, { useState } from 'react';
import { TareasCollection } from '../api/TareasCollection';

export const TareaForm = ({ categorias }) => {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoriaId, setCategoriaId] = useState('');

  const guardarTarea = (e) => {
    e.preventDefault();

    if (!titulo.trim() || !descripcion.trim() || !categoriaId) {
      alert('Completa todos los campos');
      return;
    }

    TareasCollection.insert({
      titulo,
      descripcion,
      categoriaId,
      estado: 'pendiente',
      createdAt: new Date(),
    });

    setTitulo('');
    setDescripcion('');
    setCategoriaId('');
  };

  return (
    <div>
      <h2>Registrar tarea</h2>

      <form className="formulario" onSubmit={guardarTarea}>
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <input
          type="text"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />

        <select
          value={categoriaId}
          onChange={(e) => setCategoriaId(e.target.value)}
        >
          <option value="">Seleccione una categoría</option>

          {categorias.map((categoria) => (
            <option key={categoria._id} value={categoria._id}>
              {categoria.nombre}
            </option>
          ))}
        </select>

        <button className="boton" type="submit">
          Guardar tarea
        </button>
      </form>
    </div>
  );
};