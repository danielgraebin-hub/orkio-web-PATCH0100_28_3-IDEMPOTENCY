import React from "react";
import { Link } from "react-router-dom";

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#070910] text-white">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Link to="/" className="text-sm text-white/50 hover:text-white/80">&larr; Back to home</Link>
        <h1 className="mt-6 text-3xl font-black tracking-tight">Terms of Use</h1>
        <p className="mt-2 text-sm text-white/50">Last updated: March 1, 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-white/75">
          <p>
            Orkio is a technology platform operated by <strong className="text-white/90">PATROAI CONSULTECH LTDA</strong>,
            registered under CNPJ 45.860.926/0001-95, located at Rua General Jo&atilde;o Manoel, 207, SLJ 2,
            Centro Hist&oacute;rico &ndash; Porto Alegre &ndash; RS &ndash; Brazil.
          </p>
          <p>By accessing or using Orkio, you agree to these Terms.</p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Nature of the Platform</h2>
          <p>
            Orkio provides AI-powered agents for informational and operational support.
            It does not replace professional advice of any kind.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Automated Processing</h2>
          <p>
            Orkio operates through automated systems. No active human monitoring of chat content occurs.
            Chat content is not used for proprietary AI training.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">User Responsibility</h2>
          <p>
            Users are responsible for the information they input and the decisions they make
            based on generated responses.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Limitation of Liability</h2>
          <p>
            Orkio does not guarantee specific outcomes and shall not be liable beyond applicable legal limits.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Intellectual Property</h2>
          <p>
            All components of Orkio are protected by intellectual property laws.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Updates</h2>
          <p>
            Terms may be updated and the latest version will be available within the platform.
          </p>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
          Operated by PATROAI CONSULTECH LTDA
        </div>
      </div>
    </div>
  );
}
