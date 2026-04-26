<template>
  <div class="products-view">
    <div class="page-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="page-title">产品中心</h1>
          <p class="page-subtitle">探索茅台经典酒品系列，感受千年匠心传承</p>
        </div>
      </div>
    </div>

    <section class="products-section section">
      <div class="container">
        <div class="category-filters">
          <button 
            v-for="category in categories" 
            :key="category.id"
            class="filter-btn"
            :class="{ 'active': activeCategory === category.id }"
            @click="activeCategory = category.id"
          >
            {{ category.name }}
          </button>
        </div>

        <div class="products-full-grid">
          <div 
            v-for="product in filteredProducts" 
            :key="product.id"
            class="product-card-large"
          >
            <div class="card-image">
              <img :src="product.image" :alt="product.name" />
              <div class="card-overlay">
                <router-link :to="`/products/${product.id}`" class="overlay-btn">
                  查看详情
                </router-link>
              </div>
              <div v-if="product.year" class="year-tag">
                {{ product.year }}年
              </div>
            </div>
            <div class="card-info">
              <span class="product-category-tag">{{ getCategoryName(product.category) }}</span>
              <h3 class="product-name">{{ product.name }}</h3>
              <span class="product-english">{{ product.englishName }}</span>
              <p class="product-desc">{{ product.description }}</p>
              <div class="product-specs">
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
              <div class="card-footer">
                <span class="product-price">{{ product.price }}</span>
                <div class="card-actions">
                  <router-link :to="`/reservation`" class="reserve-link">
                    预约品鉴
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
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
    return products
  }
  return products.filter(p => p.category === activeCategory.value)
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

.page-hero {
  background: linear-gradient(135deg, $primary-black 0%, $secondary-black 100%);
  padding: 160px 0 80px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '产品中心';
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

.products-section {
  background: $primary-black;
}

.category-filters {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 3rem;
}

.filter-btn {
  padding: 0.875rem 1.75rem;
  background: transparent;
  border: 1px solid rgba(212, 175, 55, 0.2);
  color: $medium-gray;
  font-family: $font-primary;
  font-size: 0.95rem;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all $transition-fast;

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

.products-full-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
}

.product-card-large {
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);
  overflow: hidden;
  transition: all $transition-normal;

  &:hover {
    border-color: rgba(212, 175, 55, 0.3);
    transform: translateY(-8px);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);

    .card-image {
      img {
        transform: scale(1.08);
      }

      .card-overlay {
        opacity: 1;
      }
    }
  }
}

.card-image {
  position: relative;
  height: 280px;
  background: linear-gradient(180deg, $primary-black 0%, $secondary-black 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 200px;
    height: 240px;
    object-fit: contain;
    transition: transform $transition-slow;
  }

  .card-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(10, 10, 10, 0.85);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity $transition-normal;
  }

  .overlay-btn {
    padding: 0.875rem 2rem;
    background: $gold;
    color: $primary-black;
    text-decoration: none;
    font-family: $font-primary;
    font-weight: 600;
    transition: transform $transition-fast;

    &:hover {
      transform: scale(1.05);
    }
  }

  .year-tag {
    position: absolute;
    top: 1rem;
    right: 1rem;
    padding: 0.4rem 0.8rem;
    background: linear-gradient(135deg, $dark-gold, $gold);
    color: $primary-black;
    font-family: $font-primary;
    font-size: 0.85rem;
    font-weight: 600;
  }
}

.card-info {
  padding: 1.5rem;
}

.product-category-tag {
  display: inline-block;
  font-size: 0.75rem;
  color: $dark-gold;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
}

.product-name {
  font-family: $font-primary;
  font-size: 1.35rem;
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

.product-desc {
  color: $medium-gray;
  font-size: 0.9rem;
  line-height: 1.7;
  margin-bottom: 1rem;

  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-specs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  padding: 1rem 0;
  border-top: 1px solid rgba(212, 175, 55, 0.1);
  border-bottom: 1px solid rgba(212, 175, 55, 0.1);
  margin-bottom: 1rem;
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
    font-family: $font-primary;
    font-size: 0.9rem;
    color: $light-gold;
  }
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.product-price {
  font-family: $font-primary;
  font-size: 1.5rem;
  font-weight: 700;
  color: $gold;
}

.reserve-link {
  color: $gold;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color $transition-fast;

  &:hover {
    color: $light-gold;
    text-decoration: underline;
  }
}
</style>
