<script>
  import NavBar from '@/lib/components/NavBar.svelte';
  import Page from '@/lib/components/Page.svelte';

  export let data;
  const { user } = data;
</script>

{#if user}
  <main class="layout">
    <nav class="nav">
      <NavBar />
    </nav>
    <section class="body">
      <Page>
        <slot />
      </Page>
    </section>
  </main>
{:else}
  <slot />
{/if}

<style>
.layout {
  display: grid;
  grid-template-rows: max-content 1fr;
  grid-template-columns: 1fr;
  overflow: hidden;
}

.nav {
  height: 60px;
  width: 100vw;
  grid-column: 1;
  grid-row: 1 / 2;
}

.body {
  grid-column: 1;
  grid-row: 2 / 3;
  min-height: 0;
  height: calc(100vh - 60px);
  height: calc(100dvh - 60px);
  overflow-y: auto;
}
</style>
