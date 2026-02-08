/**
 * Home page - Dynamic entry point for the Advanced Todo Application.
 * Shows landing page if not authenticated, dual-mode app if authenticated.
 *
 * Dual Mode:
 * - CUI (Conversational User Interface): ChatGPT-style chat for task management
 * - GUI (Graphical User Interface): Traditional forms and lists for task management
 */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ChatLayout } from "@/components/chat/ChatLayout";
import { TasksView } from "@/components/tasks";
import { AppHeader, AppMode } from "@/components/navigation";
import { authApi, UserProfile } from "@/lib/api";
import { toast } from "sonner";
import {
  ArrowRight,
  Shield,
  Zap,
  MessageSquare,
  ListTodo,
  RefreshCw,
  Sparkles
} from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeMode, setActiveMode] = useState<AppMode>("chat");
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("auth_token");

    if (token) {
      setIsAuthenticated(true);
      loadUserProfile();
    }
    setIsLoading(false);
  }, []);

  const loadUserProfile = async () => {
    try {
      const profile = await authApi.getProfile();
      setUser(profile);
    } catch (error) {
      console.error("Failed to load user profile:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
      toast.success("Logged out successfully");
      setIsAuthenticated(false);
      setUser(null);
      router.refresh();
    } catch (error) {
      // Logout locally even if API fails
      localStorage.removeItem("auth_token");
      setIsAuthenticated(false);
      setUser(null);
      router.refresh();
    }
  };

  const handleModeChange = (mode: AppMode) => {
    setActiveMode(mode);
  };

  const handleUpdateProfile = async (data: { full_name?: string; profile_picture?: string }) => {
    try {
      const updatedProfile = await authApi.updateProfile(data);
      setUser(updatedProfile);
      toast.success("Profile updated");
    } catch (error) {
      toast.error("Failed to update profile");
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-950 via-slate-900 to-cyan-950">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-purple-500 border-t-transparent" />
          <p className="text-gray-300">Loading...</p>
        </div>
      </main>
    );
  }

  // Authenticated - Show Dual-Mode Application
  if (isAuthenticated) {
    return (
      <div className="h-screen flex flex-col overflow-hidden bg-gradient-to-br from-purple-50 to-cyan-50 dark:from-slate-950 dark:to-slate-900">
        {/* App Header with Mode Toggle */}
        <AppHeader
          activeMode={activeMode}
          onModeChange={handleModeChange}
          user={user}
          onLogout={handleLogout}
          onUpdateProfile={handleUpdateProfile}
        />

        {/* Main Content Area */}
        <div className="flex-1 overflow-hidden">
          {activeMode === "chat" ? (
            <ChatLayout />
          ) : (
            <TasksView />
          )}
        </div>
      </div>
    );
  }

  // Not authenticated - Show Landing Page
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-slate-900 to-cyan-950 relative overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Header */}
      <header className="relative container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/50">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">TaskFlow</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-white hover:bg-white/10">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-purple-500/30">
                Get Started Free
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="mb-8 flex justify-center">
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-6 py-2.5 inline-flex items-center gap-2">
              <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-gray-200">✨ AI-Powered Productivity Platform</span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
              Work Smarter with
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              AI-Powered Tasks
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience next-gen task management. <span className="text-purple-300 font-semibold">Chat with AI</span> or use <span className="text-cyan-300 font-semibold">classic controls</span>.
            Your workflow, your way.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20">
            <Link href="/register">
              <Button size="lg" className="gap-2 w-full sm:w-auto bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white border-0 shadow-xl shadow-purple-500/50 text-lg px-8 py-6 h-auto">
                🚀 Start Free Now
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto backdrop-blur-md bg-white/10 border-white/20 text-white hover:bg-white/20 text-lg px-8 py-6 h-auto">
                Sign In
              </Button>
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* AI Chat */}
            <div className="group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-500/50">
                  <MessageSquare className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-2xl mb-3 text-white">💬 AI Conversations</h3>
                <p className="text-gray-300 leading-relaxed">
                  Just talk naturally. "Add deadline tomorrow" - AI creates tasks instantly from conversation.
                </p>
              </div>
            </div>

            {/* Classic UI */}
            <div className="group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-cyan-500/50">
                  <ListTodo className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-2xl mb-3 text-white">📝 Classic Control</h3>
                <p className="text-gray-300 leading-relaxed">
                  Prefer traditional UI? Full-powered dashboard with forms and visual controls.
                </p>
              </div>
            </div>

            {/* Sync */}
            <div className="group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-500/50">
                  <RefreshCw className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-2xl mb-3 text-white">⚡ Instant Sync</h3>
                <p className="text-gray-300 leading-relaxed">
                  Switch modes freely. Changes sync in real-time across both interfaces.
                </p>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="grid sm:grid-cols-2 gap-6 mt-16 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div className="text-left">
                <h4 className="font-semibold mb-2 text-white text-lg">🔒 Secure & Private</h4>
                <p className="text-sm text-gray-300">
                  Bank-level encryption. Your data stays protected and private.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div className="text-left">
                <h4 className="font-semibold mb-2 text-white text-lg">⚡ Lightning Fast</h4>
                <p className="text-sm text-gray-300">
                  Optimized performance. Complete tasks in milliseconds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative container mx-auto px-4 py-8 mt-20 border-t border-white/10">
        <div className="text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} TaskFlow. Powered by AI Intelligence.</p>
        </div>
      </footer>
    </div>
  );
}
