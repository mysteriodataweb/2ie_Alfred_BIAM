import React from "react";

type AccreditationItem = {
  title: string;
  description: string;
  image: string;
};

const items: AccreditationItem[] = [
  {
    title: "CTI",
    description:
      "Reconnaissance de la qualite des formations d'ingenierie et de leur adequation aux exigences professionnelles.",
    image:
      "https://th.bing.com/th/id/R.86b4549c2e669430b0ef59640ecf566c?rik=oaORstZn2G6aug&pid=ImgRaw&r=0",
  },
  {
    title: "Bureau Veritas",
    description:
      "Certification des processus de formation, recherche, expertise, innovation et entrepreneuriat.",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.fcS4x5nnZuTBc8ZwC9xP0wHaFB?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "CAMES",
    description:
      "Accreditation des parcours en ingenierie, sciences et technologies au niveau regional.",
    image:
      "https://lematinal.bj/wp-content/uploads/2024/07/logo_cames-750x375.jpg",
  },
  {
    title: "Hceres",
    description:
      "Evaluation de la strategie institutionnelle, des formations et de la dynamique de recherche.",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.YqxkkH6dYckLCBs7SaLzhQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
];

const AccreditationCard = ({ title, description, image }: AccreditationItem) => (
  <article className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/40 backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyan-300/40">
    <div className="space-y-3">
      <h3 className="text-xl font-semibold text-cyan-100">{title}</h3>
      <p className="text-sm leading-6 text-slate-300">{description}</p>
    </div>
    <img
      src={image}
      alt={`Logo ${title}`}
      className="mt-5 h-24 w-full rounded-lg border border-slate-700 object-contain bg-slate-950/50 p-2"
    />
  </article>
);

const Accreditation = () => {
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <AccreditationCard key={item.title} {...item} />
      ))}
    </div>
  );
};

export default Accreditation;
