import assert from 'node:assert/strict';
import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {randomUUID} from 'node:crypto';
const source=fs.readFileSync(new URL('./backend/site-intake.ts',import.meta.url),'utf8').replace(/^import .*;\r?\n/,'');
let handler,calls=[],limited=false,dbError=false;
const deno={env:{get:()=> 'test'},serve:fn=>{handler=fn}};
const createClient=()=>({rpc:async(name,args)=>{
 calls.push({name,args});
 if(name==='website_rate_limit')return {data:!limited};
 if(name==='ototr_site_feedback_v1')return dbError?{error:{message:'IDEMPOTENCY_CONFLICT'}}:{data:{ok:true,referenceNo:'WEB-FB-TEST'}};
 throw Error('Unexpected RPC '+name);
}});
new Function('Deno','createClient',stripTypeScriptTypes(source))(deno,createClient);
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
