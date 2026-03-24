import { useEffect, useState } from "react";
import API from "../api/api";

function Dashboard() {
  const [equipments, setEquipments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEquipments = async () => {
    try {
      const res = await API.get("/equipment/equipments");
      setEquipments(res.data);
    } catch (error) {
      console.error("Error fetching equipment:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipments();
  }, []);

  const bookEquipment = async (id) => {
    try {
      await API.post("/bookings/book", { equipmentId: id });
      alert("Booking request sent! ✅ Check 'My Bookings' for status.");
      fetchEquipments(); 
    } catch (error) {
      alert(error.response?.data?.message || "Booking failed");
    }
  };

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{height: '80vh'}}>
      <div className="spinner-border text-primary" role="status"></div>
    </div>
  );

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12 text-center text-md-start">
          <h2 className="fw-bold">Available Equipment</h2>
          <p className="text-muted">Sandip University Lab Inventory Management</p>
        </div>
      </div>
      
      <div className="row g-4">
        {equipments.length === 0 ? (
          <div className="col-12 text-center py-5">
             <div className="alert alert-light shadow-sm">No equipment currently available in the lab.</div>
          </div>
        ) : (
          equipments.map((item) => (
            <div className="col-12 col-md-6 col-lg-4" key={item._id}>
              <div className="card h-100 shadow-sm border-0 hover-card">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title fw-bold mb-0">{item.name}</h5>
                    <span className="badge bg-light text-dark border">{item.lab}</span>
                  </div>
                  <p className="card-text text-secondary small flex-grow-1">
                    {item.description || "No description provided for this item."}
                  </p>
                  <div className="mt-3">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="small text-muted">Stock Available:</span>
                      <span className={`fw-bold ${item.availableQuantity > 0 ? "text-success" : "text-danger"}`}>
                        {item.availableQuantity} units
                      </span>
                    </div>
                    <button
                      className={`btn w-100 ${item.availableQuantity > 0 ? "btn-primary" : "btn-secondary"}`}
                      onClick={() => bookEquipment(item._id)}
                      disabled={item.availableQuantity <= 0}
                    >
                      {item.availableQuantity > 0 ? "Request Booking" : "Out of Stock"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;