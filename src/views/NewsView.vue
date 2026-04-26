<template>
  <div class="news-view">
    <div class="page-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="page-title">新闻资讯</h1>
          <p class="page-subtitle">了解茅台最新动态，洞察行业发展趋势</p>
        </div>
      </div>
    </div>

    <section class="news-section section">
      <div class="container">
        <div class="category-tabs">
          <button 
            v-for="category in newsCategories" 
            :key="category.id"
            class="tab-btn"
            :class="{ 'active': activeCategory === category.id }"
            @click="activeCategory = category.id"
          >
            {{ category.name }}
          </button>
        </div>

        <div class="news-grid">
          <article class="news-card" v-for="news in filteredNews" :key="news.id">
            <div class="news-image">
              <img :src="news.image" :alt="news.title" />
              <div class="news-category">{{ getCategoryName(news.category) }}</div>
            </div>
            <div class="news-content">
              <div class="news-meta">
                <span class="news-date">{{ news.date }}</span>
                <span class="news-views">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  {{ formatViews(news.views) }}
                </span>
              </div>
              <h3 class="news-title">{{ news.title }}</h3>
              <p class="news-summary">{{ news.summary }}</p>
              <router-link :to="`/news/${news.id}`" class="read-more">
                阅读全文
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </router-link>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { newsData, newsCategories } from '@/data/news'

const activeCategory = ref('all')

const filteredNews = computed(() => {
  if (activeCategory.value === 'all') {
    return newsData
  }
  return newsData.filter(n => n.category === activeCategory.value)
})

const getCategoryName = (category: string) => {
  const names: Record<string, string> = {
    company: '公司动态',
    industry: '行业资讯',
    event: '活动预告',
    culture: '企业文化'
  }
  return names[category] || '新闻'
}

const formatViews = (views: number) => {
  if (views >= 10000) {
    return (views / 10000).toFixed(1) + '万'
  }
  return views.toString()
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
    content: '新闻资讯';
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

.news-section {
  background: $primary-black;
}

.category-tabs {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 3rem;
}

.tab-btn {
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

.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;

  @include respond-to-max($breakpoint-md) {
    grid-template-columns: 1fr;
  }
}

.news-card {
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);
  overflow: hidden;
  transition: all $transition-normal;
  cursor: pointer;

  &:hover {
    border-color: rgba(212, 175, 55, 0.3);
    transform: translateY(-8px);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);

    .news-image {
      img {
        transform: scale(1.05);
      }
    }
  }
}

.news-image {
  position: relative;
  height: 220px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform $transition-slow;
  }

  .news-category {
    position: absolute;
    top: 1rem;
    left: 1rem;
    padding: 0.4rem 0.8rem;
    background: linear-gradient(135deg, $dark-gold, $gold);
    color: $primary-black;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.05em;
  }
}

.news-content {
  padding: 1.5rem;
}

.news-meta {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 0.75rem;
  color: $medium-gray;
  font-size: 0.85rem;

  .news-views {
    display: flex;
    align-items: center;
    gap: 0.35rem;

    svg {
      width: 14px;
      height: 14px;
    }
  }
}

.news-title {
  font-family: $font-primary;
  font-size: 1.15rem;
  color: $light-gold;
  line-height: 1.4;
  margin-bottom: 0.5rem;
  transition: color $transition-fast;

  .news-card:hover & {
    color: $gold;
  }
}

.news-summary {
  color: $medium-gray;
  font-size: 0.9rem;
  line-height: 1.7;
  margin-bottom: 1rem;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.read-more {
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
</style>
