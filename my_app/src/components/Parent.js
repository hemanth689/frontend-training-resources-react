import React, { useState } from 'react';
import ChildComponent from './Child';

function App() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>Parent Component</h2>
            <button onClick={() => setCount(count + 1)}>Increase Count</button>
            <ChildComponent currentCount={count} />
        </div>
    );
}

export default App;
