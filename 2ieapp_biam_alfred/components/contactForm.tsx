"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    objet: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-300">Nom</span>
          <input
            type="text"
            name="nom"
            placeholder="Dupont"
            className="w-full rounded-xl border border-slate-600 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400"
            value={form.nom}
            onChange={handleChange}
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-300">Prenom</span>
          <input
            type="text"
            name="prenom"
            placeholder="Jean"
            className="w-full rounded-xl border border-slate-600 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400"
            value={form.prenom}
            onChange={handleChange}
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-300">Email</span>
          <input
            type="email"
            name="email"
            placeholder="jean.dupont@email.com"
            className="w-full rounded-xl border border-slate-600 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-300">Objet</span>
          <input
            type="text"
            name="objet"
            placeholder="Sujet de votre message"
            className="w-full rounded-xl border border-slate-600 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400"
            value={form.objet}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <label className="mt-5 block space-y-2">
        <span className="text-sm font-medium text-slate-300">Message</span>
        <textarea
          name="message"
          placeholder="Ecrivez votre message ici..."
          className="min-h-40 w-full resize-y rounded-xl border border-slate-600 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400"
          value={form.message}
          onChange={handleChange}
          required
        />
      </label>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          className="rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Envoyer le message
        </button>
      </div>
    </form>
  );
}
