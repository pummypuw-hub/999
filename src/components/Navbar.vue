<template>
  <header 
    class="navbar"
    :class="{ 'scrolled': isScrolled, 'mobile-menu-open': isMobileMenuOpen }"
  >
    <div class="container navbar-container">
      <router-link to="/" class="logo" @click="closeMobileMenu">
        <span class="logo-icon">茅</span>
        <span class="logo-text">
          <span class="logo-cn">贵州茅台</span>
          <span class="logo-en">KWEICHOW MOUTAI</span>
        </span>
      </router-link>

      <nav class="nav-menu">
        <ul class="nav-list">
          <li class="nav-item" v-for="item in navItems" :key="item.path">
            <router-link 
              :to="item.path" 
              class="nav-link"
              :class="{ 'active': isActive(item.path) }"
            >
              {{ item.name }}
            </router-link>
          </li>
        </ul>
      </nav>

      <div class="nav-actions">
        <router-link to="/member" class="member-btn" @click="closeMobileMenu">
          <svg class="member-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span class="member-text">会员中心</span>
        </router-link>

        <button 
          class="mobile-menu-toggle"
          @click="toggleMobileMenu"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Toggle navigation menu"
        >
          <span class="hamburger">
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
          </span>
        </button>
      </div>
    </div>

    <div class="mobile-menu-overlay" v-if="isMobileMenuOpen" @click="closeMobileMenu"></div>

    <div class="mobile-menu" v-if="isMobileMenuOpen">
      <nav class="mobile-nav">
        <ul class="mobile-nav-list">
          <li class="mobile-nav-item" v-for="item in navItems" :key="item.path">
            <router-link 
              :to="item.path" 
              class="mobile-nav-link"
              :class="{ 'active': isActive(item.path) }"
              @click="closeMobileMenu"
            >
              <span class="nav-text">{{ item.name }}</span>
              <svg class="nav-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 18l6-6-6-6"></path>
              </svg>
            </router-link>
          </li>
          <li class="mobile-nav-item mobile-member-item">
            <router-link 
              to="/member" 
              class="mobile-nav-link mobile-member-link"
              @click="closeMobileMenu"
            >
              <svg class="member-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span class="nav-text">会员中心</span>
              <svg class="nav-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 18l6-6-6-6"></path>
              </svg>
            </router-link>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navItems = [
  { path: '/', name: '首页' },
  { path: '/products', name: '产品中心' },
  { path: '/story', name: '品牌故事' },
  { path: '/news', name: '新闻资讯' },
  { path: '/stores', name: '门店查询' },
  { path: '/reservation', name: '预约品鉴' }
]

const isActive = (path: string) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 30
}

const toggleMobileMenu = async () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  
  await nextTick()
  
  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
    document.body.style.position = 'fixed'
    document.body.style.width = '100%'
  } else {
    document.body.style.overflow = ''
    document.body.style.position = ''
    document.body.style.width = ''
  }
}

const closeMobileMenu = async () => {
  if (!isMobileMenuOpen.value) return
  
  isMobileMenuOpen.value = false
  
  await nextTick()
  
  document.body.style.overflow = ''
  document.body.style.position = ''
  document.body.style.width = ''
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
  document.body.style.position = ''
  document.body.style.width = ''
})
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  padding: 0.875rem 0;
  transition: all $transition-normal;
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);

  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent);
    opacity: 0;
    transition: opacity $transition-normal;
  }

  &.scrolled {
    background: rgba(10, 10, 10, 0.95);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    padding: 0.625rem 0;
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.4);

    &::before {
      opacity: 1;
    }
  }

  &.mobile-menu-open {
    background: rgba(10, 10, 10, 0.98);
  }
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: $white;
  position: relative;
  z-index: 10;

  .logo-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    background: linear-gradient(135deg, $dark-gold, $gold);
    border-radius: 50%;
    font-family: $font-primary;
    font-size: 1.35rem;
    font-weight: 700;
    color: $primary-black;
    box-shadow: 0 0 15px rgba(212, 175, 55, 0.4);
    flex-shrink: 0;
  }

  .logo-text {
    display: flex;
    flex-direction: column;
    line-height: 1.15;

    .logo-cn {
      font-family: $font-primary;
      font-size: 1.1rem;
      font-weight: 600;
      color: $light-gold;
      letter-spacing: 0.03em;
    }

    .logo-en {
      font-family: $font-secondary;
      font-size: 0.6rem;
      color: $medium-gray;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-top: 0.1rem;
    }
  }
}

.nav-menu {
  display: none;

  @include respond-to($breakpoint-lg) {
    display: block;
    position: relative;
    z-index: 5;
  }
}

.nav-list {
  display: flex;
  list-style: none;
  gap: 0.25rem;
}

.nav-item {
  position: relative;
}

.nav-link {
  display: block;
  padding: 0.625rem 0.875rem;
  color: $light-gray;
  text-decoration: none;
  font-family: $font-primary;
  font-size: 0.9rem;
  letter-spacing: 0.03em;
  transition: all $transition-fast;
  position: relative;
  border-radius: 4px;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 2px;
    background: $gold;
    transition: all $transition-normal;
    transform: translateX(-50%);
    border-radius: 1px;
  }

  &:hover {
    color: $gold;
    background: rgba(212, 175, 55, 0.05);

    &::after {
      width: 50%;
    }
  }

  &.active {
    color: $light-gold;

    &::after {
      width: 70%;
    }
  }
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  position: relative;
  z-index: 10;
}

.member-btn {
  display: none;

  @include respond-to($breakpoint-lg) {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    color: $gold;
    text-decoration: none;
    font-family: $font-primary;
    font-size: 0.85rem;
    border: 1px solid rgba(212, 175, 55, 0.5);
    border-radius: 4px;
    transition: all $transition-fast;
    white-space: nowrap;

    .member-icon {
      width: 16px;
      height: 16px;
    }

    &:hover {
      background: $gold;
      color: $primary-black;
      border-color: $gold;
    }
  }
}

.mobile-menu-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  background: transparent;
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 4px;
  cursor: pointer;
  position: relative;
  z-index: 100;
  transition: all $transition-fast;

  &:hover {
    border-color: $gold;
    background: rgba(212, 175, 55, 0.05);
  }

  @include respond-to($breakpoint-lg) {
    display: none;
  }
}

.hamburger {
  position: relative;
  width: 20px;
  height: 16px;
}

.hamburger-line {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: $light-gold;
  transition: all $transition-fast;
  border-radius: 1px;

  &:nth-child(1) {
    top: 0;
  }

  &:nth-child(2) {
    top: 50%;
    transform: translateY(-50%);
  }

  &:nth-child(3) {
    bottom: 0;
  }

  .mobile-menu-open & {
    &:nth-child(1) {
      top: 50%;
      transform: translateY(-50%) rotate(45deg);
    }

    &:nth-child(2) {
      opacity: 0;
      transform: translateX(-10px);
    }

    &:nth-child(3) {
      bottom: 50%;
      transform: translateY(50%) rotate(-45deg);
    }
  }
}

.mobile-menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
  z-index: 9998;
  animation: fadeIn 0.2s ease-out;
}

.mobile-menu {
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(10, 10, 10, 0.98);
  overflow-y: auto;
  z-index: 9999;
  animation: slideUp 0.3s ease-out;

  @include respond-to($breakpoint-lg) {
    display: none;
  }
}

.mobile-nav {
  padding: 0.5rem 1rem 2rem;
}

.mobile-nav-list {
  list-style: none;
}

.mobile-nav-item {
  border-bottom: 1px solid rgba(212, 175, 55, 0.08);

  &:last-child {
    border-bottom: none;
  }

  &.mobile-member-item {
    margin-top: 0.5rem;
    border-top: 1px solid rgba(212, 175, 55, 0.15);
    border-bottom: none;
    padding-top: 0.5rem;
  }
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0.5rem;
  color: $light-gray;
  text-decoration: none;
  font-family: $font-primary;
  font-size: 1.05rem;
  letter-spacing: 0.03em;
  transition: all $transition-fast;
  border-radius: 4px;

  &:hover,
  &:active {
    background: rgba(212, 175, 55, 0.05);
    color: $gold;
  }

  &.active {
    color: $gold;
    background: rgba(212, 175, 55, 0.08);

    .nav-text {
      font-weight: 600;
    }
  }

  .nav-text {
    flex: 1;
  }

  .nav-arrow {
    width: 18px;
    height: 18px;
    color: $medium-gray;
    transition: color $transition-fast;
  }

  &:hover .nav-arrow,
  &.active .nav-arrow {
    color: $gold;
  }

  .member-icon {
    width: 20px;
    height: 20px;
    margin-right: 0.75rem;
    color: $gold;
  }

  &.mobile-member-link {
    color: $gold;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
