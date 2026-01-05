import React, { useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const RegisterPage = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    companyName: "",
    email: "",
    password: "",
    contactNumber: "",
    teamSize: "",
    industry: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.agree) {
      alert("You must accept Terms & Privacy Policy");
      return;
    }

    try {
      await register({
        name: form.name,
        companyName: form.companyName,
        email: form.email,
        password: form.password,
        contactNumber: form.contactNumber,
        teamSize: form.teamSize,
        industry: form.industry,
      });

      navigate("/dashboard", { replace: true });
    } catch (err) {
      alert(err.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-2xl bg-white p-8 rounded shadow">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Sign Up</h2>
          <Link to="/login" className="text-orange-500 font-semibold">
            SIGN IN →
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            name="name"
            placeholder="Enter Your Name"
            className="input"
            onChange={handleChange}
            required
          />

          <input
            name="companyName"
            placeholder="Enter Your Company Name"
            className="input"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Your Email Address"
            className="input"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            className="input"
            onChange={handleChange}
            required
          />

          <input
            name="contactNumber"
            placeholder="Contact Number"
            className="input"
            onChange={handleChange}
            required
          />

          <select
            name="teamSize"
            className="input"
            onChange={handleChange}
            required
          >
            <option value="">Select Your Team Size</option>
            <option value="1-10">1–10</option>
            <option value="11-50">11–50</option>
            <option value="51-200">51–200</option>
            <option value="200+">200+</option>
          </select>

          <select
            name="industry"
            className="input col-span-2"
            onChange={handleChange}
            required
          >
            <option value="">Select Your Industry</option>
            <option value="Sales">Sales</option>
            <option value="IT">IT</option>
            <option value="Finance">Finance</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Other">Other</option>
          </select>

          <div className="col-span-2 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="agree"
              onChange={handleChange}
            />
            <span>
              I agree to the{" "}
              <span className="text-orange-500">Terms of Service</span> and{" "}
              <span className="text-orange-500">Privacy Policy</span>
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="col-span-2 bg-orange-500 text-white py-2 rounded font-semibold"
          >
            {loading ? "Signing Up..." : "SIGN UP"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
