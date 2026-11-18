import "./signup.css";

function Signup({ onLogin }) {
  return (
    <div className="signup-container">
      <h2>Sign Up</h2>

      <form>
        <input type="text" name="name" placeholder="Full Name" required />
        <input type="tel" name="phone" placeholder="Mobile Number" required />
        <input type="password" name="password" placeholder="Password" required />
        <button type="submit">Sign Up</button>

        <p>
          Already have an account?{" "}
          <a href="#" onClick={(e) => {
            e.preventDefault();
            onLogin();
          }}>
            Login
          </a>
        </p>
      </form>
    </div>
  );
}

export default Signup;