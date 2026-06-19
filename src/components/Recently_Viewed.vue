<script setup>
import ArrowRightIcon from '@/components/ui/icons/arrowright.vue'
import ArrowLeftIcon from '@/components/ui/icons/arrowleft.vue'
</script>
<template>
<section class="recently-viewed-section container">
    <h2 class="recently-title">Недавно просмотренные</h2>
    
    <div class="recently-slider-wrapper">

      <button class="recently-btn prev">
        <ArrowLeftIcon :size="28" color="#19242F" />
      </button>

      <div class="recently-grid">

        <div class="recently-card">
          <div class="recently-img-wrap">
            <img src="@/assets/images/culinary surfaceb.png" alt="Кулинарная гладь" />
          </div>
          <div class="recently-content">
            <h3 class="recently-name">Кулинарная гладь</h3>
            <div class="recently-price-row">
              <span class="recently-price">11,4$</span>
              <span class="recently-size">180 см</span>
            </div>
            <button class="recently-detail-btn">
              Подробнее
              <ArrowRightIcon :size="20" color="#19242F" />
            </button>
          </div>
        </div>

        <div class="recently-card">
          <div class="recently-img-wrap">
            <img src="@/assets/images/culinary surfacec.png" alt="Кулинарная гладь" />
          </div>
          <div class="recently-content">
            <h3 class="recently-name">Кулинарная гладь</h3>
            <div class="recently-price-row">
              <span class="recently-price">13$</span>
              <span class="recently-size">180 см</span>
            </div>
            <button class="recently-detail-btn">
              Подробнее
              <ArrowRightIcon :size="20" color="#19242F" />
            </button>
          </div>
        </div>

        <div class="recently-card">
          <div class="recently-img-wrap">
            <img src="@/assets/images/culinary surfaced.png" alt="Кулинарная гладь" />
          </div>
          <div class="recently-content">
            <h3 class="recently-name">Кулинарная гладь</h3>
            <div class="recently-price-row">
              <span class="recently-price">122,4$</span>
              <span class="recently-size">180 см</span>
            </div>
            <button class="recently-detail-btn">
              Подробнее
              <ArrowRightIcon :size="20" color="#19242F" />
            </button>
          </div>
        </div>

        <div class="recently-card">
          <div class="recently-img-wrap">
            <img src="@/assets/images/culinary surfacee.png" alt="Кулинарная гладь" />
          </div>
          <div class="recently-content">
            <h3 class="recently-name">Кулинарная гладь</h3>
            <div class="recently-price-row">
              <span class="recently-price">13,84$</span>
              <span class="recently-size">180 см</span>
            </div>
            <button class="recently-detail-btn">
              Подробнее
              <ArrowRightIcon :size="20" color="#19242F" />
            </button>
          </div>
        </div>
      </div>

      <button class="recently-btn next">
        <ArrowRightIcon :size="28" color="#19242F" />
      </button>
    </div>
</section>

</template>

<style scoped>
.recently-viewed-section {
  margin: 120px auto 100px auto;
}

.recently-title {
  font-size: 36px;
  font-weight: 700;
  color: #19242F;
  margin: 0 0 30px 0;
}

.recently-slider-wrapper {
  display: flex;
  align-items: center;
  gap: 20px;
}

.recently-btn {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: #FFFFFF;
  border: 1px solid #E5E5E5;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.recently-btn:hover {
  background-color: #f5f5f5;
  border-color: #CBB082;
}

.recently-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  flex: 1;
}

.recently-card {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: box-shadow 0.3s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
}

.recently-img-wrap {
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 12px;
  overflow: hidden;
}

.recently-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.recently-content {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.recently-name {
  font-size: 18px;
  font-weight: 700;
  color: #19242F;
  margin: 0;
}

.recently-price-row {
  display: flex;
  align-items: baseline;
  gap: 15px;
  margin-bottom: 5px;
}

.recently-price {
  font-size: 22px;
  font-weight: 700;
  color: #19242F;
}

.recently-size {
  font-size: 14px;
  color: #8A949F;
}

.recently-detail-btn {
  margin-top: 8px;
  width: 100%;
  background-color: #CBB082;
  border: none;
  border-radius: 100px;
  padding: 12px 20px;
  font-weight: 700;
  font-size: 16px;
  color: #19242F;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.recently-detail-btn:hover {
  background-color: #bda077;
}
</style>