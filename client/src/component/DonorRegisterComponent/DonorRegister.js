import './DonorRegister.css';
import { useState } from 'react';
import axios from 'axios';

function DonorRegister() {
  const [section, setSection] = useState('donor'); // donor or hospital
  const [output, setOutput] = useState(null);

  const [donorForm, setDonorForm] = useState({
    name: '',
    email: '',
    password: '',
    mobile: '',
    address: '',
    city: '',
    gender: '',
    bloodGroup: '',
    available: true,
  });

  const [hospitalForm, setHospitalForm] = useState({
    name: '',
    email: '',
    password: '',
    contactNumber: '',
    address: '',
    city: '',
  });

  const handleChange = (e, type) => {
    const { name, value, type: inputType, checked } = e.target;
    if (type === 'donor') {
      setDonorForm((prev) => ({
        ...prev,
        [name]: inputType === 'checkbox' ? checked : value,
      }));
    } else {
      setHospitalForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async () => {
    try {
      if (section === 'donor') {
        const { name, email, password, mobile, address, city, gender, bloodGroup } = donorForm;
        if (!name || !email || !password || !mobile || !address || !city || !gender || !bloodGroup)
          return setOutput('Please fill all donor fields.');

        const res = await axios.post('http://localhost:3001/donor/register', {
          ...donorForm,
          donorType: 'blood', // can be changed dynamically if organ option added
        });

        if (res.status === 201) {
          setOutput('Donor registered successfully. Check email for verification.');
        }
      } else {
        const { name, email, password, contactNumber, address, city } = hospitalForm;
        if (!name || !email || !password || !contactNumber || !address || !city)
          return setOutput('Please fill all hospital fields.');

        const res = await axios.post('http://localhost:3001/hospital/register', hospitalForm);

        if (res.status === 201) {
          setOutput('Hospital registered successfully. Check email for verification.');
        }
      }
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.status) {
        setOutput(err.response.data.status);
      } else {
        setOutput('Registration failed. Possibly email already exists.');
      }
    }
  };

  return (
    <div className="register-container container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">
          <div className="form-card bg-white p-4 shadow rounded">
            <div className="text-center mb-4">
              <button
                className={`btn btn-outline-primary me-2 ${section === 'donor' ? 'active' : ''}`}
                onClick={() => setSection('donor')}
              >
                Donor
              </button>
              <button
                className={`btn btn-outline-primary ${section === 'hospital' ? 'active' : ''}`}
                onClick={() => setSection('hospital')}
              >
                Hospital
              </button>
            </div>

            {output && <div className="alert alert-info">{output}</div>}

            {section === 'donor' && (
              <>
                <h2 className="mb-4 text-center">Donor Registration</h2>
                <div className="row">
                  {/* Donor Fields */}
                  <div className="col-md-6 mb-3">
                    <label>Name</label>
                    <input
                      className="form-control"
                      name="name"
                      value={donorForm.name}
                      onChange={(e) => handleChange(e, 'donor')}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Email</label>
                    <input
                      className="form-control"
                      type="email"
                      name="email"
                      value={donorForm.email}
                      onChange={(e) => handleChange(e, 'donor')}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Password</label>
                    <input
                      className="form-control"
                      type="password"
                      name="password"
                      value={donorForm.password}
                      onChange={(e) => handleChange(e, 'donor')}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Mobile</label>
                    <input
                      className="form-control"
                      name="mobile"
                      value={donorForm.mobile}
                      onChange={(e) => handleChange(e, 'donor')}
                    />
                  </div>
                  <div className="col-12 mb-3">
                    <label>Address</label>
                    <textarea
                      className="form-control"
                      name="address"
                      value={donorForm.address}
                      onChange={(e) => handleChange(e, 'donor')}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>City</label>
                    <select
                      className="form-control"
                      name="city"
                      value={donorForm.city}
                      onChange={(e) => handleChange(e, 'donor')}
                    >
                      <option value="">Select City</option>
                      <option>Indore</option>
                      <option>Bhopal</option>
                      <option>Ujjain</option>
                      <option>Dewas</option>
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Gender</label>
                    <div className="d-flex gap-3">
                      {['M', 'F', 'Other'].map((g) => (
                        <label key={g}>
                          <input
                            type="radio"
                            name="gender"
                            value={g}
                            checked={donorForm.gender === g}
                            onChange={(e) => handleChange(e, 'donor')}
                          />{' '}
                          {g}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Blood Group</label>
                    <select
                      className="form-control"
                      name="bloodGroup"
                      value={donorForm.bloodGroup}
                      onChange={(e) => handleChange(e, 'donor')}
                    >
                      <option value="">Select Blood Group</option>
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                        <option key={bg}>{bg}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mb-3 form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="available"
                      checked={donorForm.available}
                      onChange={(e) => handleChange(e, 'donor')}
                    />
                    <label className="form-check-label">Available for donation</label>
                  </div>
                </div>
              </>
            )}

            {section === 'hospital' && (
              <>
                <h2 className="mb-4 text-center">Hospital Registration</h2>
                <div className="row">
                  {/* Hospital Fields */}
                  <div className="col-md-6 mb-3">
                    <label>Hospital Name</label>
                    <input
                      className="form-control"
                      name="name"
                      value={hospitalForm.name}
                      onChange={(e) => handleChange(e, 'hospital')}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Email</label>
                    <input
                      className="form-control"
                      type="email"
                      name="email"
                      value={hospitalForm.email}
                      onChange={(e) => handleChange(e, 'hospital')}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Password</label>
                    <input
                      className="form-control"
                      type="password"
                      name="password"
                      value={hospitalForm.password}
                      onChange={(e) => handleChange(e, 'hospital')}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Contact Number</label>
                    <input
                      className="form-control"
                      name="contactNumber"
                      value={hospitalForm.contactNumber}
                      onChange={(e) => handleChange(e, 'hospital')}
                    />
                  </div>
                  <div className="col-12 mb-3">
                    <label>Address</label>
                    <textarea
                      className="form-control"
                      name="address"
                      value={hospitalForm.address}
                      onChange={(e) => handleChange(e, 'hospital')}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>City</label>
                    <select
                      className="form-control"
                      name="city"
                      value={hospitalForm.city}
                      onChange={(e) => handleChange(e, 'hospital')}
                    >
                      <option value="">Select City</option>
                      <option>Indore</option>
                      <option>Bhopal</option>
                      <option>Ujjain</option>
                      <option>Dewas</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <button className="btn btn-brownish-red w-100 mt-3" onClick={handleSubmit}>
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DonorRegister;
