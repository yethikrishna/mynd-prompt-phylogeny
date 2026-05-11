const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isDevelopment: process.env.NODE_ENV !== 'production',
  isProduction: process.env.NODE_ENV === 'production',
  
  port: parseInt(process.env.PORT || '8080', 10),
  
  databaseUrl: process.env.DATABASE_URL || 'postgresql://mynd:mynd_password@localhost:5432/mynd',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  chromaUrl: process.env.CHROMA_URL || 'http://localhost:8000',
  timescaleUrl: process.env.TIMESCALEDB_URL || 'postgresql://mynd:mynd_password@localhost:5433/mynd_metrics',
  
  jwtSecret: process.env.JWT_SECRET || 'mynd-super-secret-jwt-key-change-in-production',
  jwtExpiresIn: '7d',
  
  corsOrigins: process.env.CORS_ORIGINS 
    ? process.env.CORS_ORIGINS.split(',') 
    : ['http://localhost:3000', 'http://localhost:5173'],
  
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder',
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || 'whsec_placeholder',
    prices: {
      pro: process.env.STRIPE_PRICE_PRO || 'price_pro_placeholder',
      enterprise: process.env.STRIPE_PRICE_ENTERPRISE || 'price_enterprise_placeholder'
    }
  },
  
  oauth: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
      callbackUrl: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:8080/api/auth/google/callback'
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID || '',
      clientSecret: process.env.GITHUB_CLIENT_SECRET || '',
      callbackUrl: process.env.GITHUB_CALLBACK_URL || 'http://localhost:8080/api/auth/github/callback'
    }
  },
  
  embedding: {
    model: 'all-MiniLM-L6-v2',
    dimension: 384,
    batchSize: 32
  },
  
  phylogeny: {
    clusteringThreshold: 0.85,
    minBranchLength: 0.01,
    outlierThreshold: 0.95,
    convergenceThreshold: 0.92
  }
};

export default config;
