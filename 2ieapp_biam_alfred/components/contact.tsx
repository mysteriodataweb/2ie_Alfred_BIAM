import React from "react";
import ContactForm from "@/components/contactForm";

type ContactCardProps = {
  title: string;
  service: string;
  email: string;
  phone: string;
};

const contacts: ContactCardProps[] = [
  {
    title: "Admissions",
    service: "Orientation et inscription",
    email: "admissions@2ie-edu.org",
    phone: "+226 25 49 28 00",
  },
  {
    title: "Scolarite",
    service: "Suivi administratif des etudiants",
    email: "scolarite@2ie-edu.org",
    phone: "+226 25 49 28 10",
  },
  {
    title: "Relations entreprises",
    service: "Stages, partenariats et insertion",
    email: "entreprises@2ie-edu.org",
    phone: "+226 25 49 28 20",
  },
];

const ContactCard = ({ title, service, email, phone }: ContactCardProps) => (
  <article className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/40 backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyan-300/40">
    <h3 className="text-xl font-semibold text-cyan-100">{title}</h3>
    <p className="mt-1 text-sm text-slate-300">{service}</p>
    <div className="mt-4 space-y-2 text-sm text-slate-200">
      <p>
        <span className="font-medium text-slate-400">Email: </span>
        <a className="text-cyan-200 hover:text-cyan-100" href={`mailto:${email}`}>
          {email}
        </a>
      </p>
      <p>
        <span className="font-medium text-slate-400">Tel: </span>
        <a
          className="text-cyan-200 hover:text-cyan-100"
          href={`tel:${phone.replace(/\s+/g, "")}`}
        >
          {phone}
        </a>
      </p>
    </div>
  </article>
);

const Contact = () => {
  return (
    <main className="bg-slate-950 text-slate-100">
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(6,182,212,0.2),_transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <h1 className="text-4xl font-semibold tracking-tight text-cyan-50 sm:text-5xl">
            Contactez-Nous
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            Notre equipe vous repond pour toute question sur les admissions, la
            scolarite, les programmes ou les partenariats.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {contacts.map((contact) => (
            <ContactCard key={contact.title} {...contact} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <div className="rounded-3xl border border-slate-700/70 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/40 backdrop-blur-sm sm:p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-cyan-100">Formulaire de contact</h2>
            <p className="mt-2 text-sm text-slate-300">
              Laissez-nous un message et nous reviendrons vers vous rapidement.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
};

export default Contact;
