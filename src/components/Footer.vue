<script setup>
import PhoneIcon from '@/components/ui/icons/telephone.vue'
</script>

<template>

<footer class="footer">
  <div class="footer__container">

    <div class="footer__column footer__column--brand">
      <img src="@/assets/images/sakaholding.png" alt="Логотип" class="footer__logo" />
      
      <div class="footer__socials-wrapper">
        <p class="footer__socials-text">Напишите нам,<br>мы онлайн:</p>
        <div class="footer__socials-icons">
          <VKIcon :size="40" bgColor="#4C6C91" letterColor="#FFFFFF" />
          <WhatsAppIcon :size="40" bgColor="#25D366" iconColor="#FDFDFD" />
          <TelegramIcon :size="40" bgColor="#37AEE2" planeColor3="#FFFFFF" />
          <InstagramIcon :size="40" bgColor="#FFFFFF" iconColor="#19242F" />
        </div>
      </div>
    </div>

    <div class="footer__column footer__column--nav">
      <h4 class="footer__title">Навигация</h4>
      <ul class="footer__list">
        <li><a href="#">Каталог</a></li>
        <li><a href="#">О компании</a></li>
        <li><a href="#">Новости</a></li>
        <li><a href="#">Доставка и оплата</a></li>
        <li><a href="#">Контакты</a></li>
        <li><a href="#">Корзина</a></li>
      </ul>
    </div>

    <div class="footer__column footer__column--info">
      <h4 class="footer__title">Информация</h4>
      <ul class="footer__list">
        <li><a href="#">Помощь</a></li>
        <li><a href="#">Блог</a></li>
        <li><a href="#">Вопрос-ответ</a></li>
        <li><a href="#">Политика конфиденциальности</a></li>
        <li><a href="#">Карта сайта</a></li>
      </ul>
    </div>

    <div class="footer__column footer__column--cta">
      <h4 class="footer__title">Следите за новостями</h4>
      
      <form class="footer__form">
        <input type="email" placeholder="Ваш E-mail" class="footer__input" />
        <button type="submit" class="footer__btn">Отправить</button>
      </form>

      <div class="footer__phone">
        <PhoneIcon :size="24" />
        <span>+90 212 547 08 26</span>
      </div>

      <div class="footer__copyright">
        Copyright © 2023 Сака Текстиль. Все права защищены.
      </div>
    </div>

  </div>
</footer>

</template>

<style scoped>

.footer {
  background-color: #19242F;
  padding: 60px 0 40px;
}

.footer__container {
  max-width: 1580px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr 1.5fr;
  gap: 40px;
}

.footer__logo {
  height: auto;
  display: block;
  margin-bottom: 60px;
}

.footer__socials-wrapper {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.footer__socials-text {
  font-size: 14px;
  line-height: 1.4;
  font-weight: 600;
  color: #FFFFFF;
}

.footer__socials-icons {
  display: flex;
  gap: 12px;
  align-items: center;
}

.footer__title {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 24px;
  color: #FFFFFF;
}

.footer__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.footer__list a {
  color: #BDC3C9;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.footer__list a:hover {
  color: #FFFFFF;
}

.footer__form {
  display: flex;
  background-color: #2E3A46;
  border-radius: 50px; 
  padding: 6px;
  margin-bottom: 40px;
  max-width: 380px;
}

.footer__input {
  flex: 1;
  background: transparent;
  border: none;
  color: #FFFFFF;
  padding: 12px 20px;
  outline: none;
  font-size: 14px;
}
.footer__input::placeholder {
  color: #8A96A3;
}

.footer__btn {
  background-color: #EED39D;
  color: #19242F;
  border: none;
  border-radius: 50px;
  padding: 12px 30px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.footer__phone {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 60px;
  color: #FFFFFF;
  justify-content: flex-end;
}

@media (max-width: 700px) {
  .footer {
    padding: 50px 0 30px;
  }

  .footer__container {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
    padding: 0 20px;
  }

  .footer__column--brand {
    grid-column: 1 / 2;
    grid-row: 1 / 4;
  }

  .footer__logo {
    max-width: 180px;
    margin-bottom: 40px;
  }

  .footer__socials-text {
    font-size: 13px;
  }

  .footer__form {
    max-width: 100%;
  }

  .footer__phone {
    justify-content: flex-start;
    margin-bottom: 40px;
    font-size: 18px;
  }
}

@media (max-width: 360px) {
  .footer {
    padding: 40px 0 30px;
  }

  .footer__container {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 0 16px;
  }

  .footer__column--brand {
    grid-column: auto;
    grid-row: auto;
  }

  .footer__logo {
    max-width: 150px;
    margin-bottom: 30px;
  }

  .footer__socials-wrapper {
    gap: 12px;
  }

  .footer__socials-text {
    font-size: 13px;
  }

  .footer__socials-icons {
    gap: 10px;
  }

  .footer__title {
    font-size: 15px;
    margin-bottom: 20px;
  }

  .footer__list {
    gap: 12px;
  }

  .footer__list a {
    font-size: 13px;
  }

  .footer__form {
    flex-direction: column;
    background: transparent;
    border-radius: 0;
    padding: 0;
    gap: 10px;
    max-width: 100%;
    margin-bottom: 30px;
  }

  .footer__input {
    background-color: #2E3A46;
    border-radius: 25px;
    padding: 12px 18px;
  }

  .footer__btn {
    width: 100%;
    border-radius: 25px;
    padding: 12px;
  }

  .footer__phone {
    justify-content: center;
    font-size: 18px;
    margin-bottom: 30px;
  }

  .footer__copyright {
    text-align: center;
    margin-top: 20px;
  }
}

</style>