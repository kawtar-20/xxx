import React from 'react';
import { motion } from 'motion/react';
import { Car, Shield, Zap, TrendingUp, ChevronRight } from 'lucide-react';

export default function Landing({ onNavigate }: { onNavigate: (route: 'login' | 'register') => void }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <header className="bg-slate-900 text-slate-300 flex-none z-50 shadow-md sticky top-0">
        <div className="flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center space-x-2 text-white font-bold text-lg sm:text-xl tracking-wider">
            <div className="bg-emerald-500/20 p-1.5 rounded-lg">
              <Car className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300 hidden sm:inline-block">𝓜𝓲𝓷𝓸𝓻𝓪-𝓬𝓪𝓻</span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button onClick={() => onNavigate('login')} className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Se connecter
            </button>
            <button onClick={() => onNavigate('register')} className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium shadow-sm shadow-emerald-600/20 transition-all active:scale-95">
              Commencer
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
          <h1 className="text-5xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Gérez votre agence de location avec <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600">élégance</span>.
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            La plateforme SaaS tout-en-un pour les loueurs de voitures. Suivez vos réservations, gérez votre parc automobile et analysez vos finances en temps réel.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => onNavigate('register')} className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg shadow-emerald-600/30 transition-all active:scale-95 flex items-center justify-center gap-2">
              Démarrer gratuitement <ChevronRight size={20} />
            </button>
            <button onClick={() => onNavigate('login')} className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl text-lg font-semibold shadow-sm transition-all active:scale-95">
              Espace Client
            </button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full text-left">
          <FeatureCard icon={Car} title="Gestion de Parc" desc="Suivez l'état de vos véhicules, les dates de visite technique et la disponibilité en un clic." />
          <FeatureCard icon={TrendingUp} title="Suivi Financier" desc="Gardez un œil sur vos charges, crédits et avances avec des tableaux de bord clairs." />
          <FeatureCard icon={Shield} title="Sécurité & Fiabilité" desc="Vos données sont sécurisées et accessibles 24/7 depuis n'importe quel appareil." />
        </motion.div>
      </main>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
        <Icon className="w-6 h-6 text-emerald-600" />
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}
