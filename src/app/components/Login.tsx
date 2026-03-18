import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { motion } from "motion/react";
import { Mail, Lock, ArrowRight, BookOpen, Chrome } from "lucide-react";
import { toast } from "sonner";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      toast.success("Welcome back to readIT!");
      navigate("/");
    } else {
      toast.error("Please fill in all fields");
    }
  };

  const handleGoogleLogin = () => {
    toast.info("Connecting to Google...");
    setTimeout(() => {
      toast.success("Successfully logged in with Google");
      navigate("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* 3D Background Decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] animate-pulse delay-700" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="flex flex-col items-center mb-10">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="p-4 bg-card/50 backdrop-blur-xl border border-primary/20 rounded-2xl shadow-[0_0_50px_rgba(0,229,255,0.15)] mb-6"
          >
            <BookOpen className="w-10 h-10 text-primary" />
          </motion.div>
          <h1 className="text-3xl font-black tracking-tighter mb-2">
            Welcome <span className="text-primary">Back</span>
          </h1>
          <p className="text-muted-foreground text-sm font-medium">Continue your learning journey</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full py-4 pl-12 pr-4 bg-card/40 backdrop-blur-md border border-white/10 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all"
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full py-4 pl-12 pr-4 bg-card/40 backdrop-blur-md border border-white/10 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all"
            />
          </div>

          <div className="flex justify-end">
            <button type="button" className="text-xs font-bold text-primary hover:underline">
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-primary text-primary-foreground font-black rounded-2xl flex items-center justify-center gap-2 shadow-[0_15px_30px_rgba(0,229,255,0.2)] hover:scale-[1.02] active:scale-95 transition-all mt-4"
          >
            Sign In
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest">
            <span className="bg-background px-4 text-muted-foreground">Or connect with</span>
          </div>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all"
        >
          <Chrome className="w-5 h-5" />
          Google Account
        </button>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/signup" className="text-primary font-bold hover:underline">
            Create one for free
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
