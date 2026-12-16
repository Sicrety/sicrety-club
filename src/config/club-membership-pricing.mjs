export const CLUB_MEMBERSHIP_PRICES = Object.freeze([
 Object.freeze({name:'Member',price:15,genesisMinimum:5,description:'Private Club membership for verified adults.'}),
 Object.freeze({name:'Creator',price:50,genesisMinimum:20,description:'Online creative work and lawful, nonsexual in-person experiences.'}),
 Object.freeze({name:'Business',price:500,genesisMinimum:200,description:'Eligible clubs, venues, studios and businesses.'}),
])
export function sicyEquivalent(price, rate) {
 if (!Number.isFinite(price) || price<=0 || !Number.isFinite(rate) || rate<=0) return null
 const value=price/rate
 return Number.isFinite(value)?value:null
}
