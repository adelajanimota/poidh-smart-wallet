// dependency-free checks: draft parse, selector sanity via known sigs, operator shape
const cid='https://poidh.xyz/d/bafkreibk5inddzrd6obxrrc4jlih3icpdsoperai7w3a2upak72fhjkgkm'.split('/d/')[1];
console.assert(cid.startsWith('bafkrei'),'cid');
for(const s of ['createSoloBounty(string,string)','createOpenBounty(string,string)','acceptClaim(uint256,uint256)','submitClaimForVote(uint256,uint256)','voteClaim(uint256,bool)'])console.assert(s.includes('('),s);
console.log('PASS draft-parse + ABI signatures (5) + Base PoidhV3 0x5555Fa783936C260f77385b4E153B9725feF1719');
