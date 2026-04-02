export interface Reservation {
  id: string;
  tel: string;
  sortie: string;
  nom: string;
  vhcl: string;
  dateEntree: string;
  prix: number;
  jr: number;
  montant: number;
  caisse: number;
  credit: number;
  observation: string;
  status: 'Meknes' | 'A retourner' | 'En circullation' | 'Incident';
}

export interface Charge {
  id: string;
  type: string;
  date: string;
  charges: string;
  prix: number;
}

export interface Credit {
  id: string;
  datePayment: string;
  creditR: string;
  montant: number;
  dateDeCredit: string;
}

export interface Avance {
  id: string;
  date: string;
  employe: string;
  montant: number;
  observation: string;
}

export interface Park {
  id: string;
  marque: string;
  immatricule: string;
  model: string;
  code: string;
  finCirculation: string;
  laVisite: string;
  mainlevee: 'DISPONIBLE' | 'EN CREDIT' | 'NON DISPONIBLE';
  factureAchat: string;
  prix: number;
}

export interface Client {
  id: string;
  nom: string;
  tel: string;
  credit: number;
}
