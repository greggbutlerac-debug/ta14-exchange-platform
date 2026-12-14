import type { ReactNode } from 'react';
import { notFound, redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/** Reviewer actions are institutional administration, not public participation. */
export default async function RegistryReviewAdminLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login?next=%2Fworkspace%2Fai-governance%2Fregistry%2Freview');
  }

  const ownerId = process.env.TA14_REVENUE_OWNER_USER_ID?.trim();
  if (!ownerId || user.id !== ownerId) notFound();

  return children;
}
