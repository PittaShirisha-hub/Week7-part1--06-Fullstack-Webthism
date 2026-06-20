import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/services"
    );

    setServices(res.data);
  };

  const deleteService = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/services/${id}`
    );

    fetchServices();
  };

  return (
    <div className="container">
      <h1 className="page-title">
        Admin Dashboard
      </h1>

      <table className="booking-table">
        <thead>
          <tr>
            <th>Service</th>
            <th>Price</th>
            <th>Duration</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {services.map((service) => (
            <tr key={service._id}>
              <td>{service.title}</td>

              <td>₹{service.price}</td>

              <td>{service.duration}</td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteService(
                      service._id
                    )
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;