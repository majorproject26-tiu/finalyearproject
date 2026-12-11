import { Link } from "react-router-dom";

function ForgotPassword() {
  return (
    <div style={{ padding: "60px", textAlign: "center" }}>
      <h2>Forgot Password?</h2>
      <p>Password recovery will be available soon.</p>
      <Link to="/login">Back to Login</Link>
    </div>
  );
}

export default ForgotPassword;