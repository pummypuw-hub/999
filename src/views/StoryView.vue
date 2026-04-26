<template>
  <div class="story-view">
    <div class="page-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="page-title">品牌故事</h1>
          <p class="page-subtitle">千年匠心传承，国酒茅台辉煌历程</p>
        </div>
      </div>
    </div>

    <section class="story-intro section">
      <div class="container">
        <div class="story-content">
          <div class="story-text">
            <h2 class="story-heading">{{ brandStory.title }}</h2>
            <p class="story-subheading">{{ brandStory.subtitle }}</p>
            <div class="story-description">
              <p v-for="(paragraph, index) in storyParagraphs" :key="index">
                {{ paragraph }}
              </p>
            </div>
          </div>
          <div class="story-values">
            <div class="value-card" v-for="value in brandStory.values" :key="value.title">
              <h3 class="value-title">{{ value.title }}</h3>
              <p class="value-desc">{{ value.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Timeline />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Timeline from '@/components/Timeline.vue'
import { brandStory } from '@/data/story'

const storyParagraphs = computed(() => {
  return brandStory.introduction.split('\n\n').filter(p => p.trim())
})
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.page-hero {
  background: linear-gradient(135deg, $primary-black 0%, $secondary-black 100%);
  padding: 160px 0 80px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '品牌故事';
    position: absolute;
    right: -2rem;
    bottom: -2rem;
    font-family: $font-primary;
    font-size: 15rem;
    font-weight: 700;
    color: rgba(212, 175, 55, 0.03);
    pointer-events: none;
  }
}

.hero-content {
  text-align: center;
}

.page-title {
  font-family: $font-primary;
  font-size: clamp(2rem, 5vw, 3.5rem);
  color: $light-gold;
  margin-bottom: 0.75rem;
}

.page-subtitle {
  color: $medium-gray;
  font-size: 1.1rem;
}

.story-intro {
  background: $secondary-black;
}

.story-content {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 4rem;
  align-items: flex-start;

  @include respond-to-max($breakpoint-lg) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.story-heading {
  font-family: $font-primary;
  font-size: 2rem;
  color: $light-gold;
  margin-bottom: 0.5rem;
}

.story-subheading {
  font-size: 0.9rem;
  color: $dark-gold;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-bottom: 2rem;
}

.story-description {
  color: $light-gray;
  font-size: 1rem;
  line-height: 2;

  p {
    margin-bottom: 1.5rem;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

.story-values {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.value-card {
  background: $primary-black;
  border: 1px solid rgba(212, 175, 55, 0.15);
  padding: 1.5rem;
  transition: all $transition-normal;

  &:hover {
    border-color: rgba(212, 175, 55, 0.4);
    transform: translateX(8px);
  }
}

.value-title {
  font-family: $font-primary;
  font-size: 1.15rem;
  color: $light-gold;
  margin-bottom: 0.5rem;
  position: relative;
  padding-left: 1.5rem;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 8px;
    height: 8px;
    background: $gold;
    border-radius: 50%;
  }
}

.value-desc {
  color: $medium-gray;
  font-size: 0.9rem;
  line-height: 1.7;
  padding-left: 1.5rem;
}
</style>
