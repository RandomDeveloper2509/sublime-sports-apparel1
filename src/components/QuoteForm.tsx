"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, UploadCloud, Send, Mail, Phone, Clock, AlertCircle, Loader2, X, Building } from "lucide-react";

const contactInfo = [
  {
    icon: Building,
    label: "Business",
    value: "Sublime Sports Apparel · Brampton, Ontario, Canada",
  },
  {
    icon: Mail,
    label: "Email",
    value: "sales@sublimesportsapparel.net",
    href: "mailto:sales@sublimesportsapparel.net",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(713) 367-1479",
    href: "tel:+17133671479",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "We Respond to All Inquiries Within 24 Hours.",
  },
];

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length > 0) {
      const allowedTypes = [
        "image/png",
        "image/jpeg",
        "image/jpg",
        "image/webp",
        "image/gif",
        "application/pdf",
        "application/postscript",
      ];
      const maxSize = 10 * 1024 * 1024;
      const maxFiles = 10;

      if (files.length + selectedFiles.length > maxFiles) {
        setError(`Maximum ${maxFiles} files allowed. You currently have ${files.length} files.`);
        return;
      }

      for (const file of selectedFiles) {
        if (!allowedTypes.includes(file.type)) {
          setError("Invalid file type. Allowed: PNG, JPG, JPEG, WEBP, GIF, PDF, AI");
          return;
        }
        if (file.size > maxSize) {
          setError(`File ${file.name} exceeds 10MB limit`);
          return;
        }
      }

      setFiles([...files, ...selectedFiles]);
      setPreviewUrls([...previewUrls, ...selectedFiles.map((file) => URL.createObjectURL(file))]);
      setError(null);
    }
  };

  const handleRemoveFile = (index: number) => {
    URL.revokeObjectURL(previewUrls[index]);
    setFiles(files.filter((_, i) => i !== index));
    setPreviewUrls(previewUrls.filter((_, i) => i !== index));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    files.forEach((file) => {
      formData.append("files", file);
    });

    try {
      const response = await fetch("/api/submit-quote", {
        method: "POST",
        body: formData,
      });

      const text = await response.text();
      let data;
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw new Error("Invalid response from server");
      }

      if (!response.ok) {
        throw new Error(data.error || "Submission failed");
      }

      setSubmitted(true);
      form.reset();
      setFiles([]);
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
      setPreviewUrls([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-primary bg-editorial-grid-dark relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-14 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-accent" />
            <span className="text-xs font-bold text-accent uppercase tracking-[0.24em]">
              Get Started
            </span>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-extrabold mt-4 text-white tracking-tight">
            Request a Free Quote
          </h2>
          <p className="mt-4 text-white/60 text-base md:text-lg">
            Fill out the form below or reach us directly. We Respond to All Inquiries Within 24 Hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Contact Sidebar */}
          <div className="lg:col-span-2 border-t border-white/15">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              const inner = (
                <div className="flex items-start gap-4 py-6 border-b border-white/15 group">
                  <div className="w-10 h-10 border border-accent/40 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                    <Icon className="w-4 h-4 text-accent group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <div className="text-white/45 text-[11px] uppercase tracking-[0.2em] font-semibold mb-1">
                      {item.label}
                    </div>
                    <div className="text-white/90 text-sm leading-relaxed">{item.value}</div>
                  </div>
                </div>
              );

              return item.href ? (
                <a key={item.label} href={item.href} className="block hover:bg-white/[0.02] transition-colors">
                  {inner}
                </a>
              ) : (
                <div key={item.label}>{inner}</div>
              );
            })}
          </div>

          {/* Architectural Form Surface */}
          <div className="lg:col-span-3 bg-white p-8 md:p-12 border border-white/15 shadow-luxury">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-20 h-20 bg-primary flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-accent" />
                  </div>
                  <h3 className="font-heading text-3xl font-bold mb-3 text-primary">Thank You!</h3>
                  <p className="text-primary/65 text-base max-w-md">
                    Our team will contact you shortly with a detailed quotation.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="grid md:grid-cols-2 gap-6"
                >
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.14em] text-primary/65 mb-2.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      name="fullName"
                      className="w-full px-4 py-3.5 bg-secondary border border-black/15 focus:border-accent focus:bg-white focus:outline-none transition-colors text-sm"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.14em] text-primary/65 mb-2.5">
                      Company / Team Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      className="w-full px-4 py-3.5 bg-secondary border border-black/15 focus:border-accent focus:bg-white focus:outline-none transition-colors text-sm"
                      placeholder="Your brand or club name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.14em] text-primary/65 mb-2.5">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      className="w-full px-4 py-3.5 bg-secondary border border-black/15 focus:border-accent focus:bg-white focus:outline-none transition-colors text-sm"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.14em] text-primary/65 mb-2.5">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      className="w-full px-4 py-3.5 bg-secondary border border-black/15 focus:border-accent focus:bg-white focus:outline-none transition-colors text-sm"
                      placeholder="(713) 367-1479"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-[0.14em] text-primary/65 mb-2.5">
                      Service Required *
                    </label>
                    <select
                      required
                      name="service"
                      className="w-full px-4 py-3.5 bg-secondary border border-black/15 focus:border-accent focus:bg-white focus:outline-none transition-colors text-sm"
                    >
                      <option value="">Select a service</option>
                      <option>Sublimation Printing</option>
                      <option>Custom Sportswear</option>
                      <option>Embroidery &amp; Digitizing</option>
                      <option>Custom Patches</option>
                      <option>DTF Printing</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-[0.14em] text-primary/65 mb-2.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      name="message"
                      className="w-full px-4 py-3.5 bg-secondary border border-black/15 focus:border-accent focus:bg-white focus:outline-none transition-colors resize-none text-sm"
                      placeholder="Tell us about your project, quantities, and timelines..."
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-[0.14em] text-primary/65 mb-2.5">
                      Upload Design / Files (Optional — Up to 10 files)
                    </label>
                    {files.length === 0 ? (
                      <div
                        className="w-full px-5 py-7 bg-secondary border border-dashed border-black/25 flex flex-col items-center justify-center cursor-pointer hover:border-accent transition-colors"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <UploadCloud className="w-8 h-8 text-primary/35 mb-2" />
                        <span className="text-sm text-primary/70 font-medium">
                          Click to upload or drag and drop
                        </span>
                        <span className="text-xs text-primary/40 mt-1">
                          PNG, JPG, JPEG, WEBP, GIF, PDF, AI up to 10MB each
                        </span>
                        <input
                          ref={fileInputRef}
                          type="file"
                          className="hidden"
                          accept=".png,.jpg,.jpeg,.webp,.gif,.pdf,.ai"
                          multiple
                          onChange={handleFileChange}
                        />
                      </div>
                    ) : (
                      <div className="w-full p-4 bg-secondary border border-black/15">
                        <div className="space-y-3">
                          {files.map((file, index) => (
                            <div key={index} className="flex items-start gap-4">
                              {previewUrls[index] ? (
                                <div className="relative w-14 h-14 overflow-hidden flex-shrink-0 bg-white border border-black/10">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={previewUrls[index]}
                                    alt={file.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              ) : (
                                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center flex-shrink-0">
                                  <UploadCloud className="w-5 h-5 text-primary/40" />
                                </div>
                              )}
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-primary truncate">{file.name}</p>
                                <p className="text-xs text-primary/50 mt-1">{formatFileSize(file.size)}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleRemoveFile(index)}
                                className="p-2 hover:bg-red-50 text-primary/50 hover:text-red-500 transition-colors cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                        {files.length < 10 && (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="mt-3 text-xs uppercase tracking-wider text-accent font-bold hover:text-primary transition-colors cursor-pointer"
                          >
                            + Add more files
                          </button>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          className="hidden"
                          accept=".png,.jpg,.jpeg,.webp,.gif,.pdf,.ai"
                          multiple
                          onChange={handleFileChange}
                        />
                      </div>
                    )}
                  </div>

                  {error && (
                    <div className="md:col-span-2">
                      <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200">
                        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                        <span className="text-sm text-red-600">{error}</span>
                      </div>
                    </div>
                  )}

                  <div className="md:col-span-2 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full group btn-shimmer inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-yellow-500 text-primary px-8 py-4 text-xs sm:text-sm uppercase tracking-[0.16em] font-extrabold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Submit Quote Request
                          <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
