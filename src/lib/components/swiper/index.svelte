<script lang="ts">
  import type { Props } from "./props";

  import Swiper from "./lib/swiper.svelte";
  import { setContext } from "svelte";

  let {
    swiper = $bindable(),
    slidesPerView,
    gap,
    children,
    ...rest
  }: Props = $props();

  swiper = new Swiper({ slidesPerView });
  setContext('swiper', swiper);
</script>

<div {...rest} class:swiper>
  <div class="track">
    {@render children()}
  </div>
</div>

<style>
  .swiper {
    overflow: hidden;
  }

  .track {
    display: flex;
  }
</style>
