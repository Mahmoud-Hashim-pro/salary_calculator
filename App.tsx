
import React, { useState, useMemo } from 'react';
import { SalaryInput } from './types';
import { calculateSalary } from './utils/salaryLogic';
import InputSection from './components/InputSection';
import ResultsDisplay from './components/ResultsDisplay';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'egp' | 'usd'>('egp');
  const [inputs, setInputs] = useState<SalaryInput>({
    monthlyEgpSalary: 16000,
    extraExpensesEgp: 2000,
    medicalInsuranceEgp: 1200,
    monthlyUsdSalary: 1000,
    otherUsdExpensesPercentage: 15,
    exchangeRate: 50.0,
    overheadPercentage: 10,
    profitMargin: 30,
    profitExpensePercentage: 20,
  });

  const results = useMemo(() => calculateSalary(inputs), [inputs]);

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4">
            Financial <span className="text-indigo-600">Calculator</span>
          </h1>
          <p className="text-base text-slate-500 max-w-xl mx-auto font-medium leading-relaxed">
            Statutory taxes, insurance, and operational cost breakdown.
          </p>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Inputs Section */}
          <aside className="lg:col-span-4 lg:sticky lg:top-8">
            <InputSection inputs={inputs} setInputs={setInputs} activeTab={activeTab} />
            
            <div className="mt-8 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Parameters</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Rate</span>
                  <span className="font-bold text-slate-800">1 USD = {inputs.exchangeRate.toFixed(2)} EGP</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Margin</span>
                  <span className="font-bold text-emerald-600">+{inputs.profitMargin}%</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Results Section */}
          <main className="lg:col-span-8">
            <ResultsDisplay 
              results={results} 
              inputs={inputs} 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
            />
          </main>
        </div>

        {/* Footer info */}
        <footer className="mt-20 pt-8 border-t border-slate-200 text-center text-slate-400 text-xs">
          <p>Internal Calculation Tool • Secure & Anonymous</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
