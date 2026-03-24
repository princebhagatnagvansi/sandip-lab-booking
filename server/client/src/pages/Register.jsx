import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  // ✅ Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ✅ Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/signup", form);
      alert("Registered successfully");

      // redirect to login
      navigate("/");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Registration failed");
    }
  }


return (
  <div className="container mt-5">

    <h2 className="mb-4">Register</h2>

    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="name"
        placeholder="Name"
        className="form-control mb-3"
        value={form.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        className="form-control mb-3"
        value={form.email}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        className="form-control mb-3"
        value={form.password}
        onChange={handleChange}
      />

      <button className="btn btn-primary w-100">
        Register
      </button>

      <p className="mt-3 text-center">
        Already have an account?{" "}
        <Link to="/">Login here</Link>
      </p>

    </form>

  </div>
);
}
export default Register;