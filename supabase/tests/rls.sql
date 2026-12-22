insert into auth.users values ('11111111-1111-1111-1111-111111111111'), ('22222222-2222-2222-2222-222222222222');
set role authenticated;
set test.uid = '11111111-1111-1111-1111-111111111111';
insert into cc_profiles(id, firm_name, intake_enabled, intake_slug) values (auth.uid(), 'A Firm', true, 'slug-a');
insert into cc_cases(id, title, client_name) values ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','t','c');
do $$ begin
  for i in 1..10 loop assert (cc_consume_credit('x')->>'ok')::boolean; end loop;
  assert not (cc_consume_credit('x')->>'ok')::boolean, 'trial limit';
  begin insert into cc_subscriptions(user_id, plan) values (auth.uid(),'firm'); raise exception 'self-upgrade allowed';
  exception when insufficient_privilege then null; end;
  begin delete from cc_usage_events; raise exception 'usage reset allowed';
  exception when insufficient_privilege then null; end;
end $$;
set test.uid = '22222222-2222-2222-2222-222222222222';
do $$ begin
  assert (select count(*) from cc_cases) = 0, 'isolation';
  begin insert into cc_tasks(case_id, title) values ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','x'); raise exception 'cross-user child';
  exception when foreign_key_violation then null; end;
end $$;
set role anon; set test.uid = '';
do $$ begin
  assert cc_intake_firm('slug-a') = 'A Firm';
  assert cc_submit_intake('slug-a','Jo','','','Other',null,'hi');
  assert not cc_submit_intake('nope','Jo','','','Other',null,'hi');
  begin perform * from cc_leads; raise exception 'anon read';
  exception when insufficient_privilege then null; end;
end $$;
select 'RLS tests passed' as result;
