<template>
  <section class="vintage-appreciation section">
    <div class="container">
      <div class="section-title">
        <h2>年份酒品鉴赏</h2>
        <p class="subtitle">VINTAGE COLLECTION</p>
      </div>

      <div class="vintage-display">
        <div class="vintage-main">
          <div class="main-image">
            <img :src="activeVintage.image" :alt="activeVintage.name" />
            <div class="year-badge">{{ activeVintage.year }}年</div>
          </div>
        </div>

        <div class="vintage-info">
          <div class="info-header">
            <h3 class="vintage-name">{{ activeVintage.name }}</h3>
            <span class="vintage-english">{{ activeVintage.englishName }}</span>
          </div>

          <p class="vintage-description">{{ activeVintage.description }}</p>

          <div class="vintage-specs">
            <div class="spec-card">
              <svg class="spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
              <span class="spec-value">{{ activeVintage.specs.alcohol }}</span>
              <span class="spec-label">酒精度</span>
            </div>
            <div class="spec-card">
              <svg class="spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
              <span class="spec-value">{{ activeVintage.specs.volume }}</span>
              <span class="spec-label">净含量</span>
            </div>
            <div class="spec-card">
              <svg class="spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span class="spec-value">{{ activeVintage.specs.origin }}</span>
              <span class="spec-label">产地</span>
            </div>
          </div>

          <div class="vintage-price">
            <span class="price-label">建议零售价</span>
            <span class="price-value">{{ activeVintage.price }}</span>
          </div>

          <div class="vintage-actions">
            <router-link to="/reservation" class="gold-btn">
              预约品鉴
            </router-link>
            <router-link to="/member" class="outline-btn">
              加入会员
            </router-link>
          </div>
        </div>
      </div>

      <div class="vintage-selector">
        <button 
          v-for="vintage in vintageProducts" 
          :key="vintage.id"
          class="selector-item"
          :class="{ 'active': activeVintage.id === vintage.id }"
          @click="activeVintage = vintage"
        >
          <div class="selector-image">
            <img :src="vintage.image" :alt="vintage.name" />
          </div>
          <div class="selector-info">
            <span class="selector-year">{{ vintage.year }}年</span>
            <span class="selector-name">{{ vintage.name }}</span>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { products } from '@/data/products'

const vintageProducts = ref(products.filter(p => p.category === 'vintage'))
const activeVintage = ref(vintageProducts.value[0])
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.vintage-appreciation {
  background: $primary-black;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 50%;
    height: 100%;
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, transparent 100%);
    pointer-events: none;
  }
}

.vintage-display {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  margin-bottom: 3rem;

  @include respond-to-max($breakpoint-lg) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.vintage-main {
  position: relative;

  .main-image {
    position: relative;
    aspect-ratio: 4/5;
    background: linear-gradient(180deg, $secondary-black 0%, $primary-black 100%);
    border: 1px solid rgba(212, 175, 55, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 1rem;
      left: 1rem;
      right: 1rem;
      bottom: 1rem;
      border: 1px solid rgba(212, 175, 55, 0.1);
      pointer-events: none;
    }

    img {
      width: 70%;
      height: 85%;
      object-fit: contain;
      z-index: 1;
    }

    .year-badge {
      position: absolute;
      top: 2rem;
      right: 2rem;
      font-family: $font-primary;
      font-size: 3rem;
      font-weight: 700;
      color: rgba(212, 175, 55, 0.15);
      z-index: 0;
    }
  }
}

.vintage-info {
  .info-header {
    margin-bottom: 1.5rem;

    .vintage-name {
      font-family: $font-primary;
      font-size: 2.25rem;
      color: $light-gold;
      margin-bottom: 0.5rem;
    }

    .vintage-english {
      font-size: 0.85rem;
      color: $medium-gray;
      letter-spacing: 0.15em;
      text-transform: uppercase;
    }
  }

  .vintage-description {
    color: $light-gray;
    font-size: 1rem;
    line-height: 1.9;
    margin-bottom: 2rem;
  }
}

.vintage-specs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;

  .spec-card {
    text-align: center;
    padding: 1.5rem 1rem;
    background: rgba(212, 175, 55, 0.05);
    border: 1px solid rgba(212, 175, 55, 0.1);
    transition: all $transition-normal;

    &:hover {
      border-color: rgba(212, 175, 55, 0.3);
      background: rgba(212, 175, 55, 0.08);
    }

    .spec-icon {
      width: 28px;
      height: 28px;
      color: $dark-gold;
      margin-bottom: 0.75rem;
    }

    .spec-value {
      display: block;
      font-family: $font-primary;
      font-size: 1.1rem;
      color: $light-gold;
      margin-bottom: 0.25rem;
    }

    .spec-label {
      font-size: 0.75rem;
      color: $medium-gray;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
  }
}

.vintage-price {
  margin-bottom: 2rem;

  .price-label {
    display: block;
    font-size: 0.8rem;
    color: $medium-gray;
    margin-bottom: 0.25rem;
  }

  .price-value {
    font-family: $font-primary;
    font-size: 2.5rem;
    font-weight: 700;
    color: $gold;
  }
}

.vintage-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.vintage-selector {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  flex-wrap: wrap;

  @include respond-to-max($breakpoint-md) {
    gap: 1rem;
  }
}

.selector-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.15);
  cursor: pointer;
  transition: all $transition-normal;

  @include respond-to-max($breakpoint-md) {
    padding: 0.75rem 1rem;
    gap: 0.75rem;
  }

  &:hover {
    border-color: rgba(212, 175, 55, 0.4);
  }

  &.active {
    border-color: $gold;
    background: rgba(212, 175, 55, 0.1);
  }

  .selector-image {
    width: 50px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;

    @include respond-to-max($breakpoint-md) {
      width: 40px;
      height: 50px;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  .selector-info {
    display: flex;
    flex-direction: column;

    .selector-year {
      font-family: $font-primary;
      font-size: 0.85rem;
      color: $gold;
      font-weight: 600;
    }

    .selector-name {
      font-size: 0.8rem;
      color: $light-gray;
    }
  }
}
</style>
