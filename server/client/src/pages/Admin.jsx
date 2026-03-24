import { useEffect, useState } from "react";
import API from "../api/api";

function Admin() {

  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings/all");
      setBookings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleApprove = async (id) => {
    await API.put(`/bookings/approve/${id}`);
    fetchBookings();
  };

  const handleReject = async (id) => {
    await API.put(`/bookings/reject/${id}`);
    fetchBookings();
  };

  return (
    <div className="container mt-5">
      <h2>Admin Panel</h2>

      {bookings.map((item) => (
        <div key={item._id} className="card p-3 mb-3">

          <h4>{item.equipment?.name}</h4>

          <p><b>User:</b> {item.user?.name}</p>
          <p><b>Email:</b> {item.user?.email}</p>
          <p><b>Lab:</b> {item.equipment?.lab}</p>
          <p><b>Status:</b> {item.status}</p>

          {item.status === "pending" && (
            <>
              <button
                className="btn btn-success me-2"
                onClick={() => handleApprove(item._id)}
              >
                Approve
              </button>

              <button
                className="btn btn-danger"
                onClick={() => handleReject(item._id)}
              >
                Reject
              </button>
            </>
          )}

        </div>
      ))}
    </div>
  );
}

export default Admin;