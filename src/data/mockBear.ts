export type PlanId = 'S' | 'M' | 'L' | 'XL'

export const mockBear = {
  battery: 23,
  conversationsToday: 2,
  minutesToday: 18,
  streakDays: 5,
  publicTalkCount: 3,
}

export const PLAN_NAMES: Record<PlanId, string> = {
  S: 'Zakbeer',
  M: 'Tasbeer',
  L: 'Rugbeer',
  XL: 'Levensgroot',
}

export const BOND_THRESHOLD: Record<PlanId, number> = {
  S: 30,
  M: 70,
  L: 150,
  XL: Infinity,
}

export const NEXT_PLAN: Record<PlanId, PlanId> = {
  S: 'M',
  M: 'L',
  L: 'XL',
  XL: 'XL',
}
