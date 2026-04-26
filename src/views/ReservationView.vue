<template>
  <div class="reservation-view">
    <div class="page-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="page-title">预约品鉴</h1>
          <p class="page-subtitle">预约茅台专业品鉴服务，感受国酒独特魅力</p>
        </div>
      </div>
    </div>

    <section class="reservation-section section">
      <div class="container">
        <div class="reservation-content">
          <div class="reservation-info">
            <div class="info-card">
              <h3 class="info-title">品鉴预约</h3>
              <p class="info-desc">
                欢迎预约茅台品鉴体验，我们将为您提供专业的品酒服务，带您领略国酒茅台的独特魅力。从经典飞天茅台到陈年珍藏酒品，每一次品鉴都是一场难忘的文化之旅。
              </p>
              <div class="info-features">
                <div class="feature-item">
                  <div class="feature-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <div class="feature-text">
                    <span class="feature-name">专业品酒师</span>
                    <span class="feature-desc">资深品酒师全程讲解</span>
                  </div>
                </div>
                <div class="feature-item">
                  <div class="feature-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <div class="feature-text">
                    <span class="feature-name">珍稀酒品</span>
                    <span class="feature-desc">多款珍藏茅台品鉴</span>
                  </div>
                </div>
                <div class="feature-item">
                  <div class="feature-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <div class="feature-text">
                    <span class="feature-name">专属空间</span>
                    <span class="feature-desc">VIP私密品鉴区域</span>
                  </div>
                </div>
                <div class="feature-item">
                  <div class="feature-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <div class="feature-text">
                    <span class="feature-name">定制方案</span>
                    <span class="feature-desc">个性化品鉴体验</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="contact-info">
              <h4 class="contact-title">联系我们</h4>
              <div class="contact-list">
                <div class="contact-item">
                  <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <div class="contact-details">
                    <span class="contact-label">预约热线</span>
                    <span class="contact-value">400-888-8888</span>
                  </div>
                </div>
                <div class="contact-item">
                  <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                  </svg>
                  <div class="contact-details">
                    <span class="contact-label">服务时间</span>
                    <span class="contact-value">9:00 - 18:00</span>
                  </div>
                </div>
                <div class="contact-item">
                  <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <div class="contact-details">
                    <span class="contact-label">电子邮箱</span>
                    <span class="contact-value">reservation@maotai.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="reservation-form-wrapper">
            <form class="reservation-form" @submit.prevent="submitForm">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">姓名 <span class="required">*</span></label>
                  <input 
                    v-model="formData.name" 
                    type="text" 
                    class="form-input"
                    placeholder="请输入您的姓名"
                    required
                  />
                </div>
                <div class="form-group">
                  <label class="form-label">手机号码 <span class="required">*</span></label>
                  <input 
                    v-model="formData.phone" 
                    type="tel" 
                    class="form-input"
                    :class="{ 'error': phoneError }"
                    placeholder="请输入11位手机号码"
                    maxlength="11"
                    @input="validatePhone"
                    @blur="validatePhone"
                    required
                  />
                  <div v-if="phoneError" class="error-message">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {{ phoneError }}
                  </div>
                  <div v-else-if="formData.phone && isPhoneValid" class="success-message">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    手机号码格式正确
                  </div>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">所在城市</label>
                  <select v-model="formData.city" class="form-select">
                    <option value="">请选择城市</option>
                    <option v-for="city in cities" :key="city" :value="city">{{ city }}</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">预约门店 <span class="required">*</span></label>
                  <select v-model="formData.store" class="form-select" required>
                    <option value="">请选择门店</option>
                    <option v-for="store in stores" :key="store.id" :value="store.name">
                      {{ store.name }}
                    </option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">预约日期 <span class="required">*</span></label>
                  <input 
                    v-model="formData.date" 
                    type="date" 
                    class="form-input"
                    :min="minDate"
                    required
                  />
                </div>
                <div class="form-group">
                  <label class="form-label">预约时间 <span class="required">*</span></label>
                  <select v-model="formData.time" class="form-select" required>
                    <option value="">请选择时间</option>
                    <option value="10:00">10:00</option>
                    <option value="11:00">11:00</option>
                    <option value="14:00">14:00</option>
                    <option value="15:00">15:00</option>
                    <option value="16:00">16:00</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">品鉴类型 <span class="required">*</span></label>
                <div class="radio-group">
                  <label 
                    v-for="type in tastingTypes" 
                    :key="type.id"
                    class="radio-label"
                    :class="{ 'checked': formData.tastingType === type.id }"
                  >
                    <input 
                      type="radio" 
                      :value="type.id"
                      v-model="formData.tastingType"
                      class="radio-input"
                    />
                    <div class="radio-custom">
                      <span class="radio-check"></span>
                    </div>
                    <div class="radio-content">
                      <span class="radio-name">{{ type.name }}</span>
                      <span class="radio-desc">{{ type.description }}</span>
                    </div>
                  </label>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">参与人数</label>
                  <select v-model="formData.guestCount" class="form-select">
                    <option :value="1">1人</option>
                    <option :value="2">2人</option>
                    <option :value="3">3人</option>
                    <option :value="4">4人</option>
                    <option :value="5">5人及以上</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">是否为会员</label>
                  <select v-model="formData.isMember" class="form-select">
                    <option value="no">非会员</option>
                    <option value="yes">茅台会员</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">特殊需求或备注</label>
                <textarea 
                  v-model="formData.notes"
                  class="form-textarea"
                  placeholder="如有特殊需求，请在此说明..."
                  rows="4"
                ></textarea>
              </div>

              <div class="form-agreement">
                <label class="checkbox-label">
                  <input 
                    type="checkbox" 
                    v-model="formData.agreed"
                    class="checkbox-input"
                    required
                  />
                  <span class="checkbox-custom"></span>
                  <span class="checkbox-text">
                    我已阅读并同意 <a href="#">《预约服务条款》</a> 和 <a href="#">《隐私政策》</a>
                  </span>
                </label>
              </div>

              <button 
                type="submit" 
                class="submit-btn gold-btn"
                :disabled="isSubmitting"
              >
                <span v-if="!isSubmitting">提交预约</span>
                <span v-else>提交中...</span>
              </button>
            </form>

            <div class="success-message" v-if="isSuccess">
              <div class="success-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <h3 class="success-title">预约提交成功！</h3>
              <p class="success-desc">
                我们已收到您的品鉴预约申请，工作人员将在24小时内与您联系确认预约详情。
              </p>
              <div class="success-actions">
                <button class="reset-btn outline-btn" @click="resetForm">
                  继续预约
                </button>
                <router-link to="/" class="home-link">
                  返回首页
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { stores, cities } from '@/data/stores'

const isSubmitting = ref(false)
const isSuccess = ref(false)
const phoneError = ref('')
const isPhoneValid = ref(false)

const phoneRegex = /^1[3-9]\d{9}$/

const validatePhone = () => {
  const phone = formData.phone.trim()
  
  if (!phone) {
    phoneError.value = ''
    isPhoneValid.value = false
    return
  }
  
  if (phone.length !== 11) {
    phoneError.value = `请输入11位手机号码（已输入${phone.length}位）`
    isPhoneValid.value = false
    return
  }
  
  if (!/^\d+$/.test(phone)) {
    phoneError.value = '手机号码只能包含数字'
    isPhoneValid.value = false
    return
  }
  
  if (!phoneRegex.test(phone)) {
    phoneError.value = '请输入正确的手机号码格式'
    isPhoneValid.value = false
    return
  }
  
  phoneError.value = ''
  isPhoneValid.value = true
}

const formData = reactive({
  name: '',
  phone: '',
  city: '',
  store: '',
  date: '',
  time: '',
  tastingType: 'standard',
  guestCount: 1,
  isMember: 'no',
  notes: '',
  agreed: false
})

const tastingTypes = [
  {
    id: 'standard',
    name: '标准品鉴',
    description: '包含2-3款经典茅台产品品鉴，专业品酒师讲解'
  },
  {
    id: 'premium',
    name: '尊享品鉴',
    description: '包含4-5款高端珍藏酒品品鉴，VIP专属服务'
  },
  {
    id: 'vip',
    name: 'VIP定制',
    description: '专属定制品鉴方案，可选择年份酒品及定制服务'
  }
]

const minDate = ref(new Date().toISOString().split('T')[0])

const submitForm = async () => {
  if (!formData.name.trim()) {
    alert('请输入姓名')
    return
  }
  
  validatePhone()
  if (!isPhoneValid.value) {
    if (!formData.phone.trim()) {
      alert('请输入手机号码')
    } else if (phoneError.value) {
      alert(phoneError.value)
    }
    return
  }
  
  if (!formData.store) {
    alert('请选择预约门店')
    return
  }
  
  if (!formData.date) {
    alert('请选择预约日期')
    return
  }
  
  if (!formData.time) {
    alert('请选择预约时间')
    return
  }
  
  if (!formData.agreed) {
    alert('请先阅读并同意服务条款')
    return
  }

  isSubmitting.value = true

  await new Promise(resolve => setTimeout(resolve, 1500))

  isSubmitting.value = false
  isSuccess.value = true
}

const resetForm = () => {
  formData.name = ''
  formData.phone = ''
  formData.city = ''
  formData.store = ''
  formData.date = ''
  formData.time = ''
  formData.tastingType = 'standard'
  formData.guestCount = 1
  formData.isMember = 'no'
  formData.notes = ''
  formData.agreed = false
  phoneError.value = ''
  isPhoneValid.value = false
  isSuccess.value = false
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
    content: '预约品鉴';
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

.reservation-section {
  background: $primary-black;
}

.reservation-content {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 3rem;

  @include respond-to-max($breakpoint-lg) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.reservation-info {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.info-card {
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.15);
  padding: 2rem;
}

.info-title {
  font-family: $font-primary;
  font-size: 1.5rem;
  color: $light-gold;
  margin-bottom: 1rem;
}

.info-desc {
  color: $medium-gray;
  line-height: 1.9;
  margin-bottom: 2rem;
}

.info-features {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.feature-icon {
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

.feature-text {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-top: 0.25rem;
}

.feature-name {
  font-family: $font-primary;
  color: $light-gold;
  font-size: 0.95rem;
}

.feature-desc {
  color: $medium-gray;
  font-size: 0.8rem;
}

.contact-info {
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.15);
  padding: 2rem;
}

.contact-title {
  font-family: $font-primary;
  font-size: 1.25rem;
  color: $light-gold;
  margin-bottom: 1.5rem;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.contact-icon {
  width: 22px;
  height: 22px;
  color: $dark-gold;
  flex-shrink: 0;
  margin-top: 2px;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.contact-label {
  font-size: 0.8rem;
  color: $medium-gray;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.contact-value {
  color: $light-gray;
  font-size: 0.95rem;
}

.reservation-form-wrapper {
  background: $secondary-black;
  border: 1px solid rgba(212, 175, 55, 0.15);
  padding: 2.5rem;
  position: relative;

  @include respond-to-max($breakpoint-md) {
    padding: 1.5rem;
  }
}

.reservation-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;

  @include respond-to-max($breakpoint-md) {
    grid-template-columns: 1fr;
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-family: $font-primary;
  font-size: 0.95rem;
  color: $light-gold;

  .required {
    color: #ff6b6b;
  }
}

.form-input,
.form-select,
.form-textarea {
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
}

.form-select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23d4af37'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 18px;
  cursor: pointer;
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.form-input.error {
  border-color: #ff6b6b;
  background: rgba(255, 107, 107, 0.05);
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

.success-message {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding: 0.5rem;
  background: rgba(50, 205, 50, 0.1);
  border: 1px solid rgba(50, 205, 50, 0.3);
  color: #32cd32;
  font-size: 0.85rem;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }
}

.radio-group {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: $primary-black;
  border: 1px solid rgba(212, 175, 55, 0.15);
  cursor: pointer;
  transition: all $transition-fast;

  &:hover {
    border-color: rgba(212, 175, 55, 0.4);
  }

  &.checked {
    border-color: $gold;
    background: rgba(212, 175, 55, 0.05);

    .radio-custom {
      border-color: $gold;

      .radio-check {
        transform: scale(1);
      }
    }
  }
}

.radio-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.radio-custom {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(212, 175, 55, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all $transition-fast;

  .radio-check {
    width: 10px;
    height: 10px;
    background: $gold;
    border-radius: 50%;
    transform: scale(0);
    transition: transform $transition-fast;
  }
}

.radio-content {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.radio-name {
  font-family: $font-primary;
  color: $light-gold;
  font-size: 0.95rem;
}

.radio-desc {
  color: $medium-gray;
  font-size: 0.85rem;
}

.form-agreement {
  margin-top: 0.5rem;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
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
  width: 18px;
  height: 18px;
  border: 1px solid rgba(212, 175, 55, 0.3);
  flex-shrink: 0;
  margin-top: 2px;
  position: relative;
  transition: all $transition-fast;

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0);
    width: 12px;
    height: 12px;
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

.submit-btn {
  width: 100%;
  justify-content: center;
  margin-top: 1rem;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.success-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 4rem 2rem;
}

.success-icon {
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, $dark-gold, $gold);
  border-radius: 50%;
  margin-bottom: 2rem;

  svg {
    width: 50px;
    height: 50px;
    color: $primary-black;
  }
}

.success-title {
  font-family: $font-primary;
  font-size: 1.75rem;
  color: $light-gold;
  margin-bottom: 0.75rem;
}

.success-desc {
  color: $medium-gray;
  line-height: 1.8;
  margin-bottom: 2.5rem;
  max-width: 450px;
}

.success-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}

.reset-btn {
  padding-inline: 2.5rem;
}

.home-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.875rem 2.5rem;
  color: $gold;
  text-decoration: none;
  font-family: $font-primary;
  font-size: 1rem;
  letter-spacing: 0.1em;
  transition: all $transition-fast;

  &:hover {
    color: $light-gold;
    text-decoration: underline;
  }
}
</style>
