<script lang='ts'>
  import type { Props } from "./props"

  import { CommonCard } from "./Card"

  let {title}: Props = $props();

  // a11y 관련 변수
  const sectionTitleId = `${title.toLowerCase()}_list_section_title`
  
  // MOCK 
  const ARTICLE_LIST = Array.from({length: 5}, (_,index) => ({id: `${index}`, title: `common-title-${index}`, thumbnail:'https://placehold.co/290x320'}));
</script>  

<section class='layout' aria-labelledby={sectionTitleId}>
  <div class='content'>
    <div class='title-box'>
      <h2 id={sectionTitleId}>{title}</h2>
      <button class="more-info-btn">더보기 +</button>
    </div>
    
    <ul class="article-list">
      {#each ARTICLE_LIST as article (article.id)}
        <li>
          <CommonCard id={article.id} src={article.thumbnail} title={article.title}/>
        </li>
      {/each}
    </ul>
  </div>
</section>

<style>
  .layout {
    width: 100%;
    width: 100svw;
    height: fit-content;
    display: flex;
    justify-content: center;
  }

  .content {
    margin: 0 auto;
    width: 100%;
    max-width: 1200px;
  }

  .title-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .more-info-btn {
    border: none;
    background-color: transparent;
    color: #333333;
    font-weight: 600;
    white-space: nowrap;
  }

  .article-list {
    list-style: none;
    margin: 16px 0 0 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    width: 100%;
    height: fit-content;
  }
</style>