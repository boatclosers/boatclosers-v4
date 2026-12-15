-- Security: close direct database writes from customer accounts.
--
-- Every save in BoatClosers goes through the app's own server (api/deals and
-- friends), which checks who the caller is, what they're allowed to change,
-- and whether the deal is paid. The server uses the service role, which these
-- policies don't affect.
--
-- But the database also had old "deal parties can insert/update" policies.
-- A signed-in customer using developer tools could skip the server and:
--   - create a brand-new deal already marked paid / locked (the paid guard
--     trigger only covered updates, not inserts),
--   - rewrite the other party's offer, including Purchase Agreement
--     signature fields, or mark the other side's document signed,
--   - delete a deal outright.
-- Nothing in the app uses these policies, so removing them changes nothing for
-- customers. Read policies stay as they are.

drop policy if exists "Initiator can insert deal"          on public.deals;
drop policy if exists "Deal parties can update deal"       on public.deals;
drop policy if exists "Initiator can delete deal"          on public.deals;

drop policy if exists "Deal parties can insert offers"     on public.offers;
drop policy if exists "Deal parties can update offers"     on public.offers;

drop policy if exists "Deal parties can insert documents"  on public.documents;
drop policy if exists "Deal parties can update documents"  on public.documents;

drop policy if exists "Deal parties can insert messages"   on public.messages;

-- Belt and braces: even if a write policy is ever added back by mistake, a new
-- deal created by a customer session can never start out paid or locked.
create or replace function public.deals_guard_new_rows()
returns trigger
language plpgsql
set search_path to ''
as $$
begin
  if current_user not in ('authenticated', 'anon') then
    return new;
  end if;
  new.paid              := false;
  new.paid_at           := null;
  new.stripe_session_id := null;
  new.status            := 'active';
  new.finalized_at      := null;
  return new;
end;
$$;

drop trigger if exists deals_guard_new_rows on public.deals;
create trigger deals_guard_new_rows
  before insert on public.deals
  for each row execute function public.deals_guard_new_rows();
