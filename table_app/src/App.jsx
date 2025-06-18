import './App.css';

const users = [
  { firstName: "Hemanth", lastName: "Kumar", age: 22, gender: "Male", email: "hk@gmail.com", address: "AndhraPradesh" },
  { firstName: "Sai", lastName: "Kiran", age: 23, gender: "Male", email: "sk@gmail.com", address: "Tamilnadu" },
  { firstName: "Madhu", lastName: "Varun", age: 22, gender: "Male", email: "mv@gmail.com", address: "Madhya Pradesh" },
  { firstName: "Sushanth", lastName: "Singh", age: 35, gender: "Male", email: "ss@gmail.com", address: "Mumbai" },
  { firstName: "Raja", lastName: "Sekhar", age: 30, gender: "Male", email: "rs@gmail.com", address: "Bangalore" },
];

const tableClasses = ["", "table1", "table2", "table3", "table4", "table5"];

const Tables = () => {
  return (
    <div>
      <h1>Tables</h1>

      {tableClasses.map((cls) => (
        <table className={cls}>
          <thead>
            <tr>
              {cls === "table4" || cls === "table5" ? (
                <>
                  <th colSpan="2">Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>EmailId</th>
                  <th>Address</th>
                </>
              ) : (
                <>
                  <th>FirstName</th>
                  <th>LastName</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>EmailId</th>
                  <th>Address</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.age}</td>
                <td>{user.gender}</td>
                <td>{user.email}</td>
                <td>{user.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
};

export default Tables;
