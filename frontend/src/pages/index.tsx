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

  useEffect(() => {
    // Initialize with proper authentication flow
    const initAuth = async () => {
      setLoading(true);

      // Check if user is already logged in via localStorage
      const storedToken = localStorage.getItem('auth_token');
      const storedUser = localStorage.getItem('user');

      if (storedToken && storedUser) {
        try {
          // Validate the stored token by fetching user info
          const userData = await api.getCurrentUser(storedToken);
          setUser(userData);
          api.setToken(storedToken);
        } catch (error) {
          // Token invalid, clear stored data
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user');
          // Show auth screen
          setShowAuth(true);
        }
      } else {
        // No stored credentials, show auth screen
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
      // Register or authenticate user via backend API
      const authResponse = await api.registerUser(authForm.email, authForm.name);

      // Store the token and user data
      const { access_token, user } = authResponse;
      localStorage.setItem('auth_token', access_token);
      localStorage.setItem('user', JSON.stringify(user));

      // Set the user and token in the app state
      setUser(user);
      api.setToken(access_token);

      // Hide auth modal
      setShowAuth(false);
      setAuthForm({ name: "", email: "", password: "" });
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Authentication failed");
    }
  };

  const handleLogout = () => {
    // Clear stored credentials
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');

    // Clear app state
    setUser(null);
    api.setToken(null);

    // Show auth screen
    setShowAuth(true);

    // Demo authentication - in production, use Better Auth
    if (authMode === "signup" && !authForm.name.trim()) {
      setAuthError("Name is required for signup");
      return;
    }

    // Simulate successful auth
    const newUser: User = {
      id: 1,
      email: authForm.email,
      name: authForm.name || "User",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setUser(newUser);
    api.setToken("demo-token");
    setShowAuth(false);
    setAuthForm({ name: "", email: "", password: "" });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <Head>
          <title>FlowTask - Productivity App</title>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        </Head>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-48 -left-48 w-96 h-96 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-10 blur-3xl"></div>
            <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-gradient-to-br from-indigo-400 to-pink-500 rounded-full opacity-10 blur-3xl"></div>
          </div>

          <div className="relative bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-white/20">
            <div className="p-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
              <div className="bg-white p-8 rounded-xl">
                <div className="text-center mb-8">
                  <div className="mx-auto bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">FlowTask</h1>
                  <p className="text-gray-500 mt-2">Organize your life, boost your productivity</p>
                </div>

                {showAuth ? (
                  <div>
                    <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                      {authMode === "signup" ? "Create Account" : "Welcome Back"}
                    </h2>

                    {authError && (
                      <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-6 flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        <span>{authError}</span>
                      </div>
                    )}

                    <form onSubmit={handleAuth} className="space-y-5">
                      {authMode === "signup" && (
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                            </div>
                            <input
                              type="text"
                              id="name"
                              value={authForm.name}
                              onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                              className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                              placeholder="Enter your full name"
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                          Email Address
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <input
                            type="email"
                            id="email"
                            value={authForm.email}
                            onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                            className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            placeholder="you@example.com"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                      >
                        {authMode === "signup" ? "Create Account" : "Sign In"}
                      </button>
                    </form>

                    <div className="mt-6 text-center">
                      <button
                        onClick={() => setAuthMode(authMode === "signup" ? "signin" : "signup")}
                        className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                      >
                        {authMode === "signup"
                          ? "Already have an account? Sign In"
                          : "Don't have an account? Sign Up"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-gray-600 text-center mb-8">Sign in to manage your tasks and boost your productivity</p>

                    <div className="space-y-4">
                      <button
                        onClick={() => { setAuthMode("signin"); setShowAuth(true); }}
                        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-4 rounded-lg hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-md hover:shadow-lg transition-all duration-300"
                      >
                        Sign In
                      </button>
                      <button
                        onClick={() => { setAuthMode("signup"); setShowAuth(true); }}
                        className="w-full bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:from-gray-200 hover:to-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 shadow-md hover:shadow-lg transition-all duration-300"
                      >
                        Create Account
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>FlowTask - {user.name}'s Dashboard</title>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      {/* Cinematic Full Screen Layout */}
      <div className="h-screen flex flex-col cinematic-bg overflow-hidden text-gray-100" style={{ fontFamily: 'Outfit, sans-serif' }}>

        {/* Glass Header */}
        <header className="glass-panel shrink-0 z-50 border-b border-white/10">
          <div className="w-full px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 bg-blue-500 rounded-xl blur opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-black w-10 h-10 rounded-xl flex items-center justify-center border border-white/10">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-white group-hover:text-gradient-blue transition-all">FlowTask</h1>
            </div>

            <div className="flex items-center space-x-6">
              <div className="hidden md:flex items-center space-x-2 bg-white/5 rounded-full py-1.5 px-4 type-border hover:bg-white/10 transition-colors cursor-default">
                <div className="w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse"></div>
                <span className="text-xs font-medium text-emerald-100">System Online</span>
              </div>

              <div className="flex items-center space-x-3 group">
                <div className="relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full blur opacity-30 group-hover:opacity-60 transition-opacity"></div>
                  <div className="relative w-9 h-9 rounded-full bg-gray-900 flex items-center justify-center text-white font-semibold border border-white/10">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-200 hidden sm:block group-hover:text-white transition-colors">{user.name}</span>
              </div>

              <button
                onClick={handleLogout}
                className="text-gray-400 hover:text-red-400 transition-colors p-2 hover:bg-red-500/10 rounded-lg"
                title="Sign Out"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Main Split Layout */}
        <main className="flex-1 flex overflow-hidden relative">
          {/* Background Ambient Glow */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
          </div>

          {/* Left Pane: Tasks */}
          <div className="flex-1 flex flex-col min-w-0 z-10 relative">
            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-8">

              {/* Cinematic Welcome */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-fade-in">
                <div>
                  <h2 className="text-4xl font-bold text-white tracking-tight mb-2">My Workspace</h2>
                  <p className="text-gray-400 text-lg font-light">Focus on what matters most.</p>
                </div>
              </div>

              {/* Task Form */}
              <div className="max-w-3xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <TaskForm userId={user.id} onTaskCreated={() => { }} />
              </div>

              {/* Task List */}
              <div className="max-w-5xl animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <TaskList userId={user.id} />
              </div>
            </div>
          </div>

          {/* Right Pane: AI Chat */}
          <div className="w-[420px] xl:w-[480px] flex flex-col glass-panel border-l border-white/5 shadow-2xl z-20 shrink-0 backdrop-blur-2xl bg-black/20">
            <ChatInterface userId={user.id} />
          </div>

        </main>

      </div>
    </>
  );
}
