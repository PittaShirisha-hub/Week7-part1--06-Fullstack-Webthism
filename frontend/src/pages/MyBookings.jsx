import { useEffect, useState } from "react";
import axios from "axios";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/bookings"
      );
      setBookings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/bookings/${id}`
      );

      fetchBookings();
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/bookings/${id}`,
        { status }
      );

      fetchBookings();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">
        My Bookings
      </h1>

      {/* Dashboard Cards */}

      <div className="dashboard-cards">
        <div className="card">
          <h2>{bookings.length}</h2>
          <p>Total Bookings</p>
        </div>

        <div className="card">
          <h2>
            {
              bookings.filter(
                (b) => b.status === "Pending"
              ).length
            }
          </h2>
          <p>Pending</p>
        </div>

        <div className="card">
          <h2>
            {
              bookings.filter(
                (b) => b.status === "Confirmed"
              ).length
            }
          </h2>
          <p>Confirmed</p>
        </div>

        <div className="card">
          <h2>
            {
              bookings.filter(
                (b) => b.status === "Completed"
              ).length
            }
          </h2>
          <p>Completed</p>
        </div>

        <div className="card">
          <h2>
            {
              bookings.filter(
                (b) => b.status === "Cancelled"
              ).length
            }
          </h2>
          <p>Cancelled</p>
        </div>
      </div>

      {/* Table */}

      <table className="booking-table">
        <thead>
          <tr>
            <th>Service</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr key={booking._id}>
              <td>
                {booking.serviceId?.title}
              </td>

              <td>
                {booking.bookingDate}
              </td>

              <td>
                {booking.timeSlot}
              </td>

              <td>
                <span
                  className={
                    booking.status ===
                    "Confirmed"
                      ? "status-confirmed"
                      : booking.status ===
                        "Completed"
                      ? "status-completed"
                      : booking.status ===
                        "Cancelled"
                      ? "status-cancelled"
                      : "status-pending"
                  }
                >
                  {booking.status}
                </span>
              </td>

              <td>
                {booking.status ===
                "Pending" ? (
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      justifyContent:
                        "center",
                    }}
                  >
                    <button
                      className="confirm-btn"
                      onClick={() =>
                        updateStatus(
                          booking._id,
                          "Confirmed"
                        )
                      }
                    >
                      Confirm
                    </button>

                    <button
                      className="cancel-btn"
                      onClick={() =>
                        updateStatus(
                          booking._id,
                          "Cancelled"
                        )
                      }
                    >
                      Cancel
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(
                          booking._id
                        )
                      }
                    >
                      Delete
                    </button>
                  </div>
                ) : booking.status ===
                  "Confirmed" ? (
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      justifyContent:
                        "center",
                    }}
                  >
                    <button
                      className="complete-btn"
                      onClick={() =>
                        updateStatus(
                          booking._id,
                          "Completed"
                        )
                      }
                    >
                      Complete
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(
                          booking._id
                        )
                      }
                    >
                      Delete
                    </button>
                  </div>
                ) : (
                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDelete(
                        booking._id
                      )
                    }
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyBookings;