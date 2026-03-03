import React from "react";
import { Link } from "react-router-dom";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#070910] text-white">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Link to="/" className="text-sm text-white/50 hover:text-white/80">&larr; Back to home</Link>
        <h1 className="mt-6 text-3xl font-black tracking-tight">Privacy Policy</h1>
        <p className="mt-2 text-sm text-white/50">Last updated: March 1, 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-white/75">
          <p>
            Orkio processes personal data in compliance with applicable data protection laws,
            including the Brazilian LGPD (Lei 13.709/18), the Internet Civil Framework (Marco Civil da Internet),
            and international privacy best practices.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Data Controller</h2>
          <p>
            <strong className="text-white/90">PATROAI CONSULTECH LTDA</strong><br />
            CNPJ: 45.860.926/0001-95<br />
            Rua General Jo&atilde;o Manoel, 207, SLJ 2<br />
            Centro Hist&oacute;rico &ndash; Porto Alegre &ndash; RS &ndash; Brazil
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Data Collected</h2>
          <p>
            Data collected may include name, email, WhatsApp (if provided), and information submitted voluntarily
            through the platform.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Purpose of Processing</h2>
          <p>Data is processed for:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Platform operation</li>
            <li>User authentication</li>
            <li>Support</li>
            <li>Legal compliance</li>
          </ul>

          <h2 className="text-lg font-bold text-white/90 pt-4">Marketing Communications</h2>
          <p>
            Marketing communications occur only with explicit consent. Consent may be withdrawn at any time
            through the platform settings or by contacting us.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Your Rights</h2>
          <p>
            Users may request access, correction, deletion, or withdrawal of consent through the
            official <Link to="/contact" className="text-violet-400 hover:underline">contact form</Link>.
          </p>
          <p>Requests may be answered within 15 days.</p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Data Retention</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>General inquiries: 5 years</li>
            <li>Privacy requests: 5 years after resolution</li>
            <li>Consent logs: minimum 5 years</li>
            <li>Marketing data: until withdrawal or 24 months of inactivity</li>
          </ul>

          <h2 className="text-lg font-bold text-white/90 pt-4">Cookies</h2>
          <p>
            Orkio uses cookies for functionality, security, and performance measurement.
            See our <Link to="/legal/cookies" className="text-violet-400 hover:underline">Cookies Policy</Link> for details.
          </p>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
          Operated by PATROAI CONSULTECH LTDA
        </div>
      </div>
    </div>
  );
}
