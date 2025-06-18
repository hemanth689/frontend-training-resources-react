import { useState } from 'react';
import './App.css';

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
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    email: '',
    password: '',
    gender: '',
    state: '',
    country: '',
    image: '',
    termsAccepted: false
  });

  const handleChange = (e) => {
    //console.log(e);
    const { name, value, type, checked, files } = e.target;
    if (type === 'checkbox') {
      setFormData({ ...formData, [name]: checked });
    } else if (type === 'file') {
      setFormData({ ...formData, image: files[0]?.name || '' });
    } else if (type === 'radio') {
      setFormData({ ...formData, gender: value });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  function Apply() {
    const existingData = JSON.parse(localStorage.getItem('users')) || [];
    existingData.push(formData);

    localStorage.setItem('users', JSON.stringify(existingData));
    alert('Registration Successfull!');
  }

  return (
    <div>
      <h1>Registration Form</h1>
      <form>
        <div>
          <table>
            <tbody>
              {inputFields.map(({ id, label, type }) => (
                <tr>
                  <td>
                    <label htmlFor={id}>{label}</label>
                  </td>
                  <td>
                    <input type={type} id={id} name={id} onChange={handleChange} />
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
                <input type="radio" name="gender" value={gender} onChange={handleChange} />
                {gender}
              </label>
              <br />
            </>
          ))}
          <br /><br />

          <label htmlFor="state">State</label>
          <select id="state" name="state" className="state" onChange={handleChange}>
            <option value="">select</option>
            {states.map((state) => (
              <option value={state}>{state}</option>
            ))}
          </select>
          <br /><br />

          <label htmlFor="country">Country</label>
          <select id="country" name="country" className="country" onChange={handleChange}>
            <option value="">select</option>
            {countries.map((country) => (
              <option value={country}>{country}</option>
            ))}
          </select>
          <br /><br />

          <label htmlFor="file">Upload Your Image</label>
          <br />
          <input type="file" id="file" name="image" onChange={handleChange} />
          <br /><br />

          <label htmlFor="t&c">
            <input type="checkbox" id="t&c" name="termsAccepted" onChange={handleChange} />
            I have read and agree to terms and conditions.
          </label>
          <br /><br />

          <button type="submit" onClick={Apply}>Apply</button>
          <button type="reset">Reset</button>
        </div>
      </form>
    </div>
  );
}

export default App;
