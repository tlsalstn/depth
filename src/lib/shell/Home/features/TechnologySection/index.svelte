<script lang='ts'>
  import { TechnologyCard } from "./Card"

  // a11y 관련 변수
  const sectionTitleId = 'technology_list_section_title'

  // MOCK 
  const ARTICLE_LIST = Array.from({length: 3}, (_,index) => ({id: `${index}`, title: '동해물과 백두산이 마르고 닳도록 하느님이 보우하사 우리나라 만세 무궁화 삼천리 화려강산 대한사람 대한으로 길이 보전하세', thumbnail:'https://placehold.co/392x260', createAt: new Date().toISOString()}));
</script>  

<section class='layout' aria-labelledby={sectionTitleId}>
  <div class='content'>
    <div class='title-box'>
      <h2 id={sectionTitleId}>Technology</h2>
      <button class="more-info-btn">더보기 +</button>
    </div>
    
    <ul class="article-list">
      {#each ARTICLE_LIST as article (article.id)}
        <li>
          <TechnologyCard id={article.id} src={article.thumbnail} title={article.title} createAt={article.createAt}/>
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
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    width: 100%;
    height: fit-content;
  }
</style>