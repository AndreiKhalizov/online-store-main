<script setup>
import { ref } from 'vue'
import EyeIcon from '@/components/ui/icons/eye.vue'
import UserIcon from '@/components/ui/icons/user.vue'
import CloseIcon from '@/components/ui/icons/x.vue'

const login = ref('')
const password = ref('')
</script>

<template>
  <div class="modal-overlay">
    <div class="modal-content">
      
      <div class="modal-header">
        <h2 class="modal-title">Вход</h2>
        <button class="close-btn">
          <CloseIcon :size="24" color="#d1d5db" />
        </button>
      </div>

      <div class="form-fields">
        <div class="input-wrapper">
          <UserIcon :size="20" color="#b0b0b0" />
          <input 
            type="text" 
            v-model="login" 
            placeholder="Логин" 
            class="custom-input"
          />
        </div>
        
        <div class="input-wrapper">
          <EyeIcon :size="20" color="#b0b0b0" />
          <input 
            type="password" 
            v-model="password" 
            placeholder="Пароль" 
            class="custom-input"
          />
        </div>
      </div>

      <button class="submit-btn">Войти</button>

      <div class="footer-links">
        <a href="#" class="forgot-link">Забыли пароль?</a>
        <a href="#" class="register-link">Зарегистрироваться</a>
      </div>

    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}

.modal-content {
  background-color: #f9f9f9;
  border-radius: 24px;
  padding: 30px 24px;
  max-width: 360px;
  width: 100%;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

.modal-header {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  margin-bottom: 25px;
}

.modal-title {
  font-size: 28px;
  font-weight: 700;
  color: #1a202c;
  margin: 0;
}

.close-btn {
  position: absolute;
  right: 0;
  top: 0;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 5px;
  transition: opacity 0.2s;
}
.close-btn:hover {
  opacity: 0.7;
}

.form-fields {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 24px;
}

.input-wrapper {
  background-color: #ffffff;
  border-radius: 99px;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
}

.custom-input {
  border: none;
  background: transparent;
  outline: none;
  font-size: 16px;
  width: 100%;
  color: #333;
}

.custom-input::placeholder {
  color: #b0b0b0;
  font-weight: 400;
}

.submit-btn {
  background-color: #dcc390;
  color: #1a202c;
  font-weight: 700;
  font-size: 18px;
  border: none;
  border-radius: 99px;
  padding: 16px 0;
  width: 100%;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-btn:hover {
  background-color: #d1b47f;
}

.footer-links {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.forgot-link {
  color: #1a202c;
  font-size: 14px;
  text-decoration: underline;
  cursor: pointer;
}

.register-link {
  color: #dcc390;
  font-size: 14px;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.2s;
}

.register-link:hover {
  color: #c4a776;
}
</style>