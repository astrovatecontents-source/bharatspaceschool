CREATE TABLE public.registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  qualification TEXT NOT NULL,
  institution TEXT NOT NULL,
  stream TEXT NOT NULL,
  graduation_year INTEGER NOT NULL,
  track TEXT NOT NULL,
  batch TEXT NOT NULL,
  motivation TEXT NOT NULL,
  heard_from TEXT NOT NULL,
  consent BOOLEAN NOT NULL,
  class_10_marksheet_path TEXT NOT NULL,
  class_12_marksheet_path TEXT NOT NULL,
  base_amount INTEGER NOT NULL DEFAULT 1500,
  gst_amount INTEGER NOT NULL DEFAULT 270,
  total_amount INTEGER NOT NULL DEFAULT 1770,
  payment_status TEXT NOT NULL DEFAULT 'awaiting_payment',
  utr TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT registrations_amounts_check CHECK (base_amount = 1500 AND gst_amount = 270 AND total_amount = 1770),
  CONSTRAINT registrations_utr_check CHECK (utr IS NULL OR utr ~ '^[0-9]{12}$'),
  CONSTRAINT registrations_payment_status_check CHECK (payment_status IN ('awaiting_payment', 'pending_verification', 'verified'))
);
GRANT ALL ON public.registrations TO service_role;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
CREATE INDEX registrations_created_at_idx ON public.registrations (created_at DESC);
CREATE INDEX registrations_email_idx ON public.registrations (email);