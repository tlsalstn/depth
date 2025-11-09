<script lang='ts'>

  // a11y 관련 변수
  const sectionTitleId = 'economy_list_section_title'
</script>  

<section class='layout' aria-labelledby={sectionTitleId}>
  <div class='content'>
    <div class='title-box'>
      <h2 id={sectionTitleId}>Economy</h2>
      <button class="more-info-btn">더보기 +</button>
    </div>
    
  </div>
</section>

<style>
  .layout {
    border: 1px solid red;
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
</style>