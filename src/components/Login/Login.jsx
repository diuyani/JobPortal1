import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const[username, setUsername] = useState("");
  const[password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Username:", username);
    console.log("Password:", password);
  }

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
  }

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  }

  return (
    <div>
      <form className="max-w-sm mx-auto my-20 p-4 bg-white" onSubmit={handleSubmit}>
        <div className="mb-5">
          <label
            for="email-alternative"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Your email
          </label>
          <input
            type="email"
            id="email-alternative"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body"
            placeholder="Enter your Email"
            required
            onChange={handleUsernameChange}
          />
        </div>
        <div className="mb-5">
          <label
            for="password-alternative"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Your password
          </label>
          <input
            type="password"
            id="password-alternative"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body"
            placeholder="••••••••"
            required
            onChange={handlePasswordChange}
          />
        </div>
        <div className="flex items-start mb-5">
          <label for="remember-alternative" className="flex items-center h-5">
            <input
              id="remember-alternative"
              type="checkbox"
              value=""
              className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft"
              required
            />
            <p className="ms-2 text-sm font-medium text-heading select-none">
              I agree with the{" "}
              <Link to="#" className="text-fg-brand hover:underline">
                terms and conditions
              </Link>
              .
            </p>
          </label>
        </div>
        <button
          type="submit"
          className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Submit
        </button>

        <p className="text-sm font-medium text-heading mt-4 ">
          Don't have an account? <Link to="/register" className="text-fg-brand hover:underline">Sign up</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
