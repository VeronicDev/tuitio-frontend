import { CreateGrantForm } from "@/components/CreateGrantForm";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function SponsorPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Fund a grant</h1>
          <p className="mt-2 max-w-2xl text-sm text-neutral-400">
            Commit a student&apos;s tuition terms into escrow. The full amount
            transfers now; each term releases to the institution only after it
            attests completion and your dispute window closes. If the student
            drops out, you cancel and the unspent terms come back to you.
          </p>
        </div>
        <div>
          <Link
            href="/sponsor/calculator"
            className="rounded-md border border-neutral-700 bg-neutral-800 px-3 py-2 text-xs font-medium text-neutral-200 hover:bg-neutral-700 transition"
          >
            Escrow Calculator →
          </Link>
        </div>
      </div>
      <div className="max-w-xl rounded-lg border border-neutral-800 bg-neutral-900/50 p-6">
        <CreateGrantForm />
      </div>
    </div>
  );
}
