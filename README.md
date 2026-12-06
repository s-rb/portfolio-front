# portfolio-front

Личный сайт-портфолио на React (Create React App), публикуется на surkoff.com.
Соседний сайт на Jekyll живёт в `s-rb/site` и публикуется на site.surkoff.com.

## Стек

- React 17, react-scripts 5
- react-bootstrap 2, bootstrap 5
- react-router-dom 6

## Локальная разработка

- `npm install` - установка зависимостей; postinstall патчит устаревшее
  CSS-свойство в bootstrap, иначе сборка падает на предупреждении autoprefixer
- `npm start` - dev-сервер на http://localhost:3000
- `npm test` - тесты (smoke-набор в `src/smoke.test.js`)
- `npm run build` - production-сборка в `build/`
- `npm run fetch-data` - обновить данные из репозитория-источника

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

`src/scripts/fetchData.js` скачивает файлы через `raw.githubusercontent.com`.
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
  scripts/        fetchData.js - скачивание данных
scripts/          утилиты сборки (патч bootstrap, оптимизация картинок)
public/           404.html, CNAME, ассеты и PDF
```

## Известные ограничения

- React 17 и react-scripts 5 не поддерживаются, миграция планируется.
- Часть зависимостей не используется (`@react-pdf/renderer`, `react-pdf`).
- На мобильных адаптив таймлайна требует визуальной проверки.
