import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";

function LoginPage() {
  const [formLogin, setFormLogin] = useState({
    username: "",
    pasword: "",
  });

  const navigate = useNavigate();

  const hdlChange = (e) => {
    setFormLogin((prv) => ({ ...prv, [e.target.name]: e.target.value }));
  };

  const hdlSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "https://drive-accessible-pictures-send.trycloudflare.com/auth/login",
        formLogin,
      );
      console.log(res.data);
      navigate("/TodoList");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center items-center ">
      <form
        onSubmit={hdlSubmit}
        className="flex justify-center flex-col border bg-amber-500 border-amber-500 p-16 rounded-2xl m-10"
      >
        <label className="font-bold">Email</label>
        <input
          type="text"
          name="username"
          className="border bg-white border-amber-600 rounded-2xl w-60 p-1.5 "
          onChange={hdlChange}
          placeholder="email"
        />
        <br />
        <label className="font-bold">Password</label>
        <input
          type="text"
          name="password"
          className="border bg-white border-amber-600 rounded-2xl w-60 p-1.5"
          onChange={hdlChange}
          placeholder="password"
        />
        <br />
        <button className="border bg-amber-300 border-amber-200 m-4 rounded-2xl p-1.5">
          LOG IN
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
