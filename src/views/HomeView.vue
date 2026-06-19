<script setup>
import ArrowIcon from '@/components/ui/icons/arrowupright.vue'
import ArrowRightIcon from '@/components/ui/icons/arrowright.vue'
import ArrowLeftIcon from '@/components/ui/icons/arrowleft.vue'
import WarningIcon from '@/components/ui/icons/warning.vue'
import ShirtIcon from '@/components/ui/icons/shirt.vue'
import WhiteShirtIcon from '@/components/ui/icons/whiteshirt.vue'
import Header from "../components/Header.vue"
import Footer from '../components/Footer.vue'
import Recently_Viewed from '../components/Recently_Viewed.vue'
</script>

<template>
  <Header />
  <section class="container">
    <div class="slider">
      
      <div class="slider_content">
        <div class="slider_text">
          <p>Здесь будет слайдер</p>
          <p>с различными акциями</p>
          <p class="highlight">или специальными</p>
          <p class="highlight">предложениями</p>
        </div>
      </div>

      <img src="@/assets/images/laundry.png" alt="" class="laundry_img">
  
    </div>
  </section>

  <section class="container">

    <div class="news_grid">
      
      <div class="news_card">
        <div class="news_image_wrap">
          <img src="@/assets/images/saka_news1.png" alt="Новость 1" class="news_bg_img">
          <button class="news_btn">
            <ArrowIcon :size="32" color="#19242F" />
          </button>
        </div>
        
        <div class="news_content">
          <h3 class="news_title">Пример текста<br>для заголовка новости</h3>
          <p class="news_desc">Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости</p>
          <p class="news_date">31.03.2022</p>
        </div>
      </div>

      <div class="news_card">
        <div class="news_image_wrap">
          <img src="@/assets/images/saka_news2.png" alt="Новость 2" class="news_bg_img">
          <button class="news_btn">
            <ArrowIcon :size="32" color="#19242F" />
          </button>
        </div>
        
        <div class="news_content">
          <h3 class="news_title">Пример текста<br>для заголовка новости</h3>
          <p class="news_desc">Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости</p>
          <p class="news_date">31.03.2022</p>
        </div>
      </div>

      <div class="news_card">
        <div class="news_image_wrap">
          <img src="@/assets/images/saka_news3.png" alt="Новость 3" class="news_bg_img">
          <button class="news_btn">
            <ArrowIcon :size="32" color="#19242F" />
          </button>
        </div>
        
        <div class="news_content">
          <h3 class="news_title">Пример текста<br>для заголовка новости</h3>
          <p class="news_desc">Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости</p>
          <p class="news_date">31.03.2022</p>
        </div>
      </div>

      <div class="news_card">
        <div class="news_image_wrap">
          <img src="@/assets/images/saka_news4.png" alt="Новость 4" class="news_bg_img">
          <button class="news_btn">
            <ArrowIcon :size="32" color="#19242F" />
          </button>
        </div>
        
        <div class="news_content">
          <h3 class="news_title">Пример текста<br>для заголовка новости</h3>
          <p class="news_desc">Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости</p>
          <p class="news_date">31.03.2022</p>
        </div>
      </div>

      <div class="news_card">
        <div class="news_image_wrap">
          <img src="@/assets/images/saka_news5.png" alt="Новость 5" class="news_bg_img">
          <button class="news_btn">
            <ArrowIcon :size="32" color="#19242F" />
          </button>
        </div>
        
        <div class="news_content">
          <h3 class="news_title">Пример текста<br>для заголовка новости</h3>
          <p class="news_desc">Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости</p>
          <p class="news_date">31.03.2022</p>
        </div>
      </div>

      <div class="news_card">
        <div class="news_image_wrap">
          <img src="@/assets/images/saka_news1.png" alt="Новость 6" class="news_bg_img">
          <button class="news_btn">
            <ArrowIcon :size="32" color="#19242F" />
          </button>
        </div>
        
        <div class="news_content">
          <h3 class="news_title">Пример текста<br>для заголовка новости</h3>
          <p class="news_desc">Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости</p>
          <p class="news_date">31.03.2022</p>
        </div>
      </div>

    </div>
  </section>

  <div class="fabric_container">

    <section class="container">
      <h2 class="fabric-title">Выбирайте из множества разновидностей тканей</h2>

      <div class="fabric-grid">
        
        <div class="fabric-card">
          <div class="fabric-image-wrapper">
            <img src="@/assets/images/footer3x.png" alt="Футер 3-х Нитка" class="fabric-image" />
            <p class="fabric-name">Футер 3-х Нитка</p>
          </div>
        </div>

        <div class="fabric-card">
          <div class="fabric-image-wrapper">
            <img src="@/assets/images/french.png" alt="Френч Терри" class="fabric-image" />
            <p class="fabric-name">Френч Терри</p>
          </div>
        </div>

        <div class="fabric-card">
          <div class="fabric-image-wrapper">
            <img src="@/assets/images/viscoseb.png" alt="Вискоза" class="fabric-image" />
            <p class="fabric-name">Вискоза</p>
          </div>
        </div>

        <div class="fabric-card">
          <div class="fabric-image-wrapper">
            <img src="@/assets/images/peakb.png" alt="Пик" class="fabric-image" />
            <p class="fabric-name">Пик</p>
          </div>
        </div>

        <div class="fabric-card">
          <div class="fabric-image-wrapper">
            <img src="@/assets/images/culinary surface.png" alt="Кулинарная гладь" class="fabric-image" />
            <p class="fabric-name">Кулинарная гладь</p>
          </div>
        </div>

        <div class="fabric-card">
          <div class="fabric-image-wrapper">
            <img src="@/assets/images/biflex.png" alt="Бифлекс" class="fabric-image" />
            <p class="fabric-name">Бифлекс</p>
          </div>
        </div>

      </div>
    </section>
  </div>

  <section class="hero-section">
      <div class="hero-inner">

        <div class="hero-image-wrapper">
          <img src="@/assets/images/saka_building.png" alt="Saka Tekstil Building" />
        </div>

        <div class="hero-content-wrapper">
          <h2 class="hero-title">
            Saka Tekstil – для тех, кто хочет быстро<br />
            и комфортно получать текстильную<br />
            продукцию <span class="highlight">высокого качества</span><br />
            по <span class="highlight">адекватной стоимости</span>
          </h2>

          <div class="hero-features">
            <div class="feature-item">
              <span class="feature-line"></span>
              <p class="feature-text">
                Предоставляем возможность закупки<br />
                широкого ассортимента: футер, кулирка,<br />
                джаккарт, флис, рибана и многое другое...
              </p>
            </div>
            <div class="feature-item">
              <span class="feature-line"></span>
              <p class="feature-text">
                Наша компания является надежным<br />
                поставщиком и производителем турецкого<br />
                трикотажного полотна по всему миру
              </p>
            </div>
          </div>

          <button class="hero-btn">
            Смотреть каталог
            <ArrowRightIcon :size="24" color="#19242F" />
          </button>
        </div>

      </div>
  </section>

  <section class="certificates-section">
    <div class="container">
      <h2 class="certificates-title">Saka Tekstil дорожит своей репутацией</h2>
      
      <div class="certificates-slider">

        <button class="cert-btn prev">
          <ArrowLeftIcon :size="28" color="#19242F" />
        </button>

        <div class="certificates-items">
          <img src="@/assets/images/quality certificate.png" alt="Сертификат качества" />
          <img src="@/assets/images/Certificate of registration.png" alt="Свидетельство о регистрации" />
          <img src="@/assets/images/quality certificateb.png" alt="Сертификат качества" />
        </div>

        <button class="cert-btn next">
          <ArrowRightIcon :size="28" color="#19242F" />
        </button>
      </div>

    </div>
  </section>
  <section class="palette-container">

    <div class="container">

      <h2 class="title-text">
        Актуальная палитра “Saka Tekstil”<br>
        из 45+ цветов – поможет решить<br>
        любые задачи, стоящие перед вами
      </h2>

      <div class="warning-box">
        <div class="warning-icon-wrap">
          <WarningIcon :size="50" color="#CBB082" />
        </div>
        <div class="warning-text">
          <strong>ВНИМАНИЕ!</strong> Цветопередача на вашем<br> 
          мониторе может значительно отличаться<br>
          от оригинального цвета
        </div>
      </div>
    </div>

    <div class="shirt-grid">

      <div class="shirt-item">
        <ShirtIcon :size="100" color="#263669" />
        <span class="shirt-label">A-104 Dark Grey</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#848381" />
        <span class="shirt-label">A-101 Grey</span>
      </div>
      <div class="shirt-item">
        <WhiteShirtIcon :size="100" fillColor="#0000" strokeColor="#19242F" />
        <span class="shirt-label">A-115 White</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#19242F" />
        <span class="shirt-label">A-123 Black</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#263669" />
        <span class="shirt-label">A-106 Dark Blue</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#4A7AB8" />
        <span class="shirt-label">A-107 Blue</span>
      </div>

      <div class="shirt-item">
        <ShirtIcon :size="100" color="#94B7D5" />
        <span class="shirt-label">A-118 Light Blue</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#FC8B23" />
        <span class="shirt-label">A-135 Orange</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#007C7A" />
        <span class="shirt-label">A-136 Green</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#F5DC41" />
        <span class="shirt-label">A-125 Yellow</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#B5A0C9" />
        <span class="shirt-label">A-201 Purple</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#B2092C" />
        <span class="shirt-label">A-100 Red</span>
      </div>
    </div>
  </section>
  <section class="palette-container">

    <div class="container">

      <h2 class="title-text">
        Сезонная палитра
      </h2>
    </div>
    <div class="shirt-grid">

      <div class="shirt-item">
        <ShirtIcon :size="100" color="#263669" />
        <span class="shirt-label">A-104 Dark Grey</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#848381" />
        <span class="shirt-label">A-101 Grey</span>
      </div>
      <div class="shirt-item">
        <WhiteShirtIcon :size="100" fillColor="#0000" strokeColor="#19242F" />
        <span class="shirt-label">A-115 White</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#19242F" />
        <span class="shirt-label">A-123 Black</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#263669" />
        <span class="shirt-label">A-106 Dark Blue</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#4A7AB8" />
        <span class="shirt-label">A-107 Blue</span>
      </div>

      <div class="shirt-item">
        <ShirtIcon :size="100" color="#94B7D5" />
        <span class="shirt-label">A-118 Light Blue</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#FC8B23" />
        <span class="shirt-label">A-135 Orange</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#007C7A" />
        <span class="shirt-label">A-136 Green</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#F5DC41" />
        <span class="shirt-label">A-125 Yellow</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#B5A0C9" />
        <span class="shirt-label">A-201 Purple</span>
      </div>
      <div class="shirt-item">
        <ShirtIcon :size="100" color="#B2092C" />
        <span class="shirt-label">A-100 Red</span>
      </div>
    </div>
  </section>
  <section class="application_section">
      <h2 class="section-title">Фабрика «Saka Tekstil» осуществляет прокрас<br>текстиля на заказ на самых выгодных условиях</h2>
      <p class="section-subtitle">Просто оставьте заявку на сайте и мы свяжемся с вами в ближайшее время</p>
      <form action="#" method="POST" class="contact-form">
          <div class="form-row">
              <input type="text" class="form-input" placeholder="Ваше имя" required>
              <input type="tel" class="form-input input-phone" placeholder="+7 (___) ___-__-__" required>
              <input type="email" class="form-input" placeholder="Ваш E-mail" required>
              <button type="submit" class="btn-submit">Отправить <ArrowRightIcon :size="28" color="#19242F" /></button>
          </div>
      </form>
      <p class="form-note">Нажимая на кнопку вы даете свое согласие на обработку персональных данных. Гарантируем! Спама не будет!</p>
  </section>

  <Recently_Viewed />
<Footer />
</template>

<style scoped>

.container {
  width: 100%;
  max-width: 1580px;
  margin: 0 auto;
  padding: 0 20px;
}

.slider {
  height: 460px;
  width: 100%;
  background-color: #19242F;
  margin: 100px auto 0;
  border-radius: 16px;
  overflow: visible;
  position: relative;
  display: flex;
  align-items: center;
  padding-left: 70px;
}

.slider_content {
  position: relative;
  z-index: 2;
  max-width: 500px;
  display: flex;
  flex-direction: column;
}

.slider_text {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 0;
}

.slider_text p {
  font-size: 40px;
  font-weight: 400;
  line-height: 1.1;
  color: #FFFFFF;
  margin: 0;
}

.slider_text .highlight {
  color: #CBB082;
}

.laundry_img {
  width: 550px;
  height: 550px;
  display: block;
  position: absolute;
  right: 0;
  bottom: -25px;
  z-index: 1;
  object-fit: contain;
}

.news_grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 50px;
  margin: 40px auto 100px;
}

.news_card {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 460px;
  border-radius: 16px;
  overflow: hidden;
  background-color: #1B2632; 
}

.news_image_wrap {
  position: relative;
  width: 100%;
  height: 50%;
  flex-shrink: 0;
}

.news_bg_img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.news_btn {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 2;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: #CBB082;
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.news_btn:hover {
  background-color: #bda077;
}

.news_content {
  flex: 1;
  padding: 30px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: linear-gradient(180deg, #19242f00 0%, #131e28 100%);
}

.news_title {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
  color: #FFFFFF;
  margin: 0 0 12px 0;
}

.news_desc {
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  color: #8A949F;
  margin: 0 0 25px 0;
}

.news_date {
  font-size: 14px;
  font-weight: 700;
  color: #FFFFFF;
  margin: 0;
}

.fabric_container{
  background: #19242F;
  color: white;
  width: 100%;
  height: 900px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.fabric-title {
  font-size: 32px;
  font-weight: 700;
  color: white;
  margin: 0 0 30px 0;
  text-align: start;
}

.fabric-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-bottom: 0;
}

.fabric-card {
  border-radius: 16px;
  overflow: hidden;
  background-color: #f5f5f5;
  height: 300px;
}
.fabric-image-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.fabric-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.fabric-name {
  position: absolute;
  bottom: 20px;
  left: 20px;
  margin: 0;
  padding: 8px 16px;
  font-size: 18px;
  font-weight: 700;
  color: #000000; 
  border-radius: 8px;
  letter-spacing: 0.3px;
  z-index: 2;
  background: transparent;
  white-space: nowrap;
  background-color: #CBB082;
}

.hero-section {
  width: 100%;
  display: flex;
  justify-content: center;
  box-sizing: border-box;
  margin: 0;
}

.hero-inner {
  width: 100%;
  display: flex;
  overflow: hidden;
  background-color: #FAFAFA;
}

.hero-image-wrapper {
  width: 600px;
  height: 700px;
  position: relative;
}

.hero-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.hero-content-wrapper {
  flex: 1;
  padding: 60px 70px 60px 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  background-color: #F9F9F9;
}

.hero-title {
  font-size: 34px;
  font-weight: 400;
  line-height: 1.25;
  color: #19242F;
  margin: 0 0 10px 0;
}

.hero-title .highlight {
  color: #CBB082;
}

.hero-features {
  margin-top: 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.feature-line {
  display: block;
  width: 40px;
  height: 5px;
  background-color: #CBB082;
  margin-top: 12px;
  flex-shrink: 0;
}

.feature-text {
  font-size: 20px;
  line-height: 1.6;
  color: #19242F;
  margin: 0;
}

.hero-btn {
  margin-top: 40px;
  background-color: #CBB082;
  color: #19242F;
  border: none;
  border-radius: 100px;
  padding: 14px 32px;
  font-weight: 700;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.certificates-section {
  margin: 120px 0 80px 0;
}

.certificates-title {
  font-size: 40px;
  font-weight: 400;
  line-height: 1.2;
  color: #19242F;
  text-align: center;
  margin-bottom: 50px;
}

.certificates-slider {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 40px;
}

.certificates-items {
  display: flex;
  gap: 40px;
  width: 100%;
  justify-content: center;
}

.certificates-items img {
  height: 500px;
  width: auto;
  object-fit: contain;
  background-color: #fff;
}

.cert-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: #FFFFFF;
  border: 1px solid #E5E5E5;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  z-index: 10;
}

.cert-btn.prev {
  left: -25px;
}

.cert-btn.next {
  right: -25px;
}

.palette-container {
  width: 100%;
  max-width: 1580px;
  margin: 100px auto 0 auto;
  padding: 0;    
  background-color: #fff;
  box-sizing: border-box;
}

.palette-container .container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  gap: 40px;
  padding: 0 20px;
  margin-bottom: 40px;  
}

.title-text {
  font-size: 40px;
  font-weight: 700;
  color: #1d1d1f;
  line-height: 1.2;
  margin: 0;
  max-width: 55%;
}

.warning-box {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 25px 20px; 
  border: 2px dashed #CBB082;
  border-radius: 10px;
  width: 600px;
  background-color: #ffffff;
  flex-shrink: 0;   
}

.warning-text {
  font-size: 20px; 
  color: #4a4a4a;
  line-height: 1.5;
}

.warning-text strong {
  font-weight: 700;
  text-transform: uppercase;
}

.shirt-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 40px 20px;
  margin: 0;
  margin: 80px auto auto auto;
}

.shirt-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-top: 60px;
}

.shirt-label {
  margin-top: 12px;
  font-size: 15px;
  font-weight: 700;
  color: #19242F;
}

.application_section {
  width: 100%;
  max-width: 1580px;
  margin: 50px auto 0;
  padding: 40px 20px;
  background-color: #1e2631;
  color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 10px 20px rgba(0,0,0,0.15);
  text-align: center;
  box-sizing: border-box;
}

.section-title {
  font-size: 26px;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 12px;
}

.section-subtitle {
  font-size: 16px;
  font-weight: 400;
  color: #cbd5e1;
  margin-bottom: 30px;
}

.form-row {
  display: flex;
  gap: 15px;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.form-input {
  background-color: #2f3843;
  border: 1px solid transparent;
  border-radius: 8px;
  padding: 16px 20px;
  font-size: 15px;
  color: #ffffff;
  outline: none;
  flex: 1;
  transition: border-color 0.3s ease;
}

.form-input::placeholder {
  color: #94a3b8;
}

.form-input:focus {
  border-color: #d4b885;
}

.input-phone {
  max-width: 160px;
  flex: 0 1 auto;
}

.btn-submit {
  background-color: #ecd09c;
  color: #1e2631;
  border: none;
  border-radius: 8px;
  padding: 16px 30px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s ease;
  flex: 1;
  justify-content: center;
  max-width: 200px;
}

.btn-submit:hover {
  background-color: #e0be83;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(236,208,156,0.3);
}

.form-note {
  font-size: 12px;
  color: #64748b;
  margin-top: 10px;
}

@media (max-width: 700px) {
  .slider {
    height: auto;
    flex-direction: column;
    padding: 30px 20px 0;
    margin-top: 60px;
    border-radius: 12px;
  }
  .slider_content {
    max-width: 100%;
    text-align: center;
    align-items: center;
  }
  .slider_text p {
    font-size: 24px;
    line-height: 1.2;
  }
  .laundry_img {
    position: static;
    width: 90%;
    height: auto;
    margin: 20px auto -10px;
    display: block;
  }
  .news_grid {
    grid-template-columns: 1fr;
    gap: 20px;
    margin: 30px auto 60px;
  }
  .news_card {
    height: auto;
  }
  .news_image_wrap {
    height: 180px;
  }
  .news_btn {
    width: 40px;
    height: 40px;
    top: 12px;
    right: 12px;
  }
  .news_content {
    padding: 20px;
  }
  .news_title {
    font-size: 20px;
    margin-bottom: 8px;
  }
  .news_desc {
    font-size: 14px;
    margin-bottom: 15px;
  }
  .news_date {
    font-size: 13px;
  }
  .fabric_container {
    height: auto;
    padding: 40px 0;
  }
  .fabric-title {
    font-size: 24px;
    text-align: center;
    margin-bottom: 20px;
  }
  .fabric-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }
  .fabric-card {
    height: 200px;
  }
  .fabric-name {
    font-size: 14px;
    padding: 6px 12px;
    bottom: 10px;
    left: 10px;
  }
  .hero-inner {
    flex-direction: column;
  }
  .hero-image-wrapper {
    width: 100%;
    height: 300px;
  }
  .hero-content-wrapper {
    padding: 30px 20px;
    align-items: center;
    text-align: center;
  }
  .hero-title {
    font-size: 22px;
    line-height: 1.3;
  }
  .hero-features {
    margin-top: 20px;
    gap: 15px;
  }
  .feature-item {
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }
  .feature-line {
    width: 30px;
    height: 3px;
    margin-top: 0;
  }
  .feature-text {
    font-size: 16px;
    text-align: center;
  }
  .hero-btn {
    margin-top: 25px;
    padding: 12px 24px;
    font-size: 15px;
  }
  .certificates-section {
    margin: 60px 0 40px;
  }
  .certificates-title {
    font-size: 24px;
    margin-bottom: 30px;
  }
  .certificates-slider {
    padding: 0 30px;
  }
  .certificates-items {
    gap: 15px;
    flex-wrap: wrap;
  }
  .certificates-items img {
    height: auto;
    width: 80%;
    max-width: 280px;
  }
  .cert-btn {
    width: 40px;
    height: 40px;
    background-color: rgba(255,255,255,0.9);
  }
  .cert-btn.prev {
    left: -10px;
  }
  .cert-btn.next {
    right: -10px;
  }
  .palette-container .container {
    flex-direction: column;
    gap: 20px;
    margin-bottom: 30px;
  }
  .title-text {
    font-size: 24px;
    max-width: 100%;
    text-align: center;
  }
  .warning-box {
    width: 100%;
    padding: 15px;
    flex-direction: column;
    text-align: center;
  }
  .warning-text {
    font-size: 16px;
  }
  .shirt-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px 15px;
    margin: 40px auto 0;
  }
  .shirt-item {
    margin-top: 20px;
  }
  .shirt-label {
    font-size: 13px;
  }
  .application_section {
    margin: 30px auto 0;
    padding: 30px 15px;
  }
  .section-title {
    font-size: 20px;
  }
  .section-subtitle {
    font-size: 14px;
    margin-bottom: 20px;
  }
  .form-row {
    flex-wrap: wrap;
    gap: 10px;
  }
  .form-input {
    flex: 1 1 100%;
    padding: 14px 16px;
    font-size: 14px;
  }
  .input-phone {
    max-width: 100%;
    flex: 1 1 100%;
  }
  .btn-submit {
    flex: 1 1 100%;
    max-width: 100%;
    padding: 14px 20px;
    justify-content: center;
  }
  .form-note {
    font-size: 11px;
  }
}

@media (max-width: 360px) {
  .slider {
    padding: 20px 15px 0;
    margin-top: 40px;
  }
  .slider_text p {
    font-size: 18px;
  }
  .laundry_img {
    width: 100%;
    margin: 10px auto -10px;
  }
  .news_grid {
    gap: 15px;
    margin: 20px auto 40px;
  }
  .news_image_wrap {
    height: 140px;
  }
  .news_btn {
    width: 32px;
    height: 32px;
    top: 8px;
    right: 8px;
  }
  .news_content {
    padding: 15px;
  }
  .news_title {
    font-size: 17px;
  }
  .news_desc {
    font-size: 13px;
    margin-bottom: 12px;
  }
  .news_date {
    font-size: 12px;
  }
  .fabric_container {
    padding: 30px 0;
  }
  .fabric-title {
    font-size: 20px;
    margin-bottom: 15px;
  }
  .fabric-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .fabric-card {
    height: 180px;
  }
  .fabric-name {
    font-size: 13px;
    padding: 4px 10px;
    bottom: 8px;
    left: 8px;
  }
  .hero-image-wrapper {
    height: 220px;
  }
  .hero-content-wrapper {
    padding: 20px 15px;
  }
  .hero-title {
    font-size: 18px;
  }
  .feature-text {
    font-size: 14px;
  }
  .hero-btn {
    margin-top: 20px;
    padding: 10px 20px;
    font-size: 14px;
  }
  .certificates-section {
    margin: 40px 0 30px;
  }
  .certificates-title {
    font-size: 20px;
    margin-bottom: 20px;
  }
  .certificates-slider {
    padding: 0 20px;
  }
  .certificates-items img {
    width: 90%;
    max-width: 240px;
  }
  .cert-btn {
    width: 32px;
    height: 32px;
  }
  .cert-btn.prev {
    left: -5px;
  }
  .cert-btn.next {
    right: -5px;
  }
  .palette-container .container {
    gap: 15px;
    margin-bottom: 20px;
  }
  .title-text {
    font-size: 20px;
  }
  .warning-box {
    padding: 12px;
  }
  .warning-text {
    font-size: 14px;
  }
  .shirt-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px 10px;
    margin: 25px auto 0;
  }
  .shirt-item {
    margin-top: 15px;
  }
  .shirt-label {
    font-size: 12px;
  }
  .application_section {
    margin: 20px auto 0;
    padding: 20px 12px;
  }
  .section-title {
    font-size: 18px;
  }
  .section-subtitle {
    font-size: 13px;
    margin-bottom: 15px;
  }
  .form-input {
    padding: 12px 14px;
    font-size: 13px;
  }
  .btn-submit {
    padding: 12px 16px;
    font-size: 14px;
  }
  .form-note {
    font-size: 10px;
  }
}

</style>