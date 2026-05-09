import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", type: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-background" data-testid="contact-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-6 flex items-center gap-4"
        >
          <div className="h-[1px] w-10 bg-primary" />
          <span className="text-[10px] tracking-[0.35em] text-primary uppercase">Get In Touch</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="font-serif text-5xl md:text-6xl text-foreground font-light mb-16"
        >
          Start Your Project
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="space-y-6"
          >
            <a
              href="tel:+919511554444"
              data-testid="contact-phone"
              className="flex items-start gap-5 glass p-6 hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="w-10 h-10 border border-primary/40 flex items-center justify-center flex-none group-hover:bg-primary/10 transition-all duration-300">
                <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.25em] text-primary uppercase mb-1">Phone</p>
                <p className="text-foreground font-light text-lg">+91 95115 54444</p>
              </div>
            </a>

            <div
              data-testid="contact-location"
              className="flex items-start gap-5 glass p-6"
            >
              <div className="w-10 h-10 border border-primary/40 flex items-center justify-center flex-none">
                <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.25em] text-primary uppercase mb-1">Location</p>
                <p className="text-foreground font-light text-lg">Aurangabad, Maharashtra</p>
                <p className="text-muted-foreground text-xs mt-0.5">India - 431001</p>
              </div>
            </div>

            <a
              href="https://wa.me/919511554444"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-whatsapp"
              className="flex items-center gap-5 p-6 transition-all duration-300 group"
              style={{ background: "rgba(37,211,102,0.05)", border: "1px solid rgba(37,211,102,0.2)" }}
            >
              <div className="w-10 h-10 flex items-center justify-center flex-none" style={{ border: "1px solid rgba(37,211,102,0.4)" }}>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="rgba(37,211,102,0.9)">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.25em] uppercase mb-1" style={{ color: "rgba(37,211,102,0.8)" }}>WhatsApp</p>
                <p className="text-foreground font-light text-lg">Message Us Directly</p>
              </div>
            </a>

            <div className="rounded-none overflow-hidden" style={{ height: 300 }}>
              <iframe
                title="Aurangabad Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119737.60419697038!2d75.27800739726562!3d19.877144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdb982be5f5c8f1%3A0x5b6e4a2f4e18f738!2sAurangabad%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1715000000000"
                width="100%"
                height="300"
                style={{ border: 0, filter: "grayscale(100%) invert(92%) contrast(83%)" }}
                allowFullScreen
                loading="lazy"
                data-testid="contact-map"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full glass p-10 flex flex-col items-center justify-center text-center"
                data-testid="contact-success"
              >
                <div className="w-16 h-16 border border-primary flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="font-serif text-3xl text-foreground font-light mb-3">Message Sent</h3>
                <p className="text-muted-foreground text-sm">We'll be in touch within 24 hours to discuss your project.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass p-8 space-y-5" data-testid="contact-form">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-primary/40 to-transparent" />

                {[
                  { name: "name", label: "Full Name", type: "text", required: true },
                  { name: "phone", label: "Phone Number", type: "tel", required: true },
                  { name: "email", label: "Email Address", type: "email", required: true },
                ].map((field) => (
                  <div key={field.name} className="relative">
                    <label className="absolute -top-2 left-3 text-[9px] tracking-[0.2em] text-primary uppercase bg-background px-1">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      required={field.required}
                      value={form[field.name as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                      data-testid={`input-${field.name}`}
                      className="w-full bg-transparent border border-border focus:border-primary outline-none px-4 py-3.5 text-foreground text-sm transition-colors duration-300 placeholder-transparent"
                    />
                  </div>
                ))}

                <div className="relative">
                  <label className="absolute -top-2 left-3 text-[9px] tracking-[0.2em] text-primary uppercase bg-background px-1">
                    Project Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    data-testid="input-type"
                    className="w-full bg-background border border-border focus:border-primary outline-none px-4 py-3.5 text-foreground text-sm transition-colors duration-300 appearance-none cursor-pointer"
                  >
                    <option value="">Select...</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="interior">Interior Design</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="relative">
                  <label className="absolute -top-2 left-3 text-[9px] tracking-[0.2em] text-primary uppercase bg-background px-1">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    data-testid="input-message"
                    className="w-full bg-transparent border border-border focus:border-primary outline-none px-4 py-3.5 text-foreground text-sm transition-colors duration-300 resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  data-testid="btn-submit"
                  className="w-full py-4 bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase font-medium flex items-center justify-center gap-3 hover:bg-primary/80 transition-all duration-300"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  Send Message
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                  </svg>
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-serif text-primary text-lg font-light tracking-widest">ASA</p>
        <p className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase text-center">
          Abhishek Salunke Architects & Designers · Aurangabad, Maharashtra
        </p>
        <p className="text-[10px] text-muted-foreground">
          &copy; {new Date().getFullYear()} All rights reserved
        </p>
      </div>
    </section>
  );
}
