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
        className="flex justify-center flex-col border border-amber-500 p-16 rounded-2xl "
      >
        <label htmlFor="">Email</label>

        <input
          type="text"
          name="username"
          className="border border-amber-600 "
          onChange={hdlChange}
          placeholder="email"
        />

        <label htmlFor="">Password</label>
        <input
          type="text"
          name="password"
          className="border border-amber-600"
          onChange={hdlChange}
          placeholder="password"
        />
        <button className="border border-amber-200 m-4 rounded-2xl">
          LOG IN
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
