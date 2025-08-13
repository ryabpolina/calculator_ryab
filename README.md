##### TASK

https://docs.google.com/document/d/1zpXXeSae-BlcxPKgw3DhxZA92cspVailrPYoaXSYrW8/edit#heading=h.5dt3hghpa22f

##### HOW TO RUN THE APP

## Установка
```
npm install
```

## Запуск
```
npm run start
```

## Сборка
```
npm run build
```

## Функции
- Базовые арифметические операции
- Переключение темы (светлая/тёмная)
-  Автоматическая проверка кода перед коммитом (pre-commit hook)

## Технологии
- Webpack 5
- ESLint
- Prettier
- CSS-переменные для тем
- localStorage для сохранения настроек

## Структура проекта

ryabtsevich_calc/
├── dist/                       # Скомпилированные файлы для production
├── src/                        # Исходный код приложения
│   ├── index.html
│   ├── styles.css
│   └── scripts/
│       └── main.js
│       └── mathParser.js       # Класс для подсчета
│       └── themeHandler.js     # Класс для обработки переключения темы
├── .husky/                     # Git hooks (автоматически создана)
│       └── pre-commit
├── .vscode
│       └── settings.json
├── .eslintrc.json
├── .gitignore
├── .prettierrc
├── eslint.config.mjs
├── package-lock.json
├── package.json
├── README.md
├── webpack.config.js
└─── node_modules/   # Установленные npm пакеты

Пояснения по папкам:

- dist/: Здесь появятся скомпилированные файлы после выполнения npm run build
- src/: Основная папка с исходным кодом проекта
- node_modules/: Установленные через npm зависимости проекта
- .husky/: Содержит pre-commit hook, который автоматически проверяет код на ошибки ESLint перед каждым коммитом