import { useEffect, useState } from "react";
import API from "../api/api";

function MyBookings() {

  const [bookings, setBookings] = useState([]);

  // ✅ Return Equipment
  const returnEquipment = async (id) => {
    try {
      await API.put(`/bookings/return/${id}`);
      alert("Equipment returned");

      // Update UI instantly
      setBookings(bookings.filter((b) => b._id !== id));

    } catch (error) {
      console.log(error);
    }
  };

  // ✅ Fetch My Bookings
  useEffect(() => {

    const fetchBookings = async () => {
      try {
        const res = await API.get("/bookings/my-bookings");
        console.log("Bookings:", res.data);
        setBookings(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchBookings();

  }, []);

  return (

    <div className="container mt-5">

      <h2 className="mb-4 text-center">My Bookings</h2>

      {bookings.length === 0 ? (
        <p className="text-center">No bookings found</p>
      ) : (
        bookings.map((item) => (

          <div key={item._id} className="card shadow p-4 mb-4">

            <h4 className="text-primary">
              {item.equipment?.name}
            </h4>

            <p><b>Lab:</b> {item.equipment?.lab}</p>

            <p>
              <b>Status:</b>{" "}
              <span className={
                item.status === "approved"
                  ? "text-success"
                  : item.status === "pending"
                    ? "text-warning"
                    : "text-danger"
              }>
                {item.status}
              </span>
            </p>

            {item.status !== "returned" && (
              <button
                className="btn btn-danger mt-2"
                onClick={() => returnEquipment(item._id)}
              >
                Return Equipment
              </button>
            )}

          </div>

        ))
      )}
    </div>

  );

}

export default MyBookings;