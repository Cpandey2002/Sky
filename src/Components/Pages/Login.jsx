import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import axios from "axios";

import InputField from "../../Reuse/InputField";
import PasswordField from "../../Reuse/PasswordField";
import Button from "../../Reuse/Button";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
    const handleLogin = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/login",
      form
    );

    if (res.data.success) {
      navigate("/dashboard");
    } else {
      alert("Invalid Email or Password");
    }
  } catch (error) {
    console.error(error);
    alert("Server Error");
  }
};
  return (
    <div className="min-h-screen flex">
      
    <div className="hidden lg:flex w-1/2 min-h-screen bg-gradient-to-br bg-[#D5AEEF] items-center justify-center">
  <img
    src="https://esevel.com/wp-content/uploads/2025/03/blog-thumbnaila.jpg"
    alt="laptop"
    className="w-[500px] h-[500px] object-contain"
  />
</div>

      <div className="flex-1 flex items-center justify-center bg-gray-50 px-6">

        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10">

          <h2 className="text-4xl font-bold text-center">
            Welcome Back
          </h2>

          <p className="text-center text-gray-500 mt-2 mb-8">
            Sign in to your dashboard
          </p>

          <InputField
            label="Gmail"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter Gmail"
          />

          <PasswordField
            label="Password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter Password"
          />

          <div className="flex items-center mb-6">
            <input type="checkbox" className="mr-2" />
            <span className="text-gray-600">Remember me</span>
          </div>

          <Button
            text="Sign In to Dashboard"
            onClick = {handleLogin}
            className="bg-gradient-to-r from-blue-600 to-purple-600"
          />

        </div>
      </div>
    </div>
  );
};

export default Login;