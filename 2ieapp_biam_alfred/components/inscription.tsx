"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Inscription = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

  
    sessionStorage.setItem("isAuthenticated", "true");
    router.push("/home");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200 px-4">
      <form onSubmit={handleSubmit} className="connexion-form w-full max-w-md">
        <fieldset className="rounded-2xl border border-base-300 bg-base-100 p-8 shadow-lg">
          <legend className="px-2 text-sm font-semibold uppercase tracking-[0.2em] text-base-content/60">
            Sign up
          </legend>

          <h1 className="mb-2 text-2xl font-bold text-base-content">Welcome to 2IE portail</h1>
          <p className="mb-8 text-sm text-base-content/70">
            Create your account to continue to your space.
          </p>

          <div className="input-container">
            <input
              id="firstname"
              name="firstname"
              type="text"
              className="input"
              placeholder=" "
              value={formData.firstname}
              onChange={handleChange}
              required
            />
            <label className="label" htmlFor="firstname">
              Enter Your Firstname
            </label>
            <div className="topline" />
            <div className="underline" />
          </div>

          <div className="input-container">
            <input
              id="lastname"
              name="lastname"
              type="text"
              className="input"
              placeholder=" "
              value={formData.lastname}
              onChange={handleChange}
              required
            />
            <label className="label" htmlFor="lastname">
              Enter Your Lastname
            </label>
            <div className="topline" />
            <div className="underline" />
          </div>

          <div className="input-container">
            <input
              id="email"
              name="email"
              type="email"
              className="input"
              placeholder=" "
              value={formData.email}
              onChange={handleChange}
              required
            />
            <label className="label" htmlFor="email">
              Enter Your Email
            </label>
            <div className="topline" />
            <div className="underline" />
          </div>

          <div className="input-container">
            <input
              id="password"
              name="password"
              type="password"
              className="input"
              placeholder=" "
              value={formData.password}
              onChange={handleChange}
              required
            />
            <label className="label" htmlFor="password">
              Enter Your Password
            </label>
            <div className="topline" />
            <div className="underline" />
          </div>

          <div className="input-container">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              className="input"
              placeholder=" "
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            <label className="label" htmlFor="confirmPassword">
              Confirm Your Password
            </label>
            <div className="topline" />
            <div className="underline" />
          </div>

          <button type="submit" className="btn btn-neutral mt-6 w-full">
            Sign up
          </button>

          <p className="mt-5 text-center text-sm text-base-content/70">
            Have already an account ?{" "}
            <Link href="/connexion" className="font-semibold text-[#0B2447] hover:underline">
              Sign in
            </Link>
          </p>
        </fieldset>
      </form>
    </div>
  );
};

export default Inscription;
