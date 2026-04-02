import { Reservation, Charge, Credit, Avance, Park, Client } from './types';

export const mockReservations: Reservation[] = [
  { id: '1', tel: '0711223345', sortie: '01/03/2024 20:41', nom: 'aarafat', vhcl: 'citroen', dateEntree: '22/03/2024 20:41', prix: 120, jr: 5, montant: 600, caisse: 0, credit: 600, observation: '', status: 'Meknes' },
  { id: '2', tel: '0623593057', sortie: '01/03/2024 20:42', nom: 'moustapha', vhcl: 'fiat', dateEntree: '12/03/2024 20:43', prix: 100, jr: 8, montant: 800, caisse: 0, credit: 800, observation: '', status: 'A retourner' },
  { id: '3', tel: '0623415203', sortie: '01/03/2024 20:43', nom: 'nouhayla', vhcl: 'dacia', dateEntree: '09/03/2024 20:44', prix: 40, jr: 2, montant: 80, caisse: 0, credit: 80, observation: '', status: 'En circullation' },
  { id: '4', tel: '0623456789', sortie: '01/03/2024 20:43', nom: 'adam', vhcl: 'golf', dateEntree: '31/03/2024 20:45', prix: 220, jr: 20, montant: 4400, caisse: 0, credit: 4400, observation: '', status: 'Incident' },
  { id: '5', tel: '0726262410', sortie: '01/03/2024 20:43', nom: 'bilal', vhcl: 'mercedes', dateEntree: '06/03/2024 20:46', prix: 30, jr: 7, montant: 210, caisse: 0, credit: 210, observation: '', status: 'Meknes' },
  { id: '6', tel: '0789890124', sortie: '01/03/2024 20:43', nom: 'marouane', vhcl: 'peugeot', dateEntree: '10/03/2024 20:47', prix: 120, jr: 5, montant: 600, caisse: 0, credit: 600, observation: '', status: 'Meknes' },
];

export const mockCharges: Charge[] = [
  { id: '1', type: 'General', date: '01/03/2024', charges: 'taxi', prix: 10 },
  { id: '2', type: 'Plaquet', date: '01/03/2024', charges: 'P21', prix: 100 },
];

export const mockCredits: Credit[] = [
  { id: '1', datePayment: '27/02/2024', creditR: 'nouhayla', montant: 200, dateDeCredit: '27/02/2024' },
  { id: '2', datePayment: '29/02/2024', creditR: 'aarafat', montant: 200, dateDeCredit: '29/02/2024' },
];

export const mockAvances: Avance[] = [
  { id: '1', date: '27/02/2024', employe: 'Zakia', montant: 1000, observation: '' },
];

export const mockPark: Park[] = [
  { id: '1', marque: 'BMW', immatricule: 'bmw', model: '', code: '', finCirculation: '', laVisite: '', mainlevee: 'DISPONIBLE', factureAchat: 'NON DISPONIBLE', prix: 90000 },
  { id: '2', marque: 'CITROEN', immatricule: 'citroen', model: '', code: '', finCirculation: '', laVisite: '', mainlevee: 'EN CREDIT', factureAchat: 'DISPONIBLE', prix: 0 },
  { id: '3', marque: 'PEUGOT 208', immatricule: 'peugot', model: '', code: '', finCirculation: '', laVisite: '', mainlevee: 'NON DISPONIBLE', factureAchat: '0.00', prix: 0 },
];

export const mockClients: Client[] = [
  { id: '1', nom: 'nouhayla', tel: '0623415203', credit: -520 },
  { id: '2', nom: 'aarafat', tel: '0711223345', credit: 600 },
  { id: '3', nom: 'moustapha', tel: '0623593057', credit: 800 },
  { id: '4', nom: 'adam', tel: '0623456789', credit: 4400 },
  { id: '5', nom: 'bilal', tel: '0726262410', credit: 210 },
  { id: '6', nom: 'marouane', tel: '0789890124', credit: 600 },
];
