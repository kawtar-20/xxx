import React, { useState, useMemo } from 'react';
import {
  Calendar, DollarSign, CreditCard, User, Car, Users,
  Plus, ChevronDown, Search, Wallet, TrendingUp,
  AlertCircle, LogOut, Edit2, Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';

import Landing from './pages/Landing';
import Auth from './pages/Auth';
import {
  mockReservations,
  mockCharges,
  mockCredits,
  mockAvances,
  mockPark,
  mockClients
} from './data';

import { FormModal } from './components/FormModal';
import { ConfirmModal } from './components/ConfirmModal';

// ---------------- Utils ----------------
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD'
  }).format(amount || 0);
};

// ---------------- Form Fields ----------------
const reservationFields = [
  { name: 'tel', label: 'Téléphone', type: 'text' },
  { name: 'sortie', label: 'Sortie', type: 'text' },
  { name: 'nom', label: 'Nom du Client', type: 'text' },
  { name: 'vhcl', label: 'Véhicule', type: 'text' },
  { name: 'dateEntree', label: "Date d'entrée", type: 'text' },
  { name: 'prix', label: 'Prix par jour', type: 'number' },
  { name: 'jr', label: 'Jours', type: 'number' },
  { name: 'montant', label: 'Montant Total', type: 'number' },
  { name: 'caisse', label: 'Caisse', type: 'number' },
  { name: 'credit', label: 'Crédit', type: 'number' },
  { name: 'observation', label: 'Observation', type: 'text' },
  {
    name: 'status',
    label: 'Statut',
    type: 'select',
    options: ['Meknes', 'A retourner', 'En circullation', 'Incident']
  }
];

const chargeFields = [
  { name: 'date', label: 'Date', type: 'date' },
  { name: 'charges', label: 'Description', type: 'text' },
  { name: 'prix', label: 'Prix', type: 'number' },
  { name: 'type', label: 'Type', type: 'select',
    options: ['Lavage', 'Gasoil', 'Entretien', 'Divers'] }
];

const creditFields = [
  { name: 'datePayment', label: 'Date Payment', type: 'date' },
  { name: 'creditR', label: 'Client', type: 'text' },
  { name: 'dateDeCredit', label: 'Date Crédit', type: 'date' },
  { name: 'montant', label: 'Montant', type: 'number' }
];

const avanceFields = [
  { name: 'date', label: 'Date', type: 'date' },
  { name: 'employe', label: 'Employé', type: 'text' },
  { name: 'montant', label: 'Montant', type: 'number' },
  { name: 'observation', label: 'Observation', type: 'text' }
];

const parkFields = [
  { name: 'marque', label: 'Marque', type: 'text' },
  { name: 'immatricule', label: 'Immatricule', type: 'text' },
  { name: 'model', label: 'Model', type: 'text' },
  { name: 'code', label: 'Code', type: 'text' },
  { name: 'finCirculation', label: 'Fin Circulation', type: 'date' },
  { name: 'laVisite', label: 'Visite', type: 'date' },
  {
    name: 'mainlevee',
    label: 'Mainlevée',
    type: 'select',
    options: ['DISPONIBLE', 'EN CREDIT', 'NON DISPONIBLE']
  },
  { name: 'factureAchat', label: 'Facture', type: 'text' },
  { name: 'prix', label: 'Prix', type: 'number' }
];

const clientFields = [
  { name: 'nom', label: 'Nom', type: 'text' },
  { name: 'tel', label: 'Téléphone', type: 'text' },
  { name: 'credit', label: 'Crédit', type: 'number' }
];

// ---------------- App ----------------
export default function App() {
  const [appState, setAppState] = useState('landing');
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setAppState('dashboard');
    toast.success('Connexion réussie');
  };

  const handleLogout = () => {
    setUser(null);
    setAppState('landing');
    toast.info('Déconnecté');
  };

  return (
    <>
      <Toaster position="top-right" richColors />

      <AnimatePresence mode="wait">
        {appState === 'landing' && (
          <motion.div key="landing">
            <Landing onNavigate={setAppState} />
          </motion.div>
        )}

        {appState === 'login' && (
          <motion.div key="login">
            <Auth type="login" onNavigate={setAppState} onLogin={handleLogin} />
          </motion.div>
        )}

        {appState === 'register' && (
          <motion.div key="register">
            <Auth type="register" onNavigate={setAppState} onLogin={handleLogin} />
          </motion.div>
        )}

        {appState === 'dashboard' && (
          <motion.div key="dashboard">
            <div>Dashboard placeholder</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
