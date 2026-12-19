<script lang="ts">
  interface Route {
    id: string;
    label: string;
  }

  let { routes, current }: { routes: Route[]; current: string } = $props();
</script>

<nav class="nav" aria-label="Main navigation">
  {#each routes as route (route.id)}
    <a href={`#${route.id}`} class:active={current === route.id}>{route.label}</a>
  {/each}
</nav>
