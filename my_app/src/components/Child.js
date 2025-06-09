import React from 'react';

function Child(props) {
    return (
        <div>
            <h3>Child Component</h3>
            <p>The count from parent is: {props.currentCount}</p>
        </div>
    );
}

export default Child;
