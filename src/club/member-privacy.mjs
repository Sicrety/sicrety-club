// Demonstration identity only: never represents an issued token.
export const DEMO_MEMBERSHIP=Object.freeze({label:'Demo ID #0001',tokenId:null,contractAddress:null,chainId:null,verified:false});
export function canViewProfile(state,visibility,visitor){return Boolean(visitor&&!state.blocked.includes(visitor)&&(visibility==='public'||state.followers.includes(visitor)))}
