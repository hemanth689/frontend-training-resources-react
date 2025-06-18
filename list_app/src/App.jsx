import './App.css'

const items = ['coffee', 'Tea', 'Milk', 'Green Tea'];

const unorderedTypes = [
  {  type:'default marker', style:{listStyleType:'disc'} },
  {  type:'circle marker', style:{listStyleType:'circle'} },
  {  type:'square marker', style:{listStyleType:'square'} }
];

const orderedTypes = [
  {  label:'default numbers', type:"" },
  {  label:'capital alphabets', type:"A" },
  {  label:'small alphabets', type:"a" },
  {  label:'capital roman numbers', type:"I" },
  {  label:'small roman numbers', type:"i" }
];

const descriptions = [
  'A strong, hot drink made from roasted coffee beans.',
  'A refreshing drink made by infusing tea leaves in hot water.',
  'A white liquid from cows, rich in calcium and nutrients.',
  'A light tea known for its health benefits and antioxidants.'
];
  
function App() {
  return (
    <>
      <h1>Different types of lists</h1>
      <div className="container">
        <div>
          <h3>Unordered lists</h3>
          {unorderedTypes.map((data) => (
            <div>
              <p>list with {data.type}</p>
              <ul style = {data.style}>
                {items.map((item) => (
                  <li>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <h3>Ordered lists</h3>
          {orderedTypes.map((data) => (
            <div>
              <p>list with {data.label}</p>
              <ol type = {data.type}>
                {items.map((item) => (
                  <li>{item}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div>
          <h3>Description lists</h3>
          <dl>
              {items.map((item) => (
                <div>
                  <dt>{item}</dt>
                  <dd>- {descriptions[i]}</dd>
                </div>
              ))}
          </dl>
        </div>
      </div>
    </>
  )
}

export default App;
