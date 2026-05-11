-- MYND Prompt Phylogeny - PostgreSQL Initialization Script

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Organizations table
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  plan VARCHAR(20) NOT NULL DEFAULT 'free',
  stripe_customer_id VARCHAR(255),
  stripe_subscription_id VARCHAR(255),
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  password_hash VARCHAR(255),
  avatar_url VARCHAR(500),
  google_id VARCHAR(255) UNIQUE,
  github_id VARCHAR(255) UNIQUE,
  organization_id UUID REFERENCES organizations(id),
  role VARCHAR(20) NOT NULL DEFAULT 'member',
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- API Keys table
CREATE TABLE api_keys (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  key_hash VARCHAR(255) NOT NULL,
  prefix VARCHAR(20) NOT NULL,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  permissions TEXT[] DEFAULT '{}'::text[],
  last_used_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Lineages table
CREATE TABLE lineages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  root_prompt_id UUID,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Prompts table
CREATE TABLE prompts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  description TEXT,
  lineage_id UUID NOT NULL REFERENCES lineages(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES prompts(id),
  version INTEGER NOT NULL DEFAULT 1,
  fingerprint VARCHAR(64) NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_by UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Phylogenetic Nodes table
CREATE TABLE phylogenetic_nodes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  prompt_id UUID NOT NULL REFERENCES prompts(id) ON DELETE CASCADE,
  lineage_id UUID NOT NULL REFERENCES lineages(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES phylogenetic_nodes(id),
  depth INTEGER NOT NULL DEFAULT 0,
  branch_length NUMERIC NOT NULL DEFAULT 0,
  evolutionary_distance NUMERIC NOT NULL DEFAULT 0,
  fingerprint VARCHAR(64) NOT NULL,
  fitness_score JSONB NOT NULL DEFAULT '{}'::jsonb,
  node_metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Fossil Records (Prompt Versions) table
CREATE TABLE fossil_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  prompt_id UUID NOT NULL REFERENCES prompts(id) ON DELETE CASCADE,
  version INTEGER NOT NULL,
  content TEXT NOT NULL,
  fingerprint VARCHAR(64) NOT NULL,
  change_description TEXT,
  restored_from UUID REFERENCES fossil_records(id),
  created_by UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Prompt Hybrids table
CREATE TABLE prompt_hybrids (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  parent_a_id UUID NOT NULL REFERENCES prompts(id),
  parent_b_id UUID NOT NULL REFERENCES prompts(id),
  content TEXT NOT NULL,
  recombination_points INTEGER[] NOT NULL DEFAULT '{}'::integer[],
  mutation_rate NUMERIC NOT NULL DEFAULT 0,
  predicted_fitness NUMERIC,
  generation_method VARCHAR(50) NOT NULL,
  created_by UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Convergent Evolution Events table
CREATE TABLE convergent_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lineage_id UUID NOT NULL REFERENCES lineages(id) ON DELETE CASCADE,
  node_ids UUID[] NOT NULL DEFAULT '{}'::uuid[],
  similarity_score NUMERIC NOT NULL,
  cluster_id VARCHAR(100) NOT NULL,
  description TEXT,
  detected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Webhook Endpoints table
CREATE TABLE webhook_endpoints (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  url VARCHAR(500) NOT NULL,
  secret VARCHAR(255) NOT NULL,
  events TEXT[] NOT NULL DEFAULT '{}'::text[],
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Webhook Events table
CREATE TABLE webhook_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  endpoint_id UUID NOT NULL REFERENCES webhook_endpoints(id) ON DELETE CASCADE,
  event_type VARCHAR(100) NOT NULL,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  delivered BOOLEAN NOT NULL DEFAULT false,
  attempts INTEGER NOT NULL DEFAULT 0,
  next_attempt TIMESTAMP WITH TIME ZONE,
  last_error TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Team Members junction table
CREATE TABLE team_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(20) NOT NULL DEFAULT 'member',
  invited_by UUID REFERENCES users(id),
  invited_at TIMESTAMP WITH TIME ZONE,
  joined_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(organization_id, user_id)
);

-- Lineage Permissions table
CREATE TABLE lineage_permissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lineage_id UUID NOT NULL REFERENCES lineages(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  permissions TEXT[] NOT NULL DEFAULT '{"read"}'::text[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(lineage_id, user_id)
);

-- Indexes for performance
CREATE INDEX idx_prompts_lineage_id ON prompts(lineage_id);
CREATE INDEX idx_prompts_parent_id ON prompts(parent_id);
CREATE INDEX idx_prompts_fingerprint ON prompts(fingerprint);
CREATE INDEX idx_phylogenetic_nodes_lineage_id ON phylogenetic_nodes(lineage_id);
CREATE INDEX idx_phylogenetic_nodes_prompt_id ON phylogenetic_nodes(prompt_id);
CREATE INDEX idx_fossil_records_prompt_id ON fossil_records(prompt_id);
CREATE INDEX idx_convergent_events_lineage_id ON convergent_events(lineage_id);
CREATE INDEX idx_users_organization_id ON users(organization_id);
CREATE INDEX idx_lineages_organization_id ON lineages(organization_id);

-- Updated at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers for updated_at
CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON organizations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_lineages_updated_at BEFORE UPDATE ON lineages FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_prompts_updated_at BEFORE UPDATE ON prompts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_phylogenetic_nodes_updated_at BEFORE UPDATE ON phylogenetic_nodes FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
