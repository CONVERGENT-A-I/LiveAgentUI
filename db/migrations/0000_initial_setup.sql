-- Enable necessary extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- Create custom types
CREATE TYPE user_role AS ENUM ('admin', 'agent', 'manager', 'user');
CREATE TYPE task_status AS ENUM ('pending', 'in_progress', 'completed', 'cancelled');
CREATE TYPE provider_type AS ENUM ('borrower', 'lender', 'settlement', 'notary', 'other');
CREATE TYPE document_status AS ENUM ('pending', 'completed', 'missing');
CREATE TYPE call_type AS ENUM ('incoming', 'outgoing', 'missed'); 