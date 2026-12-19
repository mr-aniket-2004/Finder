-- Finder v2 Initial Schema & Row Level Security (RLS)
-- Core tables: profiles, fact_items, jobs, matches, resume_versions, applications

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
    user_id uuid primary key references auth.users(id) on delete cascade,
    full_name text not null default '',
    target_roles text[] not null default array['Python Backend Developer'],
    target_locations text[] not null default array['India', 'Remote'],
    years_of_experience numeric(4,1) not null default 0.0,
    profile_version integer not null default 1,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists public.fact_items (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    category text not null check (category in ('personal', 'education', 'skill', 'project', 'experience', 'certification', 'metric')),
    title text not null,
    content text not null,
    evidence text not null default '',
    verified boolean not null default true,
    created_at timestamptz not null default now()
);

create table if not exists public.jobs (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    title text not null,
    company text not null,
    location text not null default '',
    work_mode text not null default 'unspecified',
    experience_level text not null default 'fresher',
    required_skills text[] not null default '{}',
    preferred_skills text[] not null default '{}',
    full_description text not null,
    source_url text,
    source_name text not null default 'manual_paste',
    posted_date timestamptz,
    content_hash text not null,
    created_at timestamptz not null default now(),
    unique (user_id, content_hash)
);

create table if not exists public.matches (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    job_id uuid not null references public.jobs(id) on delete cascade,
    score numeric(5,2) not null check (score >= 0 and score <= 100),
    breakdown jsonb not null default '{}'::jsonb,
    reasoning jsonb not null default '{}'::jsonb,
    model_version text not null default 'rule-v1',
    created_at timestamptz not null default now()
);

create table if not exists public.resume_versions (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    job_id uuid references public.jobs(id) on delete set null,
    structured_content jsonb not null,
    diff_against_master jsonb not null default '{}'::jsonb,
    pdf_storage_path text,
    approval_status text not null default 'draft' check (approval_status in ('draft', 'approved', 'compiled')),
    created_at timestamptz not null default now()
);

create table if not exists public.applications (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    job_id uuid not null references public.jobs(id) on delete cascade,
    resume_version_id uuid references public.resume_versions(id) on delete set null,
    status text not null default 'saved' check (
        status in ('saved', 'resume_generated', 'applied', 'screening', 'interview_rounds', 'offer', 'rejected', 'withdrawn')
    ),
    applied_at timestamptz,
    follow_up_date date,
    notes text not null default '',
    updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.fact_items enable row level security;
alter table public.jobs enable row level security;
alter table public.matches enable row level security;
alter table public.resume_versions enable row level security;
alter table public.applications enable row level security;

create policy "profiles_owner" on public.profiles
    for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "fact_items_owner" on public.fact_items
    for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "jobs_owner" on public.jobs
    for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "matches_owner" on public.matches
    for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "resume_versions_owner" on public.resume_versions
    for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "applications_owner" on public.applications
    for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
