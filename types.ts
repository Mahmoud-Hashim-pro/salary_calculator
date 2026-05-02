
export interface SalaryInput {
  // EGP Specific
  monthlyEgpSalary: number;
  extraExpensesEgp: number;
  medicalInsuranceEgp: number;
  
  // USD Specific
  monthlyUsdSalary: number;
  otherUsdExpensesPercentage: number;
  exchangeRate: number;

  // Common Business Settings
  overheadPercentage: number;
  profitMargin: number;
  profitExpensePercentage: number;
}

export interface EgpCalculation {
  gross: number;
  employeeInsurance: number;
  companyInsurance: number;
  medicalInsurance: number;
  tax: number;
  martyrsFund: number;
  totalStatutory: number;
  net: number;
  employerCost: number;
  overhead: number;
  subtotal: number;
  profit: number;
  finalTotal: number;
}

export interface UsdCalculation {
  baseCost: number;
  miscExpenses: number;
  overhead: number;
  subtotal: number;
  grossProfit: number;
  profitExpenses: number;
  netProfit: number;
  egpEquivalentUsd: number;
  finalTotal: number;
}

export interface SalaryCalculation {
  egp: EgpCalculation;
  usd: UsdCalculation;
}
