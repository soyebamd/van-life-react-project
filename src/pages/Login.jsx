import { useState } from "react";

import { useLocation, useNavigate } from "react-router";

import { loginUser } from "../api";

// console.log("data", awaitloginUser());

export default function Login() {
  const [formData, setFormData] = useState({});
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const [login, setLogin] = useState(false);
  let navigate = useNavigate();

  const location = useLocation();

  console.log(location);

  const loginMessage = location.state?.message || null;
  const pathName = location.state?.from?.pathname || "/host"; // default path

  console.log("currentPath", pathName);

  function userForm(e) {
    e.preventDefault();

    setStatus("loading");
    setError(null);

    loginUser(formData)
      .then((data) => {
        console.log(data);
        sessionStorage.setItem("loggedIn", true);
        setLogin(true);
      })
      .catch((err) => {
        setError(err.message);
        setLogin(false);
      })
      .finally(() => setStatus("idle"));
  }

  function handleChangeData(e) {
    // destructure object

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <>
      {login ? navigate(pathName, { replace: true }) : null}
      {status ? status.message : null}

      {loginMessage && (
        <p>
          <strong>{loginMessage}</strong>
        </p>
      )}
      <h1>Sign in to your Account</h1>

      {error ? error : null}

      <form onSubmit={userForm}>
        <label>
          <p>User Email</p>
          <input type="email" name="email" onChange={handleChangeData} />
        </label>

        <label>
          <p>User Password</p>
          <input type="password" name="password" onChange={handleChangeData} />
        </label>

        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sumitting...." : "Submit"}
        </button>
      </form>
    </>
  );
}
