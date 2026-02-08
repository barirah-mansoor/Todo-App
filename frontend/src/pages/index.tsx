import { useState, useEffect } from "react";
import Head from "next/head";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import ChatInterface from "../components/ChatInterface";
import { api } from "../services/api";
import { User } from "../types/task";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "" });
  const [authError, setAuthError] = useState("");
  const [refreshTasks, setRefreshTasks] = useState(0);

  useEffect(() => {
    const initAuth = async () => {
      setLoading(true);
      const storedToken = localStorage.getItem('auth_token');
      const storedUser = localStorage.getItem('user');

      if (storedToken && storedUser) {
        try {
          const userData = await api.getCurrentUser(storedToken);
          setUser(userData);
          api.setToken(storedToken);
        } catch (error) {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user');
          setShowAuth(true);
        }
      } else {
        setShowAuth(true);
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const authResponse = await api.registerUser(authForm.email, authForm.name);
      const { access_token, user: userData } = authResponse;
      localStorage.setItem('auth_token', access_token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      api.setToken(access_token);
      setShowAuth(false);
      setAuthForm({ name: "", email: "", password: "" });
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Authentication failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    setUser(null);
    api.setToken(null);
    setShowAuth(true);
  };

  if (loading) return null;

  if (showAuth || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8faff] px-4">
        <div className="w-full max-w-sm login-card p-10 flex flex-col items-center">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-2xl mb-6 shadow-xl shadow-blue-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>

          <h1 className="text-4xl font-bold text-[#4461f2] mb-2 tracking-tight">FlowTask</h1>
          <p className="text-gray-400 text-sm mb-10">Organize your life, boost your productivity</p>

          <h2 className="text-2xl font-bold text-[#1a1a2e] mb-8">Welcome Back</h2>

          <form onSubmit={handleAuth} className="w-full space-y-6">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <input
                type="email"
                placeholder="you@example.com"
                value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-gray-700"
              />
            </div>

            <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl shadow-xl shadow-blue-500/25 active:scale-[0.98] transition-all">
              Sign In
            </button>

            <button
              type="button"
              onClick={() => setAuthMode(authMode === "signup" ? "signin" : "signup")}
              className="w-full text-blue-600 font-semibold text-sm hover:underline"
            >
              Don't have an account? Sign Up
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen dashboard-bg text-white">
      <Head>
        <title>FlowTask Dashboard</title>
      </Head>

      <div className="flex flex-col lg:flex-row h-screen">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Dashboard Header */}
          <header className="h-20 flex items-center justify-between px-8 border-b border-white/5 bg-slate-900/20 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h1 className="text-xl font-bold tracking-tight">FlowTask</h1>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 rounded-full border border-green-500/20">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-green-400">System Online</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-sm font-bold">
                {user.name.charAt(0)}
              </div>
              <button onClick={handleLogout} className="text-gray-400 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7" />
                </svg>
              </button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-12 custom-scrollbar">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="mb-8">
                <h1 className="text-4xl font-extrabold mb-2">My Workspace</h1>
                <p className="text-gray-400">Focus on what matters most.</p>
              </div>

              <TaskForm userId={user.id} onTaskCreated={() => setRefreshTasks(prev => prev + 1)} />

              <div className="pt-8">
                <TaskList userId={user.id} refreshTrigger={refreshTasks} />
              </div>
            </div>
          </main>
        </div>

        {/* Sidebar for AI Assistant */}
        <div className="w-[420px] border-l border-white/10 bg-slate-900/30 flex flex-col relative overflow-hidden">
          <div className="p-8 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
              <div>
                <h2 className="text-lg font-bold">AI Assistant</h2>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-black">ONLINE // 3.3-70B-VERSATILE</span>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <ChatInterface userId={user.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
