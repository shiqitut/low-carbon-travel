<template>
  <div class="page">
    <div class="login_card">
      <div class="left" :style="{ background: `linear-gradient(135deg, ${primaryColor}e6, ${primaryColor}, ${primaryColor}cc)` }">
        <div class="brand">
          <div class="brand-icon"><Sparkles :size="16" /></div>
          <span>{{ brandName }}</span>
        </div>
        <div class="characters-area">
          <AnimatedCharacters
            :is-typing="isTyping"
            :has-secret="!!password"
            :secret-visible="showPassword"
          />
        </div>
        <div class="footer-links">
          <a href="#">隐私政策</a>
          <a href="#">服务条款</a>
          <a href="#">联系我们</a>
        </div>
        <div class="deco-grid"></div>
        <div class="deco-circle deco-circle-1"></div>
        <div class="deco-circle deco-circle-2"></div>
      </div>
      <div class="right">
        <div class="form-wrapper">
          <div class="mobile-brand">
            <div class="brand-icon"><Sparkles :size="16" /></div>
            <span>{{ brandName }}</span>
          </div>
          <div class="login_header">
            <h1>{{ title }}</h1>
            <p>{{ subtitle }}</p>
          </div>
          <form @submit.prevent="onSubmit" class="form">
            <div class="field">
              <label for="login-email">邮箱</label>
              <input id="login-email" type="email" :placeholder="emailPlaceholder" v-model="email"
                autocomplete="off" @focus="isTyping = true" @blur="isTyping = false" required />
            </div>
            <div class="field">
              <label for="login-password">密码</label>
              <div class="password-wrap">
                <input id="login-password" :type="showPassword ? 'text' : 'password'"
                  placeholder="••••••••" v-model="password" required autocomplete="new-password" />
                <button type="button" class="eye-btn" @click="showPassword = !showPassword">
                  <EyeOff v-if="showPassword" :size="20" />
                  <Eye v-else :size="20" />
                </button>
              </div>
            </div>
            <div class="options">
              <label class="remember"><input type="checkbox" v-model="remember" /> 记住我 30 天</label>
              <a href="#" class="forgot">忘记密码？</a>
            </div>
            <div v-if="errorMsg" class="error-msg">{{ errorMsg }}</div>
            <button type="submit" class="btn-primary" :disabled="loading"
              :style="{ background: primaryColor }">
              {{ loading ? '登录中...' : '登录' }}
            </button>
          </form>
          <button v-if="showGoogleLogin" type="button" class="btn-google">
            <Mail :size="20" /> 
            使用 Google 登录
          </button>
          <p class="signup-link">没有账号？ <a @click="goRegister">去注册</a></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Eye, EyeOff, Mail, Sparkles } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import AnimatedCharacters from '../components/AnimatedCharacters.vue'

const router = useRouter()

const props = withDefaults(defineProps<{
  brandName?: string
  title?: string
  subtitle?: string
  emailPlaceholder?: string
  primaryColor?: string
  showGoogleLogin?: boolean
}>(), {
  brandName: '城市共享出行数据监测与分析系统',
  title: '欢迎回来！',
  subtitle: '请输入您的登录信息',
  emailPlaceholder: '请输入邮箱',
  primaryColor: '#5a67d8',
  showGoogleLogin: true,
})

// 静态数据存储区域 - 与 Register.vue 中的结构一致
interface UserData {
  id: number
  username: string
  email: string
  password: string
  registerTime: string
}

const registerData = ref<UserData[]>([])

// 从 localStorage 加载数据（如果有）
const loadData = () => {
  const savedData = localStorage.getItem('registerData')
  if (savedData) {
    registerData.value = JSON.parse(savedData)
  }
}

// 初始化时加载数据
loadData()

const showPassword = ref(false)
const email = ref('')
const password = ref('')
const remember = ref(false)
const errorMsg = ref('')
const loading = ref(false)
const isTyping = ref(false)

function onSubmit() {
  errorMsg.value = ''
  
  // 管理员登录逻辑
  if (email.value === 'admin@qq.com' && password.value === 'admin') {
    // 存储管理员信息到 localStorage
    localStorage.setItem('currentUser', JSON.stringify({ username: '管理员' }))
    // 管理员登录成功，跳转到 Manager 页面
    router.push('/manager')
    return
  }
  
  // 普通用户登录逻辑
  // 加载最新数据
  loadData()
  
  // 验证邮箱和密码
  const user = registerData.value.find(u => u.email === email.value && u.password === password.value)
  
  if (user) {
    // 存储用户信息到 localStorage
    localStorage.setItem('currentUser', JSON.stringify(user))
    // 登录成功，跳转到 Home 页面
    router.push('/home')
  } else {
    // 登录失败，显示错误信息
    errorMsg.value = '邮箱或密码错误'
  }
}

const goRegister = () => {
  router.push('/register')
}
</script>

<style scoped>
.page {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  /* background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); */
  z-index: 1;
}

.login_card {
  width: 900px;
  height: 550px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  display: grid;
  grid-template-columns: 1fr 1fr;
  overflow: hidden;
  position: relative;
}

.left {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 32px;
  color: white;
  overflow: hidden;
  transition: transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.right {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #fff;
  transition: transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.brand {
  position: relative;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 600;
}

.brand-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.characters-area {
  position: relative;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 350px;
  transform: scale(0.6);
}

.footer-links {
  position: relative;
  z-index: 20;
  display: flex;
  gap: 32px;
  font-size: 14px;
}

.footer-links a {
  color: rgba(255,255,255,0.6);
  transition: color 0.2s;
  text-decoration: none;
}

.footer-links a:hover {
  color: white;
}

.deco-grid {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
  background-size: 20px 20px;
}

.deco-circle {
  position: absolute;
  border-radius: 50%;
  filter: blur(48px);
}

.deco-circle-1 {
  top: 25%;
  right: 25%;
  width: 256px;
  height: 256px;
  background: rgba(255,255,255,0.1);
}

.deco-circle-2 {
  bottom: 25%;
  left: 25%;
  width: 384px;
  height: 384px;
  background: rgba(255,255,255,0.05);
}

.form-wrapper {
  width: 100%;
  max-width: 420px;
}

.mobile-brand {
  display: none;
}

.login_header {
  text-align: center;
  margin-bottom: 24px;
}

.login_header h1 {
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.5px;
  margin-bottom: 8px;
}

.login_header p {
  color: #71717a;
  font-size: 14px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field label {
  font-size: 14px;
  font-weight: 500;
}

.field input {
  height: 42px;
  padding: 0 12px;
  border-radius: 6px;
  border: 1px solid #d4d4d8;
  font-size: 14px;
  outline: none;
  background: #fff;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.field input:focus {
  border-color: #4f46e5;
  box-shadow: 0 0 0 2px rgba(79,70,229,0.2);
}

.password-wrap {
  position: relative;
  width: 100%;
}

.password-wrap input {
  width: 100%;
  padding-right: 40px;
  box-sizing: border-box;
}

.eye-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #a1a1aa;
  transition: color 0.2s;
  cursor: pointer;
  z-index: 1;
}

.eye-btn:hover {
  color: #3f3f46;
}

/* 隐藏浏览器自带的密码显示图标 */
input[type="password"]::-ms-reveal {
  display: none;
}

input[type="password"]::-webkit-textfield-decoration-container {
  display: none;
}

input[type="password"]::-webkit-credentials-auto-fill-button {
  display: none !important;
  visibility: hidden;
  pointer-events: none;
  position: absolute;
  right: 0;
}

.options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
}

.remember {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.remember input {
  width: 16px;
  height: 16px;
  accent-color: #4f46e5;
}

.forgot {
  color: #4f46e5;
  font-weight: 500;
  text-decoration: none;
}

.forgot:hover {
  text-decoration: underline;
}

.error-msg {
  padding: 12px;
  font-size: 14px;
  color: #f87171;
  background: rgba(127,29,29,0.08);
  border: 1px solid rgba(127,29,29,0.15);
  border-radius: 8px;
}

.btn-primary {
  width: 100%;
  height: 42px;
  font-size: 15px;
  font-weight: 500;
  border: none;
  border-radius: 6px;
  color: white;
  transition: opacity 0.2s;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-google {
  width: 100%;
  height: 42px;
  margin-top: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 6px;
  border: 1px solid #d4d4d8;
  background: #fff;
  font-size: 14px;
  transition: background 0.2s;
  cursor: pointer;
}

.btn-google:hover {
  background: #fafafa;
}

.signup-link {
  text-align: center;
  font-size: 14px;
  color: #71717a;
  margin-top: 20px;
}

.signup-link a {
  color: #18181b;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
}

.signup-link a:hover {
  text-decoration: underline;
}

@media (max-width: 1023px) {
  .login_card {
    grid-template-columns: 1fr;
    width: 90%;
    height: auto;
    max-height: 90vh;
  }
  
  .left {
    display: none;
  }
  
  .mobile-brand {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 24px;
  }
}

.slide-enter-active, .slide-leave-active {
  transition: transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.slide-enter-from {
  transform: translateX(-100%);
}

.slide-enter-to {
  transform: translateX(0);
}

.slide-leave-from {
  transform: translateX(0);
}

.slide-leave-to {
  transform: translateX(100%);
}


</style>