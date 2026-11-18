
import { useState } from "react";
import Login from "./components/login.jsx";
import Signup from "./components/signup.jsx";
import Home from "./components/home.jsx";

function App() {
  const [page, setPage] = useState("login");

  if (page === "home") {
    return <Home onLogout={() => setPage("login")} />;
  }

  if (page === "signup") {
    return <Signup onLogin={() => setPage("login")} />;
  }

  return (
    <Login
      onLogin={() => setPage("home")}
      onSignup={() => setPage("signup")}
    />
  );
}

export default App;
