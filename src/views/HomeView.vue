<template>
  <div class="home-view">
    <HeroCarousel />
    <ProductShowcase />
    <VintageAppreciation />
    <Timeline />
    <NewsSection />
    <StoreLocator />

    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">开启茅台品鉴之旅</h2>
          <p class="cta-desc">
            预约品鉴，感受国酒茅台的独特魅力。我们将为您提供专业的品鉴服务，带您领略千年酒文化的精髓。
          </p>
          <div class="cta-actions">
            <router-link to="/reservation" class="gold-btn">
              立即预约品鉴
            </router-link>
            <router-link to="/member" class="outline-btn">
              加入会员中心
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import HeroCarousel from '@/components/HeroCarousel.vue'
import ProductShowcase from '@/components/ProductShowcase.vue'
import VintageAppreciation from '@/components/VintageAppreciation.vue'
import Timeline from '@/components/Timeline.vue'
import NewsSection from '@/components/NewsSection.vue'
import StoreLocator from '@/components/StoreLocator.vue'
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.cta-section {
  background: linear-gradient(135deg, $primary-black 0%, $secondary-black 100%);
  padding: 5rem 0;
  position: relative;
  overflow: hidden;

  &::before {
    content: '国酒茅台';
    position: absolute;
    right: -2rem;
    top: 50%;
    transform: translateY(-50%);
    font-family: $font-primary;
    font-size: 12rem;
    font-weight: 700;
    color: rgba(212, 175, 55, 0.03);
    white-space: nowrap;
    pointer-events: none;
  }
}

.cta-content {
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.cta-title {
  font-family: $font-primary;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  color: $light-gold;
  margin-bottom: 1rem;
}

.cta-desc {
  color: $medium-gray;
  font-size: 1.05rem;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.cta-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
