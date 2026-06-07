import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import "../styles/signup.css";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = () => {
    localStorage.setItem(
      "user",
      JSON.stringify(formData)
    );

    navigate("/profile");
  };

  return (
    <div className="mobile-screen signup-screen">
      <div className="signup-container">
        <h1>
          Create your <br />
          PopX account
        </h1>

        <InputField
          label="Full Name*"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Marry Doe"
        />

        <InputField
          label="Phone Number*"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="9876543210"
        />

        <InputField
          label="Email Address*"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="example@gmail.com"
        />

        <InputField
          label="Password*"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="********"
        />

        <InputField
          label="Company Name"
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Company Name"
        />

        <div className="radio-section">
          <p>Are you an Agency?*</p>

          <label>
            <input
              type="radio"
              name="agency"
              value="Yes"
              checked={formData.agency === "Yes"}
              onChange={handleChange}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="agency"
              value="No"
              checked={formData.agency === "No"}
              onChange={handleChange}
            />
            No
          </label>
        </div>

        <button
          className="signup-btn"
          onClick={handleSignup}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;