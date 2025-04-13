-- Documents table
CREATE TABLE public.documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    task_id UUID REFERENCES public.tasks(id) ON DELETE CASCADE,
    category_id UUID REFERENCES public.document_categories(id),
    name TEXT NOT NULL,
    description TEXT,
    status document_status DEFAULT 'pending',
    filename TEXT,
    filesize BIGINT,
    file_url TEXT,
    upload_date TIMESTAMPTZ,
    uploaded_by UUID REFERENCES public.users(id),
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Document categories
CREATE TABLE public.document_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT,
    is_required BOOLEAN DEFAULT false,
    order_index INTEGER,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Document requirements per task type
CREATE TABLE public.document_requirements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    task_type TEXT NOT NULL,
    category_id UUID REFERENCES public.document_categories(id),
    is_required BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
); 