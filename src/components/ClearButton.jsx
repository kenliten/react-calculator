import React from 'react';
import '../styles/clear-button.css';

function ClearButton({ children, handleClick }) {
    return (
        <div className="clear-button" onClick={() => handleClick()}>
            { children }
        </div>
    );
}

export default ClearButton;
