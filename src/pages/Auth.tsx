import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Car, ArrowLeft, Loader2 } from 'lucide-react';

export default function Auth({ type, onNavigate, onLogin }: { type: 'login' | 'register', onNavigate: (route: 'landing' | 'login' | 'register') => void, onLogin: (user: any) => void }) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin({ name: formData.name || 'Utilisateur', email: formData.email });
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Left side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col px-6 py-8 sm:px-12 lg:px-24 justify-center relative">
        <button onClick={() => onNavigate('landing')} className="absolute top-8 left-6 sm:left-12 lg:left-24 flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
          <ArrowLeft size={16} className="mr-2" /> Retour
        </button>

        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="max-w-md w-full mx-auto">
          <div className="mb-10">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-2xl tracking-wider mb-8">
              <div className="bg-emerald-500/20 p-2 rounded-xl">
                <Car className="w-8 h-8 text-emerald-600" />
              </div>
              <span>𝓜𝓲𝓷𝓸𝓻𝓪-𝓬𝓪𝓻</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              {type === 'login' ? 'Bon retour !' : 'Créer un compte'}
            </h1>
            <p className="text-slate-500">
              {type === 'login' ? 'Entrez vos identifiants pour accéder à votre espace.' : 'Rejoignez 𝓜𝓲𝓷𝓸𝓻𝓪-𝓬𝓪𝓻 et simplifiez votre gestion.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {type === 'register' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Nom complet</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" placeholder="Jean Dupont" />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Adresse email</label>
              <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" placeholder="jean@exemple.com" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-medium text-slate-700">Mot de passe</label>
                {type === 'login' && <a href="#" className="text-xs font-medium text-emerald-600 hover:text-emerald-700">Mot de passe oublié ?</a>}
              </div>
              <input required type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" placeholder="••••••••" />
            </div>

            <button disabled={isLoading} type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-sm font-semibold shadow-sm shadow-emerald-600/20 transition-all active:scale-95 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed mt-4">
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (type === 'login' ? 'Se connecter' : 'Créer mon compte')}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-600">
            {type === 'login' ? "Vous n'avez pas de compte ? " : "Vous avez déjà un compte ? "}
            <button onClick={() => onNavigate(type === 'login' ? 'register' : 'login')} className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
              {type === 'login' ? "S'inscrire" : "Se connecter"}
            </button>
          </p>
        </motion.div>
      </div>

      {/* Right side - Image/Graphic */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 p-12 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/40 to-slate-900 z-0" />
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-teal-500/10 blur-3xl rounded-full" />
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative z-10 max-w-lg text-center">
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6 leading-tight">
              "𝓜𝓲𝓷𝓸𝓻𝓪-𝓬𝓪𝓻 a transformé la façon dont nous gérons notre flotte au quotidien."
            </h2>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                S
              </div>
              <div className="text-left">
                <p className="text-white font-medium">Sarah Benali</p>
                <p className="text-emerald-400/80 text-sm">Gérante, AutoLoc Maroc</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
