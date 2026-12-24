import { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string; termIndex: string }>;
}

export default async function TermDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const grantId = resolvedParams.id;
  const termIdx = parseInt(resolvedParams.termIndex, 10);

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <Link href={`/grants/${grantId}`} className="hover:text-white underline">
              ← Back to Grant
            </Link>
            <span>/</span>
            <span>Term #{termIdx + 1}</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight mt-1">
            Term #{termIdx + 1} Detail Drilldown
          </h1>
        </div>
      </div>

      <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-neutral-400 block">Grant ID</span>
            <span className="font-mono text-xs text-neutral-200">{grantId}</span>
          </div>
          <div>
            <span className="text-neutral-400 block">Term Index</span>
            <span className="font-mono text-xs text-neutral-200">{termIdx}</span>
          </div>
          <div>
            <span className="text-neutral-400 block">Attestation Status</span>
            <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-xs font-medium">
              Attested / Ready
            </span>
          </div>
          <div>
            <span className="text-neutral-400 block">Dispute Window</span>
            <span className="text-neutral-200">14 Days Remaining</span>
          </div>
          <div>
            <span className="text-neutral-400 block">Release Eligibility</span>
            <span className="text-emerald-400 font-medium">Eligible upon dispute window close</span>
          </div>
          <div>
            <span className="text-neutral-400 block">Amount</span>
            <span className="font-mono text-white">1,000.00 USDC</span>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-4 space-y-2">
          <h3 className="text-sm font-medium text-white">Associated Transaction History</h3>
          <div className="rounded bg-neutral-950 p-3 font-mono text-xs text-neutral-300 space-y-1">
            <div className="flex justify-between">
              <span>Tx: claim_term</span>
              <span className="text-neutral-500">2 hours ago</span>
            </div>
            <div className="flex justify-between">
              <span>Tx: lock_escrow</span>
              <span className="text-neutral-500">30 days ago</span>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-4 flex gap-3">
          <button
            type="button"
            onClick={() => alert("Action simulated: Release term funds")}
            className="rounded bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-medium text-white"
          >
            Release Term Funds
          </button>
          <button
            type="button"
            onClick={() => alert("Action simulated: Raise dispute")}
            className="rounded bg-rose-600 hover:bg-rose-500 px-4 py-2 text-xs font-medium text-white"
          >
            Raise Dispute
          </button>
        </div>
      </div>
    </div>
  );
}
