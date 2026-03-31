# ASTRA — Strategic Brand Architecture Website

Высококлассный минималистичный корпоративный сайт для агентства стратегической архитектуры брендов.

## 📁 Структура файлов

```
/
├── index.html      # Главная страница
├── style.css       # Все стили
├── script.js       # Вся интерактивность
└── README.md       # Эта инструкция
```

## 🚀 Установка на хостинг

### Способ 1: FTP/SFTP (Самый простой)

1. Скачайте все 3 файла: `index.html`, `style.css`, `script.js`
2. Подключитесь к вашему хостингу через FTP-клиент (FileZilla, Cyberduck и т.д.)
3. Загрузите файлы в корневую директорию сайта (обычно `public_html` или `www`)
4. Откройте ваш домен в браузере

### Способ 2: cPanel / Панель управления хостингом

1. Войдите в панель управления вашего хостинга
2. Найдите "Файловый менеджер" (File Manager)
3. Перейдите в `public_html` или `www`
4. Загрузите все 3 файла через интерфейс
5. Готово!

### Способ 3: GitHub Pages (Бесплатный хостинг)

1. Создайте репозиторий на GitHub
2. Загрузите файлы
3. Перейдите в Settings → Pages
4. Выберите ветку `main` и папку `/ (root)`
5. Сохраните — сайт будет доступен по адресу `username.github.io/repository-name`

## 🎨 Особенности

- **100% статический** — не требует Node.js, PHP или других технологий
- **Адаптивный дизайн** — работает на всех устройствах
- **Интерактивный canvas** — анимация созвездий на главном экране
- **Плавная анимация** — scroll-эффекты и transitions
- **Оптимизирован** — быстрая загрузка страницы
- **SEO-friendly** — правильная структура HTML

## 🛠 Настройка

### Изменить контент

Откройте `index.html` и редактируйте текст прямо в HTML:

```html
<!-- Например, изменить email -->
<a href="mailto:ваш-email@domain.com">
    ваш-email@domain.com
</a>
```

### Изменить цвета

Откройте `style.css` и измените переменные в начале файла:

```css
:root {
    --space-black: #0a0a0f;     /* Фон */
    --star-white: #fafafa;       /* Текст */
    --technical-grey: #71717a;   /* Серый */
}
```

### Изменить шрифт

В `style.css` найдите:

```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600&display=swap');
```

Замените на другой Google Font, если нужно.

## 📱 Браузеры

Поддерживает все современные браузеры:
- ✅ Chrome / Edge / Brave
- ✅ Firefox
- ✅ Safari
- ✅ Mobile Safari / Chrome Mobile

## 🔧 Требования к хостингу

**Минимальные требования:**
- Любой веб-хостинг с поддержкой HTML
- Не требуется PHP, базы данных или серверные технологии
- Работает даже на самом дешевом shared хостинге

**Подходящие хостинги:**
- Любой русский хостинг (Beget, Timeweb, Reg.ru)
- GitHub Pages (бесплатно)
- Netlify Drop (бесплатно)
- Vercel (бесплатно)
- Amazon S3 + CloudFront

## 📊 Производительность

- Размер HTML: ~25 KB
- Размер CSS: ~20 KB
- Размер JS: ~7 KB
- **Общий размер:** ~52 KB (без изображений)
- **Время загрузки:** < 1 секунда

## 💡 Дополнительные возможности

### Добавить Google Analytics

Вставьте перед закрывающим `</head>` в `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Добавить Favicon

Добавьте в `<head>` секцию `index.html`:

```html
<link rel="icon" type="image/png" href="favicon.png">
```

### Добавить Open Graph для соцсетей

```html
<meta property="og:title" content="ASTRA — Strategic Brand Architecture">
<meta property="og:description" content="Designing Brand Systems with a Growth Orbit">
<meta property="og:image" content="https://yourdomain.com/preview.jpg">
<meta property="og:url" content="https://yourdomain.com">
```

## 🐛 Решение проблем

**Сайт не открывается:**
- Проверьте, что файлы загружены в правильную папку
- Убедитесь, что главный файл называется `index.html` (с маленькой буквы)

**Стили не применяются:**
- Проверьте, что `style.css` находится в той же папке, что и `index.html`
- Очистите кэш браузера (Ctrl+F5)

**Анимация не работает:**
- Проверьте, что `script.js` загружен
- Откройте консоль браузера (F12) и проверьте ошибки

## 📞 Поддержка

Если возникли вопросы по установке или настройке, проверьте:
1. Все ли файлы загружены
2. Правильно ли указаны пути к файлам
3. Поддерживает ли браузер современный JavaScript

---

**Версия:** 1.0  
**Дата:** Март 2026  
**Лицензия:** Proprietary
