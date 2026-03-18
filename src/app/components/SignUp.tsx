import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { motion } from "motion/react";
import { Mail, Lock, User, ArrowRight, BookOpen, Chrome, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    repeatPassword: ""
  });

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, password, repeatPassword } = formData;

    if (!name || !email || !password || !repeatPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    if (password !== repeatPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    toast.success("Account created! Welcome to readIT.");
    navigate("/");
  };

  const handleGoogleSignUp = () => {
    toast.info("Connecting to Google...");
    setTimeout(() => {
      toast.success("Successfully signed up with Google");
      navigate("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* 3D Background Decorations */}
      <div className="absolute top-[-15%] right-[-15%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[140px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse delay-500" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <motion.div
            animate={{ rotateY: [0, 180, 360] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="p-4 bg-card/50 backdrop-blur-xl border border-accent/20 rounded-2xl shadow-[0_0_50px_rgba(255,60,172,0.15)] mb-6"
          >
            <BookOpen className="w-10 h-10 text-accent" />
          </motion.div>
          <h1 className="text-3xl font-black tracking-tighter mb-2">
            Join the <span className="text-accent">Library</span>
          </h1>
          <p className="text-muted-foreground text-sm font-medium">Start your free learning journey today</p>
        </div>

        <form onSubmit={handleSignUp} className="space-y-4">
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-accent transition-colors" />
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Full Name"
              className="w-full py-4 pl-12 pr-4 bg-card/40 backdrop-blur-md border border-white/10 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all"
            />
          </div>

          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-accent transition-colors" />
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Email Address"
              className="w-full py-4 pl-12 pr-4 bg-card/40 backdrop-blur-md border border-white/10 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all"
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-accent transition-colors" />
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Create Password"
              className="w-full py-4 pl-12 pr-4 bg-card/40 backdrop-blur-md border border-white/10 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all"
            />
          </div>

          <div className="relative group">
            <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-accent transition-colors" />
            <input
              type="password"
              required
              value={formData.repeatPassword}
              onChange={(e) => setFormData({...formData, repeatPassword: e.target.value})}
              placeholder="Confirm Password"
              className="w-full py-4 pl-12 pr-4 bg-card/40 backdrop-blur-md border border-white/10 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-accent text-white font-black rounded-2xl flex items-center justify-center gap-2 shadow-[0_15px_30px_rgba(255,60,172,0.2)] hover:scale-[1.02] active:scale-95 transition-all mt-4"
          >
            Create Account
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
            <span className="bg-background px-4 text-muted-foreground">Or register with</span>
          </div>
        </div>

        <button
          onClick={handleGoogleSignUp}
          className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all shadow-lg"
        >
          <Chrome className="w-5 h-5 text-accent" />
          Google Account
        </button>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Already a reader?{" "}
          <Link to="/login" className="text-accent font-bold hover:underline">
            Sign in here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
