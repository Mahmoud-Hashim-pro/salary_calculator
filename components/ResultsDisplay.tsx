
import React from 'react';
import { SalaryCalculation, SalaryInput } from '../types';
import { 
  ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend 
} from 'recharts';

interface ResultsDisplayProps {
  results: SalaryCalculation;
  inputs: SalaryInput;
  activeTab: 'egp' | 'usd';
  setActiveTab: (tab: 'egp' | 'usd') => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, inputs, activeTab, setActiveTab }) => {
  const fEgp = (val: number) => {
    const formatted = new Intl.NumberFormat('en-US', { 
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(val);
    return `EGP ${formatted}`;
  };

  const fUsd = (val: number) => new Intl.NumberFormat('en-US', { 
    style: 'currency', 
    currency: 'USD', 
    maximumFractionDigits: 2 
  }).format(val);

  // Chart data focusing on the two USD billing components
  const usdSummaryChartData = [
    {
      name: 'Billing Component',
      'Direct Business Cost': results.usd.baseCost,
      'Managed Local Bill': results.usd.egpEquivalentUsd,
    }
  ];

  const TableCard = ({ title, icon, data, currency, colorClass = "indigo" }: { 
    title: string, 
    icon: React.ReactNode, 
    data: { item: string, value: number, isPct?: boolean, isBold?: boolean, forceCurrency?: string }[], 
    currency: 'EGP' | 'USD',
    colorClass?: string
  }) => (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden h-full flex flex-col">
      <div className={`px-6 py-5 border-b border-slate-50 flex items-center gap-4`}>
        <div className={`p-2.5 bg-white rounded-xl shadow-sm border border-slate-50 text-${colorClass}-500 flex items-center justify-center`}>
          {icon}
        </div>
        <h3 className="font-extrabold text-slate-800 tracking-tight text-[13px] uppercase">{title}</h3>
      </div>
      <div className="flex-grow">
        <table className="w-full text-left">
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className={`${row.isBold ? `bg-slate-50/50` : ''} transition-colors`}>
                <td className={`px-6 py-4 text-slate-600 font-bold text-sm ${row.isBold ? 'text-slate-700' : ''}`}>
                  {row.item}
                </td>
                <td className={`px-6 py-4 text-right whitespace-nowrap text-sm font-bold text-slate-900 ${row.isBold ? 'text-lg text-indigo-600' : ''}`}>
                  {row.isPct ? (
                    <span className="inline-flex items-center gap-0.5">
                      {row.value.toFixed(1)}
                      <span className="text-indigo-700 font-black text-sm">%</span>
                    </span>
                  ) : (row.forceCurrency === 'EGP' ? fEgp(row.value) : (row.forceCurrency === 'EGP/USD' ? row.value.toFixed(2) : (currency === 'USD' ? fUsd(row.value) : fEgp(row.value))))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Tab Switcher */}
      <div className="flex p-1 bg-slate-200 rounded-2xl w-fit mx-auto lg:mx-0 shadow-inner">
        <button onClick={() => setActiveTab('egp')} className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-black transition-all ${activeTab === 'egp' ? 'bg-white text-indigo-600 shadow-md translate-y-[-1px]' : 'text-slate-500 hover:text-slate-700'}`}>
          <span className="text-base">🇪🇬</span> Egypt Managed Fees
        </button>
        <button onClick={() => setActiveTab('usd')} className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-black transition-all ${activeTab === 'usd' ? 'bg-white text-indigo-600 shadow-md translate-y-[-1px]' : 'text-slate-500 hover:text-slate-700'}`}>
          <span className="text-base">💵</span> USD Global Fees
        </button>
      </div>

      {activeTab === 'egp' ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TableCard 
              title="Payroll & Statutory (TSL)" 
              currency="EGP" 
              colorClass="blue" 
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>} 
              data={[
                { item: "Monthly Gross (Ref)", value: results.egp.gross },
                { item: "Income Tax", value: results.egp.tax },
                { item: "Employee Insurance", value: results.egp.employeeInsurance },
                { item: "Employer Insurance", value: results.egp.companyInsurance },
                { item: "Martyrs Fund", value: results.egp.martyrsFund },
                { item: `Management Overhead (Value)`, value: results.egp.overhead, isBold: true },
              ]} 
            />
            
            <TableCard 
              title="MEDICAL & HEALTH SECTOR" 
              currency="EGP" 
              colorClass="rose" 
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>} 
              data={[
                { item: "Private Medical Insurance", value: results.egp.medicalInsurance },
                { item: "Annual Medical Coverage Est.", value: results.egp.medicalInsurance * 12 },
                { item: "Health Sector Total", value: results.egp.medicalInsurance, isBold: true },
              ]} 
            />

            <TableCard 
              title="COMMERCIAL & BILLING SECTOR" 
              currency="EGP" 
              colorClass="indigo" 
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>} 
              data={[
                { item: "Statutory Fees (TSL)", value: results.egp.totalStatutory },
                { item: "Management Overhead (OH)", value: results.egp.overhead },
                { item: "Health Sector Total", value: results.egp.medicalInsurance },
                { item: "Extra Fixed Expenses", value: inputs.extraExpensesEgp },
                { item: "Profit Margin (Value)", value: results.egp.profit },
                { item: "Total Client Invoice", value: results.egp.finalTotal, isBold: true },
              ]} 
            />
          </div>

          <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
             <div className="z-10">
               <p className="text-white/70 text-xs font-black uppercase tracking-widest mb-1">Total Monthly EGP Invoice</p>
               <h2 className="text-5xl font-black">{fEgp(results.egp.finalTotal)}</h2>
               <p className="mt-2 text-white/60 text-sm font-medium">Calculated based on TSL fees, expenses, and profit markups.</p>
             </div>
             <div className="z-10 px-4 py-2 bg-white/20 backdrop-blur-md rounded-2xl border border-white/20 text-xs font-bold">
               Consolidated into USD
             </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <TableCard title="USD Direct Costs" currency="USD" colorClass="slate" icon={<span>💵</span>} data={[
                { item: "Monthly USD Gross", value: inputs.monthlyUsdSalary },
                { item: `Misc USD Expenses (Value)`, value: results.usd.miscExpenses },
                { item: "Direct Business Cost", value: results.usd.baseCost, isBold: true },
              ]} />
            </div>
            
            <div className="md:col-span-2">
              <TableCard 
                title="CONSOLIDATED GLOBAL BILLING" 
                currency="USD" 
                colorClass="indigo" 
                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>} 
                data={[
                  { item: "Direct Business Cost (USD)", value: results.usd.baseCost },
                  { item: "Managed Local Bill (USD Equiv.)", value: results.usd.egpEquivalentUsd },
                  { item: "TOTAL GROUP INVOICE (USD)", value: results.usd.finalTotal, isBold: true },
                  { item: "TOTAL GROUP INVOICE (EGP Equiv.)", value: results.usd.finalTotal * inputs.exchangeRate, isBold: true, forceCurrency: 'EGP' },
                ]} 
              />
            </div>
          </div>

          <div className="bg-emerald-600 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
             <div className="z-10">
               <p className="text-white/70 text-xs font-black uppercase tracking-widest mb-1">Total Group Invoice (USD)</p>
               <h2 className="text-5xl font-black">{fUsd(results.usd.finalTotal)}</h2>
               <p className="mt-2 text-white/60 text-sm font-medium">Direct USD Cost + Converted local managed bill.</p>
             </div>
             <div className="z-10 px-4 py-2 bg-white/20 backdrop-blur-md rounded-2xl border border-white/20 text-xs font-bold">
               Global Settlement
             </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-8">Billing Allocation (USD)</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={usdSummaryChartData} layout="vertical" margin={{ left: 20, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" hide />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', paddingTop: '20px' }} />
                  <Bar dataKey="Direct Business Cost" fill="#6366f1" stackId="a" barSize={40} radius={[4, 0, 0, 4]} />
                  <Bar dataKey="Managed Local Bill" fill="#10b981" stackId="a" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsDisplay;
