<script lang='ts'>
  import type { Props } from "./props"

  let {id, src, title, createAt}: Props = $props();

  let to = $derived(`/${id}`);
  let createDate = $derived(new Date(createAt));
</script>

<article>
  <a href={to}>
    <div class='layout'>
      <img class='thumbnail' src={src} alt='Article Thumbnail'/>
      <div class='profile-container'>
        <strong class='title-text'>{title}</strong>
        <p class='date-text'>{[createDate.getFullYear().toString().padStart(4, '0'), (createDate.getMonth()+1).toString().padStart(2, '0'), createDate.getDate().toString().padStart(2, '0')].join('.')}</p>
      </div>
    </div>
  </a>
</article>

<style>
  article {
    margin: 0;
    padding: 0;
    width: 395px;
  }

  a {
    text-decoration: none;
  }
  
  .layout {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
  }
  
  .thumbnail {
    border-radius: 8px;
    width: 392px;
    height: 260px;
    background-color: #D9D9D9;
  }
  
  .profile-container {
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 100%;
  }

  .title-text {
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    width: 100%;
    color: #333333;
    font-size: 1.25rem;
    font-weight: 600;
  }

  .date-text {
    width: 100%;
    color: #999999;
    font-size: 1rem;
    text-align: end;
  }
</style>