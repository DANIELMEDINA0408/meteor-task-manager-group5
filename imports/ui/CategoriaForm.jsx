import React, { useState } from 'react';
import { CategoriasCollection } from '../api/CategoriasCollection';

export const CategoriaForm = () => {
  const [nombre, setNombre] = useState('');
  const [color, setColor] = useState('');

  const guardarCategoria = (e) => {
    e.preventDefault();

    if (!nombre.trim() || !color.trim()) {
      alert('Completa todos los campos');
      return;
    }

    CategoriasCollection.insert({
      nombre,
      color,
      createdAt: new Date(),
    });

    setNombre('');
    setColor('');
  };

  return (
    <div>
      <h2>Registrar categoría</h2>

      <form className="formulario" onSubmit={guardarCategoria}>
        <input
          type="text"
          placeholder="Nombre de la categoría"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="text"
          placeholder="Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <button className="boton" type="submit">
          Guardar categoría
        </button>
      </form>
    </div>
  );
};