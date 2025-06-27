import React from 'react';
import useFetch from './components/useFetch';

function App() {
  const url = "https://jsonplaceholder.typicode.com/todos";
  const [data] = useFetch(url);

  return (
    <>
      {data &&
        data.map((item) => {
          return <p key={item.id}>{item.title}</p>;
        })}
    </>
  );
}

export default App
