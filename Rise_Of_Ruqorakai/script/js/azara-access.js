/* Pass 3 NPC-only outdoor policy. */
(function(g){
const types=new Set(["aquaculture", "dock", "farm", "ferry platform", "fishery", "floating aquaculture", "floating dock", "fungal farm", "garden", "herbal garden", "kelp farm", "mooring platform", "park", "protected kelp garden", "raised farm", "river landing", "ruins"]);
function npcOnly(a){const r=a?.record||a;return !!r&&(a?.playerVisitable===false||r.playerVisitable===false||a?.npcOnly===true||r.npcOnly===true||types.has(String(r.type||r.locationType||'').trim().toLowerCase()));}
function canPreview(a){return !!a&&!npcOnly(a)&&!!a.family&&g.AzaraInterior.catalog.some(f=>f.id===a.family);}
function normalizeShard(s){const all=[...(s.locations||[]),...(s.npcDestinations||[])];const seen=new Set(),locations=[],npcDestinations=[];for(const a of all){if(seen.has(a.record?.id))continue;seen.add(a.record?.id);if(npcOnly(a))npcDestinations.push({...a,family:null,profile:null,playerVisitable:false,npcVisitable:true,npcOnly:true,mappingStatus:'outdoor — NPC only'});else locations.push(a);}return {...s,locations,npcDestinations};}
function npcDestination(s,id){const a=[...(s.npcDestinations||[]),...(s.locations||[])].find(x=>x.record?.id===id);return a&&a.npcVisitable!==false?a.record:null;}
function personnel(s,id,day,hour){return (s.npcs||[]).map(n=>{const schedule=n.schedules?.find(x=>Number(x.day)===Number(day));const block=schedule?.blocks?.find(b=>Number(b.start)<=hour&&hour<Number(b.end));return {npc:n,block};}).filter(a=>a.block?.placeId===id);}
g.AzaraAccess={npcOnly,canPreview,normalizeShard,npcDestination,personnel};
})(window);
