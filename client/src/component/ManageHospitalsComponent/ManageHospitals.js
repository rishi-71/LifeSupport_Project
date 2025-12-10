import './ManageDonors.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { hospitalApi } from '../../apiurl'; // Make sure this points to your hospital API

function ManageHospitals() {
  const [hospitals, setHospitals] = useState([]);
  const [filteredHospitals, setFilteredHospitals] = useState([]);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const hospitalsPerPage = 5;

  useEffect(() => {
    fetchHospitals();
  }, []);

  useEffect(() => {
    applySearchSort();
  }, [search, hospitals, sortBy]);

  const fetchHospitals = () => {
    axios.get(hospitalApi + 'fetch') // Hospital fetch endpoint
      .then((res) => {
        setHospitals(res.data);
        setError('');
      })
      .catch(() => setError('Failed to fetch hospitals'));
  };

  const changeStatus = (_id, action) => {
    const update = (statusMsg, statusCode) => {
      axios.patch(hospitalApi + 'update', {
        condition_obj: { _id },
        content_obj: { status: statusCode }
      })
      .then(() => {
        alert(`Hospital ${statusMsg}`);
        fetchHospitals();
      })
      .catch(() => alert(`${statusMsg} failed`));
    };

    if (action === 'verify') update("verified", 1);
    else if (action === 'block') update("blocked", 0);
    else if (action === 'delete') {
      axios.delete(hospitalApi + "delete", { data: { _id } })
        .then(() => {
          alert("Hospital deleted");
          fetchHospitals();
        })
        .catch(() => alert("Deletion failed"));
    }
  };

  const applySearchSort = () => {
    let filtered = [...hospitals];

    if (search) {
      const term = search.toLowerCase();
      filtered = filtered.filter(h =>
        h.name?.toLowerCase().includes(term) ||
        h.email?.toLowerCase().includes(term) ||
        h.city?.toLowerCase().includes(term)
      );
    }

    if (sortBy === 'city') {
      filtered.sort((a, b) => a.city.localeCompare(b.city));
    }

    setFilteredHospitals(filtered);
    setCurrentPage(1);
  };

  // Pagination Logic
  const indexOfLast = currentPage * hospitalsPerPage;
  const indexOfFirst = indexOfLast - hospitalsPerPage;
  const currentHospitals = filteredHospitals.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredHospitals.length / hospitalsPerPage);

  return (
    <div className="manage-donors-container">
      <h1 className="manage-donors-title">Manage Hospitals</h1>

      {error && <div className="alert-error">{error}</div>}

      <div className="controls">
        <input
          type="text"
          placeholder="Search by name/email/city"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort by</option>
          <option value="city">City</option>
        </select>
      </div>

      <div className="table-container">
        <table className="manage-donors-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>City</th>
              <th>Address</th>
              <th>Registered</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentHospitals.length > 0 ? (
              currentHospitals.map((hospital, index) => (
                <tr key={hospital._id}>
                  <td>{indexOfFirst + index + 1}</td>
                  <td>{hospital.name}</td>
                  <td>{hospital.email}</td>
                  <td>{hospital.contactNumber}</td>
                  <td>{hospital.city}</td>
                  <td>{hospital.address}</td>
                  <td>{hospital.info ? new Date(hospital.info).toLocaleDateString() : '-'}</td>
                  <td>
                    {hospital.status === 0 ? (
                      <button className="btn-action green" onClick={() => changeStatus(hospital._id, 'verify')}>Verify</button>
                    ) : (
                      <button className="btn-action orange" onClick={() => changeStatus(hospital._id, 'block')}>Block</button>
                    )}
                  </td>
                  <td>
                    <button className="btn-action red" onClick={() => changeStatus(hospital._id, 'delete')}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="no-data">No hospitals found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            &laquo; Prev
          </button>

          <span>Page {currentPage} of {totalPages}</span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Next &raquo;
          </button>
        </div>
      )}
    </div>
  );
}

export default ManageHospitals;
