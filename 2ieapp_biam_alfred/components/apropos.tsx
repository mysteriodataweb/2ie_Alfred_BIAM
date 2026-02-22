import React from "react";
import ScrollingBanne from "@/components/animated";
import HeroApropos from "@/components/heroApropos";
import Accreditation from "@/components/accreditation";
import Partenariats from "@/components/partenariats";

export default function Apropos() {
  return (
    <main className="bg-slate-950 text-slate-100">
      <HeroApropos />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight text-cyan-100 sm:text-4xl">
          Nos programmes
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
          2iE propose des parcours professionnalisants en eau, energie,
          environnement et genie civil, relies aux besoins des entreprises et
          des territoires.
        </p>
        <div className="mt-8">
          <ScrollingBanne />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight text-cyan-100 sm:text-4xl">
          Accreditations
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
          Nos certifications et reconnaissances internationales confirment la
          qualite de nos formations, de notre recherche et de notre impact.
        </p>
        <Accreditation />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight text-cyan-100 sm:text-4xl">
          Nos partenaires
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
          Un reseau de partenaires academiques et industriels qui soutient
          l'innovation, les stages et l'insertion professionnelle de nos
          etudiants.
        </p>
        <div className="mt-8">
          <Partenariats />
        </div>
      </section>
    </main>
  );
}
