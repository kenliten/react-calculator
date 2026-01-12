import React from 'react';
import '../styles/button.css';

function Button({ children, handleClick }) {
    const isOperator = (value) => isNaN(value) && (value !== '.') && (value !== '=');

    return (
        <div
            className={`button-container${isOperator(children) ? ' operator': ''}`}
            onClick={() => handleClick(children)}
        >
            <span>{children}</span>
        </div>
    );
}

export default Button;
