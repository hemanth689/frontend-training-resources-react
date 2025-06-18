import React from 'react';

function Child({ count, onIncrement, onDecrement }) {
    return (
        <div style={{ marginTop: '1rem' }}>
            <h3>Child Component</h3>
            <p>Counter Value: {count}</p>
            <button onClick={onIncrement} style={{ marginRight: '1rem' }}>
                Increment
            </button>
            <button onClick={onDecrement}>Decrement</button>
        </div>
    );
}

export default Child;
