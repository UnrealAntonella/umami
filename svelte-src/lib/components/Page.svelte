<script>
  export let className = '';
  export let error = null;
  export let isLoading = false;
</script>

{#if error}
  <div>Error!</div>
{:else if isLoading}
  <div>Loading...</div>
{:else}
  <div class="page {className}">
    <slot />
  </div>
{/if}

<style>
  .page {
    /* I will copy the styles from Page.module.css later */
  }
</style>
