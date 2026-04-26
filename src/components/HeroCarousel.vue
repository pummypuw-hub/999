<template>
  <section class="hero-carousel">
    <div 
      class="carousel-track"
      :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
    >
      <div 
        class="carousel-slide" 
        v-for="(slide, index) in slides" 
        :key="slide.id"
        :style="{ backgroundImage: `url(${slide.image})` }"
      >
        <div class="slide-overlay"></div>
        <div class="container slide-content">
          <div class="slide-text">
            <span class="slide-subtitle" :class="{ 'animate-visible': currentIndex === index }">
              {{ slide.subtitle }}
            </span>
            <h1 class="slide-title" :class="{ 'animate-visible': currentIndex === index }">
              {{ slide.title }}
            </h1>
            <p class="slide-description" :class="{ 'animate-visible': currentIndex === index }">
              {{ slide.description }}
            </p>
            <div class="slide-actions" :class="{ 'animate-visible': currentIndex === index }">
              <router-link :to="`/products`" class="gold-btn">
                探索产品
              </router-link>
              <router-link :to="`/story`" class="outline-btn">
                品牌故事
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <button 
      class="carousel-nav carousel-prev"
      @click="prevSlide"
      aria-label="Previous slide"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    </button>
    <button 
      class="carousel-nav carousel-next"
      @click="nextSlide"
      aria-label="Next slide"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    </button>

    <div class="carousel-indicators">
      <button 
        v-for="(slide, index) in slides" 
        :key="slide.id"
        class="indicator"
        :class="{ 'active': currentIndex === index }"
        @click="goToSlide(index)"
        :aria-label="`Go to slide ${index + 1}`"
      >
        <span class="indicator-line"></span>
      </button>
    </div>

    <div class="scroll-indicator" @click="scrollToContent">
      <span>向下滚动</span>
      <div class="scroll-arrow">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { heroSlides } from '@/data/products'

const slides = ref(heroSlides)
const currentIndex = ref(0)
let autoPlayTimer: number | null = null

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % slides.value.length
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + slides.value.length) % slides.value.length
}

const goToSlide = (index: number) => {
  currentIndex.value = index
}

const startAutoPlay = () => {
  stopAutoPlay()
  autoPlayTimer = window.setInterval(() => {
    nextSlide()
  }, 5000)
}

const stopAutoPlay = () => {
  if (autoPlayTimer) {
    clearInterval(autoPlayTimer)
    autoPlayTimer = null
  }
}

const scrollToContent = () => {
  const nextSection = document.querySelector('.hero-carousel + section, .hero-carousel + .section')
  if (nextSection) {
    nextSection.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.hero-carousel {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 600px;
  overflow: hidden;
}

.carousel-track {
  display: flex;
  height: 100%;
  transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.carousel-slide {
  flex: 0 0 100%;
  height: 100%;
  position: relative;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.slide-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg,
    rgba(10, 10, 10, 0.85) 0%,
    rgba(10, 10, 10, 0.6) 50%,
    rgba(10, 10, 10, 0.3) 100%
  );
}

.slide-content {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  align-items: center;
  padding-top: 80px;
}

.slide-text {
  max-width: 650px;

  .slide-subtitle {
    display: block;
    font-family: $font-primary;
    font-size: 1rem;
    color: $gold;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    margin-bottom: 1rem;
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.6s ease-out 0.2s;

    &.animate-visible {
      opacity: 1;
      transform: translateY(0);
    }

    @include respond-to($breakpoint-md) {
      font-size: 1.1rem;
    }
  }

  .slide-title {
    font-family: $font-primary;
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    font-weight: 700;
    color: $light-gold;
    line-height: 1.1;
    margin-bottom: 1.5rem;
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease-out 0.4s;

    &.animate-visible {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .slide-description {
    font-size: clamp(1rem, 2vw, 1.25rem);
    color: $light-gray;
    line-height: 1.8;
    margin-bottom: 2.5rem;
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease-out 0.6s;

    &.animate-visible {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .slide-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease-out 0.8s;

    &.animate-visible {
      opacity: 1;
      transform: translateY(0);
    }
  }
}

.carousel-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.3);
  color: $light-gold;
  transition: all $transition-normal;
  cursor: pointer;

  &:hover {
    background: rgba(212, 175, 55, 0.3);
    border-color: $gold;
  }

  svg {
    width: 24px;
    height: 24px;
  }

  @include respond-to-max($breakpoint-md) {
    width: 44px;
    height: 44px;

    svg {
      width: 18px;
      height: 18px;
    }
  }
}

.carousel-prev {
  left: 2rem;

  @include respond-to-max($breakpoint-md) {
    left: 1rem;
  }
}

.carousel-next {
  right: 2rem;

  @include respond-to-max($breakpoint-md) {
    right: 1rem;
  }
}

.carousel-indicators {
  position: absolute;
  bottom: 120px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 1rem;
  z-index: 10;
}

.indicator {
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 20px;

  .indicator-line {
    width: 100%;
    height: 2px;
    background: rgba(212, 175, 55, 0.3);
    transition: all $transition-normal;
  }

  &.active .indicator-line {
    background: $gold;
    height: 3px;
  }

  &:hover:not(.active) .indicator-line {
    background: rgba(212, 175, 55, 0.6);
  }
}

.scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: rgba(212, 175, 55, 0.7);
  cursor: pointer;
  transition: color $transition-fast;

  &:hover {
    color: $gold;
  }

  span {
    font-size: 0.8rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
  }

  .scroll-arrow {
    animation: bounce 2s infinite;

    svg {
      width: 20px;
      height: 20px;
    }
  }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(10px);
  }
  60% {
    transform: translateY(5px);
  }
}
</style>
