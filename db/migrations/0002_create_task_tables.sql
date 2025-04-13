-- Tasks table
CREATE TABLE public.tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    address TEXT,
    ulad TEXT,
    loan_number TEXT,
    assignee_id UUID REFERENCES public.users(id),
    status task_status DEFAULT 'pending',
    progress INTEGER DEFAULT 0,
    application_initiated_date DATE,
    forecasting_closing_date DATE,
    task_type TEXT,
    metadata JSONB DEFAULT '{}',
    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Providers table
CREATE TABLE public.providers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    task_id UUID REFERENCES public.tasks(id) ON DELETE CASCADE,
    type provider_type NOT NULL,
    role TEXT,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    country_code TEXT,
    extension TEXT,
    company TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Notary details table
CREATE TABLE public.notary_details (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    provider_id UUID REFERENCES public.providers(id) ON DELETE CASCADE,
    title TEXT,
    jurisdiction TEXT,
    license_number TEXT,
    expiration_date DATE,
    seal TEXT,
    set_as_witness BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now()
); 