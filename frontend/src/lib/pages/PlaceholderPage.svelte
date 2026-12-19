<script lang="ts">
  let {
    title,
    features = []
  }: { title: string; features?: string[] } = $props();
</script>

<section>
  <div class="page-header">
    <h2>{title}</h2>
  </div>

  <div class="card placeholder">
    <span class="tag">Not implemented yet</span>
    <h3>This page is a stub</h3>
    <p class="muted">
      Use the <strong>Products</strong> page as the reference implementation.
      It shows loading data from a service, searching, list/grid views, detail,
      create, edit and delete flows with plain CSS.
    </p>

    {#if features.length}
      <h4>Required behaviour</h4>
      <ul>
        {#each features as feature}
          <li>{feature}</li>
        {/each}
      </ul>
    {/if}
  </div>
</section>

<style>
  .placeholder {
    padding: 1.5rem;
  }

  .tag {
    display: inline-block;
    background: #fef3c7;
    color: #92400e;
    font-size: 0.75rem;
    font-weight: 700;
    padding: 0.2rem 0.5rem;
    border-radius: 999px;
    margin-bottom: 0.75rem;
  }

  h3 {
    margin-bottom: 0.5rem;
  }

  h4 {
    margin: 1.25rem 0 0.5rem;
    font-size: 0.9rem;
  }

  ul {
    margin: 0;
    padding-left: 1.25rem;
    color: #374151;
  }

  li {
    margin-bottom: 0.3rem;
  }
</style>
