import React from "react";
import { Link } from "react-router-dom";

export default function Cookies() {
  return (
    <div className="min-h-screen bg-[#070910] text-white">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Link to="/" className="text-sm text-white/50 hover:text-white/80">&larr; Back to home</Link>
        <h1 className="mt-6 text-3xl font-black tracking-tight">Cookies Policy</h1>
        <p className="mt-2 text-sm text-white/50">Last updated: March 1, 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-white/75">
          <p>
            Orkio uses cookies for functionality, security, and performance measurement.
            Users may control cookies in browser settings.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">What Are Cookies</h2>
          <p>
            Cookies are small text files stored on your device when you visit a website.
            They help the platform remember your preferences and improve your experience.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Types of Cookies We Use</h2>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 mt-3">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-2 text-left font-bold text-white/90">Type</th>
                  <th className="py-2 text-left font-bold text-white/90">Purpose</th>
                  <th className="py-2 text-left font-bold text-white/90">Duration</th>
                </tr>
              </thead>
              <tbody className="text-white/70">
                <tr className="border-b border-white/5">
                  <td className="py-2">Essential</td>
                  <td className="py-2">Authentication, session management</td>
                  <td className="py-2">Session / 30 days</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2">Functional</td>
                  <td className="py-2">User preferences, language</td>
                  <td className="py-2">1 year</td>
                </tr>
                <tr>
                  <td className="py-2">Analytics</td>
                  <td className="py-2">Usage statistics, performance</td>
                  <td className="py-2">2 years</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-lg font-bold text-white/90 pt-4">Managing Cookies</h2>
          <p>
            You can control and delete cookies through your browser settings. Note that disabling
            essential cookies may affect platform functionality.
          </p>

          <h2 className="text-lg font-bold text-white/90 pt-4">Third-Party Cookies</h2>
          <p>
            We may use third-party services (such as Cloudflare for security) that set their own cookies.
            These are governed by the respective third-party privacy policies.
          </p>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
          Operated by PATROAI CONSULTECH LTDA
        </div>
      </div>
    </div>
  );
}
