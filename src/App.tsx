import React, { useState, useMemo } from 'react';
import { Calendar, DollarSign, CreditCard, User, Car, Users, Plus, ChevronDown, Search, Wallet, TrendingUp, AlertCircle, LogOut, Edit2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import { mockReservations, mockCharges, mockCredits, mockAvances, mockPark, mockClients } from './data';
import { Reservation, Charge, Credit, Avance, Park, Client } from './types';
import { FormModal, FieldDef } from './components/FormModal';
import { ConfirmModal } from './components/ConfirmModal';

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(amount || 0);
};

// --- Form Definitions ---
const reservationFields: FieldDef[] = [
  { name: 'tel', label: 'Téléphone', type: 'text' },
  { name: 'sortie', label: 'Sortie', type: 'text' },
  { name: 'nom', label: 'Nom du Client', type: 'text' },
  { name: 'vhcl', label: 'Véhicule', type: 'text' },
  { name: 'dateEntree', label: 'Date d\'entrée', type: 'text' },
  { name: 'prix', label: 'Prix par jour', type: 'number' },
  { name: 'jr', label: 'Jours', type: 'number' },
  { name: 'montant', label: 'Montant Total', type: 'number' },
  { name: 'caisse', label: 'Caisse', type: 'number' },
  { name: 'credit', label: 'Crédit', type: 'number' },
  { name: 'observation', label: 'Observation', type: 'text' },
  { name: 'status', label: 'Statut', type: 'select', options: ['Meknes', 'A retourner', 'En circullation', 'Incident'] }
];

const chargeFields: FieldDef[] = [
  { name: 'date', label: 'Date', type: 'date' },
  { name: 'charges', label: 'Description de la charge', type: 'text' },
  { name: 'prix', label: 'Prix', type: 'number' },
  { name: 'type', label: 'Type', type: 'select', options: ['Lavage', 'Gasoil', 'Entretien', 'Divers'] }
];

const creditFields: FieldDef[] = [
  { name: 'datePayment', label: 'Date de Paiement', type: 'date' },
  { name: 'creditR', label: 'Crédit R.', type: 'text' },
  { name: 'dateDeCredit', label: 'Date de Crédit', type: 'date' },
  { name: 'montant', label: 'Montant', type: 'number' }
];

const avanceFields: FieldDef[] = [
  { name: 'date', label: 'Date', type: 'date' },
  { name: 'employe', label: 'Employé', type: 'text' },
  { name: 'montant', label: 'Montant', type: 'number' },
  { name: 'observation', label: 'Observation', type: 'text' }
];

const parkFields: FieldDef[] = [
  { name: 'marque', label: 'Marque', type: 'text' },
  { name: 'immatricule', label: 'Immatricule', type: 'text' },
  { name: 'model', label: 'Modèle', type: 'text' },
  { name: 'code', label: 'Code', type: 'text' },
  { name: 'finCirculation', label: 'Fin de Circulation', type: 'date' },
  { name: 'laVisite', label: 'La Visite', type: 'date' },
  { name: 'mainlevee', label: 'Mainlevée', type: 'select', options: ['DISPONIBLE', 'EN CREDIT', 'NON DISPONIBLE'] },
  { name: 'factureAchat', label: 'Facture d\'Achat', type: 'text' },
  { name: 'prix', label: 'Prix', type: 'number' }
];

const clientFields: FieldDef[] = [
  { name: 'nom', label: 'Nom du Client', type: 'text' },
  { name: 'tel', label: 'Téléphone', type: 'text' },
  { name: 'credit', label: 'Crédit', type: 'number' }
];

// --- Shared Components ---
function SummaryCard({ title, value, icon: Icon, colorClass }: { title: string, value: string | number, icon: any, colorClass: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4"
    >
      <div className={`p-3 rounded-xl ${colorClass}`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-xl font-bold text-slate-800">{value}</p>
      </div>
    </motion.div>
  );
}

function TableToolbar({ title, onAdd, searchTerm, setSearchTerm }: { title: string, onAdd: () => void, searchTerm: string, setSearchTerm: (v: string) => void }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
      <div className="flex items-center space-x-3 w-full sm:w-auto">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Rechercher..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
          />
        </div>
        <button onClick={onAdd} className="flex-shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl flex items-center space-x-2 text-sm font-medium shadow-sm shadow-emerald-600/20 transition-all active:scale-95">
          <Plus size={16} />
          <span className="hidden sm:inline">Ajouter</span>
        </button>
      </div>
    </div>
  );
}

// --- Views ---
function ReservationsView({ data, onAdd, onEdit, onDelete }: { data: Reservation[], onAdd: () => void, onEdit: (item: Reservation) => void, onDelete: (id: string) => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredData = useMemo(() => {
    return data.filter(item => 
      Object.values(item).some(val => String(val).toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [data, searchTerm]);

  const totalMontant = filteredData.reduce((sum, item) => sum + (Number(item.montant) || 0), 0);
  const totalCaisse = filteredData.reduce((sum, item) => sum + (Number(item.caisse) || 0), 0);
  const totalCredit = filteredData.reduce((sum, item) => sum + (Number(item.credit) || 0), 0);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Meknes': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200/60">Meknes</span>;
      case 'A retourner': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200/60">A retourner</span>;
      case 'En circullation': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/60">En circulation</span>;
      case 'Incident': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200/60">Incident</span>;
      default: return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200/60">{status}</span>;
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <SummaryCard title="Total Montant" value={formatCurrency(totalMontant)} icon={DollarSign} colorClass="bg-emerald-100 text-emerald-600" />
        <SummaryCard title="Total Caisse" value={formatCurrency(totalCaisse)} icon={Wallet} colorClass="bg-blue-100 text-blue-600" />
        <SummaryCard title="Total Crédit" value={formatCurrency(totalCredit)} icon={TrendingUp} colorClass="bg-amber-100 text-amber-600" />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <TableToolbar title="Liste des Réservations" onAdd={onAdd} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead className="sticky top-0 bg-slate-50/95 backdrop-blur-sm z-10 shadow-sm">
              <tr>
                {['Tel', 'Sortie', 'Nom', 'VHCL', 'Date d\'entrer', 'Prix', 'Jr', 'Montant', 'Caisse', 'Credit', 'Observation', 'Status', 'Actions'].map(h => (
                  <th key={h} className={`px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider ${h === 'Actions' ? 'text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.length > 0 ? filteredData.map((res) => (
                <tr key={res.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 text-sm text-slate-600">{res.tel}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{res.sortie}</td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">{res.nom}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{res.vhcl}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{res.dateEntree}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{formatCurrency(res.prix)}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{res.jr}</td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">{formatCurrency(res.montant)}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{formatCurrency(res.caisse)}</td>
                  <td className="px-4 py-3 text-sm text-amber-600 font-medium">{formatCurrency(res.credit)}</td>
                  <td className="px-4 py-3 text-sm text-slate-500 truncate max-w-[150px]">{res.observation || '-'}</td>
                  <td className="px-4 py-3">{getStatusBadge(res.status)}</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button onClick={() => onEdit(res)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                    <button onClick={() => onDelete(res.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={13} className="px-4 py-8 text-center text-slate-500">Aucune réservation trouvée.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function ChargesView({ data, onAdd, onEdit, onDelete }: { data: Charge[], onAdd: () => void, onEdit: (item: Charge) => void, onDelete: (id: string) => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredData = useMemo(() => {
    return data.filter(item => 
      Object.values(item).some(val => String(val).toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [data, searchTerm]);

  const groupedCharges = filteredData.reduce((acc, charge) => {
    const type = charge.type || 'General';
    if (!acc[type]) acc[type] = { items: [], total: 0 };
    acc[type].items.push(charge);
    acc[type].total += Number(charge.prix) || 0;
    return acc;
  }, {} as Record<string, { items: Charge[], total: number }>);

  const grandTotal: number = (Object.values(groupedCharges) as any[]).reduce((sum: number, group: any) => sum + group.total, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <SummaryCard title="Total des Charges" value={formatCurrency(grandTotal)} icon={AlertCircle} colorClass="bg-red-100 text-red-600" />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <TableToolbar title="Liste des Charges" onAdd={onAdd} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead className="sticky top-0 bg-slate-50/95 backdrop-blur-sm z-10 shadow-sm">
              <tr>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type / Date</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Charges</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Prix</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {Object.keys(groupedCharges).length > 0 ? Object.entries(groupedCharges).map(([type, group]: [string, any]) => (
                <React.Fragment key={type}>
                  <tr className="bg-slate-50/80">
                    <td colSpan={4} className="px-4 py-3 text-sm font-semibold text-slate-800">
                      {type} <span className="text-slate-400 font-normal ml-2">({group.items.length} élément{group.items.length > 1 ? 's' : ''})</span>
                    </td>
                  </tr>
                  {group.items.map(charge => (
                    <tr key={charge.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 py-3 text-sm text-slate-600 pl-8">{charge.date}</td>
                      <td className="px-4 py-3 text-sm text-slate-800">{charge.charges}</td>
                      <td className="px-4 py-3 text-sm font-medium text-slate-900 text-right">{formatCurrency(charge.prix)}</td>
                      <td className="px-4 py-3 text-right space-x-2">
                        <button onClick={() => onEdit(charge)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                        <button onClick={() => onDelete(charge.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-red-50/30">
                    <td colSpan={2} className="px-4 py-3 text-sm font-medium text-red-600 text-right">Sous-total {type}</td>
                    <td className="px-4 py-3 text-sm font-bold text-red-700 text-right">{formatCurrency(group.total)}</td>
                    <td></td>
                  </tr>
                </React.Fragment>
              )) : (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-500">Aucune charge trouvée.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function CreditsView({ data, onAdd, onEdit, onDelete }: { data: Credit[], onAdd: () => void, onEdit: (item: Credit) => void, onDelete: (id: string) => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredData = useMemo(() => data.filter(item => Object.values(item).some(val => String(val).toLowerCase().includes(searchTerm.toLowerCase()))), [data, searchTerm]);
  const totalMontant = filteredData.reduce((sum, item) => sum + (Number(item.montant) || 0), 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <SummaryCard title="Total Crédits Non Payés" value={formatCurrency(totalMontant)} icon={CreditCard} colorClass="bg-amber-100 text-amber-600" />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <TableToolbar title="Crédits non payés" onAdd={onAdd} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead className="sticky top-0 bg-slate-50/95 backdrop-blur-sm z-10 shadow-sm">
              <tr>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date payment</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Credit R</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date De Credit</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Montant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.length > 0 ? filteredData.map((credit) => (
                <tr key={credit.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 text-sm text-slate-600">{credit.datePayment}</td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">{credit.creditR}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{credit.dateDeCredit}</td>
                  <td className="px-4 py-3 text-sm font-bold text-amber-600 text-right">{formatCurrency(credit.montant)}</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button onClick={() => onEdit(credit)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                    <button onClick={() => onDelete(credit.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">Aucun crédit trouvé.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function AvancesView({ data, onAdd, onEdit, onDelete }: { data: Avance[], onAdd: () => void, onEdit: (item: Avance) => void, onDelete: (id: string) => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredData = useMemo(() => data.filter(item => Object.values(item).some(val => String(val).toLowerCase().includes(searchTerm.toLowerCase()))), [data, searchTerm]);
  const totalMontant = filteredData.reduce((sum, item) => sum + (Number(item.montant) || 0), 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-full space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard title="Total Avances" value={formatCurrency(totalMontant)} icon={Wallet} colorClass="bg-indigo-100 text-indigo-600" />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <TableToolbar title="Avances Employés" onAdd={onAdd} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead className="sticky top-0 bg-slate-50/95 backdrop-blur-sm z-10 shadow-sm">
              <tr>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Employé</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Observation</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Montant</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.length > 0 ? filteredData.map((avance) => (
                <tr key={avance.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 text-sm text-slate-600">{avance.date}</td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">{avance.employe}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">{avance.observation || '-'}</td>
                  <td className="px-4 py-3 text-sm font-bold text-indigo-600 text-right">{formatCurrency(avance.montant)}</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button onClick={() => onEdit(avance)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                    <button onClick={() => onDelete(avance.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">Aucune avance trouvée.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function ParkView({ data, onAdd, onEdit, onDelete }: { data: Park[], onAdd: () => void, onEdit: (item: Park) => void, onDelete: (id: string) => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredData = useMemo(() => data.filter(item => Object.values(item).some(val => String(val).toLowerCase().includes(searchTerm.toLowerCase()))), [data, searchTerm]);

  const getParkBadge = (status: string) => {
    switch (status) {
      case 'DISPONIBLE': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/60">Disponible</span>;
      case 'EN CREDIT': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200/60">En Crédit</span>;
      case 'NON DISPONIBLE': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200/60">Non Disponible</span>;
      default: return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200/60">{status}</span>;
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-full">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <TableToolbar title="Parc Automobile" onAdd={onAdd} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead className="sticky top-0 bg-slate-50/95 backdrop-blur-sm z-10 shadow-sm">
              <tr>
                {['Marque', 'Immatricule', 'Model', 'Code', 'Fin de Circulation', 'La Visite', 'Mainlevee', 'Facture d\'Achat', 'Prix', 'Actions'].map(h => (
                  <th key={h} className={`px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider ${h === 'Actions' ? 'text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.length > 0 ? filteredData.map((park) => (
                <tr key={park.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">{park.marque}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{park.immatricule}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{park.model || '-'}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{park.code || '-'}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{park.finCirculation || '-'}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{park.laVisite || '-'}</td>
                  <td className="px-4 py-3">{getParkBadge(park.mainlevee)}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{park.factureAchat || '-'}</td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">{formatCurrency(park.prix)}</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button onClick={() => onEdit(park)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                    <button onClick={() => onDelete(park.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={10} className="px-4 py-8 text-center text-slate-500">Aucun véhicule trouvé.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function ClientsView({ data, onAdd, onEdit, onDelete }: { data: Client[], onAdd: () => void, onEdit: (item: Client) => void, onDelete: (id: string) => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredData = useMemo(() => data.filter(item => Object.values(item).some(val => String(val).toLowerCase().includes(searchTerm.toLowerCase()))), [data, searchTerm]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-full">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <TableToolbar title="Liste des Clients" onAdd={onAdd} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead className="sticky top-0 bg-slate-50/95 backdrop-blur-sm z-10 shadow-sm">
              <tr>
                <th className="px-4 py-3 w-12"></th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Nom</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Tel</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Credit</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.length > 0 ? filteredData.map((client) => (
                <tr key={client.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-4 py-3 text-slate-300 group-hover:text-emerald-500 transition-colors cursor-pointer">
                    <ChevronDown size={18} />
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">{client.nom}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{client.tel}</td>
                  <td className={`px-4 py-3 text-sm font-bold text-right ${client.credit < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {formatCurrency(client.credit)}
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button onClick={() => onEdit(client)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                    <button onClick={() => onDelete(client.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">Aucun client trouvé.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

// --- Dashboard Component ---
function Dashboard({ user, onLogout }: { user: any, onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState('Reservations');
  const [activeMonth, setActiveMonth] = useState('Janvier');
  const [activeYear, setActiveYear] = useState('2024');

  const [reservations, setReservations] = useState<Reservation[]>(mockReservations);
  const [charges, setCharges] = useState<Charge[]>(mockCharges);
  const [credits, setCredits] = useState<Credit[]>(mockCredits);
  const [avances, setAvances] = useState<Avance[]>(mockAvances);
  const [park, setPark] = useState<Park[]>(mockPark);
  const [clients, setClients] = useState<Client[]>(mockClients);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState<{ title: string, fields: FieldDef[], type: string, mode: 'add' | 'edit', initialData?: any }>({ title: '', fields: [], type: '', mode: 'add' });
  const [deleteConfirmation, setDeleteConfirmation] = useState<{ isOpen: boolean; type: string; id: string }>({ isOpen: false, type: '', id: '' });

  const months = ['Janvier', 'Fevrier', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Aout', 'Septembre', 'Octobre', 'Novembre', 'Decembre'];

  const openModal = (type: string, mode: 'add' | 'edit' = 'add', initialData?: any) => {
    const titles: Record<string, string> = {
      Reservations: mode === 'add' ? 'Nouvelle Réservation' : 'Modifier Réservation',
      Charges: mode === 'add' ? 'Nouvelle Charge' : 'Modifier Charge',
      Credits: mode === 'add' ? 'Nouveau Crédit' : 'Modifier Crédit',
      Avances: mode === 'add' ? 'Nouvelle Avance' : 'Modifier Avance',
      Park: mode === 'add' ? 'Nouveau Véhicule' : 'Modifier Véhicule',
      Clients: mode === 'add' ? 'Nouveau Client' : 'Modifier Client',
    };
    const fieldsMap: Record<string, FieldDef[]> = { Reservations: reservationFields, Charges: chargeFields, Credits: creditFields, Avances: avanceFields, Park: parkFields, Clients: clientFields };

    setModalConfig({ title: titles[type], fields: fieldsMap[type], type, mode, initialData });
    setIsModalOpen(true);
  };

  const handleSubmitForm = (data: any) => {
    const isEdit = modalConfig.mode === 'edit';
    const itemData = isEdit ? data : { ...data, id: Date.now().toString() };

    switch (modalConfig.type) {
      case 'Reservations': setReservations(prev => isEdit ? prev.map(item => item.id === itemData.id ? itemData : item) : [...prev, itemData]); break;
      case 'Charges': setCharges(prev => isEdit ? prev.map(item => item.id === itemData.id ? itemData : item) : [...prev, itemData]); break;
      case 'Credits': setCredits(prev => isEdit ? prev.map(item => item.id === itemData.id ? itemData : item) : [...prev, itemData]); break;
      case 'Avances': setAvances(prev => isEdit ? prev.map(item => item.id === itemData.id ? itemData : item) : [...prev, itemData]); break;
      case 'Park': setPark(prev => isEdit ? prev.map(item => item.id === itemData.id ? itemData : item) : [...prev, itemData]); break;
      case 'Clients': setClients(prev => isEdit ? prev.map(item => item.id === itemData.id ? itemData : item) : [...prev, itemData]); break;
    }
    toast.success(isEdit ? 'Modification réussie' : 'Ajout réussi', { description: isEdit ? 'L\'élément a été mis à jour.' : 'Le nouvel élément a été ajouté avec succès.' });
  };

  const confirmDelete = (type: string, id: string) => {
    setDeleteConfirmation({ isOpen: true, type, id });
  };

  const handleDelete = () => {
    const { type, id } = deleteConfirmation;
    switch (type) {
      case 'Reservations': setReservations(prev => prev.filter(item => item.id !== id)); break;
      case 'Charges': setCharges(prev => prev.filter(item => item.id !== id)); break;
      case 'Credits': setCredits(prev => prev.filter(item => item.id !== id)); break;
      case 'Avances': setAvances(prev => prev.filter(item => item.id !== id)); break;
      case 'Park': setPark(prev => prev.filter(item => item.id !== id)); break;
      case 'Clients': setClients(prev => prev.filter(item => item.id !== id)); break;
    }
    toast.success('Suppression réussie', { description: 'L\'élément a été supprimé.' });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Reservations': return <ReservationsView data={reservations} onAdd={() => openModal('Reservations')} onEdit={(item) => openModal('Reservations', 'edit', item)} onDelete={(id) => confirmDelete('Reservations', id)} />;
      case 'Charges': return <ChargesView data={charges} onAdd={() => openModal('Charges')} onEdit={(item) => openModal('Charges', 'edit', item)} onDelete={(id) => confirmDelete('Charges', id)} />;
      case 'Credits': return <CreditsView data={credits} onAdd={() => openModal('Credits')} onEdit={(item) => openModal('Credits', 'edit', item)} onDelete={(id) => confirmDelete('Credits', id)} />;
      case 'Avances': return <AvancesView data={avances} onAdd={() => openModal('Avances')} onEdit={(item) => openModal('Avances', 'edit', item)} onDelete={(id) => confirmDelete('Avances', id)} />;
      case 'Park': return <ParkView data={park} onAdd={() => openModal('Park')} onEdit={(item) => openModal('Park', 'edit', item)} onDelete={(id) => confirmDelete('Park', id)} />;
      case 'Clients': return <ClientsView data={clients} onAdd={() => openModal('Clients')} onEdit={(item) => openModal('Clients', 'edit', item)} onDelete={(id) => confirmDelete('Clients', id)} />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Top Navbar */}
      <header className="bg-slate-900 text-slate-300 flex-none z-20 shadow-md">
        <div className="flex flex-row items-center justify-between px-4 sm:px-6 py-3">
          <div className="flex items-center space-x-4 sm:space-x-8">
            <div className="flex items-center space-x-2 text-white font-bold text-lg sm:text-xl tracking-wider">
              <div className="bg-emerald-500/20 p-1.5 rounded-lg">
                <Car className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
              </div>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300 hidden sm:inline-block">𝓜𝓲𝓷𝓸𝓻𝓪-𝓬𝓪𝓻</span>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              <NavItem icon={<Calendar size={18} />} label="Réservations" isActive={activeTab === 'Reservations'} onClick={() => setActiveTab('Reservations')} />
              <NavItem icon={<DollarSign size={18} />} label="Charges" isActive={activeTab === 'Charges'} onClick={() => setActiveTab('Charges')} />
              <NavItem icon={<CreditCard size={18} />} label="Crédits" isActive={activeTab === 'Credits'} onClick={() => setActiveTab('Credits')} />
              <NavItem icon={<User size={18} />} label="Avances" isActive={activeTab === 'Avances'} onClick={() => setActiveTab('Avances')} />
              <NavItem icon={<Car size={18} />} label="Parc" isActive={activeTab === 'Park'} onClick={() => setActiveTab('Park')} />
              <NavItem icon={<Users size={18} />} label="Clients" isActive={activeTab === 'Clients'} onClick={() => setActiveTab('Clients')} />
            </nav>
          </div>
          <div className="text-slate-400 text-xs flex items-center space-x-2 sm:space-x-4">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-slate-200 font-medium">{user?.name || 'Utilisateur'}</span>
                <span className="text-slate-500 text-[10px]">Admin</span>
              </div>
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-600 border border-emerald-500 flex items-center justify-center text-white text-xs sm:text-sm font-bold shadow-inner">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <button onClick={onLogout} className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors" title="Se déconnecter">
                <LogOut size={16} className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation (Scrollable) */}
        <div className="md:hidden overflow-x-auto custom-scrollbar px-4 pb-3 flex space-x-2">
          <NavItem icon={<Calendar size={16} />} label="Réservations" isActive={activeTab === 'Reservations'} onClick={() => setActiveTab('Reservations')} />
          <NavItem icon={<DollarSign size={16} />} label="Charges" isActive={activeTab === 'Charges'} onClick={() => setActiveTab('Charges')} />
          <NavItem icon={<CreditCard size={16} />} label="Crédits" isActive={activeTab === 'Credits'} onClick={() => setActiveTab('Credits')} />
          <NavItem icon={<User size={16} />} label="Avances" isActive={activeTab === 'Avances'} onClick={() => setActiveTab('Avances')} />
          <NavItem icon={<Car size={16} />} label="Parc" isActive={activeTab === 'Park'} onClick={() => setActiveTab('Park')} />
          <NavItem icon={<Users size={16} />} label="Clients" isActive={activeTab === 'Clients'} onClick={() => setActiveTab('Clients')} />
        </div>
      </header>

      {/* Sub-header / Month Selector */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 z-10 shadow-sm">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
          {activeTab === 'Park' ? 'Parc Automobile' : activeTab}
        </h1>
        
        <div className="flex items-center w-full sm:w-auto overflow-hidden">
          <div className="flex overflow-x-auto custom-scrollbar space-x-1 pb-1 sm:pb-0 pr-2 flex-1 sm:flex-none">
            {months.map(m => (
              <button 
                key={m} 
                onClick={() => setActiveMonth(m)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg whitespace-nowrap transition-all font-medium text-xs sm:text-sm ${activeMonth === m ? 'bg-emerald-50 text-emerald-700' : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'}`}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="pl-2 border-l border-slate-200 flex-shrink-0">
            <select 
              value={activeYear} 
              onChange={(e) => setActiveYear(e.target.value)}
              className="bg-slate-100 text-slate-700 border-none outline-none cursor-pointer px-2 sm:px-3 py-1.5 rounded-lg font-semibold text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="2023">2023</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
              <option value="2026">2026</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden flex flex-col p-4 sm:p-6 lg:p-8">
        <div className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>
      </main>

      <FormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={modalConfig.title} 
        fields={modalConfig.fields} 
        onSubmit={handleSubmitForm} 
        initialData={modalConfig.initialData}
      />
      <ConfirmModal
        isOpen={deleteConfirmation.isOpen}
        onClose={() => setDeleteConfirmation({ ...deleteConfirmation, isOpen: false })}
        onConfirm={handleDelete}
        title="Confirmer la suppression"
        message="Êtes-vous sûr de vouloir supprimer cet élément ? Cette action est irréversible."
      />
    </div>
  );
}

function NavItem({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center space-x-2 px-3 py-2 rounded-xl transition-all whitespace-nowrap ${isActive ? 'bg-emerald-500/10 text-emerald-400 font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
    >
      {icon}
      <span className="text-sm">{label}</span>
    </button>
  );
}

// --- Main App Router ---
export default function App() {
  const [appState, setAppState] = useState<'landing' | 'login' | 'register' | 'dashboard'>('landing');
  const [user, setUser] = useState<any>(null);

  const handleLogin = (userData: any) => {
    setUser(userData);
    setAppState('dashboard');
    toast.success('Connexion réussie', { description: `Bienvenue, ${userData.name}` });
  };

  const handleLogout = () => {
    setUser(null);
    setAppState('landing');
    toast.info('Déconnexion', { description: 'À bientôt !' });
  };

  return (
    <>
      <Toaster position="top-right" richColors />
      <AnimatePresence mode="wait">
        {appState === 'landing' && (
          <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-screen overflow-auto">
            <Landing onNavigate={setAppState} />
          </motion.div>
        )}
        {appState === 'login' && (
          <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-screen overflow-auto">
            <Auth type="login" onNavigate={setAppState} onLogin={handleLogin} />
          </motion.div>
        )}
        {appState === 'register' && (
          <motion.div key="register" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-screen overflow-auto">
            <Auth type="register" onNavigate={setAppState} onLogin={handleLogin} />
          </motion.div>
        )}
        {appState === 'dashboard' && (
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-screen overflow-hidden">
            <Dashboard user={user} onLogout={handleLogout} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
