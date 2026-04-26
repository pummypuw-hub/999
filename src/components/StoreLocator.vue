<template>
  <section class="store-locator section">
    <div class="container">
      <div class="section-title">
        <h2>门店查询</h2>
        <p class="subtitle">STORE LOCATOR</p>
      </div>

      <div class="locator-content">
        <div class="store-list">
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

          <div class="stores-scroll">
            <div 
              v-for="store in filteredStores" 
              :key="store.id"
              class="store-card"
              :class="{ 'active': selectedStore?.id === store.id }"
              @click="selectStore(store)"
            >
              <div class="store-image">
                <img :src="store.image" :alt="store.name" />
                <div class="store-type-badge" :class="store.type">
                  {{ getStoreTypeLabel(store.type) }}
                </div>
              </div>
              <div class="store-details">
                <h4 class="store-name">{{ store.name }}</h4>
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
                    v-for="feature in store.features.slice(0, 3)" 
                    :key="feature"
                    class="feature-tag"
                  >
                    {{ feature }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="map-container">
          <div class="map-placeholder">
            <svg class="map-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <h4 class="map-title">
              {{ selectedStore ? selectedStore.city : '选择门店查看位置' }}
            </h4>
            <p class="map-address" v-if="selectedStore">
              {{ selectedStore.address }}
            </p>
            <div class="map-actions" v-if="selectedStore">
              <router-link to="/reservation" class="outline-btn">
                预约品鉴
              </router-link>
              <a href="#" class="gold-btn">
                导航到店
              </a>
            </div>
            <p class="map-hint" v-else>
              点击左侧门店卡片，查看详细位置信息
            </p>

            <div class="map-markers">
              <div 
                v-for="store in filteredStores" 
                :key="store.id"
                class="map-marker"
                :class="{ 'active': selectedStore?.id === store.id }"
                :style="{ 
                  left: `${getMarkerPosition(store).left}%`,
                  top: `${getMarkerPosition(store).top}%`
                }"
                @click="selectStore(store)"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
                </svg>
                <div class="marker-tooltip">
                  <strong>{{ store.name }}</strong>
                  <small>{{ store.address }}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="view-all-stores">
        <router-link to="/stores" class="outline-btn">
          查看全部门店
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { stores, cities, storeTypes } from '@/data/stores'
import type { Store } from '@/data/stores'

const selectedCity = ref('all')
const selectedType = ref('all')
const selectedStore = ref<Store | null>(null)

const filteredStores = computed(() => {
  let result = stores

  if (selectedCity.value !== 'all') {
    result = result.filter(s => s.city === selectedCity.value)
  }

  if (selectedType.value !== 'all') {
    result = result.filter(s => s.type === selectedType.value)
  }

  return result.slice(0, 4)
})

const filterStores = () => {
  if (filteredStores.value.length > 0 && !selectedStore.value) {
    selectedStore.value = filteredStores.value[0]
  }
}

const selectStore = (store: Store) => {
  selectedStore.value = store
}

const getStoreTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    experience: '文化体验',
    retail: '授权专卖',
    vip: 'VIP品鉴'
  }
  return labels[type] || '门店'
}

const getMarkerPosition = (store: Store) => {
  const baseLat = 35
  const baseLng = 110
  
  const latDiff = (store.latitude - baseLat) * 3
  const lngDiff = (store.longitude - baseLng) * 2
  
  return {
    left: Math.max(15, Math.min(85, 50 + lngDiff)),
    top: Math.max(15, Math.min(85, 50 - latDiff))
  }
}

if (filteredStores.value.length > 0) {
  selectedStore.value = filteredStores.value[0]
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.store-locator {
  background: $primary-black;
}

.locator-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 2rem;

  @include respond-to-max($breakpoint-lg) {
    grid-template-columns: 1fr;
  }
}

.store-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.search-filters {
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);
  padding: 1.5rem;
}

.filter-group {
  &:not(:last-child) {
    margin-bottom: 1.25rem;
  }
}

.filter-label {
  display: block;
  font-family: $font-primary;
  color: $light-gold;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.filter-select {
  width: 100%;
  padding: 0.75rem 1rem;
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
  gap: 0.5rem;
}

.type-btn {
  padding: 0.5rem 1rem;
  background: transparent;
  border: 1px solid rgba(212, 175, 55, 0.2);
  color: $medium-gray;
  font-size: 0.85rem;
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

.stores-scroll {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-height: 500px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.store-card {
  display: flex;
  gap: 1rem;
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);
  padding: 1rem;
  cursor: pointer;
  transition: all $transition-fast;

  &:hover {
    border-color: rgba(212, 175, 55, 0.3);
  }

  &.active {
    border-color: $gold;
    background: rgba(212, 175, 55, 0.05);
  }

  @include respond-to-max($breakpoint-md) {
    flex-direction: column;
  }
}

.store-image {
  position: relative;
  flex-shrink: 0;
  width: 120px;
  height: 90px;
  overflow: hidden;

  @include respond-to-max($breakpoint-md) {
    width: 100%;
    height: 140px;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .store-type-badge {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    padding: 0.2rem 0.5rem;
    font-size: 0.65rem;
    letter-spacing: 0.05em;

    &.experience {
      background: rgba(212, 175, 55, 0.9);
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
  flex: 1;
  min-width: 0;
}

.store-name {
  font-family: $font-primary;
  font-size: 1rem;
  color: $light-gold;
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.store-info {
  margin-bottom: 0.5rem;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
  font-size: 0.8rem;
  color: $medium-gray;

  .info-icon {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    margin-top: 1px;
    color: $dark-gold;
  }

  .info-text {
    line-height: 1.4;
  }
}

.store-features {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.feature-tag {
  padding: 0.15rem 0.5rem;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.15);
  font-size: 0.7rem;
  color: $dark-gold;
}

.map-container {
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);
  position: relative;
  min-height: 400px;
}

.map-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 400px;
  padding: 2rem;
  text-align: center;
  position: relative;
  background: linear-gradient(135deg, 
    rgba(10, 10, 10, 0.8) 0%,
    rgba(26, 26, 26, 0.9) 100%
  );

  &::before {
    content: '';
    position: absolute;
    inset: 1rem;
    border: 1px dashed rgba(212, 175, 55, 0.15);
    pointer-events: none;
  }
}

.map-icon {
  width: 80px;
  height: 80px;
  color: rgba(212, 175, 55, 0.3);
  margin-bottom: 1rem;
}

.map-title {
  font-family: $font-primary;
  font-size: 1.25rem;
  color: $light-gold;
  margin-bottom: 0.5rem;
}

.map-address {
  color: $medium-gray;
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
  max-width: 300px;
}

.map-hint {
  color: rgba(212, 175, 55, 0.5);
  font-size: 0.85rem;
}

.map-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}

.map-markers {
  position: absolute;
  inset: 2rem;
  pointer-events: none;
}

.map-marker {
  position: absolute;
  width: 32px;
  height: 32px;
  color: $dark-gold;
  transform: translate(-50%, -50%);
  cursor: pointer;
  pointer-events: auto;
  transition: transform $transition-fast;

  svg {
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
  }

  &.active {
    color: $gold;
    transform: translate(-50%, -50%) scale(1.3);

    .marker-tooltip {
      opacity: 1;
      visibility: visible;
      transform: translateX(-50%) translateY(0);
    }
  }

  &:hover {
    color: $gold;

    .marker-tooltip {
      opacity: 1;
      visibility: visible;
    }
  }
}

.marker-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(5px);
  background: $primary-black;
  border: 1px solid rgba(212, 175, 55, 0.3);
  padding: 0.5rem 0.75rem;
  min-width: 150px;
  text-align: left;
  opacity: 0;
  visibility: hidden;
  transition: all $transition-fast;
  z-index: 10;

  strong {
    display: block;
    color: $light-gold;
    font-size: 0.8rem;
    margin-bottom: 0.25rem;
  }

  small {
    display: block;
    color: $medium-gray;
    font-size: 0.7rem;
    line-height: 1.3;
  }

  &::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 6px solid transparent;
    border-top-color: rgba(212, 175, 55, 0.3);
  }
}

.view-all-stores {
  text-align: center;
  margin-top: 2rem;
}
</style>
