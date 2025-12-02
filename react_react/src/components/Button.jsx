// Button.js
import React from 'react';
import './Button.css';

function Button({ type, label, onClick }) {
  const className = `btn ${type}`; // dynamically apply type (primary, secondary, danger)
  return <button className={className} onClick={onClick}>{label}</button>;
}

export default Button;