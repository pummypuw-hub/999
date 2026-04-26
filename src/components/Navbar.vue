<template>
  <header 
    class="navbar"
    :class="{ 'scrolled': isScrolled, 'mobile-menu-open': isMobileMenuOpen }"
  >
    <div class="container navbar-container">
      <router-link to="/" class="logo">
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
        <router-link to="/member" class="member-btn">
          <svg class="member-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span>会员中心</span>
        </router-link>

        <button 
          class="mobile-menu-toggle"
          @click="toggleMobileMenu"
          aria-label="Toggle menu"
        >
          <span class="hamburger">
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
          </span>
        </button>
      </div>
    </div>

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
              {{ item.name }}
            </router-link>
          </li>
          <li class="mobile-nav-item">
            <router-link 
              to="/member" 
              class="mobile-nav-link mobile-member-link"
              @click="closeMobileMenu"
            >
              <svg class="member-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              会员中心
            </router-link>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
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
  isScrolled.value = window.scrollY > 50
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : ''
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
})
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: $z-navigation;
  padding: 1rem 0;
  transition: all $transition-normal;
  background: transparent;

  &.scrolled {
    background: rgba(10, 10, 10, 0.95);
    backdrop-filter: blur(10px);
    padding: 0.75rem 0;
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
  }

  &.mobile-menu-open {
    background: rgba(10, 10, 10, 0.98);
  }
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 1rem;
  text-decoration: none;
  color: $white;

  .logo-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, $dark-gold, $gold);
    border-radius: 50%;
    font-family: $font-primary;
    font-size: 1.5rem;
    font-weight: 700;
    color: $primary-black;
    box-shadow: 0 0 20px rgba(212, 175, 55, 0.3);
  }

  .logo-text {
    display: flex;
    flex-direction: column;
    line-height: 1.2;

    .logo-cn {
      font-family: $font-primary;
      font-size: 1.25rem;
      font-weight: 600;
      color: $light-gold;
      letter-spacing: 0.05em;
    }

    .logo-en {
      font-family: $font-secondary;
      font-size: 0.65rem;
      color: $medium-gray;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
  }
}

.nav-menu {
  display: none;

  @include respond-to($breakpoint-lg) {
    display: block;
  }
}

.nav-list {
  display: flex;
  list-style: none;
  gap: 0.5rem;
}

.nav-item {
  position: relative;
}

.nav-link {
  display: block;
  padding: 0.75rem 1rem;
  color: $light-gray;
  text-decoration: none;
  font-family: $font-primary;
  font-size: 0.95rem;
  letter-spacing: 0.05em;
  transition: color $transition-fast;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, $gold, transparent);
    transition: all $transition-normal;
    transform: translateX(-50%);
  }

  &:hover,
  &.active {
    color: $gold;

    &::after {
      width: 60%;
    }
  }

  &.active {
    color: $light-gold;

    &::after {
      width: 80%;
    }
  }
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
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
    font-size: 0.9rem;
    border: 1px solid $gold;
    border-radius: 2px;
    transition: all $transition-fast;

    .member-icon {
      width: 18px;
      height: 18px;
    }

    &:hover {
      background: $gold;
      color: $primary-black;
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
  border: none;
  cursor: pointer;

  @include respond-to($breakpoint-lg) {
    display: none;
  }
}

.hamburger {
  position: relative;
  width: 24px;
  height: 18px;
}

.hamburger-line {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: $light-gold;
  transition: all $transition-fast;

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
    }

    &:nth-child(3) {
      bottom: 50%;
      transform: translateY(50%) rotate(-45deg);
    }
  }
}

.mobile-menu {
  position: fixed;
  top: 76px;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(10, 10, 10, 0.98);
  overflow-y: auto;
  animation: slideDown $transition-normal ease-out;

  @include respond-to($breakpoint-lg) {
    display: none;
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.mobile-nav {
  padding: 1rem;
}

.mobile-nav-list {
  list-style: none;
}

.mobile-nav-item {
  border-bottom: 1px solid rgba(212, 175, 55, 0.1);

  &:last-child {
    border-bottom: none;
  }
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  padding: 1.25rem 0;
  color: $light-gray;
  text-decoration: none;
  font-family: $font-primary;
  font-size: 1.1rem;
  letter-spacing: 0.05em;
  transition: color $transition-fast;

  &:hover,
  &.active {
    color: $gold;
  }

  .member-icon {
    width: 20px;
    height: 20px;
    margin-right: 0.75rem;
  }
}

.mobile-member-link {
  color: $gold;
}
</style>
