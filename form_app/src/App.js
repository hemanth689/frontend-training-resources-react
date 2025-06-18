import './form.css';

const inputFields = [
  { id: 'fname', label: 'FirstName', type: 'text' },
  { id: 'lname', label: 'LastName', type: 'text' },
  { id: 'email', label: 'Email Id', type: 'text' },
  { id: 'password', label: 'Password', type: 'password' }
];
const genders = ['Male', 'Female', 'Other'];
const states = [
  'AndhraPradesh',
  'Telangana',
  'Karnataka',
  'Tamilnadu',
  'Maharashtra',
  'Kerala',
  'Punjab'
];
const countries = [
  'India',
  'USA',
  'Japan',
  'Russia',
  'South Africa',
  'Australia',
  'Bangladesh'
];

function App() {
  return (
    <div>
      <h1>Registration Form</h1>
      <form action="submit.html">
        <div>
          <table>
            <tbody>
              {inputFields.map(({ id, label, type }) => (
                <tr>
                  <td>
                    <label htmlFor={id}>{label}</label>
                  </td>
                  <td>
                    <input type={type} id={id} name={id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <br />

          <label htmlFor="gender">Gender</label>
          <br /><br />
          {genders.map((gender) => (
            <>
              <label>
                <input type="radio" name="gender" />
                {gender}
              </label>
              <br />
            </>
          ))}
          <br /><br />

          <label htmlFor="state">State</label>
          <select id="state" name="state" className="state">
            <option value="">select</option>
            {states.map((state) => (
              <option value={state}>{state}</option>
            ))}
          </select>
          <br /><br />

          <label htmlFor="country">Country</label>
          <select id="country" name="country" className="country">
            <option value="">select</option>
            {countries.map((country) => (
              <option value={country}>{country}</option>
            ))}
          </select>
          <br /><br />

          <label htmlFor="file">Upload Your Image</label>
          <br />
          <input type="file" id="file" name="image" />
          <br /><br />

          <label htmlFor="t&c">
            <input type="checkbox" id="t&c" name="t&c" />
            I have read and agree to terms and conditions.
          </label>
          <br /><br />

          <button type="submit">Apply</button>
          <button type="reset">Reset</button>
        </div>
      </form>
    </div>
  );
}

export default App;

