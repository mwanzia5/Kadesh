import { ANNUAL_SPONSORSHIP_TARGET, currentFundingYear, hasAnnualFundingAmount, sponsorshipRemaining } from "@/lib/sponsorship";

export function fundingLabel(funding) {
  if (!hasAnnualFundingAmount(funding) || funding.legacy_reserved) return null;
  if (Number(funding.funded_amount) >= ANNUAL_SPONSORSHIP_TARGET) return `Fully funded for ${currentFundingYear()}`;
  return Number(funding.funded_amount) > 0 ? "Partially funded" : "Needs support";
}

export default function FundingProgress({ funding, className = "" }) {
  if (funding?.legacy_reserved) return null;
  if (!hasAnnualFundingAmount(funding))
    return (
      <p className={`mb-3 text-xs text-slate-600 ${className}`}>
        Annual funding totals are temporarily unavailable.
      </p>
    );
  const amount = Math.max(0, Number(funding.funded_amount));
  const percent = Math.min(100, Math.floor((amount / ANNUAL_SPONSORSHIP_TARGET) * 100));
  const remaining = sponsorshipRemaining(amount);
  return (
    <div
      className={`mb-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3 font-body text-xs text-slate-600 ${className}`}
    >
      {funding.funding_available === false && (
        <p className="mb-1 text-[11px] uppercase tracking-wide text-slate-500">
          Last known totals
        </p>
      )}
      <div className="flex items-baseline justify-between gap-2">
        <p>
          <span className="text-sm font-bold text-deep-navy">
            USD {amount.toLocaleString()}
          </span>{" "}
          raised of USD {ANNUAL_SPONSORSHIP_TARGET}
        </p>
        <span className="font-semibold text-[#1e5bab]">{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-label="Annual support funding progress"
        aria-valuemin={0}
        aria-valuemax={ANNUAL_SPONSORSHIP_TARGET}
        aria-valuenow={Math.min(amount, ANNUAL_SPONSORSHIP_TARGET)}
        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className="h-full rounded-full bg-[#1e5bab] transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2">
        {remaining > 0
          ? `USD ${remaining.toLocaleString()} still needed for ${currentFundingYear()}`
          : `Fully funded for ${currentFundingYear()}`}
      </p>
    </div>
  );
}
