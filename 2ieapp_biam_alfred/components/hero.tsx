"use client";

import React from "react";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative overflow-hidden border-y border-slate-800 py-16 md:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(6,182,212,0.2),_transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,_rgba(14,116,144,0.25),_transparent_40%)]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="inline-flex items-center rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-200">
            Institut 2iE
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-cyan-50 sm:text-5xl lg:text-6xl">
            Former les talents qui transforment l'Afrique
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            2iE accompagne les futurs ingenieurs, managers et techniciens dans
            les domaines de l'eau, de l'energie, de l'environnement et du genie
            civil avec une approche orientee impact.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/apropos"
              className="rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Decouvrir 2iE
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-slate-500 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300 hover:text-cyan-200"
            >
              Nous contacter
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-wider text-slate-400">Etudiants</p>
            <p className="mt-2 text-3xl font-semibold text-cyan-100">300+</p>
            <p className="mt-2 text-sm text-slate-300">
              Une communaute active accompagnee vers l'emploi.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-wider text-slate-400">Programmes</p>
            <p className="mt-2 text-3xl font-semibold text-cyan-100">10+</p>
            <p className="mt-2 text-sm text-slate-300">
              Parcours professionnalisants relies aux besoins du marche.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5 backdrop-blur-sm sm:col-span-2">
            <p className="text-xs uppercase tracking-wider text-slate-400">Vision</p>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              Contribuer durablement au developpement socio-economique africain
              par l'innovation utile, la recherche appliquee et la formation
              d'excellence.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Hero;
