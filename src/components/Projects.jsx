import React from 'react';
import { TbExternalLink } from "react-icons/tb";
import { motion } from 'framer-motion';

const projets = [
  {
    "titre": "FraudShield",
    "description": "Plateforme de détection de fraudes financières par Machine Learning, détection d’anomalies et Explainable AI (Django, React).",
    "lien": "https://github.com/Mouhlal/Fraud-Shield-",
    "id": 1
  },
  {
    "titre": "SupplyChain Intelligence",
    "description": "Plateforme Big Data batch et streaming pour analyser la logistique e-commerce et anticiper les retards de livraison (Kafka, Spark, Delta Lake, Airflow).",
    "lien": "https://github.com/Mouhlal/Supplychain-intelligence",
    "id": 2
  },
  {
    "titre": "MaintiDoc",
    "description": "Assistant documentaire agentique et multimodal pour techniciens de maintenance : RAG avec citations et analyse d’images (LangGraph, Qdrant, FastAPI).",
    "lien": "https://github.com/Mouhlal/MaintiDoc",
    "id": 3
  },
  {
    "titre": "MediOrient AI",
    "description": "Système multi-agents d’orientation clinique préliminaire avec validation humaine (LangGraph, FastAPI, React).",
    "lien": "https://github.com/Mouhlal/MediGraph-AI",
    "id": 4
  },
  {
    "titre": "ALM News Intelligence",
    "description": "Recherche sémantique et assistant RAG pour les archives du journal Aujourd’hui Le Maroc (FastAPI, Qdrant, React).",
    "lien": "https://github.com/Mouhlal/ALM_Insight_AI",
    "id": 5
  },
  {
    "titre": "DataPulse AI",
    "description": "Analyse automatique de données sans code : nettoyage, visualisations et prédictions à partir de fichiers CSV, Excel ou JSON.",
    "lien": "https://github.com/Mouhlal/DataPulse-Ai",
    "id": 6
  },
  {
    "titre": "Nutstree.ma",
    "description": "Nutstree est une plateforme e-commerce permettant aux clients d'acheter des fruits secs en ligne avec une expérience fluide et sécurisée. Le site propose une interface moderne, une gestion avancée des commandes et un système de paiement en ligne via CMI.",
    "image": "/assets/image.png",
    "lien": "https://nutstree.ma",
    "id": 7
  }
];

export default function Projets() {
  return (
    <div className="bg-black px-5 lg:px-28 py-8 my-8 lg:py-16 lg:my-16" id="projets">
      <h2 className="text-2xl lg:text-4xl text-center text-white">
        Mes <span className="font-extrabold">Projets</span>
      </h2>

      <div className="lg:mt-16 mt-8 lg:space-y-16 space-y-8 lg:pb-6 pb-3">
        {projets.map((projet, index) => (
          <motion.div
            key={projet.id}
            className={`flex justify-between items-center flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 10, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="lg:w-[500px] w-full rounded-2xl overflow-hidden">
              {projet.image ? (
              <img
                className="w-full h-full hover:scale-105 transition-all duration-500 cursor-pointer object-cover"
                src={projet.image}
                alt={projet.titre}
              />
              ) : (
                <div className="aspect-video flex items-center justify-center border border-[#3F3F46] rounded-2xl bg-[#18181B] px-6 text-center text-white text-2xl font-extrabold">
                  {projet.titre}
                </div>
              )}
            </div>

            <div className="lg:w-1/2 lg:space-y-6 space-y-4">
              <h2 className="font-extrabold text-white mt-5 lg:mt-0 text-3xl lg:text-5xl">
                {String(projet.id).padStart(2, "0")}
              </h2>
              <p className="font-bold text-white text-xl lg:text-3xl">{projet.titre}</p>

              <p className="font-light text-sm/6 lg:text-base text-[#71717A]">
                {projet.description}
              </p>
              <a href={projet.lien} className="text-white mt-3 block" target="_blank" rel="noopener noreferrer">
                <TbExternalLink size={23} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
