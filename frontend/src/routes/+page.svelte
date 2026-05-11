<script lang="ts">
  import { onMount } from 'svelte';
  import { Dna, GitBranch, LineChart, Sparkles, Users, Zap, ChevronRight, Check, ArrowRight } from 'lucide-svelte';

  let scrolled = false;

  onMount(() => {
    window.addEventListener('scroll', () => {
      scrolled = window.scrollY > 50;
    });
  });

  const features = [
    {
      icon: Dna,
      title: 'Prompt DNA Fingerprinting',
      description: 'Generate unique semantic fingerprints for every prompt using transformer embeddings. Track evolutionary changes at the molecular level.'
    },
    {
      icon: GitBranch,
      title: 'Phylogenetic Tree Visualization',
      description: 'Interactive D3.js force-directed trees showing the complete evolutionary lineage of your prompts and agents.'
    },
    {
      icon: LineChart,
      title: 'Fitness Scoring Engine',
      description: 'Real-time fitness metrics based on accuracy, latency, token efficiency, and user ratings. Evolution by natural selection.'
    },
    {
      icon: Sparkles,
      title: 'Cross-Breeding Lab',
      description: 'Generate prompt hybrids using semantic recombination and mutation operators. Evolve better prompts automatically.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Enterprise-grade team management with lineage-level permission controls and real-time collaborative editing.'
    },
    {
      icon: Zap,
      title: 'Convergent Evolution Detection',
      description: 'AI-powered detection of independently evolved similar prompts. Identify evolutionary patterns across branches.'
    }
  ];

  const processSteps = [
    { step: 1, title: 'Import Prompts', description: 'Upload your existing prompts or connect directly to GitHub repositories' },
    { step: 2, title: 'DNA Fingerprinting', description: 'Our engine generates semantic embeddings and unique DNA fingerprints' },
    { step: 3, title: 'Build Lineage Tree', description: 'Automatic phylogenetic tree construction with evolutionary distance metrics' },
    { step: 4, title: 'Evolve & Optimize', description: 'Use cross-breeding and fitness tracking to evolve better prompts' }
  ];

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: ['3 lineages', '50 prompts per lineage', 'Basic DNA fingerprinting', 'Community support'],
      cta: 'Get Started',
      highlighted: false
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/month',
      features: ['Unlimited lineages', 'Unlimited prompts', 'Advanced DNA analysis', 'Cross-breeding lab', 'Priority support', 'API access'],
      cta: 'Start Free Trial',
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      features: ['Everything in Pro', 'SSO & SAML', 'Dedicated support', 'On-premise deployment', 'Custom integrations', 'SLA guarantee'],
      cta: 'Contact Sales',
      highlighted: false
    }
  ];

  const faqs = [
    { q: 'What is prompt phylogeny?', a: 'Prompt phylogeny applies biological evolutionary theory to AI prompt engineering. We track how prompts evolve, branch, and diverge over time, just like biologists track species evolution.' },
    { q: 'How does DNA fingerprinting work?', a: 'We use transformer embeddings (all-MiniLM-L6-v2) to convert prompts into semantic vectors, then apply locality-sensitive hashing to create unique "DNA" fingerprints that preserve semantic similarity.' },
    { q: 'Can I import my existing prompts?', a: 'Yes! You can import prompts from files, connect to GitHub repositories, or use our REST API to integrate with your existing workflows.' },
    { q: 'What is cross-breeding?', a: 'Cross-breeding uses genetic algorithm operators (crossover and mutation) to create hybrid prompts from parent prompts. This often produces novel, higher-performing variations.' }
  ];
</script>

<!-- Hero Section -->
<section class="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
  <div class="absolute inset-0 bg-gradient-to-b from-primary-900/20 via-transparent to-transparent" />
  <div class="absolute top-20 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
  <div class="absolute top-40 right-1/4 w-72 h-72 bg-secondary-500/10 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 1s" />
  
  <div class="relative max-w-7xl mx-auto text-center">
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 mb-8">
      <Sparkles class="w-4 h-4 text-primary-400" />
      <span class="text-sm text-slate-300">The world's first prompt evolutionary tracking system</span>
    </div>
    
    <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
      <span class="text-white">Track the </span>
      <span class="gradient-text">Evolution</span>
      <br />
      <span class="text-white">of Your AI Prompts</span>
    </h1>
    
    <p class="text-xl text-slate-400 max-w-3xl mx-auto mb-10 text-balance">
      MYND Prompt Phylogeny applies biological phylogenetics to AI development.
      Build evolutionary trees, track semantic DNA, and breed better prompts automatically.
    </p>
    
    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <button class="btn btn-primary text-lg px-8 py-3 flex items-center gap-2 group">
        Start Building Your Tree
        <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
      <button class="btn btn-outline text-lg px-8 py-3">
        Watch Demo
      </button>
    </div>
    
    <div class="mt-16 flex flex-wrap justify-center gap-8 text-slate-500 text-sm">
      <div class="flex items-center gap-2">
        <Check class="w-4 h-4 text-primary-500" />
        <span>No credit card required</span>
      </div>
      <div class="flex items-center gap-2">
        <Check class="w-4 h-4 text-primary-500" />
        <span>Open-source core</span>
      </div>
      <div class="flex items-center gap-2">
        <Check class="w-4 h-4 text-primary-500" />
        <span>Enterprise-ready</span>
      </div>
    </div>
  </div>
</section>

<!-- Features Section -->
<section class="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
  <div class="max-w-7xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">Revolutionary Features</h2>
      <p class="text-slate-400 max-w-2xl mx-auto">
        Built on cutting-edge research in computational linguistics and evolutionary biology
      </p>
    </div>
    
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each features as feature}
        <div class="card-hover p-6 group">
          <div class="w-12 h-12 rounded-lg bg-primary-900/30 flex items-center justify-center mb-4 group-hover:bg-primary-800/40 transition-colors">
            <svelte:component this={feature.icon} class="w-6 h-6 text-primary-400" />
          </div>
          <h3 class="text-lg font-semibold text-white mb-2">{feature.title}</h3>
          <p class="text-slate-400 text-sm">{feature.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Process Section -->
<section class="py-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-7xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">The Evolution Process</h2>
      <p class="text-slate-400 max-w-2xl mx-auto">
        Four simple steps to evolutionary insight for your prompts
      </p>
    </div>
    
    <div class="grid md:grid-cols-4 gap-8">
      {#each processSteps as step, i}
        <div class="relative">
          <div class="flex items-center justify-center w-12 h-12 rounded-full bg-primary-600 text-white font-bold text-lg mb-4">
            {step.step}
          </div>
          {#if i < processSteps.length - 1}
            <div class="absolute top-6 left-12 w-full h-0.5 bg-slate-700 hidden md:block" />
          {/if}
          <h3 class="text-lg font-semibold text-white mb-2">{step.title}</h3>
          <p class="text-slate-400 text-sm">{step.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Pricing Section -->
<section class="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
  <div class="max-w-7xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
      <p class="text-slate-400 max-w-2xl mx-auto">
        Start free, upgrade when you're ready. No hidden fees.
      </p>
    </div>
    
    <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {#each pricingPlans as plan}
        <div class="card p-8 {plan.highlighted ? 'border-primary-500/50 bg-primary-900/10 relative' : ''}">
          {#if plan.highlighted}
            <div class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
              Most Popular
            </div>
          {/if}
          
          <h3 class="text-xl font-semibold text-white mb-2">{plan.name}</h3>
          <div class="mb-6">
            <span class="text-4xl font-bold text-white">{plan.price}</span>
            <span class="text-slate-400">{plan.period}</span>
          </div>
          
          <ul class="space-y-3 mb-8">
            {#each plan.features as feature}
              <li class="flex items-start gap-3 text-sm text-slate-300">
                <Check class="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                {feature}
              </li>
            {/each}
          </ul>
          
          <button class="btn {plan.highlighted ? 'btn-primary' : 'btn-outline'} w-full">
            {plan.cta}
          </button>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- FAQ Section -->
<section class="py-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-3xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
    </div>
    
    <div class="space-y-4">
      {#each faqs as faq}
        <div class="card p-6">
          <h3 class="text-lg font-semibold text-white mb-2">{faq.q}</h3>
          <p class="text-slate-400 text-sm">{faq.a}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- CTA Section -->
<section class="py-24 px-4 sm:px-6 lg:px-8">
  <div class="max-w-4xl mx-auto text-center">
    <div class="card p-12 bg-gradient-to-br from-primary-900/30 to-secondary-900/30 border-primary-700/30">
      <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">
        Ready to Evolve Your Prompts?
      </h2>
      <p class="text-slate-300 mb-8 max-w-2xl mx-auto">
        Join the revolution in AI development. Start building your first phylogenetic tree today.
      </p>
      <button class="btn btn-primary text-lg px-8 py-3 flex items-center gap-2 mx-auto group">
        Get Started Free
        <ChevronRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  </div>
</section>
