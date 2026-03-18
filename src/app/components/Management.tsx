import { useState } from "react";
import { motion } from "motion/react";
import {
  Plus,
  Upload,
  FileText,
  Image as ImageIcon,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  X
} from "lucide-react";
import { useNavigate } from "react-router";
import { useBooks } from "../hooks/useBooks";
import { toast } from "sonner";

export function Management() {
  const navigate = useNavigate();
  const { addBook } = useBooks();
  const [isUploading, setIsUploading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    pages: 0,
    rating: 4.5,
    categories: "",
    hasAudiobook: false,
    audioPrice: 2
  });

  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coverFile || !pdfFile) {
      toast.error("Please upload both cover image and PDF file");
      return;
    }

    setIsUploading(true);
    const toastId = toast.loading("Uploading book to Firebase...");

    try {
      await addBook({
        title: formData.title,
        author: formData.author,
        description: formData.description,
        pages: Number(formData.pages),
        rating: formData.rating,
        categories: formData.categories.split(",").map(c => c.trim()),
        hasAudiobook: formData.hasAudiobook,
        audioPrice: formData.audioPrice,
        cover: "", // Will be set by upload function
        pdfUrl: ""  // Will be set by upload function
      }, coverFile, pdfFile);

      toast.success("Book added successfully!", { id: toastId });
      navigate("/");
    } catch (error) {
      console.error(error);
      toast.error("Failed to upload book", { id: toastId });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-3 bg-card/50 backdrop-blur-xl border border-white/10 rounded-2xl text-muted-foreground hover:text-primary transition-all cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-3xl font-black bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">Library Manager</h1>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info Section */}
        <section className="p-8 bg-card/40 backdrop-blur-2xl border border-white/10 rounded-[40px] shadow-2xl space-y-6">
          <h2 className="text-xl font-black flex items-center gap-2">
            <Plus className="w-5 h-5 text-primary" />
            Book Details
          </h2>

          <div className="grid gap-4">
            <input
              type="text"
              placeholder="Book Title"
              required
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all"
            />
            <input
              type="text"
              placeholder="Author Name"
              required
              value={formData.author}
              onChange={e => setFormData({...formData, author: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all"
            />
            <textarea
              placeholder="Description"
              required
              rows={4}
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Pages"
                required
                value={formData.pages || ""}
                onChange={e => setFormData({...formData, pages: parseInt(e.target.value)})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all"
              />
              <input
                type="text"
                placeholder="Categories (comma separated)"
                required
                value={formData.categories}
                onChange={e => setFormData({...formData, categories: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all"
              />
            </div>
          </div>
        </section>

        {/* Uploads Section */}
        <section className="grid md:grid-cols-2 gap-6">
          {/* Cover Upload */}
          <div className="relative group">
            <input
              type="file"
              accept="image/*"
              id="cover-upload"
              onChange={e => setCoverFile(e.target.files?.[0] || null)}
              className="hidden"
            />
            <label
              htmlFor="cover-upload"
              className={`flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-[40px] transition-all cursor-pointer ${
                coverFile ? "border-primary bg-primary/5" : "border-white/10 bg-card/40 hover:border-primary/50 hover:bg-primary/5"
              }`}
            >
              {coverFile ? (
                <>
                  <CheckCircle2 className="w-12 h-12 text-primary mb-4" />
                  <span className="text-sm font-bold text-primary line-clamp-1">{coverFile.name}</span>
                </>
              ) : (
                <>
                  <div className="p-4 bg-white/5 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                    <ImageIcon className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <span className="text-sm font-bold">Upload Cover Image</span>
                  <span className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest">PNG, JPG, WEBP</span>
                </>
              )}
            </label>
          </div>

          {/* PDF Upload */}
          <div className="relative group">
            <input
              type="file"
              accept=".pdf"
              id="pdf-upload"
              onChange={e => setPdfFile(e.target.files?.[0] || null)}
              className="hidden"
            />
            <label
              htmlFor="pdf-upload"
              className={`flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-[40px] transition-all cursor-pointer ${
                pdfFile ? "border-secondary bg-secondary/5" : "border-white/10 bg-card/40 hover:border-secondary/50 hover:bg-secondary/5"
              }`}
            >
              {pdfFile ? (
                <>
                  <CheckCircle2 className="w-12 h-12 text-secondary mb-4" />
                  <span className="text-sm font-bold text-secondary line-clamp-1">{pdfFile.name}</span>
                </>
              ) : (
                <>
                  <div className="p-4 bg-white/5 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                    <FileText className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <span className="text-sm font-bold">Upload PDF Document</span>
                  <span className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest">Maximum 50MB</span>
                </>
              )}
            </label>
          </div>
        </section>

        {/* Audiobook Options */}
        <section className="p-8 bg-card/40 backdrop-blur-2xl border border-white/10 rounded-[40px] shadow-2xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-accent/20 rounded-2xl">
              <Upload className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-black">Audiobook Support</h3>
              <p className="text-xs text-muted-foreground">Enable premium audio features for this title</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setFormData({...formData, hasAudiobook: !formData.hasAudiobook})}
            className={`w-14 h-8 rounded-full transition-all relative ${formData.hasAudiobook ? 'bg-accent shadow-[0_0_15px_rgba(255,60,172,0.5)]' : 'bg-white/10'}`}
          >
            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${formData.hasAudiobook ? 'left-7' : 'left-1'}`} />
          </button>
        </section>

        <button
          type="submit"
          disabled={isUploading}
          className="w-full py-6 bg-primary text-primary-foreground font-black text-xl rounded-[30px] shadow-[0_20px_40px_rgba(0,229,255,0.3)] hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all flex items-center justify-center gap-3"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <CheckCircle2 className="w-6 h-6" />
              Publish to Library
            </>
          )}
        </button>
      </form>
    </div>
  );
}
