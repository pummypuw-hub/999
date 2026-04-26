<template>
  <div class="member-view">
    <div class="page-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="page-title">会员中心</h1>
          <p class="page-subtitle">加入茅台会员，尊享专属服务与特权</p>
        </div>
      </div>
    </div>

    <section class="member-section section">
      <div class="container">
        <div class="login-section" v-if="!isLoggedIn">
          <div class="login-content">
            <div class="login-info">
              <h2 class="info-title">加入茅台会员</h2>
              <p class="info-desc">
                成为茅台会员，尊享专属品鉴服务、限量产品优先购买权、积分兑换等多项特权。立即注册，开启您的国酒品鉴之旅。
              </p>
              <div class="member-benefits">
                <div class="benefit-item">
                  <div class="benefit-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                    </svg>
                  </div>
                  <div class="benefit-text">
                    <span class="benefit-name">专属品鉴</span>
                    <span class="benefit-desc">会员专属品鉴活动优先参与</span>
                  </div>
                </div>
                <div class="benefit-item">
                  <div class="benefit-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  </div>
                  <div class="benefit-text">
                    <span class="benefit-name">积分奖励</span>
                    <span class="benefit-desc">消费累计积分，兑换好礼</span>
                  </div>
                </div>
                <div class="benefit-item">
                  <div class="benefit-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                  </div>
                  <div class="benefit-text">
                    <span class="benefit-name">优先购买</span>
                    <span class="benefit-desc">限量产品优先购买权</span>
                  </div>
                </div>
                <div class="benefit-item">
                  <div class="benefit-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="8" r="7"></circle>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                    </svg>
                  </div>
                  <div class="benefit-text">
                    <span class="benefit-name">专属客服</span>
                    <span class="benefit-desc">VIP专属客服服务</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="login-form-wrapper">
              <div class="form-tabs">
                <button 
                  class="tab-btn"
                  :class="{ 'active': activeTab === 'login' }"
                  @click="activeTab = 'login'"
                >
                  登录
                </button>
                <button 
                  class="tab-btn"
                  :class="{ 'active': activeTab === 'register' }"
                  @click="activeTab = 'register'"
                >
                  注册
                </button>
              </div>

              <form class="login-form" v-if="activeTab === 'login'" @submit.prevent="handleLogin">
                <div class="form-group">
                  <label class="form-label">手机号码 <span class="required">*</span></label>
                  <input 
                    v-model="loginForm.phone" 
                    type="tel" 
                    class="form-input"
                    :class="{ 'error': loginPhoneError }"
                    placeholder="请输入11位手机号码"
                    maxlength="11"
                    @input="validateLoginPhone"
                    @blur="validateLoginPhone"
                    required
                  />
                  <div v-if="loginPhoneError" class="error-message">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {{ loginPhoneError }}
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">密码</label>
                  <input 
                    v-model="loginForm.password" 
                    type="password" 
                    class="form-input"
                    placeholder="请输入密码"
                    required
                  />
                </div>
                <div class="form-options">
                  <label class="checkbox-label">
                    <input type="checkbox" v-model="loginForm.remember" class="checkbox-input" />
                    <span class="checkbox-custom"></span>
                    <span class="checkbox-text">记住我</span>
                  </label>
                  <a href="#" class="forgot-link">忘记密码？</a>
                </div>
                <button type="submit" class="submit-btn gold-btn">
                  登录
                </button>
                <div class="other-login">
                  <span class="other-label">其他登录方式</span>
                  <div class="login-icons">
                    <button type="button" class="login-icon-btn">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-7.062-6.122zm-1.834 2.58c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982zm4.857 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
                      </svg>
                    </button>
                    <button type="button" class="login-icon-btn">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.283 10.356h-8.327v3.451h4.792c-.446 2.193-2.313 3.453-4.792 3.453a5.27 5.27 0 0 1-5.279-5.28 5.27 5.27 0 0 1 5.279-5.279c1.259 0 2.397.447 3.29 1.178l2.6-2.599c-1.584-1.38-3.615-2.233-5.89-2.233a8.908 8.908 0 0 0-8.934 8.934 8.907 8.907 0 0 0 8.934 8.934c4.467 0 8.529-3.249 8.529-8.934 0-.528-.081-1.097-.202-1.625z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </form>

              <form class="register-form" v-else @submit.prevent="handleRegister">
                <div class="form-group">
                  <label class="form-label">手机号码 <span class="required">*</span></label>
                  <input 
                    v-model="registerForm.phone" 
                    type="tel" 
                    class="form-input"
                    :class="{ 'error': registerPhoneError }"
                    placeholder="请输入11位手机号码"
                    maxlength="11"
                    @input="validateRegisterPhone"
                    @blur="validateRegisterPhone"
                    required
                  />
                  <div v-if="registerPhoneError" class="error-message">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {{ registerPhoneError }}
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">验证码 <span class="required">*</span></label>
                  <div class="code-input-group">
                    <input 
                      v-model="registerForm.code" 
                      type="text" 
                      class="form-input"
                      placeholder="请输入验证码"
                      required
                    />
                    <button 
                      type="button" 
                      class="code-btn"
                      :disabled="isSendingCode"
                      @click="sendCode"
                    >
                      {{ codeBtnText }}
                    </button>
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">设置密码 <span class="required">*</span></label>
                  <input 
                    v-model="registerForm.password" 
                    type="password" 
                    class="form-input"
                    placeholder="请设置6-20位密码"
                    required
                  />
                </div>
                <div class="form-group">
                  <label class="form-label">确认密码 <span class="required">*</span></label>
                  <input 
                    v-model="registerForm.confirmPassword" 
                    type="password" 
                    class="form-input"
                    placeholder="请再次输入密码"
                    required
                  />
                </div>
                <div class="form-agreement">
                  <label class="checkbox-label">
                    <input 
                      type="checkbox" 
                      v-model="registerForm.agreed"
                      class="checkbox-input"
                      required
                    />
                    <span class="checkbox-custom"></span>
                    <span class="checkbox-text">
                      我已阅读并同意 <a href="#">《会员服务协议》</a> 和 <a href="#">《隐私政策》</a>
                    </span>
                  </label>
                </div>
                <button type="submit" class="submit-btn gold-btn">
                  立即注册
                </button>
              </form>
            </div>
          </div>
        </div>

        <div class="member-dashboard" v-else>
          <div class="member-profile">
            <div class="profile-header">
              <div class="avatar">
                <span class="avatar-text">{{ memberInfo.name.charAt(0) }}</span>
              </div>
              <div class="profile-info">
                <h3 class="member-name">{{ memberInfo.name }}</h3>
                <div class="member-level">
                  <span class="level-badge">{{ memberInfo.level }}</span>
                  <span class="level-progress">距离下一等级还需 {{ memberInfo.nextLevelPoints }} 积分</span>
                </div>
              </div>
            </div>
            <div class="profile-stats">
              <div class="stat-item">
                <span class="stat-value">{{ memberInfo.points }}</span>
                <span class="stat-label">可用积分</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ memberInfo.orders }}</span>
                <span class="stat-label">累计订单</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ memberInfo.coupons }}</span>
                <span class="stat-label">可用优惠券</span>
              </div>
            </div>
          </div>

          <div class="member-services">
            <h3 class="services-title">会员服务</h3>
            <div class="services-grid">
              <div class="service-item" v-for="service in memberServices" :key="service.id">
                <div class="service-icon" :style="{ background: service.bgColor }">
                  <svg v-html="service.icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"></svg>
                </div>
                <span class="service-name">{{ service.name }}</span>
              </div>
            </div>
          </div>

          <div class="quick-actions">
            <h3 class="actions-title">快捷入口</h3>
            <div class="actions-grid">
              <router-link to="/reservation" class="action-item">
                <div class="action-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                </div>
                <span class="action-name">预约品鉴</span>
              </router-link>
              <router-link to="/stores" class="action-item">
                <div class="action-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <span class="action-name">门店查询</span>
              </router-link>
              <router-link to="/products" class="action-item">
                <div class="action-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                  </svg>
                </div>
                <span class="action-name">产品中心</span>
              </router-link>
              <router-link to="/news" class="action-item">
                <div class="action-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                </div>
                <span class="action-name">新闻资讯</span>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const isLoggedIn = ref(false)
const activeTab = ref<'login' | 'register'>('login')
const isSendingCode = ref(false)
const codeCountdown = ref(0)
const loginPhoneError = ref('')
const registerPhoneError = ref('')

const phoneRegex = /^1[3-9]\d{9}$/

const validateLoginPhone = () => {
  const phone = loginForm.phone.trim()
  
  if (!phone) {
    loginPhoneError.value = ''
    return
  }
  
  if (phone.length !== 11) {
    loginPhoneError.value = `请输入11位手机号码（已输入${phone.length}位）`
    return
  }
  
  if (!/^\d+$/.test(phone)) {
    loginPhoneError.value = '手机号码只能包含数字'
    return
  }
  
  if (!phoneRegex.test(phone)) {
    loginPhoneError.value = '请输入正确的手机号码格式'
    return
  }
  
  loginPhoneError.value = ''
}

const validateRegisterPhone = () => {
  const phone = registerForm.phone.trim()
  
  if (!phone) {
    registerPhoneError.value = ''
    return
  }
  
  if (phone.length !== 11) {
    registerPhoneError.value = `请输入11位手机号码（已输入${phone.length}位）`
    return
  }
  
  if (!/^\d+$/.test(phone)) {
    registerPhoneError.value = '手机号码只能包含数字'
    return
  }
  
  if (!phoneRegex.test(phone)) {
    registerPhoneError.value = '请输入正确的手机号码格式'
    return
  }
  
  registerPhoneError.value = ''
}

const loginForm = reactive({
  phone: '',
  password: '',
  remember: false
})

const registerForm = reactive({
  phone: '',
  code: '',
  password: '',
  confirmPassword: '',
  agreed: false
})

const memberInfo = ref({
  name: '茅台会员',
  level: '黄金会员',
  points: 12580,
  nextLevelPoints: 7420,
  orders: 28,
  coupons: 5
})

const memberServices = [
  {
    id: 1,
    name: '积分商城',
    bgColor: 'linear-gradient(135deg, #d4af37, #b8860b)',
    icon: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>'
  },
  {
    id: 2,
    name: '我的订单',
    bgColor: 'linear-gradient(135deg, #6495ed, #4169e1)',
    icon: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>'
  },
  {
    id: 3,
    name: '我的收藏',
    bgColor: 'linear-gradient(135deg, #ff6b6b, #ee5a5a)',
    icon: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>'
  },
  {
    id: 4,
    name: '收货地址',
    bgColor: 'linear-gradient(135deg, #32cd32, #228b22)',
    icon: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>'
  },
  {
    id: 5,
    name: '账户设置',
    bgColor: 'linear-gradient(135deg, #9370db, #8a2be2)',
    icon: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>'
  },
  {
    id: 6,
    name: '联系客服',
    bgColor: 'linear-gradient(135deg, #ff9500, #ff6600)',
    icon: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>'
  }
]

const codeBtnText = ref('获取验证码')

const handleLogin = () => {
  validateLoginPhone()
  
  if (!loginForm.phone.trim()) {
    alert('请输入手机号码')
    return
  }
  
  if (loginPhoneError.value) {
    alert(loginPhoneError.value)
    return
  }
  
  if (!loginForm.password) {
    alert('请输入密码')
    return
  }
  
  isLoggedIn.value = true
}

const handleRegister = () => {
  validateRegisterPhone()
  
  if (!registerForm.phone.trim()) {
    alert('请输入手机号码')
    return
  }
  
  if (registerPhoneError.value) {
    alert(registerPhoneError.value)
    return
  }
  
  if (!registerForm.code) {
    alert('请输入验证码')
    return
  }
  
  if (!registerForm.password) {
    alert('请设置密码')
    return
  }
  
  if (registerForm.password !== registerForm.confirmPassword) {
    alert('两次输入的密码不一致')
    return
  }
  
  if (!registerForm.agreed) {
    alert('请先阅读并同意服务协议')
    return
  }
  
  isLoggedIn.value = true
}

const sendCode = () => {
  if (isSendingCode.value) return
  
  isSendingCode.value = true
  codeCountdown.value = 60
  
  const timer = setInterval(() => {
    codeCountdown.value--
    codeBtnText.value = `${codeCountdown.value}s`
    
    if (codeCountdown.value <= 0) {
      clearInterval(timer)
      isSendingCode.value = false
      codeBtnText.value = '获取验证码'
    }
  }, 1000)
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
    content: '会员中心';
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

.member-section {
  background: $primary-black;
}

.login-section {
  max-width: 1000px;
  margin: 0 auto;
}

.login-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;

  @include respond-to-max($breakpoint-lg) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.login-info {
  .info-title {
    font-family: $font-primary;
    font-size: 1.75rem;
    color: $light-gold;
    margin-bottom: 1rem;
  }

  .info-desc {
    color: $medium-gray;
    line-height: 1.8;
    margin-bottom: 2rem;
  }
}

.member-benefits {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.benefit-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);
}

.benefit-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, $dark-gold, $gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 20px;
    height: 20px;
    color: $primary-black;
  }
}

.benefit-text {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-top: 0.25rem;
}

.benefit-name {
  font-family: $font-primary;
  color: $light-gold;
  font-size: 0.95rem;
}

.benefit-desc {
  color: $medium-gray;
  font-size: 0.8rem;
}

.login-form-wrapper {
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.15);
  padding: 2rem;
}

.form-tabs {
  display: flex;
  margin-bottom: 2rem;
  border-bottom: 1px solid rgba(212, 175, 55, 0.1);
}

.tab-btn {
  flex: 1;
  padding: 1rem;
  background: transparent;
  border: none;
  color: $medium-gray;
  font-family: $font-primary;
  font-size: 1rem;
  cursor: pointer;
  transition: all $transition-fast;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 50%;
    width: 0;
    height: 2px;
    background: $gold;
    transition: all $transition-normal;
    transform: translateX(-50%);
  }

  &.active {
    color: $gold;

    &::after {
      width: 60%;
    }
  }
}

.login-form,
.register-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-family: $font-primary;
  font-size: 0.9rem;
  color: $light-gold;

  .required {
    color: #ff6b6b;
  }
}

.form-input {
  padding: 0.875rem 1rem;
  background: $primary-black;
  border: 1px solid rgba(212, 175, 55, 0.2);
  color: $light-gray;
  font-family: $font-secondary;
  font-size: 0.95rem;
  transition: all $transition-fast;

  &::placeholder {
    color: $medium-gray;
  }

  &:focus {
    outline: none;
    border-color: $gold;
    box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
  }

  &.error {
    border-color: #ff6b6b;
    background: rgba(255, 107, 107, 0.05);
  }
}

.error-message {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding: 0.5rem;
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.3);
  color: #ff6b6b;
  font-size: 0.85rem;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }
}

.code-input-group {
  display: flex;
  gap: 1rem;
}

.code-btn {
  padding: 0.875rem 1.25rem;
  background: linear-gradient(135deg, $dark-gold, $gold);
  color: $primary-black;
  border: none;
  font-family: $font-primary;
  font-size: 0.9rem;
  cursor: pointer;
  white-space: nowrap;
  transition: all $transition-fast;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.forgot-link {
  color: $dark-gold;
  text-decoration: none;
  font-size: 0.85rem;
  transition: color $transition-fast;

  &:hover {
    color: $gold;
  }
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.85rem;
  color: $medium-gray;
}

.checkbox-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.checkbox-custom {
  width: 16px;
  height: 16px;
  border: 1px solid rgba(212, 175, 55, 0.3);
  flex-shrink: 0;
  position: relative;
  transition: all $transition-fast;

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0);
    width: 10px;
    height: 10px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23d4af37'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='3' d='M5 13l4 4L19 7'%3E%3C/path%3E%3C/svg%3E");
    background-size: contain;
    transition: transform $transition-fast;
  }
}

.checkbox-input:checked + .checkbox-custom {
  border-color: $gold;

  &::after {
    transform: translate(-50%, -50%) scale(1);
  }
}

.checkbox-text {
  line-height: 1.5;

  a {
    color: $gold;
    text-decoration: underline;
  }
}

.form-agreement {
  margin-top: 0.5rem;
}

.submit-btn {
  width: 100%;
  justify-content: center;
  margin-top: 0.5rem;
}

.other-login {
  text-align: center;
  margin-top: 1rem;
}

.other-label {
  display: block;
  color: $medium-gray;
  font-size: 0.85rem;
  margin-bottom: 1rem;
  position: relative;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 30%;
    height: 1px;
    background: rgba(212, 175, 55, 0.1);
  }

  &::before {
    left: 0;
  }

  &::after {
    right: 0;
  }
}

.login-icons {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.login-icon-btn {
  width: 40px;
  height: 40px;
  background: $primary-black;
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all $transition-fast;

  svg {
    width: 20px;
    height: 20px;
    color: $medium-gray;
  }

  &:hover {
    border-color: $gold;

    svg {
      color: $gold;
    }
  }
}

.member-dashboard {
  max-width: 900px;
  margin: 0 auto;
}

.member-profile {
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.15);
  padding: 2rem;
  margin-bottom: 2rem;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid rgba(212, 175, 55, 0.1);
}

.avatar {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, $dark-gold, $gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-text {
  font-family: $font-primary;
  font-size: 2.5rem;
  font-weight: 700;
  color: $primary-black;
}

.profile-info {
  .member-name {
    font-family: $font-primary;
    font-size: 1.5rem;
    color: $light-gold;
    margin-bottom: 0.5rem;
  }

  .member-level {
    display: flex;
    align-items: center;
    gap: 1rem;

    .level-badge {
      padding: 0.25rem 0.75rem;
      background: linear-gradient(135deg, $dark-gold, $gold);
      color: $primary-black;
      font-family: $font-primary;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .level-progress {
      font-size: 0.85rem;
      color: $medium-gray;
    }
  }
}

.profile-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.stat-item {
  text-align: center;
  padding: 1rem;
  background: $primary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);

  .stat-value {
    display: block;
    font-family: $font-primary;
    font-size: 2rem;
    font-weight: 700;
    color: $gold;
    margin-bottom: 0.25rem;
  }

  .stat-label {
    font-size: 0.85rem;
    color: $medium-gray;
  }
}

.member-services,
.quick-actions {
  margin-bottom: 2rem;
}

.services-title,
.actions-title {
  font-family: $font-primary;
  font-size: 1.25rem;
  color: $light-gold;
  margin-bottom: 1.5rem;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 1rem;

  @include respond-to-max($breakpoint-lg) {
    grid-template-columns: repeat(3, 1fr);
  }

  @include respond-to-max($breakpoint-md) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.service-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem 1rem;
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);
  cursor: pointer;
  transition: all $transition-fast;

  &:hover {
    border-color: rgba(212, 175, 55, 0.3);
    transform: translateY(-4px);
  }
}

.service-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 24px;
    height: 24px;
    color: $primary-black;
  }
}

.service-name {
  font-family: $font-primary;
  font-size: 0.9rem;
  color: $light-gold;
  text-align: center;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;

  @include respond-to-max($breakpoint-md) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem 1rem;
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.1);
  text-decoration: none;
  transition: all $transition-fast;

  &:hover {
    border-color: $gold;
    transform: translateY(-4px);
  }
}

.action-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, $dark-gold, $gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 24px;
    height: 24px;
    color: $primary-black;
  }
}

.action-name {
  font-family: $font-primary;
  font-size: 0.9rem;
  color: $light-gold;
  text-align: center;
}
</style>
