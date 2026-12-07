// ================== НАСТРОЙКИ ==================
// Меняйте эти значения вручную, когда нужно

const isLive = false;  // true = стрим идёт, false = оффлайн

// ===============================================

const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

// Применяем тему Telegram (если нужно)
document.body.style.backgroundColor = tg.themeParams.bg_color || '#0e0e10';

// Обновляем статус
const badge = document.getElementById('statusBadge');
const statusText = document.getElementById('statusText');
const statusCard = document.getElementById('statusCard');

if (isLive) {
  badge.textContent = 'LIVE';
  badge.classList.add('live');
  statusText.textContent = 'Стрим сейчас идёт! Заходи';
  statusCard.style.borderColor = '#eb0400';
} else {
  badge.textContent = 'OFFLINE';
  badge.classList.remove('live');
  statusText.textContent = 'Стрим сейчас не идёт';
}

// Можно добавить вибрацию при открытии
tg.HapticFeedback.impactOccurred('light');
