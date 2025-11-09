<script lang='ts'>
  import type {Props} from './props';
  
  let {id, title, src}: Props = $props();
  const to = $derived(`/${id}`); // TODO
</script>

<article>
  <a href={to}>
  <img src={src} alt={title}/>
  </a>
</article>

<style>
  article {
    margin: 0;
  }

  img {
    border-radius: 8px;
    max-width: 290px;
    height: 320px;
    background-color: #D9D9D9;
  }
</style>