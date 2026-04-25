import React, { useState, useEffect, useMemo } from 'react';
import { 
  Zap, Leaf, Sun, Settings, TrendingUp, DollarSign, 
  Clock, CheckCircle2, BarChart3, Sprout, Wind, FileText, 
  AlertTriangle, ArrowRight
} from 'lucide-react';

// --- Advanced Animated Number Component ---
const AnimatedNumber = ({ value, prefix = '', suffix = '', decimals = 0 }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    const timeout = setTimeout(() => setIsAnimating(false), 300);
    setDisplayValue(value);
    return () => clearTimeout(timeout);
  }, [value]);

  return (
    <span className={`transition-all duration-300 inline-block ${isAnimating ? 'scale-110 text-emerald-300 drop-shadow-md' : 'scale-100'}`}>
      {prefix}{Number(displayValue).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
    </span>
  );
};

// --- SVG Area Chart (5-Year Cash Flow Projection) ---
const ProjectionChart = ({ data }) => {
  const width = 600;
  const height = 200;
  const padding = { top: 20, right: 20, bottom: 30, left: 60 };

  const minVal = Math.min(...data.map(d => d.value));
  const maxVal = Math.max(...data.map(d => d.value));
  
  const getX = (index) => padding.left + (index / (data.length - 1)) * (width - padding.left - padding.right);
  const getY = (val) => height - padding.bottom - ((val - minVal) / (maxVal - minVal || 1)) * (height - padding.top - padding.bottom);
  
  const zeroY = getY(0);
  const points = data.map((d, i) => `${getX(i)},${getY(d.value)}`).join(' ');
  const areaPath = `M ${getX(0)},${zeroY} L ${points} L ${getX(data.length - 1)},${zeroY} Z`;

  return (
    <div className="w-full h-full relative group">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        
        {/* X-Axis and Zero Line */}
        <line x1={padding.left} y1={zeroY} x2={width - padding.right} y2={zeroY} stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x={padding.left - 10} y={zeroY + 4} fill="#64748b" fontSize="10" textAnchor="end">Break Even</text>

        {/* Area Fill */}
        <path d={areaPath} fill="url(#areaGradient)" className="transition-all duration-1000" />
        
        {/* Data Line */}
        <polyline fill="none" stroke="url(#lineGradient)" strokeWidth="3" points={points} 
          className="drop-shadow-[0_0_12px_rgba(52,211,153,0.8)] transition-all duration-1000" />

        {/* Data Points and Labels */}
        {data.map((d, i) => (
          <g key={i} className="transition-all duration-500 hover:scale-110 cursor-pointer">
            <circle cx={getX(i)} cy={getY(d.value)} r="4" fill="#020617" stroke="#34d399" strokeWidth="2.5" />
            <text x={getX(i)} y={height - 5} fill="#94a3b8" fontSize="11" textAnchor="middle">Year {d.year}</text>
            <text x={getX(i)} y={getY(d.value) - 12} fill={d.value >= 0 ? '#6ee7b7' : '#fca5a5'} fontSize="10" textAnchor="middle" className="font-mono opacity-80 group-hover:opacity-100">
              ${(d.value / 1000).toFixed(1)}k
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

// --- SVG Bar Chart (5-Year OPEX Comparison) ---
const ComparisonBarChart = ({ hpsCost, ledCost }) => {
  const max = Math.max(hpsCost, ledCost) || 1;
  const hpsHeight = (hpsCost / max) * 85;
  const ledHeight = (ledCost / max) * 85;
  const savingPercent = ((hpsCost - ledCost) / hpsCost * 100).toFixed(0);

  return (
    <div className="flex flex-col h-56 w-full pt-2 relative">
      {/* Savings Badge */}
      <div className="absolute top-0 right-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-2.5 py-1 rounded-full flex items-center z-20 font-mono tracking-wide">
        SAVE {savingPercent}%
      </div>

      {/* Main Chart Area */}
      <div className="flex-1 flex items-end justify-around relative mt-4 border-b border-slate-700/80 pb-0">
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 z-0 pb-1">
          {[...Array(5)].map((_, i) => <div key={i} className="border-t border-slate-500 w-full"></div>)}
        </div>
        
        {/* HPS Bar */}
        <div className="w-[35%] flex flex-col items-center justify-end h-full relative z-10 group">
          <div className="text-slate-200 font-mono text-sm font-bold mb-2 drop-shadow-md transition-transform group-hover:-translate-y-1">
            ${(hpsCost/1000).toFixed(0)}k
          </div>
          <div 
            className="w-full bg-gradient-to-t from-slate-800 to-rose-900/80 rounded-t-md border-t-2 border-rose-500/50 transition-all duration-1000 ease-out relative overflow-hidden"
            style={{ height: `${Math.max(hpsHeight, 5)}%` }}
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9InBhdHRlcm4iIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwb2x5Z29uIHBvaW50cz0iMCw0IDQsMCAwLDAiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjcGF0dGVybikiLz48L3N2Zz4=')] opacity-50"></div>
          </div>
        </div>

        {/* LED Bar */}
        <div className="w-[35%] flex flex-col items-center justify-end h-full relative z-10 group">
          <div className="text-emerald-400 font-mono text-sm font-bold mb-2 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)] transition-transform group-hover:-translate-y-1">
            ${(ledCost/1000).toFixed(0)}k
          </div>
          <div 
            className="w-full bg-gradient-to-t from-slate-800 to-emerald-600/80 rounded-t-md border-t-2 border-emerald-400 transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(16,185,129,0.3)] relative overflow-hidden"
            style={{ height: `${Math.max(ledHeight, 5)}%` }}
          >
             <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9InBhdHRlcm4iIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwb2x5Z29uIHBvaW50cz0iMCw0IDQsMCAwLDAiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjcGF0dGVybikiLz48L3N2Zz4=')] opacity-30"></div>
          </div>
        </div>
      </div>

      {/* X Axis Labels */}
      <div className="flex justify-around pt-3">
        <div className="w-[35%] text-center text-sm font-semibold text-slate-400">Legacy HPS</div>
        <div className="w-[35%] text-center text-sm font-semibold text-emerald-400 flex items-center justify-center">
          <Zap className="w-3.5 h-3.5 mr-1" /> ROHE LED
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const CROP_PRESETS = {
    cannabis: { name: 'High-Value Crops', icon: Sprout, baseYield: 2.5, basePrice: 800, yieldUnit: 'lbs' },
    tomato: { name: 'Vine Crops (Tomato)', icon: Sun, baseYield: 150, basePrice: 1.8, yieldUnit: 'lbs' },
    leafy: { name: 'Leafy Greens', icon: Leaf, baseYield: 120, basePrice: 2.5, yieldUnit: 'lbs' }
  };

  const [activeCrop, setActiveCrop] = useState('cannabis');
  const [numLights, setNumLights] = useState(500);
  const [elecRate, setElecRate] = useState(0.14);
  const [yieldBoost, setYieldBoost] = useState(6); 
  const [premiumPrice, setPremiumPrice] = useState(40);
  const [smartSaving, setSmartSaving] = useState(18); 

  const CONSTANTS = {
    hpsWatt: 1000,
    ledWatt: 600,
    ledPrice: 680,
    hoursPerDay: 12,
    hpsBulbReplacementCost: 45, 
    co2PerKwh: 0.85, 
    treesPerTonCo2: 40 
  };

  const metrics = useMemo(() => {
    const crop = CROP_PRESETS[activeCrop];
    const annualHours = CONSTANTS.hoursPerDay * 365;
    
    // 1. OPEX Calculation
    const hpsEnergyCost = (CONSTANTS.hpsWatt / 1000) * annualHours * elecRate * numLights;
    const hpsMaintenanceCost = CONSTANTS.hpsBulbReplacementCost * numLights; 
    const totalHpsAnnualOpex = hpsEnergyCost + hpsMaintenanceCost;

    const ledBaseEnergyCost = (CONSTANTS.ledWatt / 1000) * annualHours * elecRate * numLights;
    const ledSmartEnergyCost = ledBaseEnergyCost * (1 - smartSaving / 100);
    const totalLedAnnualOpex = ledSmartEnergyCost; 
    
    const energySavings = totalHpsAnnualOpex - totalLedAnnualOpex;
    const hvacSavings = (hpsEnergyCost - ledSmartEnergyCost) * 0.25; 
    const totalOpExSavings = energySavings + hvacSavings;

    // 2. ESG & Carbon Footprint Calculation
    const kwhSavedAnnual = ((CONSTANTS.hpsWatt - (CONSTANTS.ledWatt * (1 - smartSaving / 100))) / 1000) * annualHours * numLights;
    const co2SavedLbs = kwhSavedAnnual * CONSTANTS.co2PerKwh;
    const co2SavedTons = co2SavedLbs / 2000;
    const treesEquivalent = Math.round(co2SavedTons * CONSTANTS.treesPerTonCo2);

    // 3. Revenue Boost Calculation
    const baseTotalYield = numLights * crop.baseYield;
    const additionalYieldRevenue = baseTotalYield * (yieldBoost / 100) * crop.basePrice;
    const adjustedPremium = activeCrop === 'cannabis' ? premiumPrice : premiumPrice * 0.01; 
    const premiumRevenue = baseTotalYield * (1 + yieldBoost / 100) * adjustedPremium;
    const totalAddedRevenue = additionalYieldRevenue + premiumRevenue;

    // 4. Investment & Payback
    const hardwareCost = CONSTANTS.ledPrice * numLights;
    const installSaving = 40; 
    const netInvestment = hardwareCost - (installSaving * numLights);

    const firstYearCashFlow = totalOpExSavings + totalAddedRevenue;
    const paybackMonths = firstYearCashFlow > 0 ? (netInvestment / firstYearCashFlow) * 12 : 0;
    const roi5Year = netInvestment > 0 ? ((firstYearCashFlow * 5 - netInvestment) / netInvestment) * 100 : 0;

    // 5-Year Projection Data
    const chartData = [0, 1, 2, 3, 4, 5].map(year => ({
      year,
      value: year === 0 ? -netInvestment : -netInvestment + (firstYearCashFlow * year)
    }));

    return {
      totalHpsAnnualOpex,
      totalLedAnnualOpex,
      totalOpExSavings,
      additionalYieldRevenue,
      premiumRevenue,
      firstYearCashFlow,
      netInvestment,
      paybackMonths,
      roi5Year,
      chartData,
      adjustedPremium,
      co2SavedTons,
      treesEquivalent
    };
  }, [activeCrop, numLights, elecRate, yieldBoost, premiumPrice, smartSaving]);

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-200 p-4 md:p-8 font-sans relative overflow-x-hidden selection:bg-emerald-500/30">
      
      {/* Cyber-Agri Background Effects */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-900/20 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-cyan-900/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>
      <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] pointer-events-none opacity-50"></div>

      <div className="max-w-[1400px] mx-auto space-y-8 relative z-10">
        
        {/* Header - Enterprise Style */}
        <header className="flex flex-col lg:flex-row items-start lg:items-end justify-between border-b border-slate-800/80 pb-6 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold tracking-wider mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>ENTERPRISE ROI ENGINE v3.0</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
              ROHE <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Smart LED</span>
            </h1>
            <p className="text-slate-400 text-base max-w-2xl font-light">
              Strategic greenhouse upgrade financial analysis sandbox. Dynamically calculate the total cost of ownership (TCO) and ROI of replacing 1000W HPS fixtures.
            </p>
          </div>
          
          <div className="flex gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-700/50 backdrop-blur-xl flex-wrap">
            {Object.entries(CROP_PRESETS).map(([key, crop]) => {
              const Icon = crop.icon;
              const isActive = activeCrop === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveCrop(key)}
                  className={`flex items-center px-4 md:px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/80'
                  }`}
                >
                  <Icon className={`w-4 h-4 mr-2 ${isActive ? 'text-emerald-100' : ''}`} />
                  {crop.name}
                </button>
              );
            })}
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* ================= Left Panel: Parameters Control Center ================= */}
          <div className="xl:col-span-4 space-y-6">
            
            {/* Facility Baseline */}
            <div className="bg-slate-900/40 backdrop-blur-2xl p-6 rounded-3xl border border-slate-700/50 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl"></div>
              <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-6 flex items-center">
                <Settings className="w-4 h-4 mr-2" /> Facility Baseline Parameters
              </h2>
              <div className="space-y-8">
                <div className="group">
                  <div className="flex justify-between items-baseline mb-3">
                    <label className="text-slate-300 font-medium">Deployment Scale</label>
                    <span className="font-mono text-xl text-white font-bold">{numLights} <span className="text-sm text-slate-500 font-sans">units</span></span>
                  </div>
                  <input type="range" min="100" max="5000" step="50" value={numLights} onChange={(e) => setNumLights(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer" />
                </div>
                <div className="group">
                  <div className="flex justify-between items-baseline mb-3">
                    <label className="text-slate-300 font-medium">Energy Rate (Industrial)</label>
                    <span className="font-mono text-xl text-white font-bold">${elecRate.toFixed(3)} <span className="text-sm text-slate-500 font-sans">/kWh</span></span>
                  </div>
                  <input type="range" min="0.05" max="0.40" step="0.01" value={elecRate} onChange={(e) => setElecRate(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer" />
                </div>
              </div>
            </div>

            {/* Proprietary Tech Premium */}
            <div className="bg-slate-900/40 backdrop-blur-2xl p-6 rounded-3xl border border-slate-700/50 shadow-2xl relative overflow-hidden space-y-6">
              <h2 className="text-sm font-bold tracking-widest text-slate-500 uppercase mb-4 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2" /> Tech Premium Projections
              </h2>
              
              <div className="space-y-5">
                {/* Yield Boost Slider */}
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <label className="text-slate-200 font-semibold flex items-center">
                        <Sun className="w-4 h-4 mr-2 text-amber-400" /> Shadow Reduction Yield Boost
                      </label>
                      <p className="text-xs text-slate-500 mt-1">1/3 volume unlocks natural sunlight</p>
                    </div>
                    <span className="font-mono text-emerald-400 font-bold bg-slate-950 px-2 py-1 rounded border border-slate-800">+{yieldBoost}%</span>
                  </div>
                  <input type="range" min="0" max="15" step="1" value={yieldBoost} onChange={(e) => setYieldBoost(Number(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-slate-800 rounded-lg appearance-none" />
                </div>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>

                {/* Quality Premium Slider */}
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <label className="text-slate-200 font-semibold flex items-center">
                        <Leaf className="w-4 h-4 mr-2 text-purple-400" /> Custom Spectrum Premium
                      </label>
                      <p className="text-xs text-slate-500 mt-1">Stimulates target secondary metabolites</p>
                    </div>
                    <span className="font-mono text-emerald-400 font-bold bg-slate-950 px-2 py-1 rounded border border-slate-800">
                      +${metrics.adjustedPremium.toFixed(activeCrop === 'cannabis' ? 0 : 2)}
                    </span>
                  </div>
                  <input type="range" min="0" max={activeCrop === 'cannabis' ? 150 : 50} step={activeCrop === 'cannabis' ? 5 : 1} 
                    value={premiumPrice} onChange={(e) => setPremiumPrice(Number(e.target.value))}
                    className="w-full accent-purple-500 h-1 bg-slate-800 rounded-lg appearance-none" />
                </div>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>

                {/* Smart Dimming Saving Slider */}
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <label className="text-slate-200 font-semibold flex items-center">
                        <Zap className="w-4 h-4 mr-2 text-cyan-400" /> Gateway DLI Dimming Savings
                      </label>
                      <p className="text-xs text-slate-500 mt-1">Auto-compensation based on sunlight</p>
                    </div>
                    <span className="font-mono text-emerald-400 font-bold bg-slate-950 px-2 py-1 rounded border border-slate-800">-{smartSaving}%</span>
                  </div>
                  <input type="range" min="0" max="40" step="1" value={smartSaving} onChange={(e) => setSmartSaving(Number(e.target.value))}
                    className="w-full accent-cyan-500 h-1 bg-slate-800 rounded-lg appearance-none" />
                </div>
              </div>
            </div>

            {/* ESG Carbon Footprint Card */}
            <div className="bg-gradient-to-br from-emerald-950/50 to-slate-900/80 backdrop-blur-2xl p-6 rounded-3xl border border-emerald-900/50 shadow-[0_0_30px_rgba(16,185,129,0.05)]">
               <h2 className="text-sm font-bold tracking-widest text-emerald-500/80 uppercase mb-4 flex items-center">
                <Wind className="w-4 h-4 mr-2" /> ESG Environmental Impact (Annual)
              </h2>
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-3xl font-bold text-white mb-1"><AnimatedNumber value={metrics.co2SavedTons} decimals={1} /> <span className="text-lg text-emerald-500/70">Tons</span></div>
                  <div className="text-xs text-slate-400">CO2 Emission Reduction</div>
                </div>
                <div className="w-px h-10 bg-slate-700"></div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-white mb-1"><AnimatedNumber value={metrics.treesEquivalent} /> <span className="text-lg text-emerald-500/70">Trees</span></div>
                  <div className="text-xs text-slate-400">Equivalent Trees Planted</div>
                </div>
              </div>
            </div>

          </div>

          {/* ================= Right Panel: Data & Reports ================= */}
          <div className="xl:col-span-8 space-y-6">
            
            {/* Core KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-3xl border border-slate-700/50 flex flex-col justify-center overflow-hidden">
                <p className="text-slate-400 text-sm font-medium mb-2 flex items-center">
                  <Clock className="w-4 h-4 mr-1.5 text-slate-500" /> Capital Payback Period
                </p>
                <div className="text-4xl xl:text-5xl font-extrabold text-white tracking-tight flex items-baseline flex-wrap">
                  <AnimatedNumber value={metrics.paybackMonths} decimals={1} />
                  <span className="text-xl text-slate-500 ml-2 font-normal">mo.</span>
                </div>
              </div>

              {/* Fix: Modified classes to prevent overflow clipping on massive numbers */}
              <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-3xl border border-slate-700/50 flex flex-col justify-center overflow-hidden">
                <p className="text-slate-400 text-sm font-medium mb-2 flex items-center whitespace-nowrap">
                  <TrendingUp className="w-4 h-4 mr-1.5 text-slate-500" /> 5-Year Cumulative ROI
                </p>
                <div className="text-4xl xl:text-5xl font-extrabold text-cyan-400 tracking-tight flex items-baseline flex-wrap">
                  <AnimatedNumber value={metrics.roi5Year} decimals={0} />
                  <span className="text-xl text-cyan-500/50 ml-1 font-normal">%</span>
                </div>
              </div>

              <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-3xl border border-slate-700/50 flex flex-col justify-center overflow-hidden">
                <p className="text-slate-400 text-sm font-medium mb-2 flex items-center whitespace-nowrap">
                  <DollarSign className="w-4 h-4 mr-1.5 text-slate-500" /> Net CAPEX
                </p>
                <div className="text-4xl xl:text-5xl font-extrabold text-white tracking-tight flex items-baseline flex-wrap">
                  <AnimatedNumber value={metrics.netInvestment} prefix="$" decimals={0} />
                </div>
              </div>
            </div>

            {/* Charts Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Chart 1: Cash Flow Area Chart */}
              <div className="lg:col-span-2 bg-slate-900/40 backdrop-blur-xl p-6 rounded-3xl border border-slate-700/50 shadow-2xl flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center">
                      <BarChart3 className="w-5 h-5 mr-2 text-emerald-400" /> 5-Year Cash Flow Projection
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">Visualizing profit acceleration after breaking even</p>
                  </div>
                </div>
                <div className="flex-1 min-h-[220px] w-full">
                  <ProjectionChart data={metrics.chartData} />
                </div>
              </div>

              {/* Chart 2: OPEX Bar Chart */}
              <div className="lg:col-span-1 bg-slate-900/40 backdrop-blur-xl p-6 rounded-3xl border border-slate-700/50 shadow-2xl flex flex-col">
                <div className="mb-2">
                  <h3 className="text-lg font-bold text-white flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-2 text-rose-400" /> 5-Year OPEX Comparison
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">Includes energy & HPS bulb replacements</p>
                </div>
                <div className="flex-1 w-full flex items-end">
                  <ComparisonBarChart hpsCost={metrics.totalHpsAnnualOpex * 5} ledCost={metrics.totalLedAnnualOpex * 5} />
                </div>
              </div>

            </div>

            {/* Executive Summary Ticket */}
            <div className="relative mt-8">
              <div className="absolute top-[-10px] left-0 right-0 h-[10px] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PHBvbHlnb24gcG9pbnRzPSIwLDEwIDUsMCAxMCwxMCIgZmlsbD0iIzFZTDI5MzciLz48L3N2Zz4=')] opacity-100 z-20"></div>
              
              <div className="bg-[#1e293b] p-6 sm:p-8 rounded-b-3xl border-x border-b border-slate-700 shadow-2xl relative z-10">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-slate-700/50 pb-6 mb-6 gap-4">
                  <div className="flex items-center">
                    <FileText className="w-6 h-6 text-emerald-500 mr-3 shrink-0" />
                    <h3 className="text-xl font-bold text-slate-100">Year 1 Value Creation Summary</h3>
                  </div>
                  <div className="sm:text-right">
                    <div className="text-xs text-slate-500 font-mono uppercase tracking-widest">Total Value Add (Year 1)</div>
                    <div className="text-3xl font-black text-emerald-400 font-mono mt-1 break-all">
                      +${(metrics.firstYearCashFlow).toLocaleString(undefined, {maximumFractionDigits: 0})}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center gap-4">
                      <span className="text-slate-400 text-sm">Direct Cost Reduction (OPEX Savings)</span>
                      <span className="text-emerald-300 font-mono font-semibold">+${metrics.totalOpExSavings.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                    </div>
                    <div className="flex justify-between items-center gap-4">
                      <span className="text-slate-400 text-sm">Yield Boost from Shadow Reduction</span>
                      <span className="text-emerald-300 font-mono font-semibold">+${metrics.additionalYieldRevenue.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center gap-4">
                      <span className="text-slate-400 text-sm">Quality Premium from Spectrum Recipe</span>
                      <span className="text-emerald-300 font-mono font-semibold">+${metrics.premiumRevenue.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-slate-700/50 mt-1 gap-4">
                      <span className="text-slate-300 font-semibold text-sm">Net Cash Flow (Post Hardware CAPEX)</span>
                      <span className={`font-mono font-bold ${metrics.firstYearCashFlow - metrics.netInvestment > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {metrics.firstYearCashFlow - metrics.netInvestment > 0 ? '+' : ''}
                        ${(metrics.firstYearCashFlow - metrics.netInvestment).toLocaleString(undefined, {maximumFractionDigits: 0})}
                      </span>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-10 flex justify-center">
                  <button className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white transition-all duration-200 bg-emerald-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-600 hover:bg-emerald-500 overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                    <span className="relative z-10 flex items-center">
                      Generate Full Proposal Report (PDF) <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-emerald-400 to-cyan-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}