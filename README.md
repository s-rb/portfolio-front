# portfolio-front
Portfolio site

### This is my portfolio website - the tools I used to build this are
- HTML5
- CSS
- JavaScript
- ReactJS

### Credits
- React Bootstrap: https://react-bootstrap.github.io/
- Loading SVG: https://github.com/SamHerbert/SVG-Loaders

### Local development
- `npm install` - установка зависимостей (также патчит устаревшее CSS-свойство bootstrap)
- `npm start` - dev-сервер на http://localhost:3000
- `npm test` - тесты
- `npm run build` - production-сборка в `build/`

### Data

Все данные о резюме живут в одном репозитории-источнике: https://github.com/s-rb/s-rb

| Что | Откуда берётся |
| --- | --- |
| Опыт, образование, сертификаты | `_data/cv_data.yml` |
| Проекты | `_data/projects.yml` |
| Технологический стек | `_data/tech-stack.yml` |
| Иконки | `assets/images/icons/*.svg` |
| Скриншоты проектов | `assets/images/projects/*.png` |
| PDF резюме | `cv/Roman_Surkov_Cv.pdf` |

`npm run fetch-data` скачивает их в `src/data/fetched*.json`, `public/assets/images`
и `public/cv`. Эти файлы закоммичены, поэтому сборка работает без сети и всегда
показывает зафиксированную ревизию данных. `prebuild` обновляет их перед сборкой.

Скачивание идёт только через `raw.githubusercontent.com`, без GitHub API и без
токена, поэтому не упирается в rate limit.

Данные не редактируются здесь: правки вносятся в `s-rb/s-rb`, оттуда они
приезжают сюда и в Jekyll-сайт `site.surkoff.com`.

### Deploy

`npm run deploy` публикует содержимое `build/` на GitHub Pages.
`public/404.html` сохраняет работу прямых ссылок (`/projects`, `/cv`) на статическом хостинге.
