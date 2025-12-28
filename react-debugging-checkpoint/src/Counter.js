// COUNTER.JS - Composant compteur

import React from "react";

const Counter = ({ value, onUpdate }) => {
  const increment = () => {
    // Ce bug se manifestera car value est une string
    onUpdate(value + 1);
  };

  const decrement = () => {
    onUpdate(value - 1);
  };

  return (
    <div className="counter">
      <h3>Valeur actuelle: {value}</h3>
      <p>Type de value: {typeof value}</p>

      <div className="counter-buttons">
        <button onClick={decrement}>➖ Décrémenter</button>
        <button onClick={increment}>➕ Incrémenter</button>
      </div>
    </div>
  );
};

export default Counter;
