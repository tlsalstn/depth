<script lang="ts">
  import { CommonHeader }  from '$lib/features/CommonHeader'
  import { CommonSection } from './features/CommonSection'
  import { EconomySection } from './features/EconomySection'
  import { HotTopicSlide } from './features/HotTopicSlide'
  import { TechnologySection } from './features/TechnologySection'
</script>

<div>
  <CommonHeader/>
  <main>
    <HotTopicSlide/>
    <div class='list-section-container'>
      <TechnologySection/>
      <EconomySection/>
      <CommonSection title={'Daily'}/>
    </div>
  </main>
</div>

<style>
  main {
    margin: 32px 0 215px 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .list-section-container {
    display: flex;
    flex-direction: column;
    gap: 32px;
  }
</style>