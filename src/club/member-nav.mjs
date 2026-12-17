export const MEMBER_GROUPS=Object.freeze([
 ['Social',['Feed','Profile','Friends & Following','Friend Messages','Saved Posts','Stories','Notifications']],
 ['Discover',['Search','Nearby','Professional Services','Events','Bookings','Live & Calls']],
 ['Web3',['Marketplace','My NFTs','Wallet','Subscriptions']],
 ['Account',['Privacy','Settings']]
]);
export const MEMBER_PERMISSIONS=Object.freeze({publish:true,follow:true,friend:true,joinCommunity:true,createCommunity:false,sellServices:false,manageBusiness:false});
export const DEMO_COMMUNITIES=Object.freeze([{id:'fashion',name:'Fashion & Style',description:'Fashion, personal style and editorial photography',private:false},{id:'art',name:'Digital Art & NFTs',description:'Creative collections and digital culture',private:false},{id:'vip',name:'Club Culture',description:'Private community for cultural events',private:true}]);
export function toggleCommunity(state,id){const group=DEMO_COMMUNITIES.find(g=>g.id===id);if(!group)return state;const next={...state};if(next[id])delete next[id];else next[id]=group.private?'requested':'joined';return next;}
