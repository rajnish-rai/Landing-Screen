import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import "../styles/landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="mobile-screen landing">
      <div className="landing-content">
        <h1>Welcome to PopX</h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <Button
          text="Create Account"
          bgColor="#6C25FF"
          textColor="#fff"
          onClick={() => navigate("/signup")}
        />

        <div className="btn-gap"></div>

        <Button
          text="Already Registered? Login"
          bgColor="#CEBAFB"
          textColor="#1D2226"
          onClick={() => navigate("/login")}
        />
      </div>
    </div>
  );
}

export default Landing;