
"use client";

import { useState } from "react";
import { Mail, Send, CheckCircle, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response?.ok) {
        throw new Error("Failed to submit form");
      }

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e?.target?.name ?? ""]: e?.target?.value ?? "",
    }));
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-brown-900 rounded-full mb-4">
            <Mail className="w-8 h-8 text-cream-50" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-brown-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-brown-700 text-lg leading-relaxed max-w-2xl mx-auto">
            Have questions, suggestions, or feedback? We'd love to hear from you. 
            Fill out the form below and we'll get back to you soon.
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-lg shadow-md p-8">
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="font-serif text-2xl font-bold text-brown-900 mb-2">
                Message Sent Successfully!
              </h2>
              <p className="text-brown-700 mb-6">
                Thank you for contacting us. We'll get back to you soon.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="bg-brown-900 text-cream-50 px-6 py-2 rounded-md hover:bg-brown-800 transition-colors font-sans font-medium"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-brown-900 font-sans font-medium mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData?.name ?? ""}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-md border border-brown-300 focus:outline-none focus:ring-2 focus:ring-brown-600 bg-cream-50"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-brown-900 font-sans font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData?.email ?? ""}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-md border border-brown-300 focus:outline-none focus:ring-2 focus:ring-brown-600 bg-cream-50"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-brown-900 font-sans font-medium mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData?.subject ?? ""}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-md border border-brown-300 focus:outline-none focus:ring-2 focus:ring-brown-600 bg-cream-50"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-brown-900 font-sans font-medium mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData?.message ?? ""}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-md border border-brown-300 focus:outline-none focus:ring-2 focus:ring-brown-600 bg-cream-50 resize-none"
                  placeholder="Your message..."
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-md">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{errorMessage ?? "An error occurred"}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full bg-brown-900 text-cream-50 px-6 py-3 rounded-md hover:bg-brown-800 transition-colors font-sans font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
              >
                {status === "submitting" ? (
                  <>Sending...</>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center text-brown-600 text-sm">
          <p>Your information will be kept private and used only to respond to your inquiry.</p>
        </div>
      </div>
    </div>
  );
}
