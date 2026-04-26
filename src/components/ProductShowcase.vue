<template>
  <section class="product-showcase section">
    <div class="container">
      <div class="section-title">
        <h2>经典产品</h2>
        <p class="subtitle">CLASSIC COLLECTION</p>
      </div>

      <div class="category-tabs">
        <button 
          v-for="category in categories" 
          :key="category.id"
          class="tab-btn"
          :class="{ 'active': activeCategory === category.id }"
          @click="activeCategory = category.id"
        >
          {{ category.name }}
        </button>
      </div>

      <div class="products-grid">
        <div 
          v-for="product in filteredProducts" 
          :key="product.id"
          class="product-card-wrapper"
        >
          <div class="product-card">
            <div class="card-3d">
              <div class="card-front">
                <div class="product-image">
                  <img :src="product.image" :alt="product.name" />
                  <div class="product-overlay">
                    <router-link :to="`/products`" class="view-btn">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                      查看详情
                    </router-link>
                  </div>
                </div>
                <div class="product-info">
                  <span class="product-category">{{ getCategoryName(product.category) }}</span>
                  <h3 class="product-name">{{ product.name }}</h3>
                  <span class="product-english">{{ product.englishName }}</span>
                  <div class="product-price">{{ product.price }}</div>
                </div>
              </div>

              <div class="card-back">
                <div class="back-content">
                  <h4 class="back-title">{{ product.name }}</h4>
                  <p class="back-desc">{{ product.description }}</p>
                  <div class="back-specs">
                    <div class="spec-item">
                      <span class="spec-label">酒精度</span>
                      <span class="spec-value">{{ product.specs.alcohol }}</span>
                    </div>
                    <div class="spec-item">
                      <span class="spec-label">净含量</span>
                      <span class="spec-value">{{ product.specs.volume }}</span>
                    </div>
                    <div class="spec-item">
                      <span class="spec-label">产地</span>
                      <span class="spec-value">{{ product.specs.origin }}</span>
                    </div>
                  </div>
                  <router-link :to="`/products`" class="back-link">
                    了解更多
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="view-all">
        <router-link to="/products" class="outline-btn">
          查看全部产品
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { products } from '@/data/products'

const activeCategory = ref('all')

const categories = [
  { id: 'all', name: '全部系列' },
  { id: 'classic', name: '经典系列' },
  { id: 'vintage', name: '陈年珍藏' },
  { id: 'limited', name: '限量纪念' },
  { id: 'custom', name: '专属定制' }
]

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') {
    return products.slice(0, 8)
  }
  return products.filter(p => p.category === activeCategory.value).slice(0, 8)
})

const getCategoryName = (category: string) => {
  const names: Record<string, string> = {
    classic: '经典系列',
    vintage: '陈年珍藏',
    limited: '限量纪念',
    custom: '专属定制'
  }
  return names[category] || '茅台酒'
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.product-showcase {
  background: $secondary-black;
  position: relative;
}

.category-tabs {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 3rem;
}

.tab-btn {
  padding: 0.75rem 1.5rem;
  background: transparent;
  border: 1px solid rgba(212, 175, 55, 0.2);
  color: $medium-gray;
  font-family: $font-primary;
  font-size: 0.9rem;
  letter-spacing: 0.05em;
  transition: all $transition-fast;
  cursor: pointer;

  &:hover {
    border-color: rgba(212, 175, 55, 0.5);
    color: $dark-gold;
  }

  &.active {
    background: linear-gradient(135deg, $dark-gold, $gold);
    border-color: $gold;
    color: $primary-black;
  }
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  perspective: 1500px;
}

.product-card-wrapper {
  perspective: 1000px;
}

.product-card {
  transform-style: preserve-3d;
  transition: transform 0.1s ease-out;
}

.card-3d {
  position: relative;
  width: 100%;
  background: $primary-black;
  border: 1px solid rgba(212, 175, 55, 0.15);
  overflow: hidden;
  transition: all $transition-normal;
  transform-style: preserve-3d;
  min-height: 420px;
}

.card-front {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-image {
  position: relative;
  width: 100%;
  height: 240px;
  background: linear-gradient(180deg, $secondary-black 0%, $primary-black 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 180px;
    height: 200px;
    object-fit: contain;
    transition: transform $transition-normal;
  }

  .product-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(10, 10, 10, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity $transition-normal;
  }

  .view-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    background: $gold;
    color: $primary-black;
    text-decoration: none;
    font-weight: 600;
    transform: translateY(20px);
    transition: transform $transition-normal;

    svg {
      width: 18px;
      height: 18px;
    }
  }
}

.product-card:hover {
  .product-image {
    img {
      transform: scale(1.1);
    }

    .product-overlay {
      opacity: 1;
    }

    .view-btn {
      transform: translateY(0);
    }
  }
}

.product-info {
  padding: 1.25rem;
  text-align: center;

  .product-category {
    display: inline-block;
    font-size: 0.75rem;
    color: $dark-gold;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 0.5rem;
  }

  .product-name {
    font-family: $font-primary;
    font-size: 1.25rem;
    color: $light-gold;
    margin-bottom: 0.25rem;
  }

  .product-english {
    display: block;
    font-size: 0.75rem;
    color: $medium-gray;
    letter-spacing: 0.1em;
    margin-bottom: 0.75rem;
  }

  .product-price {
    font-family: $font-primary;
    font-size: 1.35rem;
    font-weight: 600;
    color: $gold;
  }
}

.card-back {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, $secondary-black, $primary-black);
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: rotateY(180deg);
  backface-visibility: hidden;
  transition: all $transition-normal;
}

.back-content {
  text-align: center;

  .back-title {
    font-family: $font-primary;
    font-size: 1.35rem;
    color: $light-gold;
    margin-bottom: 1rem;
  }

  .back-desc {
    color: $light-gray;
    font-size: 0.9rem;
    line-height: 1.7;
    margin-bottom: 1.5rem;
  }

  .back-specs {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-bottom: 1.5rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(212, 175, 55, 0.2);
  }

  .spec-item {
    text-align: center;

    .spec-label {
      display: block;
      font-size: 0.7rem;
      color: $medium-gray;
      margin-bottom: 0.25rem;
    }

    .spec-value {
      display: block;
      font-size: 0.85rem;
      color: $light-gold;
      font-weight: 500;
    }
  }

  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: $gold;
    text-decoration: none;
    font-size: 0.9rem;
    transition: gap $transition-fast;

    svg {
      width: 16px;
      height: 16px;
    }

    &:hover {
      gap: 0.75rem;
    }
  }
}

.view-all {
  text-align: center;
  margin-top: 3rem;
}
</style>
