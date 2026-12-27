/**
 * Power-law FGM through the thickness (P-FGM), as used in the thesis posters:
 *   Vc(z) = (z/h + 1/2)^p,   E(z) = Em + (Ec − Em) · Vc(z),   z ∈ [−h/2, h/2]
 * Top face (z = h/2) is pure ceramic, bottom face (z = −h/2) pure metal.
 * Default values: aluminium / alumina (Em = 70 GPa, Ec = 380 GPa).
 */
export const METAL_E = 70
export const CERAMIC_E = 380

/** Ceramic volume fraction at normalised height zeta = z/h ∈ [−0.5, 0.5]. */
export function ceramicFraction(zeta: number, p: number) {
  const x = Math.min(1, Math.max(0, zeta + 0.5))
  if (p === 0) return 1
  return x ** p
}

/** Young's modulus (GPa) at normalised height zeta. */
export function youngModulus(zeta: number, p: number, em = METAL_E, ec = CERAMIC_E) {
  return em + (ec - em) * ceramicFraction(zeta, p)
}

/** Through-thickness average of E (GPa), closed form: Em + (Ec − Em)/(p + 1). */
export function meanModulus(p: number, em = METAL_E, ec = CERAMIC_E) {
  return em + (ec - em) / (p + 1)
}

/** Sampled profile for plotting: [zeta, E] pairs from bottom to top. */
export function profile(p: number, samples = 41) {
  return Array.from({ length: samples }, (_, i) => {
    const zeta = -0.5 + i / (samples - 1)
    return [zeta, youngModulus(zeta, p)] as const
  })
}
