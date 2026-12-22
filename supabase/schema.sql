-- Skema Database Supabase (PostgreSQL) untuk Portal SPMB
-- Yayasan Al-Khoiriyah Bani Yusuf Al-Masum

create table if not exists public.spmb_registrations (
  id uuid primary key default gen_random_uuid(),
  kode_pendaftaran text unique not null,
  tahun_ajaran text not null,
  jenjang text not null check (jenjang in ('tk', 'mi', 'ponpes')),
  jalur text not null check (jalur in ('reguler', 'prestasi', 'afirmasi')),
  nama_anak text not null,
  tempat_lahir text not null,
  tanggal_lahir date not null,
  nama_ayah text not null,
  nama_ibu text not null,
  nomor_hp text not null,
  email text,
  dokumen jsonb not null default '[]'::jsonb,
  status text not null default 'pending' check (status in ('pending', 'verified', 'rejected', 'accepted')),
  catatan_admin text,
  jadwal_observasi text,
  biaya_pendaftaran integer not null default 0,
  status_pembayaran text not null default 'belum_bayar' check (status_pembayaran in ('belum_bayar', 'menunggu_konfirmasi', 'lunas')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_spmb_kode on public.spmb_registrations (kode_pendaftaran);
create index if not exists idx_spmb_jenjang on public.spmb_registrations (jenjang);
create index if not exists idx_spmb_status on public.spmb_registrations (status);

alter table public.spmb_registrations enable row level security;

-- Akses publik hanya melalui Next.js API Route (Service Role Key) agar data pribadi wali murid tetap aman.
create policy "Deny anonymous direct access"
  on public.spmb_registrations
  for all
  to anon
  using (false)
  with check (false);
