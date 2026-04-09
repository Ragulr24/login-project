import React, { useState } from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { loginValidator } from "../validators/loginValidator";
import { useNavigate } from "react-router";

const users = [
  { email: "admin@gmail.com", password: "123456", role: "admin" },
  { email: "manager@gmail.com", password: "123456", role: "manager" },
  { email: "user@gmail.com", password: "123456", role: "user" },
];

const LoginPage = () => {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const [error, setError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleData = (e) => {
    e.preventDefault();

    const validateError = loginValidator(values);

    if (Object.keys(validateError).length === 0) {
      const foundUser = users.find(
        (user) =>
          user.email.toLowerCase() === values.email.toLowerCase() &&
          user.password === values.password,
      );

      if (foundUser) {
        localStorage.setItem("role", foundUser.role);

        if (foundUser.role === "admin") navigate("/admin");
        if (foundUser.role === "manager") navigate("/manager");
        if (foundUser.role === "user") navigate("/user");

        setError({});
        handleReset();
      } else {
        alert("User Not Found");
      }
    } else {
      setError(validateError);
    }
  };

  const handleReset = () => {
    setValues({
      email: "",
      password: "",
    });
    setError({});
  };

  return (
    <form onSubmit={handleData} onReset={handleReset}>
      <div className="flex justify-center items-center h-screen">
        <div className="border border-black bg-slate-100 sm:w-3/4 md:w-1/3 lg:w-1/3 rounded-md p-4 m-2 shadow-lg">
          <div className="text-xl text-center font-semibold">User Login</div>
          <InputField
            label="Email"
            name="email"
            type="email"
            value={values.email}
            error={error.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
          <InputField
            label="Password"
            name="password"
            type="password"
            value={values.password}
            error={error.password}
            onChange={handleChange}
            placeholder="Enter your password"
          />
          <div className="flex justify-center gap-2">
            <Button type="submit" className="primary">
              Submit
            </Button>
            <Button type="reset" className="secondary">
              Reset
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default LoginPage;
