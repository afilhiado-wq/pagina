export interface Lead {
  id: string;
  name: string;
  company: string;
  phone: string;
  segment: string;
  taxRegime: 'Simples Nacional' | 'Lucro Presumido' | 'Lucro Real' | string;
  monthlyRevenue: number;
  mainQuery: string;
  timestamp: string;
  potentialRecoveryEstimate: number;
  status: 'Pendente' | 'Contatado' | 'Concluído';
}

export interface TaxRegimeData {
  name: string;
  description: string;
  recoveryPercentage: number; // Average credit recovery percentage from 5-year revenue
  commonErrors: string[];
}

export interface SectorOpportunity {
  id: string;
  name: string;
  iconName: string;
  description: string;
  detailedPoints: string[];
}


