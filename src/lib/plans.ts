export const PLANS = [
  { id: "solo", name: "Solo", price: 47, credits: 150, link: process.env.NEXT_PUBLIC_STRIPE_LINK_SOLO || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00",
    blurb: "For an independent attorney.", features: ["150 AI actions each month", "Intake scoring and web intake form", "Medical chronologies", "Demand and discovery drafting"] },
  { id: "practice", name: "Practice", price: 57, credits: 500, link: process.env.NEXT_PUBLIC_STRIPE_LINK_PRACTICE || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01",
    blurb: "For a growing caseload.", features: ["500 AI actions each month", "Everything in Solo", "Case assistant across your documents", "Portfolio analytics"] },
  { id: "firm", name: "Firm", price: 97, credits: 1500, link: process.env.NEXT_PUBLIC_STRIPE_LINK_FIRM || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02",
    blurb: "For high-volume practices.", features: ["1,500 AI actions each month", "Everything in Practice", "Highest usage allowance"] },
] as const;
export type PlanId = (typeof PLANS)[number]["id"];
export const TRIAL_CREDITS = 10;
