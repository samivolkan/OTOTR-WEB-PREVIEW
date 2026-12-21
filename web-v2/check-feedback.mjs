import assert from 'node:assert/strict';
import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {randomUUID} from 'node:crypto';
const source=fs.readFileSync(new URL('./backend/site-intake.ts',import.meta.url),'utf8').replace(/^import .*;\r?\n/gm,'');
let handler,calls=[],limited=false,dbError=false;
const deno={env:{get:()=> 'test'},serve:fn=>{handler=fn}};
const createClient=()=>({rpc:async(name,args)=>{
 calls.push({name,args});
 if(name==='website_rate_limit')return {data:!limited};
 if(name==='ototr_site_submit_v1')return {data:{ok:true,referenceNo:'WEB-FR-TEST'}};
 if(name==='ototr_site_feedback_v1')return dbError?{error:{message:'IDEMPOTENCY_CONFLICT'}}:{data:{ok:true,referenceNo:'WEB-FB-TEST'}};
 throw Error('Unexpected RPC '+name);
}});
const geography=JSON.parse(fs.readFileSync(new URL('../v2/assets/turkey-districts.json',import.meta.url),'utf8'));
new Function('Deno','createClient','turkeyDistricts',stripTypeScriptTypes(source))(deno,createClient,geography);
const valid=()=>({requestId:randomUUID(),type:'complaint',message:'Deneme bildirimi',email:'test@example.com',kvkkConsent:true});
async function submit(body){return handler(new Request('https://example.com/feedback',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}))}
let response=await submit(valid());assert.equal(response.status,201);assert.equal((await response.json()).referenceNo,'WEB-FB-TEST');
assert.equal(calls.at(-1).name,'ototr_site_feedback_v1');
for(const change of [{type:'other'},{message:'short'},{email:'invalid'},{kvkkConsent:false},{requestId:'bad'}]){
 calls=[];response=await submit({...valid(),...change});assert.equal(response.status,400);assert(!calls.some(x=>x.name==='ototr_site_feedback_v1'));
}
limited=true;response=await submit(valid());assert.equal(response.status,429);limited=false;
dbError=true;response=await submit(valid());assert.equal(response.status,409);
console.log('Feedback API mock validation, rate limit and conflict tests passed.');

async function franchise(body){return handler(new Request('https://example.com/franchise',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}))}
const application={requestId:randomUUID(),fullName:'Test Kullanıcı',phone:'05551234567',email:'test@example.com',kvkkConsent:true,processingConsent:true,applicationType:'Yeni yatırım',hasLocation:'Yerim hazır',region:'Marmara',province:'Bursa',district:'Nilüfer',dailyTarget:'10'};
response=await franchise(application);assert.equal(response.status,201);
assert.equal(calls.at(-1).args.p_payload.dailyTarget,'10');
assert.equal(calls.at(-1).args.p_payload.region,'Marmara');
for(const change of [{region:'Ege'},{district:'Kadıköy'},{dailyTarget:'10001'}]){
 response=await franchise({...application,...change});assert.equal(response.status,400);
}
console.log('Franchise geography and daily target validation passed.');
