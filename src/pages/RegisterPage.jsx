import React from "react";
import { NavLink } from "react-router";

function RegisterPage() {
  return (
    <div className="flex justify-center items-center ">
      <form className="flex justify-center flex-col border bg-amber-500 border-amber-500 p-16 rounded-2xl m-10">
        <label className="font-bold">Email</label>
        <input
          type="text"
          name="username"
          className="border bg-white border-amber-600 rounded-2xl w-60 p-1.5 "
          placeholder="email"
        />
        <br />
        <label className="font-bold">Password</label>
        <input
          type="text"
          name="password"
          className="border bg-white border-amber-600 rounded-2xl p-1.5 "
          placeholder="password"
        />
        <br />
        <label className="font-bold"> Confirm Password</label>
        <input
          type="text"
          name="password"
          className="border bg-white border-amber-600 rounded-2xl p-1.5"
          placeholder="confirm password"
        />
        <br />
        <button className=" font-bold bg-amber-200 border border-amber-200 m-4 rounded-2xl">
          SIGN UP
        </button>
        <p>
          Are you have an account ?{" "}
          <a href="/LoginPage" className="font-bold text-[#BCD9A2]">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
