<script lang="ts">
  import '../styles/app.css';
  import Navbar from '$lib/components/Navbar.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import { page } from '$app/stores';

  const isAuthPage = $page.url.pathname.startsWith('/login') || 
                     $page.url.pathname.startsWith('/register');
  const isLandingPage = $page.url.pathname === '/';
</script>

<div class="min-h-screen flex flex-col bg-slate-950">
  {#if !isAuthPage}
    <Navbar />
  {/if}
  
  <main class="flex-1">
    <slot />
  </main>
  
  {#if !isAuthPage && !isLandingPage}
    <Footer />
  {/if}
</div>
