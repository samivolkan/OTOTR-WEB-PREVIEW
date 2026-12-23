-- Apply to the website's Supabase database after review.
-- Only authenticated users authorized for the branch may read or decide.
create or replace function public.ototr_booking_branches_v1()
returns jsonb language sql stable security definer set search_path = ''
as $$
 select coalesce(jsonb_agg(jsonb_build_object('id', b.id, 'city', b.city, 'district', b.district) order by b.city,b.district),'[]'::jsonb)
 from public.branches b
 where auth.uid() is not null and b.is_active and b.status='ACTIVE'
 and exists(select 1 from public.website_content w where w.kind='branch' and w.status='published' and w.branch_id=b.id)
 and app_private.current_user_can_manage_branch(b.id)
$$;

-- Unmapped requests can be routed after the website branch is explicitly linked.
create or replace function app_private.ototr_booking_matches_v1(p_meta jsonb,p_payload jsonb,p_branch uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
 select coalesce(p_meta->>'branch_id'=p_branch::text,false)
 or (
  p_meta->>'branch_id' is null
  and exists(select 1 from public.website_content w where w.kind='branch' and w.status='published'
    and w.branch_id=p_branch and w.slug=p_payload->>'branchSlug')
 )
$$;
revoke all on function app_private.ototr_booking_matches_v1(jsonb,jsonb,uuid) from public, anon, authenticated;

create or replace function public.ototr_booking_list_v1(p_branch uuid)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare result jsonb;
begin
 if auth.uid() is null or not app_private.current_user_can_manage_branch(p_branch)
 or not exists(select 1 from public.branches where id=p_branch and is_active and status='ACTIVE')
 then raise exception 'FORBIDDEN' using errcode='42501'; end if;
 select coalesce(jsonb_agg(to_jsonb(q) order by q.created_at desc),'[]'::jsonb) into result
 from (
  select r.id,r.created_at,r.status,r.full_name,r.phone,r.plate,r.brand_model,
   r.service,r.preferred_date,r.preferred_time,
   'WEB-CRM-'||upper(left(r.id::text,8)) as reference_no,
   r.request_meta->'branch_decision' as branch_decision
  from public.public_appointment_requests r
  where r.source='oto-tr.com/web'
  and app_private.ototr_booking_matches_v1(r.request_meta,r.payload,p_branch)
  order by r.created_at desc limit 100
 ) q;
 return result;
end $$;

create or replace function public.ototr_booking_decide_v1(p_branch uuid,p_request uuid,p_status text,p_date date,p_time text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare changed uuid; decision jsonb; hours text; bounds text[];
begin
 if auth.uid() is null or not app_private.current_user_can_manage_branch(p_branch)
 or not exists(select 1 from public.branches where id=p_branch and is_active and status='ACTIVE')
 then raise exception 'FORBIDDEN' using errcode='42501'; end if;
 if p_status is null or p_status not in ('confirmed','declined') then raise exception 'INVALID_STATUS'; end if;
 if p_status='confirmed' and (
  p_date is null or p_time is null or p_time !~ '^([01][0-9]|2[0-3]):(00|30)$'
  or (p_date+p_time::time) at time zone 'Europe/Istanbul' <= now()
 ) then raise exception 'INVALID_DATE_TIME'; end if;
 if p_status='confirmed' then
  select case extract(dow from p_date)::int
   when 0 then w.details->>'sunday' when 6 then w.details->>'saturday'
   else w.details->>'weekdays' end into hours
  from public.website_content w where w.kind='branch' and w.status='published' and w.branch_id=p_branch limit 1;
  bounds=regexp_match(coalesce(hours,''),'^([0-9]{2}:[0-9]{2})[[:space:]]*[-–][[:space:]]*([0-9]{2}:[0-9]{2})$');
  if bounds is null then raise exception 'BRANCH_CLOSED'; end if;
  if p_time::time < bounds[1]::time or p_time::time >= bounds[2]::time
  then raise exception 'OUTSIDE_BRANCH_HOURS'; end if;
 end if;
 decision=jsonb_build_object('status',p_status,'by',auth.uid(),'at',now(),
  'date',case when p_status='confirmed' then p_date end,
  'time',case when p_status='confirmed' then p_time end);
 update public.public_appointment_requests r
 set status=p_status, request_meta=coalesce(r.request_meta,'{}'::jsonb)||jsonb_build_object('branch_decision',decision)
 where r.id=p_request and r.status='new' and r.source='oto-tr.com/web'
 and app_private.ototr_booking_matches_v1(r.request_meta,r.payload,p_branch)
 returning r.id into changed;
 if changed is null then raise exception 'REQUEST_UNAVAILABLE'; end if;
 return jsonb_build_object('ok',true,'status',p_status);
end $$;
revoke all on function public.ototr_booking_branches_v1() from public, anon;
revoke all on function public.ototr_booking_list_v1(uuid) from public, anon;
revoke all on function public.ototr_booking_decide_v1(uuid,uuid,text,date,text) from public, anon;
grant execute on function public.ototr_booking_branches_v1() to authenticated;
grant execute on function public.ototr_booking_list_v1(uuid) to authenticated;
grant execute on function public.ototr_booking_decide_v1(uuid,uuid,text,date,text) to authenticated;
