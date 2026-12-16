// Pre-launch snapshot only. Replace with verified global settlement data before opening.
const allocation=2_000_000
const priceCents=30
const sold=0
export const GENESIS_PROGRESS=Object.freeze({allocation,sold,remaining:allocation-sold,raised:sold*priceCents/100,target:allocation*priceCents/100,percent:sold/allocation*100})
