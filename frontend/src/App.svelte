<script lang="ts">
  import Nav from './lib/components/Nav.svelte';
  import ProductsPage from './lib/pages/ProductsPage.svelte';
  import PlaceholderPage from './lib/pages/PlaceholderPage.svelte';

  interface Route {
    id: string;
    label: string;
    features: string[];
  }

  const routes: Route[] = [
    { id: 'products', label: 'Products', features: [] },
    {
      id: 'stock',
      label: 'Stock',
      features: [
        'View stock levels for a product by clicking on a product',
        'View products filtered by stock levels',
        'Set a minimum stock level for a product by clicking on an edit button'
      ]
    },
    {
      id: 'orders',
      label: 'Orders / Billing',
      features: [
        'Create a new order and add items by searching for products',
        'Search by id in the id column or by name in the name column',
        'Remove items from an order with a remove button',
        'Fulfill an order to receive money and update stock levels'
      ]
    },
    {
      id: 'reordering',
      label: 'Reordering',
      features: [
        'Create a reorder request by searching and adding products',
        'Update status (pay money, receive stock) with an edit button'
      ]
    },
    {
      id: 'analytics',
      label: 'Analytics',
      features: [
        'View a sales report for a chosen start and end date',
        'View an inventory report of current stock levels'
      ]
    }
  ];

  function readHash(): string {
    const id = window.location.hash.replace(/^#\/?/, '');
    return routes.some((route) => route.id === id) ? id : 'products';
  }

  let current = $state(readHash());

  $effect(() => {
    const onHashChange = () => (current = readHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  });

  let activeRoute = $derived(routes.find((route) => route.id === current) ?? routes[0]);
</script>

<div class="app">
  <header class="topbar">
    <h1>Inventory Manager</h1>
    <p>Manage products, stock, orders, reordering and analytics.</p>
  </header>

  <Nav {routes} {current} />

  <main class="page">
    {#if current === 'products'}
      <ProductsPage />
    {:else}
      <PlaceholderPage title={activeRoute.label} features={activeRoute.features} />
    {/if}
  </main>
</div>
