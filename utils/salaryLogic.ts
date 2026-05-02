
import { SalaryInput, SalaryCalculation, EgpCalculation, UsdCalculation } from '../types';

// 2024/2025 Social Insurance Constants
export const COMPANY_INSURANCE_RATE = 0.1875;
export const EMPLOYEE_INSURANCE_RATE = 0.11;
export const MIN_INSURANCE_WAGE = 2300;
export const MAX_INSURANCE_WAGE = 14500;
export const MARTYRS_FUND_RATE = 0.0005; // 0.05%

/**
 * 2024/2025 Progressive Tax Brackets (Based on Egypt Tax Law)
 */
export const calculateIncomeTax = (annualTaxableIncome: number): number => {
  if (annualTaxableIncome <= 45000) return 0;

  let tax = 0;
  let remaining = annualTaxableIncome;

  if (annualTaxableIncome > 1200000) {
    return (annualTaxableIncome - 1200000) * 0.275 + 300000;
  }

  const brackets = [
    { limit: 600000, rate: 0.25, base: 400000 },
    { limit: 400000, rate: 0.225, base: 200000 },
    { limit: 200000, rate: 0.20, base: 70000 },
    { limit: 70000, rate: 0.15, base: 55000 },
    { limit: 55000, rate: 0.10, base: 45000 },
  ];

  for (const b of brackets) {
    if (remaining > b.limit) {
      tax += (remaining - b.limit) * b.rate;
      remaining = b.limit;
    }
  }
  
  if (remaining > 45000) {
    tax += (remaining - 45000) * 0.10;
  }

  return tax;
};

export const calculateSalary = (inputs: SalaryInput): SalaryCalculation => {
  // 1. EGP Calculation
  const egpGross = inputs.monthlyEgpSalary;
  const insuranceWage = Math.min(Math.max(egpGross, MIN_INSURANCE_WAGE), MAX_INSURANCE_WAGE);
  
  const egpEmpIns = insuranceWage * EMPLOYEE_INSURANCE_RATE;
  const egpCompIns = insuranceWage * COMPANY_INSURANCE_RATE;
  const egpMartyrs = egpGross * MARTYRS_FUND_RATE;

  const taxableAnnual = (egpGross - egpEmpIns) * 12;
  const annualTax = calculateIncomeTax(taxableAnnual);
  const monthlyTax = annualTax / 12;

  const egpNet = egpGross - egpEmpIns - monthlyTax - egpMartyrs;
  
  // Statutory portion (TSL): Income Tax + Employee Insurance + Employer Insurance + Martyrs Fund
  const totalStatutory = monthlyTax + egpEmpIns + egpCompIns + egpMartyrs;
  
  // LAW: overhead = (Income Tax + Employee Insurance + Employer Insurance + Martyrs Fund + medical insurance) * input
  const overheadBase = totalStatutory + inputs.medicalInsuranceEgp;
  const egpOverhead = overheadBase * (inputs.overheadPercentage / 100);
  
  // Commercial Logic
  const healthSectorTotal = inputs.medicalInsuranceEgp;
  const extraFixedExpenses = inputs.extraExpensesEgp;

  // Total Base for Profit Calculation: (TSL + OH + Medical + Extra)
  const profitBase = totalStatutory + egpOverhead + healthSectorTotal + extraFixedExpenses;
  const egpProfit = profitBase * (inputs.profitMargin / 100);

  // LAW: Total Client Invoice = Base + Profit Margin
  const egpFinalTotal = profitBase + egpProfit;

  const egpResults: EgpCalculation = {
    gross: egpGross,
    employeeInsurance: egpEmpIns,
    companyInsurance: egpCompIns,
    medicalInsurance: healthSectorTotal,
    tax: monthlyTax,
    martyrsFund: egpMartyrs,
    totalStatutory: totalStatutory,
    net: egpNet,
    employerCost: egpGross + egpCompIns + egpMartyrs,
    overhead: egpOverhead,
    subtotal: profitBase,
    profit: egpProfit,
    finalTotal: egpFinalTotal
  };

  // 2. USD Calculation
  const usdMiscExpensesValue = inputs.monthlyUsdSalary * (inputs.otherUsdExpensesPercentage / 100);
  const usdBaseCost = inputs.monthlyUsdSalary + usdMiscExpensesValue;
  
  const egpEquivalentUsd = inputs.exchangeRate > 0 ? egpFinalTotal / inputs.exchangeRate : 0;
  const usdFinalTotal = usdBaseCost + egpEquivalentUsd;

  const usdResults: UsdCalculation = {
    baseCost: usdBaseCost,
    miscExpenses: usdMiscExpensesValue,
    overhead: 0, 
    subtotal: usdBaseCost,
    grossProfit: 0,
    profitExpenses: 0,
    netProfit: 0,
    egpEquivalentUsd: egpEquivalentUsd,
    finalTotal: usdFinalTotal
  };

  return {
    egp: egpResults,
    usd: usdResults
  };
};
