import { Link } from 'react-router-dom';
import { FiTrendingUp, FiPieChart, FiShield } from 'react-icons/fi';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Navbar */}
      <nav className="w-full px-8 py-4 flex justify-between items-center glass-card rounded-none sticky top-0 z-50">
        <div className="flex items-center gap-2 text-2xl font-bold text-primary">
          <FiPieChart />
          SmartTracker
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="btn-secondary">Login</Link>
          <Link to="/register" className="btn-primary">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center pb-20 pt-16 bg-gradient-to-b from-indigo-50 flex-grow">
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight max-w-4xl">
          Track your money <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400">smarter</span>, manage better.
        </h1>
        <p className="mt-6 text-xl text-gray-600 max-w-2xl">
          Take full control of your finances easily with real-time analytics, beautifully designed dashboards, and smart insights.
        </p>
        <div className="mt-10 flex gap-4">
          <Link to="/register" className="btn-primary text-lg px-8 py-3 shadow-lg shadow-indigo-500/30">
            Start Tracking Free
          </Link>
          <Link to="/login" className="btn-secondary text-lg px-8 py-3">
            View Demo
          </Link>
        </div>

        {/* Features Preview */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl px-4 w-full">
          {[
            { icon: <FiTrendingUp className="text-3xl text-emerald-500"/>, title: 'Expense Tracking', desc: 'Real-time sync of all your transactions.' },
            { icon: <FiPieChart className="text-3xl text-primary"/>, title: 'Visual Analytics', desc: 'Beautiful charts to understand your spending.' },
            { icon: <FiShield className="text-3xl text-indigo-500"/>, title: 'Secure & Private', desc: 'Your financial data is tightly secured.' }
          ].map((feat, idx) => (
            <div key={idx} className="glass-card p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="p-4 bg-white/50 rounded-full mb-4 shadow-sm">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feat.title}</h3>
              <p className="text-gray-600">{feat.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Landing;
