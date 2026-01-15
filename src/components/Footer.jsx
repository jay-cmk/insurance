function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/80 text-xs text-slate-400 backdrop-blur-glass">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 lg:px-8">
        <h2 className="text-sm font-semibold text-slate-100 md:text-base">
          Quick Links
        </h2>

        <div className="mt-4 grid gap-6 text-xs text-slate-200 md:grid-cols-4 md:text-sm">
          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-100">
              Car Insurance
            </h3>
            <ul className="space-y-1">
              <li>Car Insurance Renewal</li>
              <li>Car Insurance Calculator</li>
              <li>Zero Depreciation Car Insurance</li>
              <li>IDV Calculator</li>
              <li>Own Damage Car Insurance</li>
              <li>Car Insurance Claim Settlement</li>
              <li>Best Car Insurance Companies</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-100">
              Health Insurance
            </h3>
            <ul className="space-y-1">
              <li>Health Insurance Plans</li>
              <li>Best Health Insurance Companies</li>
              <li>Mediclaim Policy</li>
              <li>Health Insurance Claim Settlement Ratio</li>
              <li>Critical Health Insurance</li>
              <li>Health Insurance Premium Calculator</li>
              <li>Family Health Insurance</li>
              <li>Senior Citizens Health Insurance</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-100">
              Life Insurance
            </h3>
            <ul className="space-y-1">
              <li>Postal Life Insurance Scheme</li>
              <li>Life Insurance Types</li>
              <li>Life Insurance Claim Settlement Ratio</li>
              <li>Term Insurance Vs Life Insurance</li>
              <li>Best Life Insurance Companies</li>
              <li>Life Insurance Plans</li>
              <li>Life Insurance Tax Benefits</li>
              <li>Life Insurance Premium Calculator</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-100">
              Investment Plans
            </h3>
            <ul className="space-y-1">
              <li>Investment Plans</li>
              <li>Fixed Deposit Calculator</li>
              <li>Tax-Saving Fixed Deposit</li>
              <li>Child Investment Plans</li>
              <li>Best Investment Plans</li>
              <li>Annuity Plans</li>
              <li>Section 10(10D)</li>
              <li>Investment Plans for NRI</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-white/5 pt-4 text-[11px] text-slate-400 md:flex-row">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} InsureTrust Technologies Pvt. Ltd. All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span>IRDAI-compliant partner platform</span>
            <span className="h-1 w-1 rounded-full bg-slate-500" />
            <span>Data encrypted &amp; securely stored</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


