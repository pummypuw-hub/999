<template>
  <div class="stores-view">
    <div class="page-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="page-title">门店查询</h1>
          <p class="page-subtitle">查找您附近的茅台门店，体验专业品鉴服务</p>
        </div>
      </div>
    </div>

    <section class="stores-section section">
      <div class="container">
        <div class="search-filters">
          <div class="filter-group">
            <label class="filter-label">选择城市</label>
            <select 
              v-model="selectedCity" 
              class="filter-select"
              @change="filterStores"
            >
              <option value="all">全部城市</option>
              <option v-for="city in cities" :key="city" :value="city">{{ city }}</option>
            </select>
          </div>
          <div class="filter-group">
            <label class="filter-label">门店类型</label>
            <div class="type-buttons">
              <button 
                v-for="type in storeTypes" 
                :key="type.id"
                class="type-btn"
                :class="{ 'active': selectedType === type.id }"
                @click="selectedType = type.id; filterStores()"
              >
                {{ type.name }}
              </button>
            </div>
          </div>
        </div>

        <div class="stores-grid">
          <div 
            v-for="store in filteredStores" 
            :key="store.id"
            class="store-card"
          >
            <div class="store-image">
              <img :src="store.image" :alt="store.name" />
              <div class="store-type-badge" :class="store.type">
                {{ getStoreTypeLabel(store.type) }}
              </div>
            </div>
            <div class="store-details">
              <h3 class="store-name">{{ store.name }}</h3>
              <div class="store-location">
                <span class="city-tag">{{ store.city }}</span>
                <span class="province-tag">{{ store.province }}</span>
              </div>
              <div class="store-info">
                <div class="info-item">
                  <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span class="info-text">{{ store.address }}</span>
                </div>
                <div class="info-item">
                  <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span class="info-text">{{ store.phone }}</span>
                </div>
                <div class="info-item">
                  <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  <span class="info-text">{{ store.hours }}</span>
                </div>
              </div>
              <div class="store-features">
                <span 
                  v-for="feature in store.features" 
                  :key="feature"
                  class="feature-tag"
                >
                  {{ feature }}
                </span>
              </div>
              <div class="store-actions">
                <router-link to="/reservation" class="gold-btn">
                  预约品鉴
                </router-link>
                <a href="#" class="outline-btn">
                  导航到店
                </a>
              </div>
            </div>
          </div>
        </div>

        <div v-if="filteredStores.length === 0" class="no-results">
          <svg class="no-results-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="M21 21l-4.35-4.35"></path>
          </svg>
          <h3 class="no-results-title">暂无符合条件的门店</h3>
          <p class="no-results-desc">请尝试调整筛选条件，或选择其他城市</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { stores, cities, storeTypes } from '@/data/stores'

const selectedCity = ref('all')
const selectedType = ref('all')

const filteredStores = computed(() => {
  let result = stores

  if (selectedCity.value !== 'all') {
    result = result.filter(s => s.city === selectedCity.value)
  }

  if (selectedType.value !== 'all') {
    result = result.filter(s => s.type === selectedType.value)
  }

  return result
})

const filterStores = () => {
  // 筛选逻辑已通过 computed 属性自动处理
}

const getStoreTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    experience: '文化体验中心',
    retail: '授权专卖店',
    vip: 'VIP品鉴中心'
  }
  return labels[type] || '门店'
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
    content: '门店查询';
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

.stores-section {
  background: $primary-black;
}

.search-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin-bottom: 3rem;
  padding: 1.5rem;
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);
}

.filter-group {
  flex: 1;
  min-width: 250px;
}

.filter-label {
  display: block;
  font-family: $font-primary;
  color: $light-gold;
  margin-bottom: 0.75rem;
  font-size: 0.95rem;
}

.filter-select {
  width: 100%;
  padding: 0.875rem 1rem;
  background: $primary-black;
  border: 1px solid rgba(212, 175, 55, 0.2);
  color: $light-gray;
  font-family: $font-secondary;
  font-size: 0.95rem;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23d4af37'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 18px;

  &:focus {
    outline: none;
    border-color: $gold;
  }
}

.type-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.type-btn {
  padding: 0.75rem 1.25rem;
  background: transparent;
  border: 1px solid rgba(212, 175, 55, 0.2);
  color: $medium-gray;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all $transition-fast;

  &:hover {
    border-color: rgba(212, 175, 55, 0.4);
    color: $dark-gold;
  }

  &.active {
    background: rgba(212, 175, 55, 0.15);
    border-color: $gold;
    color: $gold;
  }
}

.stores-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 2rem;

  @include respond-to-max($breakpoint-md) {
    grid-template-columns: 1fr;
  }
}

.store-card {
  display: flex;
  flex-direction: column;
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);
  overflow: hidden;
  transition: all $transition-normal;

  &:hover {
    border-color: rgba(212, 175, 55, 0.3);
    transform: translateY(-8px);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  }
}

.store-image {
  position: relative;
  height: 200px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .store-type-badge {
    position: absolute;
    top: 1rem;
    right: 1rem;
    padding: 0.4rem 0.8rem;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.05em;

    &.experience {
      background: linear-gradient(135deg, $dark-gold, $gold);
      color: $primary-black;
    }

    &.retail {
      background: rgba(100, 149, 237, 0.9);
      color: white;
    }

    &.vip {
      background: rgba(255, 215, 0, 0.9);
      color: $primary-black;
    }
  }
}

.store-details {
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.store-name {
  font-family: $font-primary;
  font-size: 1.25rem;
  color: $light-gold;
  margin-bottom: 0.5rem;
}

.store-location {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;

  .city-tag,
  .province-tag {
    font-size: 0.75rem;
    padding: 0.25rem 0.6rem;
    background: rgba(212, 175, 55, 0.1);
    border: 1px solid rgba(212, 175, 55, 0.2);
    color: $dark-gold;
  }
}

.store-info {
  margin-bottom: 1rem;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
  color: $medium-gray;

  .info-icon {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    margin-top: 2px;
    color: $dark-gold;
  }

  .info-text {
    line-height: 1.5;
  }
}

.store-features {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.feature-tag {
  padding: 0.25rem 0.6rem;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.15);
  font-size: 0.75rem;
  color: $dark-gold;
}

.store-actions {
  display: flex;
  gap: 1rem;
  margin-top: auto;

  .gold-btn,
  .outline-btn {
    flex: 1;
    text-align: center;
    justify-content: center;
    padding-inline: 0;
  }
}

.no-results {
  text-align: center;
  padding: 4rem 2rem;
}

.no-results-icon {
  width: 80px;
  height: 80px;
  color: rgba(212, 175, 55, 0.2);
  margin-bottom: 1.5rem;
}

.no-results-title {
  font-family: $font-primary;
  font-size: 1.25rem;
  color: $light-gold;
  margin-bottom: 0.5rem;
}

.no-results-desc {
  color: $medium-gray;
}
</style>
