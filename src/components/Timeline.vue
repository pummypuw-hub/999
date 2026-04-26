<template>
  <section class="timeline-section section">
    <div class="container">
      <div class="section-title">
        <h2>品牌历程</h2>
        <p class="subtitle">BRAND HISTORY</p>
      </div>

      <div class="timeline-container">
        <div class="timeline-line"></div>
        
        <div 
          v-for="(item, index) in timelineItems" 
          :key="item.id"
          class="timeline-item"
          :class="{ 'left': index % 2 === 0, 'right': index % 2 !== 0 }"
        >
          <div class="timeline-dot">
            <div class="dot-inner"></div>
          </div>
          
          <div class="timeline-card">
            <div class="card-header">
              <span class="timeline-year">{{ item.year }}</span>
              <span class="timeline-type" :class="item.type">
                {{ getTypeLabel(item.type) }}
              </span>
            </div>
            <h3 class="timeline-title">{{ item.title }}</h3>
            <p class="timeline-desc">{{ item.description }}</p>
            <div v-if="item.image" class="timeline-image">
              <img :src="item.image" :alt="item.title" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { timelineData } from '@/data/story'

const timelineItems = timelineData

const getTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    milestone: '里程碑',
    award: '荣誉奖项',
    event: '重要事件',
    innovation: '创新发展'
  }
  return labels[type] || '事件'
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.timeline-section {
  background: $primary-black;
  position: relative;
  overflow: hidden;
}

.timeline-container {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem 0;
}

.timeline-line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(
    180deg,
    transparent 0%,
    $dark-gold 10%,
    $dark-gold 90%,
    transparent 100%
  );
  transform: translateX(-50%);

  @include respond-to-max($breakpoint-md) {
    left: 24px;
  }
}

.timeline-item {
  position: relative;
  display: flex;
  margin-bottom: 3rem;

  &:last-child {
    margin-bottom: 0;
  }

  &.left {
    justify-content: flex-start;

    .timeline-card {
      margin-right: calc(50% - 30px);

      @include respond-to-max($breakpoint-md) {
        margin-right: 0;
        margin-left: 60px;
      }
    }

    .timeline-dot {
      right: auto;
      left: calc(50% - 10px);

      @include respond-to-max($breakpoint-md) {
        left: 14px;
      }
    }
  }

  &.right {
    justify-content: flex-end;

    .timeline-card {
      margin-left: calc(50% - 30px);

      @include respond-to-max($breakpoint-md) {
        margin-left: 60px;
      }
    }

    .timeline-dot {
      left: calc(50% - 10px);

      @include respond-to-max($breakpoint-md) {
        left: 14px;
      }
    }
  }
}

.timeline-dot {
  position: absolute;
  top: 1rem;
  width: 20px;
  height: 20px;
  background: $primary-black;
  border: 2px solid $gold;
  border-radius: 50%;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;

  .dot-inner {
    width: 8px;
    height: 8px;
    background: $gold;
    border-radius: 50%;
  }
}

.timeline-card {
  position: relative;
  flex: 0 0 calc(50% - 60px);
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.15);
  padding: 1.5rem;
  transition: all $transition-normal;

  @include respond-to-max($breakpoint-md) {
    flex: 1;
  }

  &::before {
    content: '';
    position: absolute;
    top: 1.5rem;
    width: 20px;
    height: 20px;
    background: $secondary-black;
    border-right: 1px solid rgba(212, 175, 55, 0.15);
    border-bottom: 1px solid rgba(212, 175, 55, 0.15);
    transform: rotate(45deg);
  }

  .left & {
    &::before {
      right: -10px;

      @include respond-to-max($breakpoint-md) {
        right: auto;
        left: -10px;
        border-right: none;
        border-left: 1px solid rgba(212, 175, 55, 0.15);
      }
    }
  }

  .right & {
    &::before {
      left: -10px;
      border-right: none;
      border-left: 1px solid rgba(212, 175, 55, 0.15);
    }
  }

  &:hover {
    border-color: rgba(212, 175, 55, 0.4);
    box-shadow: 0 10px 40px rgba(212, 175, 55, 0.1);
    transform: translateY(-2px);
  }
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.timeline-year {
  font-family: $font-primary;
  font-size: 1.5rem;
  font-weight: 700;
  color: $gold;
}

.timeline-type {
  font-size: 0.75rem;
  padding: 0.25rem 0.75rem;
  border-radius: 2px;
  text-transform: uppercase;
  letter-spacing: 0.05em;

  &.milestone {
    background: rgba(212, 175, 55, 0.2);
    color: $gold;
  }

  &.award {
    background: rgba(255, 215, 0, 0.2);
    color: #ffd700;
  }

  &.event {
    background: rgba(100, 149, 237, 0.2);
    color: #6495ed;
  }

  &.innovation {
    background: rgba(50, 205, 50, 0.2);
    color: #32cd32;
  }
}

.timeline-title {
  font-family: $font-primary;
  font-size: 1.15rem;
  color: $light-gold;
  margin-bottom: 0.75rem;
}

.timeline-desc {
  color: $medium-gray;
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: 0;
}

.timeline-image {
  margin-top: 1rem;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(212, 175, 55, 0.1);

  img {
    width: 100%;
    height: 180px;
    object-fit: cover;
  }
}
</style>
