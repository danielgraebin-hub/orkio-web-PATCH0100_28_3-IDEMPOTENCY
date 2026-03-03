import React from "react";
import { Link } from "react-router-dom";

export default function AiUsage() {
  return (
    <div className="min-h-screen bg-[#070910] text-white">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Link to="/" className="text-sm text-white/50 hover:text-white/80">&larr; Back to home</Link>
        <h1 className="mt-6 text-3xl font-black tracking-tight">AI Usage Policy</h1>
        <p className="mt-2 text-sm text-white/50">Last updated: March 1, 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-white/75">
          <p>
            Orkio uses artificial intelligence to generate automated responses. Outputs may contain
            inaccuracies and should be evaluated critically. Orkio does not replace professional advice.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">How AI Is Used</h2>
          <p>
            Orkio employs large language models (LLMs) and specialized AI agents to process user inputs,
            generate responses, analyze documents, and orchestrate workflows. The AI operates within
            defined contracts and governance rules.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Limitations</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>AI-generated content may contain errors or inaccuracies</li>
            <li>Responses are based on patterns in training data, not real-time factual verification</li>
            <li>AI does not have access to external systems unless explicitly configured</li>
            <li>Complex decisions should always involve human review</li>
          </ul>

          <h2 className="text-lg font-bold text-white/90 pt-4">Data and Privacy</h2>
          <p>
            Chat content is processed to generate responses but is not used for proprietary AI training.
            All data handling follows our <Link to="/legal/privacy" className="text-violet-400 hover:underline">Privacy Policy</Link>.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Auditability</h2>
          <p>
            All AI interactions are logged with traceability information including timestamps,
            model used, token counts, and cost estimates. This enables operational review and compliance.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Human Oversight</h2>
          <p>
            Orkio is designed for supervised autonomy. Critical actions require human approval,
            and all agent decisions are traceable to inputs, contracts, and outputs.
          </p>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
          Operated by PATROAI CONSULTECH LTDA
        </div>
      </div>
    </div>
  );
}
