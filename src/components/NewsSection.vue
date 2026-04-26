<template>
  <section class="news-section section">
    <div class="container">
      <div class="section-header">
        <div class="section-title">
          <h2>新闻资讯</h2>
          <p class="subtitle">LATEST NEWS</p>
        </div>
        <router-link to="/news" class="view-more-link">
          查看更多
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </router-link>
      </div>

      <div class="news-grid">
        <article class="news-card featured" v-if="featuredNews">
          <div class="news-image">
            <img :src="featuredNews.image" :alt="featuredNews.title" />
            <div class="news-category">{{ getCategoryName(featuredNews.category) }}</div>
          </div>
          <div class="news-content">
            <div class="news-meta">
              <span class="news-date">{{ featuredNews.date }}</span>
              <span class="news-views">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                {{ formatViews(featuredNews.views) }}
              </span>
            </div>
            <h3 class="news-title">{{ featuredNews.title }}</h3>
            <p class="news-summary">{{ featuredNews.summary }}</p>
            <router-link :to="`/news/${featuredNews.id}`" class="read-more">
              阅读全文
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </router-link>
          </div>
        </article>

        <div class="news-secondary">
          <article class="news-card" v-for="news in secondaryNews" :key="news.id">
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
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { newsData } from '@/data/news'

const featuredNews = computed(() => newsData[0])
const secondaryNews = computed(() => newsData.slice(1, 5))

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

.news-section {
  background: $secondary-black;
}

.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 3rem;

  @include respond-to-max($breakpoint-md) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
}

.view-more-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: $gold;
  text-decoration: none;
  font-family: $font-primary;
  font-size: 0.95rem;
  transition: gap $transition-fast;

  svg {
    width: 18px;
    height: 18px;
  }

  &:hover {
    gap: 0.75rem;
  }
}

.news-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  @include respond-to-max($breakpoint-lg) {
    grid-template-columns: 1fr;
  }
}

.news-card {
  background: $primary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);
  overflow: hidden;
  transition: all $transition-normal;
  cursor: pointer;

  &:hover {
    border-color: rgba(212, 175, 55, 0.3);
    transform: translateY(-4px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);

    .news-image {
      img {
        transform: scale(1.05);
      }
    }
  }

  &.featured {
    grid-column: 1;
    grid-row: 1 / span 2;
    display: flex;
    flex-direction: column;

    @include respond-to-max($breakpoint-lg) {
      grid-row: auto;
    }

    .news-image {
      height: 300px;

      @include respond-to-max($breakpoint-md) {
        height: 220px;
      }
    }

    .news-content {
      flex: 1;
    }

    .news-title {
      font-size: 1.5rem;

      @include respond-to-max($breakpoint-md) {
        font-size: 1.25rem;
      }
    }
  }
}

.news-image {
  position: relative;
  height: 180px;
  overflow: hidden;

  @include respond-to-max($breakpoint-md) {
    height: 160px;
  }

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
    padding: 0.35rem 0.85rem;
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
  font-size: 1.1rem;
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

.news-secondary {
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 2rem;

  @include respond-to-max($breakpoint-lg) {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: auto;
  }

  @include respond-to-max($breakpoint-md) {
    grid-template-columns: 1fr;
  }
}
</style>
