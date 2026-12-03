import Link from "next/link";
import { redirect, notFound } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/**
 * Institutional owner entrance. Authentication is distinct from authorization.
 * Never use user-provided metadata or email comparisons to grant control.
 */
export default async function InstitutionalAdminHome() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login?next=%2Fadmin");

  const ownerId = process.env.TA14_REVENUE_OWNER_USER_ID?.trim();
  if (!ownerId || user.id !== ownerId) notFound();

  return (
    <main style={{ minHeight: "100vh", padding: "56px 24px", background: "#08101c", color: "#f0f5ff", fontFamily: "system-ui,sans-serif" }}>
      <div style={{ maxWidth: 880, margin: "auto" }}>
        <p style={{ color: "#8ad6ff", fontWeight: 700 }}>TA-14 AUTHORITY · INSTITUTIONAL ADMINISTRATION</p>
        <h1>Administrator control center</h1>
        <p>Identity verified. Owner authorization established for this administrative entry point. Additional operations enforce their own server-side authority checks.</p>
        <nav style={{ display: "grid", gap: 16, marginTop: 32 }}>
          <Link style={{ color: "#8ad6ff" }} href="/admin/governance-continuity-execution-authority">Governance continuity execution authority</Link>
          <Link style={{ color: "#8ad6ff" }} href="/workspace/ai-governance/registry/review">Governance review queue</Link>
          <Link style={{ color: "#8ad6ff" }} href="/workspace/ai-governance/reviews">Public reviews and responses</Link>
        </nav>
      </div>
    </main>
  );
}
