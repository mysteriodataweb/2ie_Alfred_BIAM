import React from "react";
import Hero from "@/components/hero";
import StudentTable from "@/components/listeEtudiant";

function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto max-w-7xl px-6 pt-10 lg:px-8">
        <div className="inline-flex rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4 shadow-lg shadow-slate-950/30 backdrop-blur-sm">
          <img
            src="https://www.2ie-edu.org/wp-content/uploads/2023/06/2iE-LOGO-1-1000x425.png"
            alt="Logo 2iE"
            className="h-14 w-auto object-contain sm:h-16"
          />
        </div>
      </section>

      <Hero />

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-12 lg:px-8">
        <div className="mb-6">
          <h2 className="text-3xl font-semibold tracking-tight text-cyan-100 sm:text-4xl">
            Espace Etudiants
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            Consultez, ajoutez et mettez a jour les informations des etudiants
            dans une interface centralisee.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-700/70 bg-slate-900/60 p-3 shadow-xl shadow-slate-950/40 backdrop-blur-sm sm:p-5">
          <StudentTable />
        </div>
      </section>
    </main>
  );
}

export default Home;
