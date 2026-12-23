import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { AlertTriangle, ChevronDown, FileText, Lock, Scale, ShieldAlert } from "lucide-react";

interface SiteClosedProps {
  initialOpen?: boolean;
}

const SiteClosed = ({ initialOpen = false }: SiteClosedProps) => {
  const [showOwnership, setShowOwnership] = useState(initialOpen);

  return (
    <>
      <Helmet>
        <title>Site Closed — Official Ownership &amp; Legal Notice</title>
        <meta
          name="description"
          content="This website is currently closed. View the official legal ownership notice regarding domain and source code rights."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <main className="min-h-[100dvh] bg-[#071224] text-[#eef1f8] flex flex-col items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-2xl">
          {/* Status Badge */}
          <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-300 bg-amber-500/10 border border-amber-400/25 px-3 py-1.5 rounded-md">
              <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>NOTICE · SITE CLOSED</span>
            </div>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              Effective: 23 Dec 2026
            </span>
          </div>

          {/* Primary Closed Notice Card */}
          <div className="bg-[#0c1a33] border border-white/12 rounded-2xl p-6 sm:p-10 shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
            <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-amber-300 mb-6">
              <Lock className="w-5 h-5" strokeWidth={1.5} />
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl font-medium text-white leading-[1.12] tracking-tight mb-4">
              This website is closed
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-[56ch]">
              Access to <span className="font-mono text-white">chhattisgarhcoachinginstitute.com</span> and its public web services has been suspended and closed until further notice.
            </p>

            <button
              type="button"
              onClick={() => setShowOwnership((prev) => !prev)}
              aria-expanded={showOwnership}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#d49b35] text-[#071224] px-5 h-11 rounded-lg font-medium text-sm hover:bg-[#e5ae49] active:scale-[0.98] transition-colors"
            >
              <Scale className="w-4 h-4" strokeWidth={1.6} />
              <span>Know more about ownership</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${showOwnership ? "rotate-180" : ""}`}
                strokeWidth={1.6}
              />
            </button>

            {/* Expandable Formal Legal Ownership Notice */}
            {showOwnership && (
              <div className="mt-8 pt-8 border-t border-white/12 space-y-6">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
                    <FileText className="w-4 h-4" strokeWidth={1.5} />
                    <span>OFFICIAL LEGAL &amp; OWNERSHIP NOTICE</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    REF: CCI-DEV-OWN-2026
                  </span>
                </div>

                <div className="rounded-xl bg-[#071224] border border-white/10 p-5 sm:p-6 space-y-4 text-sm text-slate-300 leading-relaxed">
                  <div>
                    <h2 className="font-heading text-lg font-medium text-white mb-1.5">
                      1. Declaration of Domain &amp; Code Ownership
                    </h2>
                    <p>
                      Public notice is hereby given that <strong className="text-white font-medium">both the domain name</strong> (
                      <span className="font-mono text-slate-200">chhattisgarhcoachinginstitute.com</span>) <strong className="text-white font-medium">and the entire source code</strong>, software architecture, UI/UX design, deployment configuration, and digital assets of this web application are <strong className="text-white font-medium">solely owned by and registered in the name of the Developer (Shaizan Alam)</strong>.
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <h2 className="font-heading text-lg font-medium text-white mb-1.5">
                      2. Intellectual Property &amp; Copyright
                    </h2>
                    <p>
                      All proprietary source code, custom components, build scripts, and hosting deployments remain the exclusive intellectual property of the Developer. No license, transfer of title, or assignment of domain or codebase ownership has been granted.
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <h2 className="font-heading text-lg font-medium text-white mb-1.5">
                      3. Restriction on Unauthorized Use
                    </h2>
                    <p>
                      Any unauthorized copying, scraping, mirroring, redistribution, or commercial use of the codebase, domain, or deployed assets without prior written authorization from the Developer is strictly prohibited.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-amber-500/[0.08] border border-amber-400/20 p-4 text-xs sm:text-sm text-amber-100/90">
                  <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" strokeWidth={1.6} />
                  <p>
                    For official inquiries regarding domain title, source code licensing, or site reactivation, contact the Developer &amp; Rights Holder directly.
                  </p>
                </div>
              </div>
            )}
          </div>

          <p className="mt-6 text-center font-mono text-xs text-slate-500">
            © 2026 Shaizan Alam · All Domain &amp; Source Code Rights Reserved
          </p>
        </div>
      </main>
    </>
  );
};

export default SiteClosed;
