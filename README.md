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
Контент (опыт, проекты, стек, CV) скачивается из репозитория `s-rb/site` командой
`npm run fetch-data`. Она запускается автоматически перед `start` и `build`.
Если скачивание не удалось, приложение использует локальные данные из `src/data`.

### Deploy
`npm run deploy` публикует содержимое `build/` на GitHub Pages.
`public/404.html` сохраняет работу прямых ссылок (`/projects`, `/cv`) на статическом хостинге.
