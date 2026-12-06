# portfolio-front

Личный сайт-портфолио на React (Vite), публикуется на surkoff.com.
Соседний сайт на Jekyll живёт в `s-rb/site` и публикуется на site.surkoff.com.

## Стек

- React 18.3, Vite 6
- react-bootstrap 2.10, bootstrap 5.3
- react-router-dom 7
- tsParticles 4 (`@tsparticles/react` + `slim`)
- Vitest 4 для тестов, ESLint 9 для проверки кода

Миграция с Create React App и React 17 сделана в ветке `chore/vite-react18`.
Причины: CRA не развивается, `react-scripts` тянул десятки уязвимостей, а
ESM-пакеты вроде `@tsparticles/react` с ним не собирались.

## Локальная разработка

Требуется Node 20.19 или новее. Node 18 не поддерживается: он снят с
поддержки, а Vitest 4 на нём не запускается. На сервере сборки стоит Node 22,
CI тоже использует 20+.

- `npm install` - установка зависимостей; postinstall патчит устаревшее
  CSS-свойство в bootstrap
- `npm start` - dev-сервер Vite на http://localhost:5173
- `npm test` - тесты один раз (Vitest)
- `npm run test:watch` - тесты в режиме наблюдения
- `npm run lint` - ESLint, падает на предупреждениях
- `npm run build` - production-сборка в `build/`
- `npm run preview` - локальный просмотр собранной версии
- `npm run fetch-data` - обновить данные из репозитория-источника

Сборка занимает 17 секунд вместо 2 минут на CRA на сервере сборки (2 ядра) и
около 2 секунд вместо 14 секунд локально. Шаблон страницы лежит в
`index.html` в корне, а не в `public/`: так требует Vite. Компоненты с JSX
имеют расширение `.jsx`, файлы без разметки остаются `.js`.

Скрипты сборки (`src/scripts/fetchData.cjs`, `scripts/patch-bootstrap-css.cjs`)
написаны на CommonJS и поэтому имеют расширение `.cjs`: в проекте включён
`"type": "module"`.

## Откуда берутся данные

Единственный источник данных о резюме: https://github.com/s-rb/s-rb
Этот репозиторий ничего не редактирует, он только скачивает.

| Что | Файл в `s-rb/s-rb` | Куда попадает здесь |
| --- | --- | --- |
| Опыт, образование, сертификаты | `_data/cv_data.yml` | `src/data/fetchedWorkExperience.json` |
| То же на русском | `_data/rus/cv_data.yml` | `src/data/fetchedWorkExperience.ru.json` |
| Проекты | `_data/projects.yml` | `src/data/fetchedProjects.json` |
| То же на русском | `_data/rus/projects.yml` | `src/data/fetchedProjects.ru.json` |
| Технологический стек | `_data/tech-stack.yml` | `src/data/fetchedTechStack.json` |
| Иконки | `assets/images/icons/*.svg` | `public/assets/images/icons/` |
| Скриншоты проектов | `assets/images/projects/*.png` | `public/assets/images/projects/` |
| PDF резюме | `cv/Roman_Surkov_CV.pdf` | `public/cv/Roman_Surkov_CV.pdf` |

Русские файлы скачиваются, но в интерфейсе пока не используются: это задел под
двуязычность.

### Как обновляются данные

`src/scripts/fetchData.cjs` скачивает файлы через `raw.githubusercontent.com`.
GitHub API и токен не нужны, поэтому нет ограничения на число запросов.
Список иконок и скриншотов берётся из самих YAML, новый пункт в данных не
требует правок здесь.

Скачанные файлы закоммичены. Это значит:

- сборка работает без сети и всегда показывает зафиксированную ревизию данных;
- `prebuild` обновляет их перед сборкой, а `prestart` сеть больше не трогает;
- если скачивание упало, сборка не падает, остаётся предыдущая версия.

Код данных читает через единственную точку - `src/data/resumeData.js`.
Путь к PDF тоже оттуда (`CV_PATH`), поэтому имя файла задано в одном месте.

### Как обновить данные руками

```bash
npm run fetch-data
npm run build
```

Если хотите зафиксировать свежие данные в истории, закоммитьте изменения в
`src/data/fetched*.json`, `public/assets/images` и `public/cv`.

## Деплой

`surkoff.com` раздаётся nginx с сервера texas из `/var/www/surkoff.com/html`,
GitHub Pages для этого домена не используется. Скрипт деплоя живёт в
`infra/servers/texas`, подробности в
[`DEPLOY-PORTFOLIO.md`](../infra/servers/texas/DEPLOY-PORTFOLIO.md).

Схема: cron на сервере раз в 5 минут проверяет `origin/main`, при новом коммите
собирает проект и публикует `build/`. Пуш в репозиторий - единственное, что нужно
сделать руками.

`public/404.html` и `public/CNAME` относятся к GitHub Pages и в текущем
хостинге не участвуют. Для SPA-роутинга на nginx нужно `try_files $uri $uri/
/index.html` в `nginx-static/conf.d/default.conf`.

## Структура

```
src/
  components/     страницы и общие блоки
  data/           resumeData.js - точка доступа, fetched*.json - снапшоты данных
  scripts/        fetchData.cjs - скачивание данных
scripts/          утилиты сборки (патч bootstrap)
public/           404.html, ассеты и PDF
index.html        шаблон страницы (корень проекта, требование Vite)
vite.config.js    конфиг сборки и тестов
```

## Известные ограничения

- Оффлайн-сборка возможна, но `npm start` и `npm run build` сначала обновляют
  данные из `s-rb/s-rb`; без сети сработает fallback на закоммиченные снапшоты.
- Адаптив таймлайна на очень узких экранах (<400px) стоит проверить глазами.
- Прямые ссылки работают только при настроенном SPA-fallback на nginx
  (см. `infra/servers/texas/DEPLOY-PORTFOLIO.md`).
