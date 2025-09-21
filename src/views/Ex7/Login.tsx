import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";

function Login() {
  const registeredUser = useSelector((state: any) => state.user);
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (registeredUser) {
      setEmail(registeredUser.email);
      setPassword(registeredUser.password);
    }
  }, [registeredUser]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      registeredUser &&
      email === registeredUser.email &&
      password === registeredUser.password
    ) {
      dispatch({ type: "LOGIN_SUCCESS", payload: { email } });
      alert("Đăng nhập thành công!");
    } else {
      dispatch({ type: "LOGOUT" });
      alert("Đăng nhập thất bại!");
    }
  };

  return (
    <div>
      <h2>Đăng nhập</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Nhập email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Nhập mật khẩu..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Đăng nhập</button>
      </form>
    </div>
  );
}

export default Login;
