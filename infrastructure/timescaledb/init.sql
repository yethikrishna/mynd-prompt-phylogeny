-- MYND Prompt Phylogeny - TimescaleDB Initialization Script

-- Create evolution metrics hypertable
CREATE TABLE evolution_metrics (
  time TIMESTAMPTZ NOT NULL,
  lineage_id UUID NOT NULL,
  organization_id UUID NOT NULL,
  total_prompts INTEGER NOT NULL DEFAULT 0,
  active_branches INTEGER NOT NULL DEFAULT 0,
  average_fitness NUMERIC NOT NULL DEFAULT 0,
  diversity_score NUMERIC NOT NULL DEFAULT 0,
  convergence_rate NUMERIC NOT NULL DEFAULT 0,
  branch_growth_rate NUMERIC NOT NULL DEFAULT 0,
  new_nodes INTEGER NOT NULL DEFAULT 0,
  mutation_events INTEGER NOT NULL DEFAULT 0,
  recombination_events INTEGER NOT NULL DEFAULT 0
);

-- Convert to hypertable
SELECT create_hypertable('evolution_metrics', 'time');

-- Create fitness metrics hypertable
CREATE TABLE fitness_metrics (
  time TIMESTAMPTZ NOT NULL,
  prompt_id UUID NOT NULL,
  lineage_id UUID NOT NULL,
  organization_id UUID NOT NULL,
  overall NUMERIC NOT NULL,
  accuracy NUMERIC,
  latency NUMERIC,
  token_efficiency NUMERIC,
  user_rating NUMERIC,
  task_completions INTEGER NOT NULL DEFAULT 0
);

-- Convert to hypertable
SELECT create_hypertable('fitness_metrics', 'time');

-- Create embedding similarity metrics hypertable
CREATE TABLE similarity_metrics (
  time TIMESTAMPTZ NOT NULL,
  prompt_a_id UUID NOT NULL,
  prompt_b_id UUID NOT NULL,
  lineage_id UUID NOT NULL,
  cosine_similarity NUMERIC NOT NULL,
  euclidean_distance NUMERIC NOT NULL,
  semantic_change_score NUMERIC NOT NULL
);

-- Convert to hypertable
SELECT create_hypertable('similarity_metrics', 'time');

-- Create API usage metrics hypertable
CREATE TABLE api_usage (
  time TIMESTAMPTZ NOT NULL,
  organization_id UUID NOT NULL,
  user_id UUID,
  api_key_id UUID,
  endpoint VARCHAR(255) NOT NULL,
  method VARCHAR(10) NOT NULL,
  status_code INTEGER NOT NULL,
  response_time NUMERIC NOT NULL,
  tokens_used INTEGER DEFAULT 0
);

-- Convert to hypertable
SELECT create_hypertable('api_usage', 'time');

-- Indexes
CREATE INDEX idx_evolution_metrics_lineage ON evolution_metrics(lineage_id, time DESC);
CREATE INDEX idx_evolution_metrics_organization ON evolution_metrics(organization_id, time DESC);
CREATE INDEX idx_fitness_metrics_prompt ON fitness_metrics(prompt_id, time DESC);
CREATE INDEX idx_api_usage_organization ON api_usage(organization_id, time DESC);

-- Continuous aggregates for daily rollups
CREATE MATERIALIZED VIEW daily_evolution_metrics
WITH (timescaledb.continuous) AS
SELECT
  time_bucket('1 day', time) as bucket,
  lineage_id,
  organization_id,
  avg(total_prompts) as avg_total_prompts,
  avg(active_branches) as avg_active_branches,
  avg(average_fitness) as avg_fitness,
  avg(diversity_score) as avg_diversity,
  sum(new_nodes) as total_new_nodes,
  sum(mutation_events) as total_mutations
FROM evolution_metrics
GROUP BY bucket, lineage_id, organization_id;
