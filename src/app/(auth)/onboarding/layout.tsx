import { redirect } from "next/navigation"
import { getAuthSession } from "@/lib/session"
import { prisma } from "@/lib/db"

/**
 * Server-side auth gate for onboarding.
 * - No session → /login?next=%2Fonboarding
 * - Already onboarded → /dashboard
 */
export default async function OnboardingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getAuthSession()
  if (!session) redirect("/login?next=%2Fonboarding")

  const profile = await prisma.profile.findUnique({
    where: { userId: session.userId },
    select: { onboardedAt: true },
  })
  if (profile?.onboardedAt) redirect("/dashboard")

  return <>{children}</>
}
