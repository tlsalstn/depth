<script lang="ts">
  import { getContext, onDestroy, onMount } from "svelte";

  import type { Props } from "./props";

  import Swiper from "../lib/swiper.svelte";

  let {
    children,
  }: Props = $props();

  let swiper = getContext<Swiper>('swiper');
  let ref: HTMLDivElement | null = null;

  onMount(() => {
    swiper.mount(ref);
  });

  onDestroy(() => {
    swiper.unmount(ref);
  });
</script>

<div bind:this={ref} style="min-width: calc(100% / {swiper.options.slidesPerView})">
  {@render children()}
</div>
