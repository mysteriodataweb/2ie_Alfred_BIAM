"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Connexion = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
            Login
          </legend>

          <h1 className="mb-2 text-2xl font-bold text-base-content">Bienvenue sur le portail 2IE</h1>
          <p className="mb-8 text-sm text-base-content/70">
            Connectez-vous pour continuer vers votre espace.
          </p>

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

          <button type="submit" className="btn btn-neutral mt-6 w-full">
            Login
          </button>

          <p className="mt-5 text-center text-sm text-base-content/70">
            Pas de compte ?{" "}
            <Link href="/inscription" className="font-semibold text-[#0B2447] hover:underline">
              Inscrivez-vous
            </Link>
          </p>
        </fieldset>
      </form>
    </div>
  );
};

export default Connexion;
