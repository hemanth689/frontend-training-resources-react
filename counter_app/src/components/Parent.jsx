import React, { useState } from 'react';
import Child from './Child';

function Parent() {
    const [count, setCount] = useState(0);

    const increment = () => setCount(num => num + 1);
    const decrement = () => setCount(num => num - 1);

    return (
        <div style={{ marginTop: '2rem' }}>
            <h2>Parent Component</h2>
            <Child count={count} onIncrement={increment} onDecrement={decrement} />
        </div>
    );
}

export default Parent;
