"use client";

import React, { useEffect, useState } from "react";
import { FLOMECH_COMPANY, ENQUIRY_CATEGORIES, FLOMECH_FAQS } from "@/data/flomechData";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  Target,
  Compass,
} from "lucide-react";

interface AboutAndContactProps {
  prefillRequirement?: string;
  prefillNote?: string;
}

export function AboutAndContactSection({
  prefillRequirement,
  prefillNote,
}: AboutAndContactProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState("");
  const [requirement, setRequirement] = useState(ENQUIRY_CATEGORIES[0]);
  const [description, setDescription] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: "success" | "error";
    message: string;
    referenceId?: string;
  } | null>(null);

  useEffect(() => {
    if (prefillRequirement && ENQUIRY_CATEGORIES.includes(prefillRequirement)) {
      setRequirement(prefillRequirement);
    }
    if (prefillNote) {
      setDescription((prev) =>
        prev.includes(prefillNote) ? prev : `Requesting technical details for: ${prefillNote}`
      );
    }
  }, [prefillRequirement, prefillNote]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitResult(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          email,
          phone,
          industry,
          requirement,
          description,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setSubmitResult({
          type: "error",
          message: data.error || "Unable to submit enquiry. Please verify all required fields.",
        });
      } else {
        setSubmitResult({
          type: "success",
          message: data.message,
          referenceId: data.referenceId,
        });
        setFullName("");
        setCompanyName("");
        setEmail("");
        setPhone("");
        setIndustry("");
        setDescription("");
      }
    } catch {
      setSubmitResult({
        type: "error",
        message: "Network error submitting enquiry. Please contact inquiry@flomech.net directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* SECTION 17: ABOUT FLOMECH */}
      <section
        id="about"
        className="relative py-24 sm:py-32 bg-[#050505] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
                Established {FLOMECH_COMPANY.established} · Coimbatore, India
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                ENGINEERING EXCELLENCE. BUILT ON CUSTOMER COMMITMENT.
              </h2>
              <div className="space-y-4 text-base text-[#A6AFB8] leading-relaxed">
                {FLOMECH_COMPANY.aboutParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {/* 4 Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {FLOMECH_COMPANY.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-2xl bg-[#0A0D12] border border-white/10"
                  >
                    <h3 className="text-sm font-semibold text-white mb-1">{pillar.title}</h3>
                    <p className="text-xs text-[#A6AFB8] leading-relaxed">{pillar.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              {/* Industrial Visual */}
              <div className="relative h-64 sm:h-72 rounded-3xl overflow-hidden border border-white/10">
                <img
                  src="/images/industry-oil-gas.webp"
                  alt="Flomech control valves and instrumentation engineering"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-mono">
                  <span className="text-white font-semibold">FLOMECH ENGINEERED SOLUTIONS</span>
                  <span className="text-[#00C8E8]">INDIA · MIDDLE EAST · EUROPE · USA · ASIA</span>
                </div>
              </div>

              {/* Mission & Vision */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-[#0A0D12] border border-[#087BB5]/45 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00C8E8]">
                    <Target className="w-4 h-4" />
                    Mission
                  </div>
                  <p className="text-sm text-[#A6AFB8] leading-relaxed">
                    {FLOMECH_COMPANY.mission}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#0A0D12] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00C8E8]">
                    <Compass className="w-4 h-4" />
                    Vision
                  </div>
                  <p className="text-sm text-[#A6AFB8] leading-relaxed">
                    {FLOMECH_COMPANY.vision}
                  </p>
                </div>
              </div>

              {/* FAQ Accordion */}
              <div className="rounded-2xl bg-[#0A0D12] border border-white/10 divide-y divide-white/10">
                {FLOMECH_FAQS.map((faq, i) => {
                  const open = openFaq === i;
                  return (
                    <div key={faq.q} className="p-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : i)}
                        className="w-full flex items-center justify-between gap-3 text-left text-sm font-semibold text-white"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#00C8E8] shrink-0 transition-transform ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {open && (
                        <p className="mt-2.5 text-xs sm:text-sm text-[#A6AFB8] leading-relaxed">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 18: CONTACT AND LEAD GENERATION */}
      <section
        id="contact"
        className="relative py-24 sm:py-32 bg-[#0A0D12] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
              Technical Enquiry Desk
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              LET&apos;S ENGINEER YOUR NEXT SOLUTION.
            </h2>
            <p className="text-base text-[#A6AFB8]">
              Share your process duty parameters, valve sizing requirements, or Orion Series slurry pump model enquiry with our engineering desk.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Enquiry Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#050505] border border-white/10 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A6AFB8] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Rajesh Kumar"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0D12] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00C8E8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A6AFB8] mb-1.5">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Industrial Process Corp."
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0D12] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00C8E8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A6AFB8] mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineering@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0D12] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00C8E8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A6AFB8] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98422 55351"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0D12] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00C8E8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A6AFB8] mb-1.5">
                    Industry *
                  </label>
                  <input
                    type="text"
                    required
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="Mining / Oil & Gas / Metal Processing"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0D12] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00C8E8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A6AFB8] mb-1.5">
                    Product or Service Requirement *
                  </label>
                  <select
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    aria-label="Product or service requirement"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0D12] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00C8E8]"
                  >
                    {ENQUIRY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A6AFB8] mb-1.5">
                  Project Description & Duty Parameters *
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Include flow rate, head, solids concentration, valve pressure class, or target Orion Series model..."
                  className="w-full px-4 py-3 rounded-xl bg-[#0A0D12] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00C8E8]"
                />
              </div>

              {submitResult && (
                <div
                  className={`p-4 rounded-xl border flex items-start gap-3 text-sm ${
                    submitResult.type === "success"
                      ? "bg-emerald-500/10 border-emerald-400/40 text-emerald-200"
                      : "bg-red-500/10 border-red-400/40 text-red-200"
                  }`}
                >
                  {submitResult.type === "success" ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div>{submitResult.message}</div>
                    {submitResult.referenceId && (
                      <div className="text-xs font-mono text-emerald-300 mt-1">
                        Reference ID: {submitResult.referenceId}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#087BB5] hover:bg-[#00C8E8] hover:text-[#050505] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-[0.14em] transition-all"
              >
                <Send className="w-4 h-4" />
                {submitting ? "Submitting Enquiry..." : "Submit Technical Enquiry"}
              </button>
            </form>

            {/* Official Flomech Contact & Location Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-3xl bg-[#050505] border border-white/10 space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#00C8E8] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#A6AFB8]">
                      Email Engineering Desk
                    </div>
                    <a
                      href={`mailto:${FLOMECH_COMPANY.contact.email}`}
                      className="text-base font-semibold text-white hover:text-[#00C8E8]"
                    >
                      {FLOMECH_COMPANY.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#00C8E8] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#A6AFB8]">
                      Direct Phone
                    </div>
                    <a
                      href="tel:+919842255351"
                      className="text-base font-semibold text-white hover:text-[#00C8E8]"
                    >
                      {FLOMECH_COMPANY.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#00C8E8] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#A6AFB8]">
                      Working Hours
                    </div>
                    <div className="text-sm text-white">{FLOMECH_COMPANY.contact.hours}</div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-[#050505] border border-white/10 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#00C8E8] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#00C8E8]">
                      {FLOMECH_COMPANY.contact.warehouse.label}
                    </div>
                    <div className="text-sm text-[#A6AFB8] mt-1 leading-relaxed">
                      {FLOMECH_COMPANY.contact.warehouse.addressLines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-[#00C8E8] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#00C8E8]">
                      {FLOMECH_COMPANY.contact.corporateOffice.label}
                    </div>
                    <div className="text-sm text-[#A6AFB8] mt-1 leading-relaxed">
                      {FLOMECH_COMPANY.contact.corporateOffice.addressLines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
