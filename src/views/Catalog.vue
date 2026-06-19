<script setup>
import Header from "../components/Header.vue"
import CloseIcon from '@/components/ui/icons/x.vue'
import Recently_Viewed from '../components/Recently_Viewed.vue'
import Footer from '../components/Footer.vue'
import imgE from '@/assets/images/culinary surfaceb.png'
import imgB from '@/assets/images/culinary surfacec.png'
import imgC from '@/assets/images/culinary surfaced.png'
import imgD from '@/assets/images/culinary surfacee.png'

const products = [
  { id: 1, title: 'Кулирная гладь', price: '13$', width: '180 см', image: imgB },
  { id: 2, title: 'Кулирная гладь', price: '122,4$', width: '180 см', image: imgC },
  { id: 3, title: 'Кулирная гладь', price: '13,84$', width: '180 см', image: imgD },
  { id: 4, title: 'Кулирная гладь', price: '11,4$', width: '180 см', image: imgE },
  { id: 5, title: 'Кулирная гладь', price: '13$', width: '180 см', image: imgB },
  { id: 6, title: 'Кулирная гладь', price: '122,4$', width: '180 см', image: imgC },
]

const colors = ['#fcd53f', '#1e8d5e', '#29437a', '#4f8a9e', '#911c28', '#ddcae5']
</script>

<template>
  <div class="page_wrapper">
    <Header />
    
    <main class="container">
      <div class="breadcrumbs">
        <span>ГЛАВНАЯ</span>
        <span class="divider">—</span>
        <span>КАТАЛОГ</span>
      </div>

      <h1 class="page_title">
        Позаботьтесь о себе и своих близких,<br>
        выбирайте качественные ткани
      </h1>

      <div class="catalog_layout">
        
        <aside class="filters_sidebar">
          
          <div class="filters_header">
            <div class="filters_title">
              ФИЛЬТРЫ <span class="badge">3</span>
            </div>
            <button class="reset_btn">
              СБРОСИТЬ <CloseIcon :size="12" color="#999" />
            </button>
          </div>

          <div class="filter_block">
            <div class="range_slider">
              <div class="range_track">
                <div class="range_fill" style="left: 10%; right: 50%;"></div>
                <div class="range_thumb" style="left: 10%;"></div>
                <div class="range_thumb" style="left: 50%;"></div>
              </div>
              <div class="range_labels">
                <span>0 ₽</span>
                <span>100 000 ₽</span>
              </div>
              <div class="range_value">2000 ₽</div>
            </div>
          </div>

          <div class="filter_block">
            <div class="filter_heading">
              Тип полотна <span class="arrow">›</span>
            </div>
          </div>

          <div class="filter_block active">
            <div class="filter_heading">
              Качество <span class="arrow">⌄</span>
            </div>
            <div class="filter_options">
              <label class="custom_checkbox">
                <input type="checkbox" checked>
                <span class="checkmark"></span>
                Кулирная гладь
              </label>
              <label class="custom_checkbox">
                <input type="checkbox">
                <span class="checkmark"></span>
                Рыбана
              </label>
              <label class="custom_checkbox">
                <input type="checkbox" checked>
                <span class="checkmark"></span>
                Пике
              </label>
              <label class="custom_checkbox">
                <input type="checkbox">
                <span class="checkmark"></span>
                Интерлок
              </label>
              <label class="custom_checkbox">
                <input type="checkbox">
                <span class="checkmark"></span>
                Футер 2-х нитка
              </label>
              <label class="custom_checkbox">
                <input type="checkbox">
                <span class="checkmark"></span>
                Футер 3-х нитка
              </label>
              <label class="custom_checkbox">
                <input type="checkbox">
                <span class="checkmark"></span>
                Кашкорсе 2х нитка
              </label>
              <label class="custom_checkbox">
                <input type="checkbox">
                <span class="checkmark"></span>
                Кашкорсе 3х нитка
              </label>
              <label class="custom_checkbox">
                <input type="checkbox">
                <span class="checkmark"></span>
                Double Face
              </label>
            </div>
          </div>

          <div class="filter_block active">
            <div class="filter_heading">
              Цвет <span class="arrow">⌄</span>
            </div>
            <div class="filter_colors">
              <div v-for="color in colors" :key="color" class="color_circle" :style="{ backgroundColor: color }"></div>
            </div>
          </div>

          <div class="filter_block active">
            <div class="filter_heading">
              Цвет <span class="arrow">⌄</span>
            </div>
            <div class="filter_options color_list">
              <label class="custom_checkbox color_label">
                <span class="color_dot" style="background: #fcd53f;"></span>
                Желтый
              </label>
              <label class="custom_checkbox color_label">
                <span class="color_dot" style="background: #1e8d5e;"></span>
                Темно-зеленый
              </label>
              <label class="custom_checkbox color_label">
                <span class="color_dot" style="background: #29437a;"></span>
                Синий
              </label>
              <label class="custom_checkbox color_label">
                <span class="color_dot" style="background: #4f8a9e;"></span>
                Темно-голубой
              </label>
              <label class="custom_checkbox color_label">
                <span class="color_dot" style="background: #911c28;"></span>
                Красно-пурпурно-бордовый
              </label>
              <label class="custom_checkbox color_label">
                <span class="color_dot" style="background: #ddcae5;"></span>
                Нежненный
              </label>
            </div>
          </div>

        </aside>

        <div class="catalog_content">
          
          <div class="sorting_bar">
            <span class="sort_label">СОРТИРОВКА:</span>
            <span class="sort_value">По новизне <span class="arrow">⌄</span></span>
          </div>

          <div class="products_grid">
            <div v-for="product in products" :key="product.id" class="product_card">
              <img :src="product.image" :alt="product.title" class="product_image" />
              <div class="product_info">
                <h3 class="product_title">{{ product.title }}</h3>
                <div class="product_meta">
                  <span class="product_price">{{ product.price }}</span>
                  <span class="product_width">{{ product.width }}</span>
                </div>
                <button class="product_btn">
                  Подробнее <span class="arrow_btn">→</span>
                </button>
              </div>
            </div>
          </div>

          <div class="products_grid">
            <div v-for="product in products" :key="product.id" class="product_card">
              <img :src="product.image" :alt="product.title" class="product_image" />
              <div class="product_info">
                <h3 class="product_title">{{ product.title }}</h3>
                <div class="product_meta">
                  <span class="product_price">{{ product.price }}</span>
                  <span class="product_width">{{ product.width }}</span>
                </div>
                <button class="product_btn">
                  Подробнее <span class="arrow_btn">→</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  </div>
  <Recently_Viewed />
  <Footer />
</template>

<style scoped>

.page_wrapper {
  font-family: 'Arial', sans-serif;
  background-color:rgb(255, 255, 255)9;
  min-height: 100vh;
  color: #1e293b;
}

.container {
  max-width: 1580px;
  margin: 0 auto;
  padding: 20px 40px;
}

.breadcrumbs {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #b0b0b0;
  margin-bottom: 20px;
}
.breadcrumbs .divider {
  margin: 0 8px;
}

.page_title {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.4;
  color: #1e293b;
  margin-bottom: 40px;
}

.catalog_layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 40px;
}

.filters_sidebar {
  background: transparent;
}

.filters_header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.filters_title {
  font-weight: 700;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.filters_title .badge {
  background: #d9b67a;
  color: #fff;
  font-size: 12px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.reset_btn {
  background: none;
  border: none;
  font-size: 11px;
  color: #888;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
}

.filter_block {
  background: #f3f3f3;
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 12px;
}
.filter_heading {
  display: flex;
  justify-content: space-between;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
}
.filter_heading .arrow {
  color: #999;
  font-size: 18px;
}

.range_slider {
  position: relative;
  padding: 10px 0 20px;
}
.range_track {
  position: relative;
  height: 4px;
  background: #ddd;
  border-radius: 2px;
  margin-bottom: 20px;
}
.range_fill {
  position: absolute;
  top: 0;
  height: 100%;
  background: #d9b67a;
  border-radius: 2px;
}
.range_thumb {
  position: absolute;
  top: -6px;
  width: 16px;
  height: 16px;
  background: #d9b67a;
  border-radius: 50%;
  cursor: pointer;
}
.range_labels {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #999;
}
.range_value {
  position: absolute;
  top: -25px;
  left: 10%;
  transform: translateX(-50%);
  background: #d9b67a;
  color: #fff;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
}

.filter_options {
  margin-top: 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.custom_checkbox {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #555;
  cursor: pointer;
}
.custom_checkbox input {
  display: none;
}
.custom_checkbox .checkmark {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  border: 1px solid #e0e0e0;
  position: relative;
  flex-shrink: 0;
}
.custom_checkbox input:checked + .checkmark {
  background: #d9b67a;
  border-color: #d9b67a;
}
.custom_checkbox input:checked + .checkmark::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6px;
  height: 6px;
  background: #fff;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.filter_colors {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 15px;
}
.color_circle {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid #e0e0e0;
  cursor: pointer;
}

.color_list .color_label {
  padding: 2px 0;
}
.color_dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
}

.catalog_content {
  padding-top: 10px;
}

.sorting_bar {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 30px;
}
.sort_label {
  color: #b0b0b0;
}
.sort_value {
  color: #1e293b;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
}
.sort_value .arrow {
  color: #b0b0b0;
  font-size: 16px;
}

.products_grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.product_card {
  background: #f3f3f3;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s;
  box-shadow: 0 2px 10px rgba(0,0,0,0.03);
}

.product_image {
  width: 100%;
  height: 240px;
  object-fit: cover;
  display: block;
}

.product_info {
  padding: 20px;
}

.product_title {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 8px;
}

.product_meta {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 20px;
}

.product_price {
  font-size: 20px;
  font-weight: 700;
  color: #1e293b;
}

.product_width {
  font-size: 12px;
  color: #b0b0b0;
}

.product_btn {
  width: 100%;
  background: #d9b67a;
  color: #fff;
  border: none;
  border-radius: 30px;
  padding: 12px 0;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  transition: background 0.2s;
}
.product_btn:hover {
  background: #c4a366;
}
.product_btn .arrow_btn {
  font-size: 18px;
  line-height: 1;
}

@media (max-width: 700px) {
  .container {
    padding: 20px 16px;
  }

  .page_title {
    font-size: 24px;
    margin-bottom: 30px;
  }

  .catalog_layout {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .filters_sidebar {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: flex-start;
  }

  .filters_header {
    width: 100%;
    margin-bottom: 10px;
  }

  .filter_block {
    flex: 1 1 auto;
    min-width: 160px;
    padding: 10px 14px;
    margin-bottom: 0;
  }

  .filter_heading {
    font-size: 13px;
  }

  .products_grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  .product_image {
    height: 180px;
  }

  .product_info {
    padding: 14px;
  }

  .product_title {
    font-size: 14px;
  }

  .product_price {
    font-size: 18px;
  }

  .sorting_bar {
    margin-bottom: 20px;
  }
}

@media (max-width: 360px) {
  .container {
    padding: 16px 12px;
  }

  .page_title {
    font-size: 20px;
    margin-bottom: 24px;
  }

  .catalog_layout {
    gap: 16px;
  }

  .filters_sidebar {
    flex-direction: column;
  }

  .filter_block {
    min-width: 100%;
    padding: 14px 16px;
  }

  .filters_title {
    font-size: 15px;
  }

  .products_grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .product_image {
    height: 200px;
  }

  .product_btn {
    padding: 10px 0;
    font-size: 13px;
  }

  .sorting_bar {
    flex-wrap: wrap;
    gap: 6px;
    font-size: 12px;
  }

  .breadcrumbs {
    font-size: 10px;
  }
}

</style>