import "./login.css";

function login({ onLogin, onSignup }) {
  return (
    <div className="login-container">
      <h2>Login</h2>

      <form>
        <input type="mobile" name="phone" placeholder="Mobile Number" required/>

        <input type="password" name="password" placeholder="Password" required
        />

        <button type="submit" onClick={onLogin}>Sign In</button>

        <p>
          Don't have an account?{" "}
          <a href="#" onClick={(e) => {
            e.preventDefault();
            onSignup();
          }}>
            Sign Up
          </a>
        </p>
      </form>
    </div>
  );
}

export default login;
