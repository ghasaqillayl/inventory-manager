<script lang="ts">
  import type { Product, ProductInput } from '../types';
  import {
    listProducts,
    createProduct,
    updateProduct,
    deleteProduct
  } from '../api/products';

  // ---- State -------------------------------------------------------------
  let products = $state<Product[]>([]);
  let loading = $state(true);
  let error = $state('');
  let query = $state('');
  let view = $state<'grid' | 'list'>('grid');

  let selected = $state<Product | null>(null);
  let pendingDelete = $state<Product | null>(null);

  let formOpen = $state(false);
  let editingId = $state<string | null>(null);
  let form = $state<ProductInput>(emptyForm());
  let saving = $state(false);

  function emptyForm(): ProductInput {
    return {
      name: '',
      sku: '',
      category: '',
      description: '',
      price: 0,
      stock: 0,
      minStock: 0
    };
  }

  // ---- Derived -----------------------------------------------------------
  let filtered = $derived(
    products.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()))
  );

  // ---- Helpers -----------------------------------------------------------
  const money = (value: number) => `$${value.toFixed(2)}`;

  function stockClass(p: Product): string {
    if (p.stock === 0) return 'badge badge-out';
    if (p.stock <= p.minStock) return 'badge badge-low';
    return 'badge badge-ok';
  }

  // ---- Actions -----------------------------------------------------------
  async function load() {
    loading = true;
    error = '';
    try {
      products = await listProducts();
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    } finally {
      loading = false;
    }
  }

  function openDetails(p: Product) {
    selected = p;
  }

  function openCreate() {
    editingId = null;
    form = emptyForm();
    formOpen = true;
  }

  function openEdit(p: Product) {
    selected = null;
    editingId = p.id;
    form = {
      name: p.name,
      sku: p.sku,
      category: p.category,
      description: p.description,
      price: p.price,
      stock: p.stock,
      minStock: p.minStock
    };
    formOpen = true;
  }

  async function saveProduct() {
    if (!form.name.trim() || !form.sku.trim()) {
      error = 'Name and SKU are required.';
      return;
    }
    saving = true;
    error = '';
    try {
      if (editingId) {
        await updateProduct(editingId, form);
      } else {
        await createProduct(form);
      }
      formOpen = false;
      await load();
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    } finally {
      saving = false;
    }
  }

  async function removeProduct() {
    if (!pendingDelete) return;
    const id = pendingDelete.id;
    saving = true;
    try {
      await deleteProduct(id);
      if (selected?.id === id) selected = null;
      pendingDelete = null;
      await load();
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    } finally {
      saving = false;
    }
  }

  // Initial load.
  load();
</script>

<section>
  <div class="page-header">
    <h2>Products</h2>
    <div class="toolbar">
      <input
        class="search"
        type="search"
        placeholder="Search by name…"
        aria-label="Search products by name"
        bind:value={query}
      />
      <div class="view-toggle" role="group" aria-label="View mode">
        <button
          class:active={view === 'grid'}
          onclick={() => (view = 'grid')}
          aria-pressed={view === 'grid'}>Grid</button
        >
        <button
          class:active={view === 'list'}
          onclick={() => (view = 'list')}
          aria-pressed={view === 'list'}>List</button
        >
      </div>
      <button class="btn btn-primary" onclick={openCreate}>New product</button>
    </div>
  </div>

  {#if error}
    <p class="error" role="alert">{error}</p>
  {/if}

  {#if loading}
    <p class="muted">Loading products…</p>
  {:else if filtered.length === 0}
    <div class="card empty">
      <p class="muted">No products found.</p>
    </div>
  {:else if view === 'grid'}
    <div class="grid">
      {#each filtered as product (product.id)}
        <button class="card tile" onclick={() => openDetails(product)}>
          <span class="tile-head">
            <strong>{product.name}</strong>
            <span class={stockClass(product)}>
              {product.stock === 0 ? 'Out of stock' : `${product.stock} in stock`}
            </span>
          </span>
          <span class="muted small">{product.sku} · {product.category}</span>
          <span class="tile-foot">
            <strong>{money(product.price)}</strong>
            <span class="muted small">Min {product.minStock}</span>
          </span>
        </button>
      {/each}
    </div>
  {:else}
    <div class="card table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {#each filtered as product (product.id)}
            <tr>
              <td>
                <button class="link" onclick={() => openDetails(product)}>{product.name}</button>
              </td>
              <td class="muted">{product.sku}</td>
              <td class="muted">{product.category}</td>
              <td>{money(product.price)}</td>
              <td><span class={stockClass(product)}>{product.stock}</span></td>
              <td class="row-actions">
                <button class="btn btn-ghost btn-sm" onclick={() => openEdit(product)}>Edit</button>
                <button class="btn btn-danger btn-sm" onclick={() => (pendingDelete = product)}>
                  Delete
                </button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
</section>

<!-- Product details -->
{#if selected}
  <div class="modal-wrap">
    <button class="modal-backdrop" aria-label="Close details" onclick={() => (selected = null)}></button>
    <div class="modal" role="dialog" aria-modal="true" aria-label="Product details" tabindex="-1">
      <h3>{selected.name}</h3>
      <dl class="details">
        <dt>SKU</dt><dd>{selected.sku}</dd>
        <dt>Category</dt><dd>{selected.category}</dd>
        <dt>Price</dt><dd>{money(selected.price)}</dd>
        <dt>Stock</dt><dd>{selected.stock} (min {selected.minStock})</dd>
        <dt>Description</dt><dd>{selected.description || '—'}</dd>
      </dl>
      <div class="modal-actions">
        <button class="btn btn-ghost" onclick={() => (selected = null)}>Close</button>
        <button class="btn btn-primary" onclick={() => openEdit(selected!)}>Edit</button>
      </div>
    </div>
  </div>
{/if}

<!-- Create / edit form -->
{#if formOpen}
  <div class="modal-wrap">
    <button class="modal-backdrop" aria-label="Close form" onclick={() => (formOpen = false)}></button>
    <div class="modal" role="dialog" aria-modal="true" aria-label={editingId ? 'Edit product' : 'New product'} tabindex="-1">
      <h3>{editingId ? 'Edit product' : 'New product'}</h3>
      <form onsubmit={(e) => { e.preventDefault(); saveProduct(); }}>
        <div class="field">
          <label for="name">Name</label>
          <input id="name" bind:value={form.name} required />
        </div>
        <div class="field">
          <label for="sku">SKU</label>
          <input id="sku" bind:value={form.sku} required />
        </div>
        <div class="field">
          <label for="category">Category</label>
          <input id="category" bind:value={form.category} />
        </div>
        <div class="field">
          <label for="price">Price</label>
          <input id="price" type="number" min="0" step="0.01" bind:value={form.price} />
        </div>
        <div class="field-row">
          <div class="field">
            <label for="stock">Stock</label>
            <input id="stock" type="number" min="0" bind:value={form.stock} />
          </div>
          <div class="field">
            <label for="minStock">Minimum stock</label>
            <input id="minStock" type="number" min="0" bind:value={form.minStock} />
          </div>
        </div>
        <div class="field">
          <label for="description">Description</label>
          <textarea id="description" rows="3" bind:value={form.description}></textarea>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" onclick={() => (formOpen = false)}>Cancel</button>
          <button type="submit" class="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  </div>
{/if}

<!-- Delete confirmation -->
{#if pendingDelete}
  <div class="modal-wrap">
    <button class="modal-backdrop" aria-label="Cancel delete" onclick={() => (pendingDelete = null)}></button>
    <div class="modal" role="dialog" aria-modal="true" aria-label="Delete product" tabindex="-1">
      <h3>Delete product?</h3>
      <p class="muted">“{pendingDelete.name}” will be removed from the catalogue.</p>
      <div class="modal-actions">
        <button class="btn btn-ghost" onclick={() => (pendingDelete = null)}>Cancel</button>
        <button class="btn btn-danger" disabled={saving} onclick={removeProduct}>Delete</button>
      </div>
    </div>
  </div>
{/if}

<style>
  .toolbar {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  .search {
    padding: 0.5rem 0.7rem;
    border: 1px solid var(--color-border);
    border-radius: 6px;
    min-width: 220px;
  }

  .view-toggle {
    display: inline-flex;
    border: 1px solid var(--color-border);
    border-radius: 6px;
    overflow: hidden;
  }

  .view-toggle button {
    border: 0;
    background: #fff;
    padding: 0.5rem 0.75rem;
    cursor: pointer;
    font-size: 0.85rem;
  }

  .view-toggle button.active {
    background: var(--color-primary);
    color: #fff;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1rem;
  }

  .tile {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    text-align: left;
    padding: 1rem;
    cursor: pointer;
    font: inherit;
    color: inherit;
  }

  .tile:hover {
    border-color: var(--color-primary);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }

  .tile-head,
  .tile-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
  }

  .tile-foot {
    margin-top: auto;
  }

  .small {
    font-size: 0.8rem;
  }

  .badge {
    font-size: 0.7rem;
    font-weight: 700;
    padding: 0.15rem 0.45rem;
    border-radius: 999px;
    white-space: nowrap;
  }

  .badge-ok { background: #dcfce7; color: #166534; }
  .badge-low { background: #fef3c7; color: #92400e; }
  .badge-out { background: #fee2e2; color: #991b1b; }

  .table-wrap {
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
  }

  th,
  td {
    text-align: left;
    padding: 0.7rem 0.9rem;
    border-bottom: 1px solid var(--color-border);
  }

  th {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-muted);
    background: #f9fafb;
  }

  tr:last-child td {
    border-bottom: 0;
  }

  .row-actions {
    display: flex;
    gap: 0.35rem;
    justify-content: flex-end;
  }

  .link {
    border: 0;
    background: none;
    padding: 0;
    color: var(--color-primary);
    cursor: pointer;
    font-weight: 600;
  }

  .link:hover {
    text-decoration: underline;
  }

  .empty {
    padding: 2rem;
    text-align: center;
  }

  .details {
    display: grid;
    grid-template-columns: 110px 1fr;
    gap: 0.5rem 1rem;
    margin: 0;
    font-size: 0.9rem;
  }

  .details dt {
    font-weight: 600;
    color: var(--color-muted);
  }

  .details dd {
    margin: 0;
  }

  .field-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }

  form .field input,
  form .field textarea {
    border: 1px solid var(--color-border);
    border-radius: 6px;
    padding: 0.5rem 0.65rem;
    width: 100%;
  }
</style>
