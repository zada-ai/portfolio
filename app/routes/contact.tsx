import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Loader2,
  X,
} from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { buildSeoMeta } from "../data/seo";

export function meta() {
  return buildSeoMeta({
    title: "Contact Sohaib Mehmood | Hire AI Automation & Full Stack Developer",
    description:
      "Get in touch with Sohaib Mehmood for AI voice agents, n8n/Make workflow automation, or full-stack web development projects.",
    path: "/contact",
  });
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  const validate = () => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Please enter your name.";
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim())
      nextErrors.subject = "Please add a short subject.";
    if (formData.message.trim().length < 10)
      nextErrors.message = "Message should be at least 10 characters.";
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    window.setTimeout(() => {
      setSubmitting(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setToastVisible(true);
      window.setTimeout(() => setToastVisible(false), 5000);
    }, 700);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "sohaibmehmood0067@gmail.com",
      link: "mailto:sohaibmehmood0067@gmail.com",
      external: false,
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+92 324 5032005",
      link: "tel:+923245032005",
      external: false,
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Rawalpindi, Pakistan",
      link: "https://maps.google.com/?q=Rawalpindi,Pakistan",
      external: true,
    },
  ];

  return (
    <section id="contact" className="w-full bg-[#FFFFFF] py-16 sm:py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-20">
        <Reveal>
          <SectionHeader
            number="06"
            label="CONTACT"
            title="Start a conversation"
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="flex flex-col gap-6 lg:gap-0 lg:grid lg:grid-cols-12 lg:card-surface lg:rounded-[28px] lg:overflow-hidden">
            {/* Left / Top Blue Gradient Panel (radius 24px on mobile with faint red corner glow) */}
            <div
              className="relative overflow-hidden rounded-[24px] lg:rounded-none lg:col-span-5 p-7 sm:p-10 lg:p-12 text-white flex flex-col justify-between"
              style={{
                background:
                  "linear-gradient(135deg, #2B4FD6 0%, #0C1E6E 100%)",
              }}
            >
              {/* Faint red glow in top-right corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#E5303F]/30 blur-[55px]"
              />

              <div className="relative">
                <h2 className="font-heading font-bold text-[28px] sm:text-[32px] lg:text-[36px] leading-[1.14] tracking-[-0.03em] text-white mb-3.5">
                  Let's build something together.
                </h2>
                <p className="text-[15.5px] leading-[1.65] text-white/80 mb-7 sm:mb-9">
                  Need an AI voice calling agent, n8n workflow automation, or a
                  full-stack web application? Send a message and I'll reply
                  within 24 hours.
                </p>
              </div>

              <div className="relative space-y-3.5">
                {contactInfo.map((item) => (
                  <a
                    key={item.title}
                    href={item.link}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="press-scale flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white/10 hover:bg-white/16 border border-white/15 transition-colors"
                  >
                    <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-white" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11.5px] uppercase tracking-wider text-white/70">
                        {item.title}
                      </p>
                      <p className="font-medium text-[14.5px] sm:text-[15px] text-white truncate">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right / Stacked White Form (all inputs 16px to prevent iOS zoom) */}
            <div className="card-surface lg:border-0 lg:shadow-none rounded-[24px] lg:rounded-none lg:col-span-7 bg-[#FFFFFF] p-6 sm:p-10 lg:p-12">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13.5px] font-medium text-[#0B1530] mb-2"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Ali Raza"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full rounded-2xl bg-[#F5F7FC] px-4 py-3.5 text-[16px] text-[#0B1530] placeholder:text-[#5B6478]/70 border outline-none transition ${
                        errors.name
                          ? "border-[#E5303F] focus:border-[#E5303F]"
                          : "border-[#E4E9F2] focus:border-[#1F4FE0] focus:bg-white"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[12.5px] text-[#E5303F] mt-1.5">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13.5px] font-medium text-[#0B1530] mb-2"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="ali@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full rounded-2xl bg-[#F5F7FC] px-4 py-3.5 text-[16px] text-[#0B1530] placeholder:text-[#5B6478]/70 border outline-none transition ${
                        errors.email
                          ? "border-[#E5303F] focus:border-[#E5303F]"
                          : "border-[#E4E9F2] focus:border-[#1F4FE0] focus:bg-white"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[12.5px] text-[#E5303F] mt-1.5">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[13.5px] font-medium text-[#0B1530] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="AI Voice Agent / n8n Automation / Web App"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full rounded-2xl bg-[#F5F7FC] px-4 py-3.5 text-[16px] text-[#0B1530] placeholder:text-[#5B6478]/70 border outline-none transition ${
                      errors.subject
                        ? "border-[#E5303F] focus:border-[#E5303F]"
                        : "border-[#E4E9F2] focus:border-[#1F4FE0] focus:bg-white"
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-[12.5px] text-[#E5303F] mt-1.5">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13.5px] font-medium text-[#0B1530] mb-2"
                  >
                    Project details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your workflow, timeline, or product goals..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full rounded-2xl bg-[#F5F7FC] px-4 py-3.5 text-[16px] text-[#0B1530] placeholder:text-[#5B6478]/70 border outline-none transition resize-none ${
                      errors.message
                        ? "border-[#E5303F] focus:border-[#E5303F]"
                        : "border-[#E4E9F2] focus:border-[#1F4FE0] focus:bg-white"
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[12.5px] text-[#E5303F] mt-1.5">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-lift press-scale w-full sm:w-auto h-[52px] sm:h-auto inline-flex items-center justify-center gap-2.5 px-8 sm:py-3.5 rounded-full bg-[#0B1530] hover:bg-[#1F4FE0] disabled:opacity-70 text-white font-medium text-[15.5px] sm:text-[15px] cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send message</span>
                      <Send className="w-4 h-4 btn-arrow" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Success Toast */}
      {toastVisible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-5 right-5 sm:left-auto sm:right-6 z-50 flex items-center justify-between gap-3 bg-[#0B1530] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-white/10"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="text-[14px] font-medium">
              Message sent! I'll get back to you soon.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setToastVisible(false)}
            aria-label="Close notification"
            className="text-white/60 hover:text-white ml-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
};

export default Contact;
