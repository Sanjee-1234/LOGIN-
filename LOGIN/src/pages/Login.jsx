import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const adminname = "admin";
    const adminPass = "123";

    const username = "user";
    const userPass = "123";

    if (email === adminname && password === adminPass) {
      alert("verifying...")
        setTimeout(() => {
            alert("Welcome Admin");
            navigate("/admin");
                        
        },2000)
      
    } else if (email === username && password === userPass) {
      alert("verifying...")
         setTimeout(() => {
            alert("Welcome User");
            navigate("/user");  
        },2000)
    }
    else if(email ==='' && password ===''){
        alert("Please enter email and password");
    } 
    else {
      alert("Wrong email or password");
    }
  };

  return (
    <div className="login-container">

        <h1 className="h2">Login</h1>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="username"
            className="login-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          /><br></br>
          <br></br>

          <input
            type="password"
            placeholder="Password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          /><br></br>
          <br></br>

          <button className="login" type="submit">Login</button>
        </form>

    </div>
  );
}

export default Login;