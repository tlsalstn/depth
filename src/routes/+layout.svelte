<script lang="ts">
  import '../app.css';

	/** @type {{children: import('svelte').Snippet}} */
	const { children } = $props();
</script>

<main>
  {@render children()}
</main>
