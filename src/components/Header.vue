<script setup>
import PhoneIcon from '@/components/ui/icons/telephone.vue'
import ShoppingCartIcon from '@/components/ui/icons/shoppingcart.vue'
import UserIcon from '@/components/ui/icons/user.vue'
import { isDark, toggleDark } from '@/composables/useTheme'
</script>

<template>
  <header class="header">
    <section class="container">
      <div class="top">
      
        <div class="top_left">

            <img src="@/assets/images/sakaholding.png" alt="Логотип" class="sakaholding_png"/>
          
          <div class="more_logos">
              <img src="@/assets/images/sakalogo.png" alt="Логотип" class="div_logo"/>
              <img src="@/assets/images/eros.png" alt="Логотип" class="div_logo"/>
              <img src="@/assets/images/tortex.png" alt="Логотип" class="div_logo"/>           
          </div>
          <div class="description">
            Производитель турецкого трикотажного полотна
          </div>
        </div>
        <div class="top_right">
          <div class="right">
            <ShoppingCartIcon :size="30" />

            <div class="user_login">
              <router-link to="/account">
                <UserIcon :size="20" />
                <a href="">Войти</a>
              </router-link>
            </div>

            <PhoneIcon :size="30" />
            <div class="phone-block">
              <div class="phone">+90 212 547 08 26</div>
              <a href="" class="callback-link">Заказать звонок</a>
            </div>
          </div>

          <button @click="toggleDark()">
            {{ isDark ? '☀️ Светлая' : '🌙 Тёмная' }}
          </button>
        </div>

      </div>
    </section>
    <nav class="menu">
      <div class="container">
        <router-link to="/home">Главная</router-link>
        <router-link to="/catalog">Каталог</router-link>
        <a href="">О компании</a>
        <a href="">Новости</a>
        <a href="">Доставка и оплата</a>
        <a href="">Контакты</a>
      </div>
    </nav>

    <div class="categories-wrapper">
      <div class="container">
        <div class="categories">
          <div class="trapezoid">АКЦИИ</div>
          <div class="categoty_fabric">
            <img src="@/assets/images/surface.png" alt="" class="fabric">
            <span>Кулинарная гладь</span>
          </div>
          <div class="categoty_fabric">
            <img src="@/assets/images/footer.png" alt="" class="fabric">
            <span>Футер</span>
          </div>
          <div class="categoty_fabric">
            <img src="@/assets/images/Kashkorse, ribana.png" alt="" class="fabric">
            <span>Кашкорсе, рибана</span>
          </div>
          <div class="categoty_fabric">
            <img src="@/assets/images/peak.png" alt="" class="fabric">
            <span>Пике</span>
          </div>
          <div class="categoty_fabric">
            <img src="@/assets/images/interlock.png" alt="" class="fabric">
            <span>Интерлок</span>
          </div>
          <div class="categoty_fabric">
            <img src="@/assets/images/capitonium.png" alt="" class="fabric">
            <span>Капитоний</span>
          </div>
          <div class="categoty_fabric">
            <img src="@/assets/images/Selanik.png" alt="" class="fabric">
            <span>Селаник</span>
          </div>
          <div class="categoty_fabric">
            <img src="@/assets/images/Velour.png" alt="" class="fabric">
            <span>Велюр</span>
          </div>
          <div class="categoty_fabric">
            <img src="@/assets/images/Viscose.png" alt="" class="fabric">
            <span>Вискоза</span>
          </div>
        </div>
      </div>
    </div>
    
  </header>

</template>

<style scoped>

.header{
  background: #19242F;
  color: white;
  width: 100%;
}

.container {
  max-width: 1580px;
  margin: 0 auto;
  padding: 0 20px;
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 0;
}

.top_left {
  display: flex;
  align-items: center;
  gap: 40px;
  flex: 1;  
}

.top_right {
  display: flex;
  align-items: flex-end;
}

.div_logo {
  width: 50px;
}

.logo {
  font-size: 42px;
  font-weight: bold;
}

.more_logos {
  display: flex;
  gap: 10px;
}

.description {
  width: 300px;
  color: #bcbcbc;
}

.right {
  display: flex;
  align-items: center;
  gap: 40px;
}

.user_login {
  display: flex;
  align-items: center;
}

.right a {
  color: white;
  text-decoration: none;
}

.phone {
  font-size: 30px;
  font-weight: bold;
}

.menu {
  background: #263445;
  width: 100%;
  padding: 20px 0;
}

.menu .container {
  display: flex;
  justify-content: space-between;
  gap: 90px;
}

.menu a {
  color: white;
  text-decoration: none;
  white-space: nowrap;
}

.categories-wrapper {
  background: #19242F;
  width: 100%;
}

.categories {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: auto;
  overflow: auto;
}

.categoty_fabric {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fabric {
  width: 35px;
}

.categories span {
  white-space: nowrap;
}

.sakaholding_png {
  height: 64px;
  width: 120px;
}

.trapezoid {
  background: #DBC08D;
  color: black;
  font-weight: bold;
  width: 150px;
  height: 60px;
  clip-path: polygon(0 0, 100% 0, 80% 100%, 0% 100%);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-left: 25px;
}

@media (max-width: 700px) {
  .top_left {
    gap: 15px;
    flex: unset;
  }
  
  .description {
    display: none;
  }

  .right {
    display: none;
  }

  .div_logo {
    width: 35px;
  }

  .sakaholding_png {
    height: 40px;
    width: 80px;
  }

  .hamburger {
    display: flex;
  }

  .desktop-menu {
    display: none;
  }

  .mobile-menu-nav {
    display: block;
  }

  .categories-wrapper {
    padding: 10px 0;
  }

  .categories {
    gap: 10px;
    overflow-x: auto;
    flex-wrap: nowrap;
    justify-content: flex-start;
    padding-bottom: 5px;
    scrollbar-width: thin;
  }

  .categories::-webkit-scrollbar {
    height: 4px;
  }
  .categories::-webkit-scrollbar-track {
    background: #263445;
  }
  .categories::-webkit-scrollbar-thumb {
    background: #DBC08D;
    border-radius: 10px;
  }

  .trapezoid {
    width: 100px;
    height: 40px;
    padding-left: 15px;
    font-size: 14px;
  }

  .categoty_fabric span {
    display: none; 
  }
  
  .fabric {
    width: 30px;
  }

  .top {
    padding: 15px 0;
  }
  
  .theme-toggle {
    padding: 5px 8px;
    font-size: 14px;
  }
}

@media (max-width: 360px) {
  .top {
    padding: 8px 0;
  }
  .top_right {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .sakaholding_png {
    height: 24px;
    width: auto;
  }
  .more_logos {
    gap: 3px;
  }
  .div_logo {
    width: 18px;
  }
  .hamburger span {
    width: 16px;
    height: 2px;
  }
  .theme-toggle {
    font-size: 10px;
    padding: 2px 4px;
  }
  .trapezoid {
    width: 45px;
    height: 24px;
    font-size: 8px;
    padding-left: 6px;
    clip-path: polygon(0 0, 100% 0, 80% 100%, 0% 100%);
  }
  .fabric {
    width: 16px;
  }
  .categories {
    gap: 3px;
  }
  .container {
    padding: 0 8px;
  }
  .mobile-menu-container a {
    font-size: 12px;
  }
  .mobile-menu-container {
    padding: 15px;
    gap: 10px;
  }
}

</style>