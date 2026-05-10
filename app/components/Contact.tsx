"use client";
// 1. Swap FaPhone for FaWhatsapp here
import { FaGithub, FaInstagram, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { PERSONAL_INFO } from "../constants/data";
import FadeIn from "./FadeIn";

export default function Contact() {
  const contacts = [
    { icon: <FaGithub />, label: "GitHub", href: PERSONAL_INFO.github },
    { icon: <FaInstagram />, label: "Instagram", href: PERSONAL_INFO.instagram },
    { icon: <FaEnvelope />, label: "Email", href: `mailto:${PERSONAL_INFO.email}` },
    { 
      icon: <FaWhatsapp />, 
      label: "WhatsApp", 
      href: `https://wa.me/${PERSONAL_INFO.phone.replace(/[^0-9]/g, '')}` 
    },
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-slate-900/20">
      <div className="max-w-5xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">
            Let's make it <span className="text-blue-500">happen.</span>
          </h2>
          
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            I build things, solve problems, and love a good challenge. Reach out if you want to collaborate, and let's get to work.
            <br className="hidden md:block" /> 
            <span className="mt-8 block italic text-blue-400 font-serif text-xl">
              "Vision without execution is just hallucination."
            </span>
            <span className="block mt-2 text-xs uppercase tracking-widest text-slate-500">— Thomas Edison</span>
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {contacts.map((contact) => (
              <a 
                key={contact.label}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-8 py-4 rounded-full border border-white/5 bg-slate-900/50 hover:bg-blue-600 hover:border-blue-400 transition-all duration-500 group shadow-xl"
              >
                <span className="text-2xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                  {contact.icon}
                </span>
                <span className="text-sm font-semibold tracking-wide">{contact.label}</span>
              </a>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}