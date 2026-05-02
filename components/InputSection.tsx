
import React from 'react';
import { SalaryInput } from '../types';

interface InputSectionProps {
  inputs: SalaryInput;
  setInputs: (inputs: SalaryInput) => void;
  activeTab: 'egp' | 'usd';
}

const Section: React.FC<{ title: string; children?: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-8 last:mb-0 animate-in fade-in slide-in-from-left-4 duration-300">
    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
      <span className="w-1 h-4 bg-indigo-500 rounded-full"></span>
      {title}
    </h3>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

const InputField = ({ 
  label, 
  name, 
  unit, 
  value, 
  onChange, 
  step = 1 
}: { 
  label: string, 
  name: string, 
  unit: string, 
  value: number, 
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  step?: number 
}) => (
  <div>
    <label className="block text-sm font-medium text-slate-600 mb-1.5">{label}</label>
    <div className="relative">
      <input
        type="number"
        name={name}
        value={value === 0 ? '' : value}
        onChange={onChange}
        placeholder="0"
        step={step}
        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-800 font-semibold"
      />
      <div className={`absolute right-3 top-1/2 -translate-y-1/2 text-[13px] font-black pointer-events-none bg-white/95 px-2.5 py-1 rounded-lg border border-slate-200 shadow-sm flex items-center justify-center ${unit === '%' ? 'text-indigo-700 ring-2 ring-indigo-100 shadow-indigo-100' : 'text-slate-500'}`}>
        {unit}
      </div>
    </div>
  </div>
);

const InputSection: React.FC<InputSectionProps> = ({ inputs, setInputs, activeTab }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numericValue = value === '' ? 0 : parseFloat(value);
    setInputs({
      ...inputs,
      [name]: numericValue
    });
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 h-full overflow-y-auto">
      <div className="flex items-center gap-2 mb-8">
        <div className="p-2 bg-indigo-50 rounded-xl">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          </svg>
        </div>
        <h2 className="text-xl font-black text-slate-800 tracking-tight">Configuration</h2>
      </div>

      {activeTab === 'egp' ? (
        <>
          <Section title="Egyptian (EGP) Salary">
            <InputField 
              label="Monthly Gross Salary" 
              name="monthlyEgpSalary" 
              unit="EGP" 
              value={inputs.monthlyEgpSalary} 
              onChange={handleChange} 
              step={500} 
            />
            <InputField 
              label="Exchange Rate" 
              name="exchangeRate" 
              unit="EGP/USD" 
              value={inputs.exchangeRate} 
              onChange={handleChange} 
              step={0.1} 
            />
            <InputField 
              label="Fixed Medical Insurance" 
              name="medicalInsuranceEgp" 
              unit="EGP" 
              value={inputs.medicalInsuranceEgp} 
              onChange={handleChange} 
              step={100} 
            />
            <InputField 
              label="Overhead Percentage" 
              name="overheadPercentage" 
              unit="%" 
              value={inputs.overheadPercentage} 
              onChange={handleChange} 
              step={0.5} 
            />
          </Section>

          <Section title="Business Parameters">
            <InputField 
              label="Extra Fixed Expenses" 
              name="extraExpensesEgp" 
              unit="EGP" 
              value={inputs.extraExpensesEgp} 
              onChange={handleChange} 
              step={100} 
            />
            <InputField 
              label="Profit Margin" 
              name="profitMargin" 
              unit="%" 
              value={inputs.profitMargin} 
              onChange={handleChange} 
              step={0.5} 
            />
          </Section>
        </>
      ) : (
        <Section title="Global (USD) Salary">
          <InputField 
            label="Monthly USD Salary" 
            name="monthlyUsdSalary" 
            unit="USD" 
            value={inputs.monthlyUsdSalary} 
            onChange={handleChange} 
            step={100} 
          />
          <InputField 
            label="Misc USD Expenses" 
            name="otherUsdExpensesPercentage" 
            unit="%" 
            value={inputs.otherUsdExpensesPercentage} 
            onChange={handleChange} 
            step={0.5} 
          />
        </Section>
      )}
    </div>
  );
};

export default InputSection;
