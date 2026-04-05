"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, Mail, MessageSquare, Phone, Send, FileUp, 
  Briefcase, Building2, CheckCircle, Loader2, ArrowLeft, X 
} from "lucide-react";
import { sendEmailAction } from "@/app/actions";

export default function Contact() {
  const [role, setRole] = useState<"seeker" | "recruiter">("seeker");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [fileName, setFileName] = useState<string>("");
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // Basic size check (Gmail limit is 25MB total, let's limit upload to 10MB)
      if (e.target.files[0].size > 10 * 1024 * 1024) {
        alert("File is too large. Please upload a file smaller than 10MB.");
        e.target.value = "";
        return;
      }
      setFileName(e.target.files[0].name);
    }
  };

  const removeFile = (e: React.MouseEvent) => {
    e.preventDefault();
    setFileName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    
    try {
      const result = await sendEmailAction(formData);

      if (result.success) {
        setStatus("success");
        setFileName("");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      setStatus("error");
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setFileName("");
  };

  return (
    <section id="contact" className="min-h-screen bg-[#0a0a0a] pt-28 pb-20 px-6 relative overflow-hidden text-white">
      {/* Background Decor */}
      <div className="absolute bottom-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-[#a67c52]/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          className="text-4xl md:text-5xl font-semibold tracking-tight"
        >
          Let’s <span className="text-[#a67c52]">Connect</span>
        </motion.h1>

        <motion.p className="mt-4 text-gray-400 max-w-lg mx-auto leading-relaxed">
          {status === "success" 
            ? "Submission complete." 
            : role === "seeker" 
              ? "Looking for your next career move? Submit your details and let us find the perfect match." 
              : "Looking for top-tier talent? Share your requirements and let TRS handle the rest."}
        </motion.p>

        {/* Role Switcher */}
        <AnimatePresence>
          {status !== "success" && (
            <motion.div exit={{ opacity: 0, height: 0 }} className="mt-10 flex justify-center">
              <div className="bg-white/5 p-1 rounded-xl border border-white/10 flex gap-2">
                <button
                  type="button"
                  onClick={() => { setRole("seeker"); setFileName(""); }}
                  className={`px-6 py-2 rounded-lg transition-all flex items-center gap-2 ${role === "seeker" ? "bg-[#a67c52] text-white" : "text-gray-400 hover:text-white"}`}
                >
                  <User className="w-4 h-4" /> I want a Job
                </button>
                <button
                  type="button"
                  onClick={() => { setRole("recruiter"); setFileName(""); }}
                  className={`px-6 py-2 rounded-lg transition-all flex items-center gap-2 ${role === "recruiter" ? "bg-[#a67c52] text-white" : "text-gray-400 hover:text-white"}`}
                >
                  <Building2 className="w-4 h-4" /> I am Hiring
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form Container */}
        <motion.div className="mt-8 bg-white/5 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-white/10 text-left shadow-2xl relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {status !== "success" ? (
              <motion.form 
                key="contact-form"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit} 
                className="grid gap-7"
              >
                <input type="hidden" name="user_type" value={role} />
                
                <div className="grid md:grid-cols-2 gap-7">
                  <div className="relative">
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 block">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#a67c52]" />
                      <input name="name" type="text" required placeholder="John Doe" className="w-full bg-white/5 border border-white/10 pl-11 p-3.5 rounded-xl focus:ring-2 focus:ring-[#a67c52]/50 outline-none transition-all" />
                    </div>
                  </div>
                  <div className="relative">
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 block">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#a67c52]" />
                      <input name="phone" type="tel" required placeholder="+91 00000 00000" className="w-full bg-white/5 border border-white/10 pl-11 p-3.5 rounded-xl focus:ring-2 focus:ring-[#a67c52]/50 outline-none transition-all" />
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <label className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 block">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#a67c52]" />
                    <input name="email" type="email" required placeholder="example@mail.com" className="w-full bg-white/5 border border-white/10 pl-11 p-3.5 rounded-xl focus:ring-2 focus:ring-[#a67c52]/50 outline-none transition-all" />
                  </div>
                </div>

                {role === "seeker" ? (
                   <div className="relative">
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 block">Preferred Job Category</label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#a67c52]" />
                      <select name="job_category" className="w-full bg-[#1a1a1a] border border-white/10 pl-11 p-3.5 rounded-xl text-white appearance-none focus:ring-2 focus:ring-[#a67c52]/50 outline-none cursor-pointer">
                        <option>Hospitality (Cook/Waiter/Helper/etc)</option>
                        <option>Office Staff (HR/Receptionist/Data Entry)</option>
                        <option>IT & Tech (Dev/Designer/Analyst)</option>
                        <option>Others</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 block">Company Name</label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#a67c52]" />
                      <input name="company" type="text" placeholder="Your Company Ltd." className="w-full bg-white/5 border border-white/10 pl-11 p-3.5 rounded-xl focus:ring-2 focus:ring-[#a67c52]/50 outline-none" />
                    </div>
                  </div>
                )}

                <div className="relative">
                  <label className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 block">
                    {role === "seeker" ? "Upload Your CV (PDF/DOC)" : "Upload Job Description (JD)"}
                  </label>
                  <div className="relative border-2 border-dashed border-white/10 rounded-xl p-4 hover:border-[#a67c52]/50 transition-colors group text-center overflow-hidden">
                    <input ref={fileInputRef} type="file" name="attachment" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                    <div className="flex flex-col items-center gap-2 text-gray-400 py-2">
                      {fileName ? (
                        <div className="flex flex-col items-center gap-2">
                          <CheckCircle className="w-8 h-8 text-green-500" />
                          <span className="text-sm text-green-500 font-medium truncate max-w-xs">{fileName}</span>
                          <button onClick={removeFile} className="relative z-20 text-xs text-red-400 bg-red-400/10 px-3 py-1 rounded-full border border-red-400/20">Remove File</button>
                        </div>
                      ) : (
                        <><FileUp className="w-8 h-8 text-[#a67c52]" /><span className="text-sm">Click to upload file</span></>
                      )}
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <label className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 block">Additional Notes</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-4 w-5 h-5 text-[#a67c52]" />
                    <textarea name="message" rows={3} placeholder="Any specific requirements..." className="w-full bg-white/5 border border-white/10 pl-11 p-3.5 rounded-xl focus:ring-2 focus:ring-[#a67c52]/50 outline-none resize-none" />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={status === "loading"}
                  className="group bg-[#a67c52] py-4 rounded-xl font-semibold hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#a67c52]/20"
                >
                  {status === "loading" ? <Loader2 className="w-5 h-5 animate-spin" /> : <><span>Send Message</span><Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>}
                </button>
                {status === "error" && <p className="text-red-500 text-sm text-center">Connection error. Check your Gmail App Password.</p>}
              </motion.form>
            ) : (
              <motion.div key="success-screen" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <h2 className="text-4xl font-bold mb-4">Message Received!</h2>
                <p className="text-gray-400 text-lg mb-10 max-w-md mx-auto">Our team will review your details and get back to you within 24 hours.</p>
                <button onClick={resetForm} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mx-auto font-medium">
                  <ArrowLeft className="w-4 h-4" /> Go back to form
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        
        <p className="mt-16 text-gray-600 text-sm">
          © 2026 Thapa Resourcement & Security Solutions (OPC) PVT. LTD  All rights reserved.
        </p>
        <p className="mt-16 text-gray-600 text-sm">
          © Designed by :Abhishek bandooni
        </p>
      </div>
    </section>
  );
}