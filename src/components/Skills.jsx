import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    { titre: "AI & Machine Learning", items: ["Scikit-learn", "PyTorch", "CNN", "BERT", "NLP", "LLM & RAG", "LangGraph", "Qdrant"] },
    { titre: "Data Engineering", items: ["Pandas", "NumPy", "SQL", "ETL", "Data Warehouse", "Kafka", "Spark (PySpark)", "Airflow", "dbt"] },
    { titre: "Bases de données", items: ["PostgreSQL", "MySQL", "MongoDB", "SQL Server", "Oracle", "Neo4j"] },
    { titre: "Développement & DevOps", items: ["Python", "FastAPI", "Django", "Laravel", "Symfony", "React", "Next.js", "TypeScript", "Docker", "Git", "Linux"] },
  ];

  const [experiences] = useState([
    {
      id: 4,
      company: "Aujourd'hui Le Maroc",
      role: "Stagiaire AI & Data",
      period: "Juillet – Août 2026",
      description: "Conception d’ALM News Intelligence, une plateforme NLP, recherche sémantique et RAG pour la rédaction du journal.",
      logo: "/assets/logo.png",
    },
    {
      id: 1,
      company: "SG2i Consulting",
      role: "Stagiaire Développeur Full-Stack",
      period: "Juillet 2025",
      description:
        "Participation au développement d’applications web au sein d’une équipe projet. Contribution à la conception et à l’optimisation d’une solution de gestion des réservations, tout en renforçant mes compétences en Next.js et en technologies modernes du web.",
      logo: "https://sg2i.com/wp-content/uploads/2025/02/SG2I-2-scaled.jpg", 
    },
    {
      id: 2,
      company: "Freelance",
      role: "Développeur Full-Stack",
      period: "2024 – 2025",
      description:
        "Réalisation du projet Nutstree (nutstree.ma), un site e-commerce complet pour la vente de fruits secs au Maroc. Intégration d’un système de paiement en ligne, gestion du panier et interface moderne avec Tailwind CSS, Laravel, MySQL.",
      logo: "https://cdn.dribbble.com/userupload/22808646/file/original-cd940b45bbed325d172547e4181e59b2.jpg", 
    },
    {
      id: 3,
      company: "ModitelCom (Orange)",
      role: "Stagiaire Développeur Web",
      period: "Mars 2024",
      description:
      "Stage d’observation d’un mois, axé sur la découverte des processus de développement web et l’intégration de solutions numériques au sein de l’entreprise.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Orange_logo.svg", 
    },
  ]);

  return (
    <div className="mt-3 lg:mt-16" id="skills">
      <div className="px-5 lg:px-28">
        <motion.h2
          className="text-2xl lg:text-4xl text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Mes <span className="font-extrabold">Compétences</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-5 mt-7 lg:mt-16">
          {skills.map((groupe) => (
            <div key={groupe.titre} className="bg-white border-2 border-black rounded p-5">
              <h3 className="font-extrabold text-lg">{groupe.titre}</h3>
              <div className="flex flex-wrap gap-2 mt-4">
                {groupe.items.map((item) => (
                  <span key={item} className="border border-black rounded px-3 py-1 text-sm font-semibold">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience Section */}
      <div className="bg-black w-full my-8 py-8 lg:my-16 lg:py-16">
        <motion.h2
          className="text-2xl lg:text-4xl text-center text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Mon <span className="font-extrabold">Expérience</span>
        </motion.h2>

        {/* Experience Cards */}
        <div className="px-5 lg:px-28 my-8 lg:mt-16 space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="bg-black p-5 border border-[#D4D4D8] rounded-md hover:bg-[#27272A] transition-all cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
            >
              <div className="flex justify-between flex-col items-start lg:flex-row lg:items-center">
                <div className="flex items-center gap-5">
                  {exp.id !== 4 && <img className="w-7" src={exp.logo} alt={exp.company} />}
                  <h2 className="font-semibold text-white text-lg lg:text-xl">
                    {exp.role} chez {exp.company}
                  </h2>
                </div>
                <span className="text-[#D4D4D8] font-semibold text-sm mt-4 lg:mt-0 lg:text-base">
                  {exp.period}
                </span>
              </div>
              <p className="text-[#D4D4D8] mt-6 text-sm/6 lg:text-base font-light">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
