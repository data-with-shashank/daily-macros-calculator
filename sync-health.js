// Encrypted health sync publisher. Reads Health Connect via Muse's health-cli,
// encrypts payload AES-256-GCM with local key, writes health-sync.json (ciphertext only).
// Key lives in .health-sync-key (never commit/push it). Run: node sync-health.js
const {execFileSync}=require('child_process'),crypto=require('crypto'),fs=require('fs'),path=require('path');
const dir=__dirname;
const key=Buffer.from(fs.readFileSync(path.join(dir,'.health-sync-key'),'utf8').trim(),'base64url');
const end=new Date(),start=new Date(Date.now()-45*864e5);
const fmt=d=>d.toISOString().slice(0,10);
function cli(args){return JSON.parse(execFileSync('/opt/hatch/bin/health-cli',args,{encoding:'utf8',maxBuffer:1e8}));}
// discover observed fields
const fields=cli(['query','metrics','--provider','healthconnect','--list-fields']).fields.filter(f=>f.observed).map(f=>f.name);
const want=['step_count','distance_walking_running_meters','resting_hr_average_bpm','hr_average_bpm','total_energy_burned_kcal','active_energy_burned_kcal','body_mass_kg','body_mass_average','body_fat_percentage','bmi','lean_body_mass_average','body_water_mass_average','bone_mass_average'];
const use=want.filter(f=>fields.includes(f));
let days=[];
if(use.length){
  const r=cli(['query','metrics','--provider','healthconnect','--start-date',fmt(start),'--end-date',fmt(end),'--interval','daily','--fields',use.join(',')]);
  days=(r.records||[]).map(x=>({date:x.date,
    steps:x.step_count!=null?Math.round(x.step_count):null,
    distanceKm:x.distance_walking_running_meters!=null?+(x.distance_walking_running_meters/1000).toFixed(2):null,
    restingHr:x.resting_hr_average_bpm||null,
    energyKcal:x.total_energy_burned_kcal?Math.round(x.total_energy_burned_kcal):null,
    weightKg:(x.body_mass_kg||x.body_mass_average)?+(x.body_mass_kg||x.body_mass_average).toFixed(2):null,
    bodyFatPct:x.body_fat_percentage?+x.body_fat_percentage.toFixed(1):null,
    bmi:x.bmi?+x.bmi.toFixed(1):null,
    leanMassKg:x.lean_body_mass_average?+x.lean_body_mass_average.toFixed(2):null,
    bodyWaterKg:x.body_water_mass_average?+x.body_water_mass_average.toFixed(2):null,
    boneMassKg:x.bone_mass_average?+x.bone_mass_average.toFixed(2):null}));
}
let sleep=[];
try{
  const s=cli(['query','sessions','--provider','healthconnect','--category','sleep','--start-date',fmt(start),'--end-date',fmt(end)]);
  // merge overlapping sessions (Samsung + Google both record) -> union of intervals
  const ivs=(s.records||[]).map(x=>[new Date(x.start_datetime).getTime(),new Date(x.end_datetime).getTime()])
    .filter(([a,b])=>b>a).sort((a,b)=>a[0]-b[0]);
  const merged=[];for(const [a,b] of ivs){const last=merged[merged.length-1];
    if(last&&a<=last[1])last[1]=Math.max(last[1],b);else merged.push([a,b]);}
  const byDate={};
  merged.forEach(([a,b])=>{const d=new Date(b).toLocaleDateString('en-CA',{timeZone:'America/Chicago'});
    byDate[d]=(byDate[d]||0)+(b-a)/36e5;});
  sleep=Object.entries(byDate).map(([date,hours])=>({date,hours:+hours.toFixed(2)})).sort((a,b)=>a.date<b.date?-1:1);
}catch(e){console.error('sleep query failed',e.message)}
const payload={v:1,syncedAt:new Date().toISOString(),source:'Health Connect (Samsung/Google Health + Feel Fit)',fields:use,days,sleep};
const iv=crypto.randomBytes(12);
const cipher=crypto.createCipheriv('aes-256-gcm',key,iv);
const ct=Buffer.concat([cipher.update(JSON.stringify(payload),'utf8'),cipher.final(),cipher.getAuthTag()]);
fs.writeFileSync(path.join(dir,'health-sync.json'),JSON.stringify({v:1,alg:'AES-256-GCM',iv:iv.toString('base64url'),data:ct.toString('base64url')})+'\n');
console.log(`health-sync.json written: ${days.length} days, ${sleep.length} sleep nights, fields=${use.join(',')||'none'}`);
const last=days[days.length-1];if(last)console.log('latest day:',JSON.stringify(last));
