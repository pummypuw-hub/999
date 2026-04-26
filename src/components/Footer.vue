<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          <div class="logo">
            <span class="logo-icon">茅</span>
            <div class="logo-text">
              <span class="logo-cn">贵州茅台</span>
              <span class="logo-en">KWEICHOW MOUTAI</span>
            </div>
          </div>
          <p class="brand-desc">
            国酒茅台，千年匠心传承。源自贵州茅台镇，以独特的酱香型风味享誉世界，承载中华千年酒文化精髓。
          </p>
          <div class="social-links">
            <a href="#" class="social-link" aria-label="微信">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 19c-1.4 0-2.8-.8-3.5-2h-7c-1.1 0-2-.9-2-2v-6c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v6c0 1.1-.9 2-2 2h-1.5c-.7 1.2-2.1 2-3.5 2z"></path>
                <circle cx="8.5" cy="10.5" r="1"></circle>
                <circle cx="15.5" cy="10.5" r="1"></circle>
              </svg>
            </a>
            <a href="#" class="social-link" aria-label="微博">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
            <a href="#" class="social-link" aria-label="抖音">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 19V5l5 3v11a4 4 0 1 1-5-3.6"></path>
                <path d="M14 8a4 4 0 0 0 4 4"></path>
              </svg>
            </a>
          </div>
        </div>

        <div class="footer-links">
          <div class="footer-column">
            <h4 class="column-title">产品中心</h4>
            <ul class="column-links">
              <li><router-link to="/products">经典系列</router-link></li>
              <li><router-link to="/products">陈年珍藏</router-link></li>
              <li><router-link to="/products">生肖纪念</router-link></li>
              <li><router-link to="/products">定制服务</router-link></li>
            </ul>
          </div>

          <div class="footer-column">
            <h4 class="column-title">品牌文化</h4>
            <ul class="column-links">
              <li><router-link to="/story">品牌故事</router-link></li>
              <li><router-link to="/story">历史传承</router-link></li>
              <li><router-link to="/news">新闻资讯</router-link></li>
              <li><a href="#">企业责任</a></li>
            </ul>
          </div>

          <div class="footer-column">
            <h4 class="column-title">客户服务</h4>
            <ul class="column-links">
              <li><router-link to="/stores">门店查询</router-link></li>
              <li><router-link to="/reservation">预约品鉴</router-link></li>
              <li><router-link to="/member">会员中心</router-link></li>
              <li><a href="#">正品验证</a></li>
            </ul>
          </div>

          <div class="footer-column">
            <h4 class="column-title">联系我们</h4>
            <div class="contact-info">
              <div class="contact-item">
                <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>400-888-8888</span>
              </div>
              <div class="contact-item">
                <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>service@maotai.com</span>
              </div>
              <div class="contact-item">
                <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>贵州省贵阳市观山湖区</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="bottom-left">
          <p class="copyright">
            &copy; 2024 贵州茅台酒厂（集团）有限责任公司 版权所有
          </p>
          <p class="icp">
            黔ICP备XXXXXXXX号 | 黔公网安备 XXXXXXXXXXX号
          </p>
        </div>
        <div class="bottom-right">
          <a href="#" class="bottom-link">隐私政策</a>
          <a href="#" class="bottom-link">使用条款</a>
          <a href="#" class="bottom-link">网站地图</a>
        </div>
      </div>
    </div>

    <div class="chinese-decoration footer-decoration">酒</div>
  </footer>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.footer {
  background: $secondary-black;
  position: relative;
  overflow: hidden;
  padding-top: 4rem;
  padding-bottom: 2rem;

  @include respond-to($breakpoint-md) {
    padding-top: 5rem;
  }
}

.footer-decoration {
  right: -5rem;
  bottom: -2rem;
  font-size: 20rem;
  opacity: 0.03;
  user-select: none;
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  margin-bottom: 3rem;

  @include respond-to($breakpoint-md) {
    grid-template-columns: 1.2fr 2fr;
    gap: 4rem;
  }
}

.footer-brand {
  max-width: 380px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;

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
    }

    .logo-en {
      font-size: 0.65rem;
      color: $medium-gray;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
  }
}

.brand-desc {
  color: $medium-gray;
  font-size: 0.95rem;
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 50%;
  color: $medium-gray;
  transition: all $transition-fast;

  svg {
    width: 20px;
    height: 20px;
  }

  &:hover {
    background: $gold;
    border-color: $gold;
    color: $primary-black;
  }
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;

  @include respond-to($breakpoint-lg) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.footer-column {
  .column-title {
    font-family: $font-primary;
    font-size: 1.1rem;
    color: $light-gold;
    margin-bottom: 1.5rem;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -0.5rem;
      width: 30px;
      height: 2px;
      background: $gold;
    }
  }
}

.column-links {
  list-style: none;

  li {
    margin-bottom: 0.75rem;
  }

  a,
  router-link {
    color: $medium-gray;
    text-decoration: none;
    font-size: 0.95rem;
    transition: color $transition-fast;

    &:hover {
      color: $gold;
    }
  }
}

.contact-info {
  .contact-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
    color: $medium-gray;
    font-size: 0.9rem;

    .contact-icon {
      width: 18px;
      height: 18px;
      color: $dark-gold;
      flex-shrink: 0;
    }
  }
}

.footer-bottom {
  border-top: 1px solid rgba(212, 175, 55, 0.1);
  padding-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @include respond-to($breakpoint-md) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.bottom-left {
  .copyright,
  .icp {
    color: $medium-gray;
    font-size: 0.85rem;
    margin: 0;
    line-height: 1.6;
  }
}

.bottom-right {
  display: flex;
  gap: 1.5rem;

  .bottom-link {
    color: $medium-gray;
    text-decoration: none;
    font-size: 0.85rem;
    transition: color $transition-fast;

    &:hover {
      color: $gold;
    }
  }
}
</style>
