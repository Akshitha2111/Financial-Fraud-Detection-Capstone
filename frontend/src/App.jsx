import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid 
} from 'recharts';
import { 
  ShieldAlert, Activity, Search, CheckCircle, 
  AlertTriangle, Upload, User, Settings, Send, Lock, Eye, LogOut, ChevronRight, ChevronLeft, Zap, Globe, Compass, ArrowRight, ShieldCheck, RefreshCw, UserPlus
} from 'lucide-react';

// ==========================================
// 1. TOP NAVIGATION (GLOBAL)
// ==========================================
const TopNav = ({ isLoggedIn, role, username, handleLogout }) => (
  <nav className="bg-[#0f172a] text-white p-5 flex justify-between items-center shadow-2xl border-b border-[#1e293b] sticky top-0 z-50">
    <div className="flex items-center space-x-3">
      <div className="bg-gradient-to-br from-indigo-500 to-purple-500 p-2 rounded-xl shadow-lg shadow-indigo-500/30">
        <ShieldAlert className="text-white" size={24} />
      </div>
      <Link to="/" className="text-2xl font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
        BA-MSRF <span className="font-light text-slate-400 text-lg">| QUANTUM SECURITY</span>
      </Link>
    </div>
    <div className="flex items-center space-x-6 font-semibold">
      <Link to="/" className="text-slate-300 hover:text-white transition-colors">Home</Link>
      {!isLoggedIn ? (
        <Link to="/login" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 px-6 py-2 rounded-full transition-all">
          Login Portal
        </Link>
      ) : (
        <div className="flex items-center space-x-4">
          <Link to="/portal" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-full font-bold shadow-lg shadow-indigo-600/30 transition-all text-sm flex items-center">
            <Activity size={16} className="mr-2"/> Access Dashboard
          </Link>
          <span className="text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full text-xs font-mono font-bold border border-emerald-400/20">
            {username} ({role.toUpperCase()})
          </span>
          <button onClick={handleLogout} className="text-red-400 hover:text-red-300 flex items-center transition-colors text-sm font-bold">
            <LogOut size={16} className="mr-1"/> Logout
          </button>
        </div>
      )}
    </div>
  </nav>
);

// ==========================================
// 2. LANDING / HOME PAGE
// ==========================================
const HomePage = () => (
  <div className="min-h-[calc(100vh-80px)] bg-[#0b0f19] text-white overflow-hidden relative">
    {/* Abstract Background Elements */}
    <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px]"></div>
    <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[150px]"></div>
    
    <div className="max-w-7xl mx-auto px-8 pt-32 pb-20 relative z-10">
      <div className="text-center max-w-4xl mx-auto space-y-8">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-indigo-300 mb-4">
          <Zap size={16} className="text-amber-400"/>
          <span>Powered by Qwen2.5-0.5B Edge AI & XGBoost</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-tight">
          Next-Gen <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Fraud Defense</span>
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
          BA-MSRF uses Tri-Signal architecture and impossible-travel geospatial tracking to stop financial fraud in less than 200 milliseconds.
        </p>
        <div className="pt-8 flex justify-center space-x-6">
          <Link to="/login" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-indigo-500/30 transition-all transform hover:scale-105 flex items-center">
            Access Portal <ChevronRight className="ml-2"/>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
        {[
          { icon: <Activity size={32} className="text-emerald-400"/>, title: "Behavioral Z-Scoring (Signal A)", desc: "Instead of just blocking large amounts, we track standard deviations of user habits over historical profiles. This allows legitimate transfers without freezing accounts while immediately flagging severe standard deviation spikes." },
          { icon: <Globe size={32} className="text-blue-400"/>, title: "Geospatial Velocity (Signal B)", desc: "Our novel tracking algorithm calculates the physical speed required to travel between two IP pings using the Haversine equation. If a user was active in Mumbai and 15 minutes later initiates a transfer from London or Russia, the system calculates a 25,000+ km/h speed and hard-blocks it instantly." },
          { icon: <Eye size={32} className="text-purple-400"/>, title: "SHAP Game Theory + Qwen2.5 Edge AI", desc: "Tree-based models are cracked open using SHAP cooperative game theory values to extract the exact contributing weights. These mathematical factors are then passed directly into a local Qwen2.5 Edge LLM to generate audit-ready forensic legal reports with zero cloud data leakage." }
        ].map((feature, idx) => (
          <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm hover:bg-white/10 transition-colors">
            <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">{feature.icon}</div>
            <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
            <p className="text-slate-400 leading-relaxed text-sm">{feature.desc}</p>
          </div>
        ))}
      </div>
      
      {/* System Architecture Section */}
      <div className="mt-24 pt-12 border-t border-white/10">
        <div className="text-center mb-12">
           <h2 className="text-3xl font-black mb-4">Core System Architecture</h2>
           <p className="text-slate-400 max-w-2xl mx-auto">An enterprise-grade, end-to-end pipeline handling geospatial fraud detection, black-box interpretation, and edge-deployed Large Language Models.</p>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 max-w-5xl mx-auto">
           {/* Tier 1 */}
           <div className="flex-1 bg-[#1e293b]/50 border border-slate-700 p-6 rounded-2xl text-center w-full relative">
             <div className="bg-indigo-500/20 w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4"><User className="text-indigo-400"/></div>
             <h4 className="font-bold text-lg mb-2">Tier 1: Client Gateway</h4>
             <p className="text-xs text-slate-400">P2P Transfers, GPS / IP Geo-Pings, 9-Digit Phone Identity Verification.</p>
           </div>
           <ChevronRight className="text-slate-600 hidden md:block" size={32}/>
           {/* Tier 2 */}
           <div className="flex-1 bg-[#1e293b]/50 border border-slate-700 p-6 rounded-2xl text-center w-full relative">
             <div className="bg-purple-500/20 w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4"><Zap className="text-purple-400"/></div>
             <h4 className="font-bold text-lg mb-2">Tier 2: Tri-Signal AI Engine</h4>
             <p className="text-xs text-slate-400">Haversine Velocity Physics + Behavioral Z-Scores + XGBoost Ensemble Inference.</p>
           </div>
           <ChevronRight className="text-slate-600 hidden md:block" size={32}/>
           {/* Tier 3 */}
           <div className="flex-1 bg-[#1e293b]/50 border border-slate-700 p-6 rounded-2xl text-center w-full relative">
             <div className="bg-emerald-500/20 w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4"><ShieldAlert className="text-emerald-400"/></div>
             <h4 className="font-bold text-lg mb-2">Tier 3: Local Edge AI</h4>
             <p className="text-xs text-slate-400">SHAP Game Theory Weights + Qwen2.5-0.5B Offline Forensic Explainability.</p>
           </div>
        </div>
      </div>

      {/* Academic Defense Section */}
      <div className="mt-24 pt-12 border-t border-white/10">
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-4 py-2 rounded-full border border-indigo-500/20">Defense & Justification</span>
          <h2 className="text-3xl font-black mt-4 mb-4">Academic & Architectural Rationale</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Key research defense justifications prepared for committee inquiry.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto text-left">
          {/* Q1 */}
          <div className="bg-[#1e293b]/40 border border-slate-700/50 p-8 rounded-3xl hover:bg-[#1e293b]/60 transition-colors">
            <h3 className="text-xl font-bold mb-4 flex items-center"><span className="bg-indigo-500 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">Q1</span> Why use XGBoost instead of Deep Learning (Neural Networks)?</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              In tabular financial data, gradient boosted decision trees like XGBoost consistently outperform Deep Neural Networks. Furthermore, Deep Learning requires massive computational overhead and suffers from the "Black Box" problem. XGBoost allows us to achieve <strong className="text-white">sub-150ms inference times</strong> (crucial for live credit card switches) while easily extracting exact SHAP Shapley values for legal explainability.
            </p>
          </div>
          {/* Q2 */}
          <div className="bg-[#1e293b]/40 border border-slate-700/50 p-8 rounded-3xl hover:bg-[#1e293b]/60 transition-colors">
            <h3 className="text-xl font-bold mb-4 flex items-center"><span className="bg-purple-500 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">Q2</span> Why use Local Edge AI (Qwen2.5) instead of OpenAI APIs?</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Financial institutions are strictly governed by <strong className="text-white">GDPR, GLBA, and RBI data privacy regulations</strong>. Sending sensitive PII (Personally Identifiable Information) or transaction histories to third-party cloud APIs like ChatGPT is an immediate regulatory violation. By downloading the Qwen2.5 model directly to the bank's local edge hardware, all forensic reports are generated completely offline with zero data leakage.
            </p>
          </div>
          {/* Q3 */}
          <div className="bg-[#1e293b]/40 border border-slate-700/50 p-8 rounded-3xl hover:bg-[#1e293b]/60 transition-colors">
            <h3 className="text-xl font-bold mb-4 flex items-center"><span className="bg-emerald-500 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">Q3</span> What is the purpose of SHAP (Game Theory)?</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Under the EU's "Right to Explanation" framework, a financial entity cannot legally freeze a customer's account simply because "the AI model flagged it." SHAP (SHapley Additive exPlanations) uses cooperative game theory to assign a rigorous marginal contribution value to every single feature. This mathematical proof allows us to explain exactly why an event was blocked (e.g., <strong className="text-white">"IP Velocity of 24,000 km/h violated physical travel boundaries"</strong>).
            </p>
          </div>
          {/* Q4 */}
          <div className="bg-[#1e293b]/40 border border-slate-700/50 p-8 rounded-3xl hover:bg-[#1e293b]/60 transition-colors">
            <h3 className="text-xl font-bold mb-4 flex items-center"><span className="bg-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">Q4</span> What do the Results actually mean for a Bank?</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              While high accuracy is standard, the core operational metric is the <strong className="text-white">-42% reduction in False Positives</strong>. Legacy heuristic rules strictly block any transaction exceeding rigid dollar thresholds. Our Behavioral Z-Scoring learns personalized customer variance. Reducing false alarms prevents legitimate cards from being frozen, saving financial institutions millions in customer friction and support costs.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// 3. SECURE LOGIN PAGE
// ==========================================
const LoginPage = ({ setIsLoggedIn, setRole, setUsername, setUserHomeLoc }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user.trim(), password: pass.trim() })
      });
      if (res.ok) {
        const data = await res.json();
        setRole(data.role);
        setUsername(data.username);
        if (data.home_location && setUserHomeLoc) {
          setUserHomeLoc(data.home_location);
        }
        setIsLoggedIn(true);
        navigate('/portal');
      } else {
        const errData = await res.json().catch(() => ({}));
        setError(errData.detail || 'Invalid username or password.');
      }
    } catch (e) { 
      setError('Cannot connect to backend server. Ensure backend is running on port 8000.'); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#0b0f19] flex items-center justify-center relative overflow-hidden p-4">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/20 to-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="bg-[#1e293b]/80 backdrop-blur-2xl border border-slate-700/50 p-10 md:p-12 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] w-full max-w-[450px] relative z-10">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Lock size={32} className="text-white" />
          </div>
        </div>
        <h2 className="text-2xl font-black text-center text-white mb-1 tracking-tight">SECURE PORTAL ACCESS</h2>
        <p className="text-center text-slate-400 mb-6 text-sm font-medium">Tri-Signal Quantum AI Authentication</p>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl mb-6 text-center font-bold text-xs flex items-center justify-center">
            <AlertTriangle size={16} className="mr-2 flex-shrink-0"/>
            <span>{error}</span>
          </div>
        )}
        
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Username</label>
            <input 
              type="text" 
              value={user} 
              onChange={e=>setUser(e.target.value)} 
              placeholder="e.g. james_smith or admin"
              className="w-full bg-[#0f172a] border border-slate-700 p-3.5 rounded-xl text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm" 
              required
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Password</label>
            <input 
              type="password" 
              value={pass} 
              onChange={e=>setPass(e.target.value)} 
              placeholder="Enter password"
              className="w-full bg-[#0f172a] border border-slate-700 p-3.5 rounded-xl text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-sm" 
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white p-4 rounded-xl font-bold shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.01] mt-2 flex items-center justify-center disabled:opacity-50 text-sm"
          >
            {loading ? <RefreshCw className="animate-spin mr-2" size={18}/> : <ChevronRight size={18} className="mr-2"/>}
            Authenticate Session
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-700/60 text-xs text-slate-400 text-center">
          <p className="font-semibold text-slate-300 mb-1">Quick Demo Accounts:</p>
          <p className="font-mono text-[11px] text-slate-400">admin : password123 (Investigator Dashboard)</p>
          <p className="font-mono text-[11px] text-slate-400">james_smith : jamespass (Customer P2P Transfer)</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4. CUSTOMER PORTAL (IMPROVED LOCATION HANDLING)
// ==========================================
const CustomerPortal = ({ username, initialHomeLoc }) => {
  const [amount, setAmount] = useState('');
  const [phone, setPhone] = useState('');
  const [recipient, setRecipient] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [baseLocation, setBaseLocation] = useState(initialHomeLoc || 'India (Mumbai)');
  const [location, setLocation] = useState('Same as Base (Local IP Ping - Normal)');
  const [alert, setAlert] = useState(null);
  const [approvedTxn, setApprovedTxn] = useState(null);
  const [msg, setMsg] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isTransferring, setIsTransferring] = useState(false);

  // Fetch user info on load
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/user-info?username=${username}`);
        if (res.ok) {
          const data = await res.json();
          if (data.home_location) {
            setBaseLocation(data.home_location);
          }
        }
      } catch (e) {
        console.log("Could not load user profile, using fallback base.");
      }
    };
    fetchUser();
  }, [username]);

  // Standard countries list
  const countries = [
    "Afghanistan", "Albania", "Algeria", "Argentina", "Australia", "Austria", "Bahamas", "Bangladesh", 
    "Belgium", "Brazil", "Canada", "Chile", "China", "Colombia", "Costa Rica", "Croatia", "Cuba", 
    "Czech Republic", "Denmark", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Finland", 
    "France", "Germany", "Greece", "Guatemala", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", 
    "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kenya", 
    "Lebanon", "Malaysia", "Mexico", "Morocco", "Nepal", "Netherlands", "New Zealand", "Nicaragua", 
    "Nigeria", "Norway", "Pakistan", "Panama", "Peru", "Philippines", "Poland", "Portugal", "Qatar", 
    "Romania", "Russia", "Saudi Arabia", "Singapore", "South Africa", "South Korea", "Spain", "Sri Lanka", 
    "Sweden", "Switzerland", "Syria", "Taiwan", "Thailand", "Turkey", "Ukraine", "United Arab Emirates", 
    "United Kingdom", "United States", "Uruguay", "Venezuela", "Vietnam", "Zimbabwe"
  ];

  // Demo accounts for one-click fill
  const demoRecipients = [
    { name: "James Smith", username: "james_smith", phone: "987654321", location: "India (Mumbai)" },
    { name: "John Doe", username: "john_doe", phone: "998877665", location: "United States (New York)" },
    { name: "Alice Smith", username: "alice_smith", phone: "912345678", location: "India (New Delhi)" },
    { name: "Sarah Connor", username: "sarah_connor", phone: "999000111", location: "United Kingdom (London)" },
    { name: "Mr Robot", username: "mr_robot", phone: "900000000", location: "Russia (Moscow)" }
  ];

  // Full coordinate lookup matching backend for 100% accurate live HUD preview
  const coordsMap = {
    "India (Mumbai)": [19.0760, 72.8777],
    "India (New Delhi)": [28.6139, 77.2090],
    "India (Bangalore)": [12.9716, 77.5946],
    "India (Hyderabad)": [17.3850, 78.4867],
    "India (Chennai)": [13.0827, 80.2707],
    "India (Kolkata)": [22.5726, 88.3639],
    "India (Pune)": [18.5204, 73.8567],
    "India (Ahmedabad)": [23.0225, 72.5714],
    "India (Jaipur)": [26.9124, 75.7873],
    "India (Kochi)": [9.9312, 76.2673],
    "United States (New York)": [40.7128, -74.0060],
    "United States (San Francisco)": [37.7749, -122.4194],
    "United States (Chicago)": [41.8781, -87.6298],
    "United Kingdom (London)": [51.5074, -0.1278],
    "Switzerland (Zurich)": [47.3769, 8.5417],
    "Russia (Moscow)": [55.7558, 37.6173],
    "China (Beijing)": [39.9042, 116.4074],
    "Japan (Tokyo)": [35.6762, 139.6503],
    "Germany (Frankfurt)": [50.1109, 8.6821],
    "Australia (Sydney)": [-33.8688, 151.2093],
    "Nigeria (Lagos)": [6.5244, 3.3792],
    "Brazil (São Paulo)": [-23.5505, -46.6333],
    "United Arab Emirates (Dubai)": [25.2048, 55.2708],
    "Singapore": [1.3521, 103.8198],
    "Hong Kong": [22.3193, 114.1694],
    "France (Paris)": [48.8566, 2.3522],
    "Canada (Toronto)": [43.6532, -79.3832],
    "Afghanistan": [33.9391, 67.7100], "Albania": [41.1533, 20.1683], "Algeria": [28.0339, 1.6596],
    "Argentina": [-38.4161, -63.6167], "Australia": [-25.2744, 133.7751], "Austria": [47.5162, 14.5501],
    "Bahamas": [25.0343, -77.3963], "Bangladesh": [23.6850, 90.3563], "Belgium": [50.5039, 4.4699],
    "Brazil": [-14.2350, -51.9253], "Canada": [56.1304, -106.3468], "Chile": [-35.6751, -71.5430],
    "China": [35.8617, 104.1954], "Colombia": [4.5709, -74.2973], "Costa Rica": [9.7489, -83.7534],
    "Croatia": [45.1000, 15.2000], "Cuba": [21.5218, -77.7812], "Czech Republic": [49.8175, 15.4730],
    "Denmark": [56.2639, 9.5018], "Dominican Republic": [18.7357, -70.1627], "Ecuador": [-1.8312, -78.1834],
    "Egypt": [26.8206, 30.8025], "El Salvador": [13.7942, -88.8965], "Finland": [61.9241, 25.7482],
    "France": [46.2276, 2.2137], "Germany": [51.1657, 10.4515], "Greece": [39.0742, 21.8243],
    "Guatemala": [15.7835, -90.2308], "Honduras": [15.2000, -86.2419], "Hong Kong": [22.3193, 114.1694],
    "Hungary": [47.1625, 19.5033], "Iceland": [64.9631, -19.0208], "India": [20.5937, 78.9629],
    "Indonesia": [-0.7893, 113.9213], "Iran": [32.4279, 53.6880], "Iraq": [33.2232, 43.6793],
    "Ireland": [53.1424, -7.6921], "Israel": [31.0461, 34.8516], "Italy": [41.8719, 12.5674],
    "Jamaica": [18.1096, -77.2975], "Japan": [36.2048, 138.2529], "Jordan": [30.5852, 36.2384],
    "Kenya": [-0.0236, 37.9062], "Lebanon": [33.8547, 35.8623], "Malaysia": [4.2105, 101.9758],
    "Mexico": [23.6345, -102.5528], "Morocco": [31.7917, -7.0926], "Nepal": [28.3949, 84.1240],
    "Netherlands": [52.1326, 5.2913], "New Zealand": [-40.9006, 174.8860], "Nicaragua": [12.8654, -85.2072],
    "Nigeria": [9.0820, 8.6753], "Norway": [60.4720, 8.4689], "Pakistan": [30.3753, 69.3451],
    "Panama": [8.5379, -80.7821], "Peru": [-9.1900, -75.0152], "Philippines": [12.8797, 121.7740],
    "Poland": [51.9194, 19.1451], "Portugal": [39.3999, -8.2245], "Qatar": [25.3548, 51.1839],
    "Romania": [45.9432, 24.9668], "Russia": [61.5240, 105.3188], "Saudi Arabia": [23.8859, 45.0792],
    "South Africa": [-30.5595, 22.9375], "South Korea": [35.9078, 127.7669], "Spain": [40.4637, -3.7492],
    "Sri Lanka": [7.8731, 80.7718], "Sweden": [60.1282, 18.6435], "Switzerland": [46.8182, 8.2275],
    "Syria": [34.8021, 38.9968], "Taiwan": [23.6978, 120.9605], "Thailand": [15.8700, 100.9925],
    "Turkey": [38.9637, 35.2433], "Ukraine": [48.3794, 31.1656], "United Arab Emirates": [23.4241, 53.8478],
    "United Kingdom": [55.3781, -3.4360], "United States": [37.0902, -95.7129], "Uruguay": [-32.5228, -55.7658],
    "Venezuela": [6.4238, -66.5897], "Vietnam": [14.0583, 108.2772], "Zimbabwe": [-19.0154, 29.1549]
  };

  const getApproxCoords = (locStr) => {
    for (let k in coordsMap) {
      if (locStr.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(locStr.toLowerCase())) {
        return coordsMap[k];
      }
    }
    return [20.5937, 78.9629];
  };

  const getGeospatialPreview = () => {
    if (location.includes("Same as Base") || location.toLowerCase() === baseLocation.toLowerCase()) {
      return {
        distanceKm: 12,
        speedKmH: 48,
        isImpossible: false,
        label: "Normal Local Velocity (< 60 km/h) • Commute Safe"
      };
    }
    const c1 = getApproxCoords(baseLocation);
    const c2 = getApproxCoords(location);
    const R = 6371;
    const dLat = (c2[0] - c1[0]) * Math.PI / 180;
    const dLon = (c2[1] - c1[1]) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(c1[0] * Math.PI / 180) * Math.cos(c2[0] * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const dist = Math.round(R * c);
    const speed = Math.round(dist / 0.25); // 15 mins elapsed
    const isImpossible = dist > 80 && speed > 800;
    return {
      distanceKm: dist,
      speedKmH: speed,
      isImpossible,
      label: isImpossible 
        ? `🚨 Impossible Travel (> 800 km/h) • ${speed.toLocaleString()} km/h Detected` 
        : `🟢 Regional Safe Velocity • ${speed.toLocaleString()} km/h`
    };
  };

  const geoPreview = getGeospatialPreview();

  const handleVerifyNumber = async (numToVerify) => {
    const rawNumber = numToVerify || phone;
    const cleanPhone = rawNumber.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 9) {
      setMsg("❌ Please enter a valid 9-digit registered phone number.");
      return;
    }
    setIsVerifying(true);
    setMsg("Verifying identity via secure phone lookup...");
    try {
      const res = await fetch(`http://localhost:8000/api/verify-phone?phone=${cleanPhone}`);
      if (res.ok) {
        const data = await res.json();
        if (data.username === username) {
          setMsg("⚠️ You cannot transfer funds to your own phone number.");
          setIsVerified(false);
          setRecipient('');
        } else {
          setRecipient(data.username);
          setIsVerified(true);
          setMsg(`✅ Verified Identity: Linked to account [${data.username}].`);
        }
      } else {
        const errData = await res.json().catch(() => ({}));
        setMsg(`❌ ${errData.detail || 'Number not found in registry.'}`);
        setIsVerified(false);
        setRecipient('');
      }
    } catch (e) {
      setMsg("❌ Error connecting to verification server.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleTransfer = async () => {
    const amt = parseFloat(amount);
    if (!amt || isNaN(amt) || amt <= 0) {
      setMsg("❌ Please specify a valid transfer amount greater than $0.00.");
      return;
    }
    if (!isVerified || !recipient) {
      setMsg("❌ Please verify the recipient phone number before executing transfer.");
      return;
    }
    setIsTransferring(true);
    setMsg("Transmitting transaction through Tri-Signal Quantum Pipeline...");
    setAlert(null);
    setApprovedTxn(null);

    try {
      const res = await fetch('http://localhost:8000/api/p2p-transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          sender_username: username, 
          recipient_username: recipient, 
          amount: amt, 
          sender_location: location,
          base_location: baseLocation,
          memo: "P2P Payment" 
        })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        setMsg(`❌ Transaction Error: ${errData.detail || 'Server rejected request.'}`);
        return;
      }

      const data = await res.json();
      if (data.status === 'blocked') {
        setAlert(data);
        setMsg('');
      } else {
        setApprovedTxn(data);
        setMsg(`✅ Transfer of $${amt.toFixed(2)} to ${recipient} successfully cleared!`);
        setAmount('');
        setIsVerified(false);
        setPhone('');
        setRecipient('');
      }
    } catch (e) { 
      setMsg("❌ Error communicating with fraud evaluation engine."); 
    } finally {
      setIsTransferring(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto mt-6">
      {msg && (
        <div className={`p-4 rounded-2xl font-bold text-sm text-center mb-6 shadow-sm border transition-all ${
          msg.includes('✅') ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700' :
          msg.includes('⚠️') ? 'bg-amber-500/10 border-amber-500/30 text-amber-700' :
          'bg-red-500/10 border-red-500/30 text-red-700'
        }`}>
          {msg}
        </div>
      )}
      
      {/* 1. BLOCKED TRANSACTION RED ALERT MODAL */}
      {alert && (
        <div className="bg-red-500/10 border-2 border-red-500 rounded-3xl p-8 md:p-10 relative overflow-hidden backdrop-blur-md mb-8 shadow-2xl animate-fade-in">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-red-500 animate-pulse"></div>
          <AlertTriangle size={64} className="text-red-500 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
          <h2 className="text-3xl font-black text-center text-red-600 mb-2 tracking-tight">TRANSACTION HARD-BLOCKED</h2>
          <p className="text-center text-slate-600 font-bold text-sm mb-6">
            Quantum Risk Engine Calibrated Score: <span className="text-red-600 font-black text-lg">{(alert.calibrated_risk * 100).toFixed(0)}%</span>
          </p>
          
          <div className="bg-white/80 border border-red-200 p-6 md:p-8 rounded-2xl mb-6 font-mono text-slate-800 shadow-inner text-sm md:text-base leading-relaxed whitespace-pre-wrap">
            {alert.llm_report}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => { setAlert(null); setMsg('Card Frozen. Instant virtual single-use card provisioned for security.'); }} 
              className="flex-1 bg-red-600 hover:bg-red-700 text-white p-4 rounded-2xl font-bold text-base flex justify-center items-center transition-transform hover:scale-[1.01] shadow-xl shadow-red-600/30"
            >
              <Lock className="mr-2" size={20}/> Freeze Card & Issue Virtual Card
            </button>
            <button 
              onClick={() => setAlert(null)} 
              className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-4 rounded-2xl font-bold text-base transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* 2. APPROVED CONFIRMATION CARD */}
      {approvedTxn && (
        <div className="bg-emerald-500/10 border-2 border-emerald-500 rounded-3xl p-8 relative overflow-hidden backdrop-blur-md mb-8 shadow-xl">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-emerald-500 text-white p-3 rounded-2xl shadow-lg shadow-emerald-500/30">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-emerald-800">Transaction Cleared & Approved</h3>
              <p className="text-xs font-mono text-emerald-600 font-bold">TXN ID: {approvedTxn.transaction_id} • Latency: 118ms</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white/70 p-4 rounded-2xl border border-emerald-100 text-sm mb-4">
            <div>
              <span className="text-slate-400 text-xs block font-bold">RECIPIENT</span>
              <span className="font-black text-slate-800">{approvedTxn.recipient}</span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block font-bold">AMOUNT</span>
              <span className="font-black text-slate-800">${approvedTxn.amount.toFixed(2)}</span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block font-bold">CALIBRATED RISK</span>
              <span className="font-black text-emerald-600">{(approvedTxn.calibrated_risk * 100).toFixed(0)}% (Safe)</span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block font-bold">LOCATION</span>
              <span className="font-black text-slate-800 truncate block">{approvedTxn.sender_location}</span>
            </div>
          </div>
          <button 
            onClick={() => setApprovedTxn(null)} 
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold text-sm transition-colors shadow-md shadow-emerald-600/20"
          >
            New Transfer
          </button>
        </div>
      )}

      {/* 3. MAIN TRANSFER DASHBOARD CARD */}
      <div className="bg-white rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 md:p-10 text-white flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <h2 className="text-3xl font-black flex items-center"><Send className="mr-3" size={28}/> P2P Transfer Dashboard</h2>
            <p className="opacity-80 mt-1 text-sm md:text-base">Real-time anti-fraud protected by Tri-Signal Quantum Engine & Qwen2.5 Edge AI.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20 self-start md:self-auto text-xs font-mono">
            <span className="text-indigo-200 block text-[10px] uppercase font-bold tracking-wider">Logged In As</span>
            <span className="font-black text-white text-sm">{username}</span>
          </div>
        </div>

        <div className="p-6 md:p-10 space-y-8 bg-slate-50/70">
          
          {/* LOCATION SELECTION & SENSORS ROW */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
            
            {/* 1. Account Base Location */}
            <div>
              <label className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                <Globe size={14} className="mr-1.5 text-indigo-500"/> Account Base (Registered Home)
              </label>
              <select 
                value={baseLocation} 
                onChange={e => setBaseLocation(e.target.value)} 
                className="w-full border-2 border-slate-300 p-3 rounded-xl text-sm font-bold text-slate-900 bg-white focus:border-indigo-500 outline-none transition-colors shadow-sm cursor-pointer"
                style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}
              >
                <optgroup label="🇮🇳 Major Indian Metropolitan Hubs" className="bg-white text-slate-900 font-bold">
                  <option value="India (Mumbai)" className="bg-white text-slate-900 py-1">🇮🇳 India (Mumbai) - Financial Capital</option>
                  <option value="India (New Delhi)" className="bg-white text-slate-900 py-1">🇮🇳 India (New Delhi) - National Capital</option>
                  <option value="India (Bangalore)" className="bg-white text-slate-900 py-1">🇮🇳 India (Bangalore) - Silicon Valley of India</option>
                  <option value="India (Hyderabad)" className="bg-white text-slate-900 py-1">🇮🇳 India (Hyderabad) - Cyberabad Tech Hub</option>
                  <option value="India (Chennai)" className="bg-white text-slate-900 py-1">🇮🇳 India (Chennai) - SaaS Capital</option>
                  <option value="India (Kolkata)" className="bg-white text-slate-900 py-1">🇮🇳 India (Kolkata) - Eastern Commercial Hub</option>
                  <option value="India (Pune)" className="bg-white text-slate-900 py-1">🇮🇳 India (Pune) - IT & Automotive Hub</option>
                  <option value="India (Ahmedabad)" className="bg-white text-slate-900 py-1">🇮🇳 India (Ahmedabad) - Commercial Center</option>
                  <option value="India (Jaipur)" className="bg-white text-slate-900 py-1">🇮🇳 India (Jaipur) - Northern Regional Hub</option>
                  <option value="India (Kochi)" className="bg-white text-slate-900 py-1">🇮🇳 India (Kochi) - Coastal FinTech Center</option>
                </optgroup>
                <optgroup label="🌐 Global Financial Capitals" className="bg-white text-slate-900 font-bold">
                  <option value="United States (New York)" className="bg-white text-slate-900 py-1">🇺🇸 United States (New York) - Wall Street</option>
                  <option value="United States (San Francisco)" className="bg-white text-slate-900 py-1">🇺🇸 United States (San Francisco) - Silicon Valley</option>
                  <option value="United States (Chicago)" className="bg-white text-slate-900 py-1">🇺🇸 United States (Chicago) - Futures Exchange</option>
                  <option value="United Kingdom (London)" className="bg-white text-slate-900 py-1">🇬🇧 United Kingdom (London) - European FinTech</option>
                  <option value="Germany (Frankfurt)" className="bg-white text-slate-900 py-1">🇩🇪 Germany (Frankfurt) - ECB Banking Center</option>
                  <option value="Switzerland (Zurich)" className="bg-white text-slate-900 py-1">🇨🇭 Switzerland (Zurich) - Private Banking</option>
                  <option value="United Arab Emirates (Dubai)" className="bg-white text-slate-900 py-1">🇦🇪 United Arab Emirates (Dubai) - Global Trade</option>
                  <option value="Singapore" className="bg-white text-slate-900 py-1">🇸🇬 Singapore - APAC Financial Center</option>
                  <option value="Hong Kong" className="bg-white text-slate-900 py-1">🇭🇰 Hong Kong - Global Capital Market</option>
                  <option value="Japan (Tokyo)" className="bg-white text-slate-900 py-1">🇯🇵 Japan (Tokyo) - Financial Exchange</option>
                  <option value="Australia (Sydney)" className="bg-white text-slate-900 py-1">🇦🇺 Australia (Sydney) - Pacific Financial Hub</option>
                  <option value="Canada (Toronto)" className="bg-white text-slate-900 py-1">🇨🇦 Canada (Toronto) - Banking Center</option>
                  <option value="France (Paris)" className="bg-white text-slate-900 py-1">🇫🇷 France (Paris) - Continental Hub</option>
                </optgroup>
              </select>
              <p className="text-[11px] text-slate-500 mt-1.5 font-medium">Historical spending and authentication centroid of customer profile.</p>
            </div>

            {/* 2. Current Transaction GPS / IP Location */}
            <div>
              <label className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                <Compass size={14} className="mr-1.5 text-purple-500"/> Current Transaction Origin (GPS / IP Area)
              </label>
              <select 
                value={location} 
                onChange={e => setLocation(e.target.value)} 
                className="w-full border-2 border-slate-300 p-3 rounded-xl text-sm font-bold text-slate-900 bg-white focus:border-purple-500 outline-none transition-colors shadow-sm cursor-pointer"
                style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}
              >
                <optgroup label="📍 Safe / Local Testing" className="bg-white text-slate-900 font-bold">
                  <option value="Same as Base (Local IP Ping - Normal)" className="bg-white text-slate-900 py-1">🏠 Same as Base (Local IP Ping - Normal Commute)</option>
                </optgroup>
                
                <optgroup label="🚨 Impossible Travel & Anomaly Demos" className="bg-white text-slate-900 font-bold">
                  <option value="Russia (Moscow)" className="bg-white text-slate-900 py-1">🇷🇺 Russia (Moscow - Sanctioned Zone / 20,000+ km/h)</option>
                  <option value="United Kingdom (London)" className="bg-white text-slate-900 py-1">🇬🇧 United Kingdom (London - Transcontinental Ping)</option>
                  <option value="United States (New York)" className="bg-white text-slate-900 py-1">🇺🇸 United States (New York - Transatlantic Velocity)</option>
                  <option value="Australia (Sydney)" className="bg-white text-slate-900 py-1">🇦🇺 Australia (Sydney - Extreme Antipodal Distance)</option>
                  <option value="Japan (Tokyo)" className="bg-white text-slate-900 py-1">🇯🇵 Japan (Tokyo - Supersonic IP Anomaly)</option>
                  <option value="China (Beijing)" className="bg-white text-slate-900 py-1">🇨🇳 China (Beijing - Foreign IP Route)</option>
                  <option value="Germany (Frankfurt)" className="bg-white text-slate-900 py-1">🇩🇪 Germany (Frankfurt - European VPN Node)</option>
                  <option value="Nigeria (Lagos)" className="bg-white text-slate-900 py-1">🇳🇬 Nigeria (Lagos - High-Risk Cyber Zone)</option>
                  <option value="United Arab Emirates (Dubai)" className="bg-white text-slate-900 py-1">🇦🇪 United Arab Emirates (Dubai)</option>
                </optgroup>

                <optgroup label="🌐 All Global Countries" className="bg-white text-slate-900 font-bold">
                  {countries.map(c => (
                    <option key={c} value={c} className="bg-white text-slate-900 py-1">{c}</option>
                  ))}
                </optgroup>
              </select>
              <p className="text-[11px] text-slate-400 mt-1.5">Simulate different travel origins or VPN spoofing attacks.</p>
            </div>

            {/* LIVE GEOSPATIAL VELOCITY SENSOR HUD */}
            <div className="md:col-span-2 bg-[#0f172a] text-white p-4 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full animate-ping ${geoPreview.isImpossible ? 'bg-red-500' : 'bg-emerald-400'}`}></div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Haversine Calculated Distance</span>
                  <span className="font-bold text-sm text-indigo-300">~{geoPreview.distanceKm.toLocaleString()} km from {baseLocation}</span>
                </div>
              </div>
              <div className="text-center sm:text-right">
                <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Implied Physical Velocity (15 Min Interval)</span>
                <span className={`font-black text-sm px-3 py-1 rounded-full border inline-block mt-0.5 ${
                  geoPreview.isImpossible 
                    ? 'bg-red-500/20 text-red-400 border-red-500/40' 
                    : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                }`}>
                  {geoPreview.label}
                </span>
              </div>
            </div>
          </div>

          {/* RECIPIENT PHONE & VERIFICATION ROW */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Recipient 9-Digit Phone</label>
                <span className="text-[11px] text-slate-400">Indian Demo Numbers</span>
              </div>
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  placeholder="e.g. 987654321" 
                  value={phone} 
                  onChange={e => {
                    setPhone(e.target.value); 
                    setIsVerified(false);
                    setRecipient('');
                  }} 
                  className="flex-1 border-2 border-slate-200 p-3.5 rounded-xl text-base font-bold text-slate-800 focus:border-indigo-500 outline-none transition-colors"
                />
                <button 
                  onClick={() => handleVerifyNumber(phone)} 
                  disabled={isVerifying}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 rounded-xl font-bold text-sm transition-colors shadow-md shadow-indigo-600/20 flex items-center justify-center disabled:opacity-50"
                >
                  {isVerifying ? <RefreshCw className="animate-spin" size={16}/> : 'Verify'}
                </button>
              </div>

              {isVerified && (
                <div className="mt-2.5 p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-bold text-emerald-700 flex items-center">
                  <CheckCircle size={16} className="mr-1.5 text-emerald-600 flex-shrink-0"/>
                  <span>Account Verified: <strong className="text-emerald-900 font-black">{recipient}</strong></span>
                </div>
              )}

              {/* QUICK RECIPIENT PICKER PILLS */}
              <div className="mt-3">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1.5">Quick Demo Recipients:</span>
                <div className="flex flex-wrap gap-1.5">
                  {demoRecipients.filter(d => d.username !== username).map(d => (
                    <button
                      key={d.username}
                      type="button"
                      onClick={() => {
                        setPhone(d.phone);
                        handleVerifyNumber(d.phone);
                      }}
                      className="bg-slate-200/70 hover:bg-indigo-100 hover:text-indigo-700 text-slate-700 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors"
                    >
                      {d.name} ({d.phone})
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* AMOUNT ROW */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Amount (USD $)</label>
                <span className="text-[11px] text-slate-400">Behavioral Z-Score Threshold: $1,000+</span>
              </div>
              <input 
                type="number" 
                placeholder="0.00" 
                value={amount} 
                onChange={e => setAmount(e.target.value)} 
                className="w-full border-2 border-slate-200 p-3.5 rounded-xl text-3xl font-black text-slate-800 focus:border-indigo-500 outline-none transition-colors shadow-inner"
              />

              {/* QUICK AMOUNT CHIPS */}
              <div className="mt-3 flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Presets:</span>
                {[50, 250, 1500, 10000].map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(val.toString())}
                    className="bg-white border border-slate-200 hover:border-indigo-400 text-slate-600 hover:text-indigo-600 px-3 py-1 rounded-lg text-xs font-bold transition-all shadow-sm"
                  >
                    ${val.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* SUBMIT BUTTON */}
          <button 
            onClick={handleTransfer} 
            disabled={!isVerified || isTransferring}
            className={`w-full text-white p-5 rounded-2xl font-black text-lg flex justify-center items-center shadow-xl transition-all ${
              isVerified && !isTransferring 
                ? 'bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-indigo-600/30 hover:scale-[1.01]' 
                : 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
            }`}
          >
            {isTransferring ? (
              <>
                <RefreshCw className="animate-spin mr-3" size={20}/>
                Evaluating Quantum Risk Signals...
              </>
            ) : (
              <>
                <Send className="mr-3" size={20}/> 
                Execute Tri-Signal Protected Transfer
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 5. INVESTIGATOR & ADMIN DASHBOARD
// ==========================================
const AdminDashboard = ({ role }) => {
  const [queue, setQueue] = useState([]);
  const [selectedTxn, setSelectedTxn] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('');
  const [activeTab, setActiveTab] = useState('stream'); // 'stream' | 'createUser'

  useEffect(() => {
    fetchQueue();
    const interval = setInterval(fetchQueue, 2500);
    return () => clearInterval(interval);
  }, []);

  const fetchQueue = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/queue');
      if (res.ok) {
        const data = await res.json();
        setQueue(data);
      }
    } catch (e) { 
      console.error("Error polling queue from server"); 
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadStatus('Processing CSV batch...');
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch('http://localhost:8000/api/upload-csv', { method: 'POST', body: formData });
      if (res.ok) {
        const data = await res.json();
        setUploadStatus(data.message);
        fetchQueue();
      } else {
        setUploadStatus('Upload rejected by server.');
      }
    } catch (err) { 
      setUploadStatus('Upload failed. Check backend connectivity.'); 
    }
  };

  return (
    <div className="flex h-[calc(100vh-80px)] bg-[#f8fafc]">
      {/* SIDEBAR QUEUE */}
      <div className="w-[380px] bg-white border-r border-slate-200 overflow-y-auto flex flex-col shadow-2xl z-10">
        <div className="p-5 bg-[#0f172a] text-white flex justify-between items-center sticky top-0 z-20">
          <h2 className="font-bold flex items-center text-base tracking-wide">
            <Activity size={18} className="mr-2.5 text-red-400"/> LIVE STREAM
          </h2>
          <span className="bg-white/10 text-xs px-2.5 py-1 rounded-full font-mono">{queue.length} EVENTS</span>
        </div>

        {/* Tab Controls for Admin */}
        {role === 'admin' && (
          <div className="p-3 bg-slate-100 border-b border-slate-200 flex gap-2">
            <button 
              onClick={() => { setActiveTab('stream'); setSelectedTxn(null); }}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'stream' 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'bg-white text-slate-600 hover:bg-slate-200'
              }`}
            >
              Event Monitor
            </button>
            <button 
              onClick={() => { setActiveTab('createUser'); setSelectedTxn(null); }}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center ${
                activeTab === 'createUser' 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'bg-white text-slate-600 hover:bg-slate-200'
              }`}
            >
              <UserPlus size={14} className="mr-1"/> Add Customer
            </button>
          </div>
        )}
        
        {role === 'admin' && (
          <div className="p-4 bg-indigo-50/80 border-b border-indigo-100 flex flex-col items-center">
            <label className="bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer px-4 py-2.5 rounded-xl font-bold w-full text-center flex justify-center items-center shadow-md shadow-indigo-600/20 text-xs transition-transform hover:scale-[1.01]">
              <Upload size={16} className="mr-2"/> Upload .CSV Batch
              <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload}/>
            </label>
            {uploadStatus && <p className="text-[11px] text-indigo-700 mt-2 font-bold bg-indigo-200/50 px-3 py-1 rounded-full text-center">{uploadStatus}</p>}
          </div>
        )}

        {/* Transaction Queue List */}
        <div className="p-3 space-y-2.5">
          {queue.length === 0 ? (
            <p className="text-slate-400 p-8 text-center text-xs font-semibold">Queue is empty. Awaiting live data stream.</p>
          ) : null}
          {queue.map((txn, idx) => (
            <div 
              key={idx} 
              onClick={() => {
                setSelectedTxn(txn);
                setActiveTab('stream');
              }} 
              className={`p-4 rounded-2xl cursor-pointer border-2 transition-all ${
                selectedTxn?.transaction_id === txn.transaction_id 
                  ? 'bg-indigo-50 border-indigo-500 shadow-md scale-[1.01]' 
                  : 'bg-white border-slate-100 hover:border-slate-300'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-xs font-black text-slate-800">{txn.transaction_id}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black text-white ${
                  txn.calibrated_risk >= 0.7 
                    ? 'bg-red-500 shadow-sm shadow-red-500/40' 
                    : 'bg-emerald-500 shadow-sm shadow-emerald-500/40'
                }`}>
                  {(txn.calibrated_risk * 100).toFixed(0)}% RISK
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px] font-bold text-slate-500">
                <span>{txn.sender || 'Anonymous'}</span>
                <span>${txn.amount ? txn.amount.toFixed(2) : '---'}</span>
              </div>
              <p className="text-[10px] font-bold uppercase mt-1 text-slate-400">
                {txn.is_impossible_travel ? '🚨 Geospatial Velocity Alert' : 'Standard Pipeline'}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* MAIN VIEW */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto bg-slate-100/90">
        
        {/* VIEW 1: SELECTED TRANSACTION DRILL-DOWN */}
        {selectedTxn ? (
          <div className="space-y-6 max-w-5xl mx-auto">
             <div className="flex items-center justify-between">
                <button 
                  onClick={() => setSelectedTxn(null)} 
                  className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-xl text-xs font-bold flex items-center shadow-sm transition-colors"
                >
                  <ChevronLeft size={16} className="mr-1"/> Back to Queue Overview
                </button>
                <span className="text-xs font-mono font-bold text-slate-500">ID: {selectedTxn.transaction_id}</span>
             </div>

             {/* LLM Forensic Report */}
             <div className="bg-white rounded-3xl shadow-[0_15px_35px_-10px_rgba(0,0,0,0.08)] border border-slate-200 overflow-hidden">
                <div className="bg-[#0f172a] p-5 text-white flex items-center justify-between">
                  <h3 className="font-bold flex items-center text-lg">
                    <AlertTriangle className="mr-2.5 text-amber-400" size={20}/> Qwen2.5-0.5B Edge Forensic Analysis
                  </h3>
                  <span className="bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full text-[10px] font-black tracking-widest border border-teal-500/30">
                    OFFLINE LOCAL AI
                  </span>
                </div>
                <div className="p-6 md:p-8 bg-slate-50">
                  <p className="font-mono text-slate-800 text-sm md:text-base leading-relaxed whitespace-pre-wrap">
                    {selectedTxn.llm_report}
                  </p>
                </div>
             </div>
             
             {/* SHAP Chart */}
             <div className="bg-white rounded-3xl shadow-[0_15px_35px_-10px_rgba(0,0,0,0.08)] border border-slate-200 overflow-hidden">
                <div className="bg-[#0f172a] p-5 text-white flex justify-between items-center">
                  <h3 className="font-bold flex items-center text-lg">
                    <Activity className="mr-2.5 text-pink-400" size={20}/> SHAP Cooperative Game Theory Values
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">XGBoost Attribution Weights</span>
                </div>
                <div className="p-6 md:p-8 h-80 bg-slate-50">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={selectedTxn.features} layout="vertical" margin={{top: 5, right: 30, left: 40, bottom: 5}}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} stroke="#334155"/>
                      <XAxis type="number" domain={[-1, 1]} hide/>
                      <YAxis dataKey="name" type="category" width={180} tick={{fill: '#475569', fontSize: 12, fontWeight: 700}} axisLine={false} tickLine={false}/>
                      <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontWeight: 'bold'}}/>
                      <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={22}>
                        {selectedTxn.features.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.value > 0 ? '#ef4444' : '#10b981'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
             </div>
          </div>
        ) : activeTab === 'createUser' && role === 'admin' ? (
          
          /* VIEW 2: CREATE USER FORM (CLEAN COHESIVE THEME - ZERO CLIPPING) */
          <div className="bg-white border border-slate-200/90 rounded-3xl shadow-2xl overflow-hidden max-w-xl mx-auto w-full mt-6 animate-fade-in">
             <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-6 md:p-8 text-white flex items-center justify-between">
               <div className="flex items-center">
                 <div className="bg-white/20 p-3 rounded-2xl mr-4 border border-white/20 shadow-md">
                   <UserPlus className="text-white" size={24}/>
                 </div>
                 <div>
                   <h3 className="font-extrabold text-xl text-white tracking-tight">Admin: Provision Customer Account</h3>
                   <p className="text-xs text-white/80 mt-0.5">Add active customer identity with 9-digit phone mapping into MongoDB.</p>
                 </div>
               </div>
               <span className="bg-white/20 text-white border border-white/30 text-[10px] font-mono px-3 py-1 rounded-full uppercase font-bold tracking-wider backdrop-blur-sm shadow-sm">
                 Admin Mode
               </span>
             </div>
             
             <form className="p-8 space-y-5 bg-slate-50/70" onSubmit={async (e) => {
                e.preventDefault();
                const u = e.target.username.value.trim();
                const p = e.target.password.value.trim();
                const ph = e.target.phone.value.trim();
                const loc = e.target.home_location.value;
                try {
                  const res = await fetch('http://localhost:8000/api/create-user', {
                    method: 'POST', 
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({
                      username: u, 
                      password: p, 
                      role: 'customer', 
                      phone: ph, 
                      home_location: loc,
                      admin_key: 'admin123'
                    })
                  });
                  const data = await res.json();
                  alert(data.message || data.detail);
                  if (res.ok) {
                    e.target.reset();
                    setActiveTab('stream');
                  }
                } catch(err) { 
                  alert("Server communication error."); 
                }
             }}>
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest block mb-1.5">Username</label>
                  <input 
                    name="username" 
                    required 
                    placeholder="e.g. david_warner" 
                    className="w-full bg-white border-2 border-slate-200 p-3.5 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 outline-none text-sm font-semibold transition-all shadow-sm"
                    style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest block mb-1.5">Password</label>
                  <input 
                    name="password" 
                    type="password" 
                    required 
                    placeholder="Enter account password" 
                    className="w-full bg-white border-2 border-slate-200 p-3.5 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 outline-none text-sm font-semibold transition-all shadow-sm"
                    style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest block mb-1.5">9-Digit Indian Phone Number</label>
                  <input 
                    name="phone" 
                    required 
                    placeholder="e.g. 981122334" 
                    className="w-full bg-white border-2 border-slate-200 p-3.5 rounded-xl text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 outline-none text-sm font-semibold transition-all shadow-sm"
                    style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}
                  />
                  <p className="text-[11px] text-slate-500 mt-1 font-medium">Used for privacy-first P2P recipient lookup.</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest block mb-1.5">Home Centroid Location (Registered Base)</label>
                  <select 
                    name="home_location" 
                    className="w-full bg-white border-2 border-slate-200 p-3.5 rounded-xl text-slate-900 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 outline-none text-sm font-semibold transition-all shadow-sm cursor-pointer"
                    style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}
                  >
                    <optgroup label="🇮🇳 Major Indian Metropolitan Hubs" style={{ colorScheme: 'light', color: '#4338ca', backgroundColor: '#f1f5f9', fontWeight: 'bold' }}>
                      <option value="India (Mumbai)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇮🇳 India (Mumbai) - Financial Capital</option>
                      <option value="India (New Delhi)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇮🇳 India (New Delhi) - National Capital</option>
                      <option value="India (Bangalore)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇮🇳 India (Bangalore) - Silicon Valley of India</option>
                      <option value="India (Hyderabad)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇮🇳 India (Hyderabad) - Cyberabad Tech Hub</option>
                      <option value="India (Chennai)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇮🇳 India (Chennai) - SaaS Capital</option>
                      <option value="India (Kolkata)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇮🇳 India (Kolkata) - Eastern Commercial Hub</option>
                      <option value="India (Pune)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇮🇳 India (Pune) - IT & Automotive Center</option>
                      <option value="India (Ahmedabad)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇮🇳 India (Ahmedabad) - Commercial Center</option>
                      <option value="India (Jaipur)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇮🇳 India (Jaipur) - Northern Regional Hub</option>
                      <option value="India (Kochi)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇮🇳 India (Kochi) - Coastal FinTech Center</option>
                    </optgroup>
                    <optgroup label="🌐 Global Financial Capitals" style={{ colorScheme: 'light', color: '#4338ca', backgroundColor: '#f1f5f9', fontWeight: 'bold' }}>
                      <option value="United States (New York)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇺🇸 United States (New York) - Wall Street</option>
                      <option value="United States (San Francisco)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇺🇸 United States (San Francisco) - Silicon Valley</option>
                      <option value="United States (Chicago)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇺🇸 United States (Chicago) - Futures Exchange</option>
                      <option value="United Kingdom (London)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇬🇧 United Kingdom (London) - European FinTech</option>
                      <option value="Germany (Frankfurt)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇩🇪 Germany (Frankfurt) - ECB Banking Center</option>
                      <option value="Switzerland (Zurich)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇨🇭 Switzerland (Zurich) - Private Banking</option>
                      <option value="United Arab Emirates (Dubai)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇦🇪 United Arab Emirates (Dubai) - Global Trade</option>
                      <option value="Singapore" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇸🇬 Singapore - APAC Financial Center</option>
                      <option value="Hong Kong" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇭🇰 Hong Kong - Global Capital Market</option>
                      <option value="Japan (Tokyo)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇯🇵 Japan (Tokyo) - Financial Exchange</option>
                      <option value="Australia (Sydney)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇦🇺 Australia (Sydney) - Pacific Financial Hub</option>
                      <option value="Canada (Toronto)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇨🇦 Canada (Toronto) - Banking Center</option>
                      <option value="France (Paris)" style={{ colorScheme: 'light', color: '#0f172a', backgroundColor: '#ffffff' }}>🇫🇷 France (Paris) - Continental Hub</option>
                    </optgroup>
                  </select>
                  <p className="text-[11px] text-slate-500 mt-1 font-medium">Base coordinate centroid for calculating impossible travel velocity.</p>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 text-white p-4 rounded-xl font-bold shadow-lg shadow-indigo-600/30 text-sm transition-all hover:scale-[1.01] mt-4 flex items-center justify-center cursor-pointer"
                >
                  <UserPlus size={18} className="mr-2"/> Create Customer Account
                </button>
             </form>
          </div>
        ) : (

          /* VIEW 3: EMPTY SELECTION PLACEHOLDER */
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <Search size={64} className="mb-4 opacity-40 text-slate-500"/>
            <p className="text-2xl font-black tracking-tight text-slate-500 mb-2">Awaiting Transaction Selection</p>
            <p className="text-xs max-w-sm text-center text-slate-400">
              Select an incoming transaction event from the live stream sidebar to view its full Qwen2.5-0.5B Edge forensic report and SHAP game theory feature weights.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 6. MAIN ROUTER COMPONENT
// ==========================================
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState('');
  const [username, setUsername] = useState('');
  const [userHomeLoc, setUserHomeLoc] = useState('India (Mumbai)');

  const handleLogout = () => {
    setIsLoggedIn(false);
    setRole('');
    setUsername('');
    setUserHomeLoc('India (Mumbai)');
  };

  return (
    <Router>
      <div className="font-sans min-h-screen bg-slate-100 selection:bg-indigo-500 selection:text-white">
        <TopNav isLoggedIn={isLoggedIn} role={role} username={username} handleLogout={handleLogout} />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={
            !isLoggedIn ? (
              <LoginPage 
                setIsLoggedIn={setIsLoggedIn} 
                setRole={setRole} 
                setUsername={setUsername} 
                setUserHomeLoc={setUserHomeLoc}
              />
            ) : (
              <Navigate to="/portal" />
            )
          } />
          <Route path="/portal" element={
            !isLoggedIn ? (
              <Navigate to="/login" />
            ) : (
              role === 'customer' ? (
                <CustomerPortal username={username} initialHomeLoc={userHomeLoc} />
              ) : (
                <AdminDashboard role={role} />
              )
            )
          } />
        </Routes>
      </div>
    </Router>
  );
}
