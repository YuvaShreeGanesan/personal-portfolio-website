import React, { useState } from "react";
import { Send, Mail, MapPin, Phone, MessageSquarePlus } from "lucide-react";
import { api } from "../services/api";

interface ContactSectionProps {
  addToast: (msg: string, type: "success" | "error" | "info") => void;
}

export default function ContactSection({ addToast }: ContactSectionProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });

  const validate = () => {
    const tempErrors = { name: "", email: "", message: "" };
    let isValid = true;

    if (!formData.name.trim()) {
      tempErrors.name = "Your full name is required.";
      isValid = false;
    }
    if (!formData.email.trim()) {
      tempErrors.email = "Your electronic email address is required.";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please input a valid email address.";
      isValid = false;
    }
    if (!formData.message.trim()) {
      tempErrors.message = "Please write a brief comment or query message.";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSubmitting(true);
      await api.sendMessage(formData);
      addToast("Message recorded successfully! Thank you for connecting.", "success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error: any) {
      console.error(error);
      addToast(error?.message || "Something went wrong sending. Please retry.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-850/20 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-slate-950 dark:text-white flex items-center justify-center gap-2">
            <MessageSquarePlus className="text-indigo-600 dark:text-indigo-400" size={28} />
            Contact Me / Connect
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Have an open software initiative, recruiting position or question? Send a message directly!
          </p>
          <div className="w-16 h-1 bg-indigo-600 dark:bg-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact info + Interactive Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Card Info Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-sm flex flex-col gap-8 justify-between h-full">
              
              <div>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white">Connecting Channels</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Feel free to send a form message OR engage through standard electronic channels.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-indigo-55/70 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 dark:text-slate-500 uppercase font-semibold">
                      Primary Email
                    </span>
                    <a
                      href="mailto:yuvashree06kgs@gmail.com"
                      className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200 hover:text-indigo-600 transition-colors"
                    >
                      yuvashree06kgs@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-emerald-55/75 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 dark:text-slate-500 uppercase font-semibold">
                      Telephone / Mobile
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200">
                      +91 98765 43210
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-rose-55/75 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 dark:text-slate-500 uppercase font-semibold">
                      HQ Base Address
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200">
                      Chennai, Tamil Nadu, India
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/10 p-4 rounded-xl text-xs text-slate-500">
                🚀 Messages are persistent and instantly synchronized with the MongoDB cloud instance database cluster.
              </div>

            </div>
          </div>

          {/* Contact Input Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-sm space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white">Write a Message</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Drop me a message and I'll get back to you within 24 hours.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-350 tracking-wider uppercase">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Jane Doe"
                    disabled={submitting}
                    className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                      errors.name ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                    }`}
                  />
                  {errors.name && <p className="text-[11px] text-rose-500 font-medium">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-350 tracking-wider uppercase">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="jane@example.com"
                    disabled={submitting}
                    className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                      errors.email ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                    }`}
                  />
                  {errors.email && <p className="text-[11px] text-rose-500 font-medium">{errors.email}</p>}
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-350 tracking-wider uppercase">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project, offer, or queries..."
                  rows={4}
                  disabled={submitting}
                  className={`w-full px-4 py-3 text-sm rounded-xl border bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none ${
                    errors.message ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                  }`}
                />
                {errors.message && <p className="text-[11px] text-rose-500 font-medium">{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg hover:shadow-indigo-500/25 transition-all text-sm cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-slate-200 border-t-transparent animate-spin" />
                    Dispatching...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
