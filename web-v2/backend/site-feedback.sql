create table if not exists web_private.site_feedback (
 id uuid primary key default gen_random_uuid(),
 request_id uuid not null unique,
 payload_hash text not null,
 type text not null check (type in ('suggestion','complaint')),
 message text not null check (char_length(message) between 10 and 1200),
 full_name text not null default '',
 email text not null default '',
 branch text not null default '',
 notice_version text not null,
 created_at timestamptz not null default now()
);
alter table web_private.site_feedback enable row level security;
revoke all on web_private.site_feedback from public, anon, authenticated;
grant select on web_private.site_feedback to service_role;

create or replace function public.ototr_site_feedback_v1(p_request_id uuid,p_hash text,p_payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare r web_private.site_feedback; t text; m text; e text; n text; b text;
begin
 t=coalesce(p_payload->>'type',''); m=trim(coalesce(p_payload->>'message',''));
 e=trim(coalesce(p_payload->>'email','')); n=trim(coalesce(p_payload->>'fullName','')); b=trim(coalesce(p_payload->>'branch',''));
 if p_request_id is null or p_hash is null or p_hash !~ '^[a-f0-9]{64}$'
 or t not in ('suggestion','complaint') or char_length(m) not between 10 and 1200
 or char_length(n)>120 or char_length(e)>160 or char_length(b)>80
 or (e<>'' and e !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$')
 or (p_payload->>'kvkkConsent')::boolean is distinct from true then raise exception 'INVALID_FEEDBACK'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_request_id::text,0));
 select * into r from web_private.site_feedback where request_id=p_request_id;
 if found then
  if r.payload_hash<>p_hash then raise exception 'IDEMPOTENCY_CONFLICT'; end if;
  return jsonb_build_object('ok',true,'referenceNo','WEB-FB-'||upper(r.id::text),'duplicate',true);
 end if;
 insert into web_private.site_feedback(request_id,payload_hash,type,message,full_name,email,branch,notice_version)
 values(p_request_id,p_hash,t,m,n,e,b,'WEB-FEEDBACK-1') returning * into r;
 return jsonb_build_object('ok',true,'referenceNo','WEB-FB-'||upper(r.id::text),'duplicate',false);
end $$;
revoke all on function public.ototr_site_feedback_v1(uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.ototr_site_feedback_v1(uuid,text,jsonb) to service_role;
