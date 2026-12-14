# Notes

## Feature 1

### Prompt

Створи сторінку-каталог з картками картин (зображення, назва, автор і рік створення).
Дані бери з Art Institute of Chicago API.
Документація АРІ: https://api.artic.edu/docs/
Стек: Vite + React + TypeScript і Tailwind CSS.
Готово, коли на сторінці є 20 карток картин із зображенням, назвою, автором і роком створення; поки дані завантажуються, видно індикатор завантаження; якщо запит не вдався, з'являється повідомлення про помилку, і це перевірено у браузері.
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 1» з підрозділами Prompt, Plan changes i Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижче.

### Plan changes

None

### Plan

#### Каталог картин (Art Institute of Chicago)

##### Context
Папка `artic-catalog` містить лише `NOTES.md` (заголовок «# Notes») і порожній git-репозиторій. Потрібна сторінка-каталог із 20 карток картин (зображення, назва, автор, рік) з Art Institute of Chicago API. Стек: Vite + React + TypeScript + Tailwind CSS. Рішення користувача: лише картини із зображенням, без пагінації й пошуку, UI українською, світла тема, адаптивна сітка, помилку перевіряти блокуванням запиту в браузері.

##### Approach
1. **Scaffold** у поточній папці (`npm create vite@latest . -- --template react-ts`; `NOTES.md` і `.git` зберегти). Node 26 / npm 11 доступні.
2. **Tailwind**: `tailwindcss` + `@tailwindcss/vite`, плагін у `vite.config.ts`, `@import "tailwindcss";` у `src/index.css`. Прибрати демо-стилі й ассети Vite.
3. **API-шар** `src/api/artworks.ts`:
   - `GET https://api.artic.edu/api/v1/artworks/search?query[exists][field]=image_id&limit=20&fields=id,title,artist_display,date_display,image_id` (якщо GET з ES-запитом не спрацює — той самий запит через POST з JSON-тілом).
   - Перевіряти `response.ok`, кидати `Error` при помилці.
   - URL зображення: `https://www.artic.edu/iiif/2/{image_id}/full/400,/0/default.jpg` (для `srcset` можна додати 843).
   - Типи `Artwork` у `src/types.ts`.
4. **Хук** `src/hooks/useArtworks.ts`: стани `loading | error | success`, скасування через `AbortController` (захист від подвійного ефекту StrictMode).
5. **Компоненти** (`src/components/`):
   - `ArtworkCard` — зображення (`loading="lazy"`, `alt` = назва), назва, автор (`artist_display`, запасний варіант «Невідомий автор»), рік (`date_display`, запасний «Рік невідомий»).
   - `Spinner` з `role="status"` і підписом «Завантаження…».
   - `ErrorMessage` з `role="alert"`: «Не вдалося завантажити картини».
   - `App.tsx` — заголовок, сітка `grid-cols-1 sm:2 lg:3 xl:4`, перемикання між трьома станами.
6. `lang="uk"` і назва сторінки в `index.html`.

##### Critical files
`index.html`, `vite.config.ts`, `src/index.css`, `src/App.tsx`, `src/main.tsx`, `src/api/artworks.ts`, `src/hooks/useArtworks.ts`, `src/types.ts`, `src/components/*`.

##### Verification
Запустити `npm run dev` і `npm run build` (перевірка типів), потім у браузері (Claude in Chrome):
1. Успіх: рівно 20 карток, у кожної є зображення (завантажене, `naturalWidth > 0`), назва, автор, рік; скріншот.
2. Індикатор завантаження: побачити спіннер під час запиту (за потреби throttling/затримка запиту).
3. Помилка: заблокувати `api.artic.edu` (блокування URL у DevTools / мережевий інструмент), перезавантажити — з'являється повідомлення про помилку; скріншот.
4. Прочитати консоль браузера і навести всі помилки/попередження (очікувана консольна помилка від заблокованого запиту — зазначити окремо).
5. У відповіді: що перевірено, що побачено, що НЕ перевірено (наприклад, інші браузери, вузькі екрани, якщо їх не відкривав).

##### Документування (одразу після затвердження плану, до коду)
У `NOTES.md` додати розділ `## Feature 1` з підрозділами `### Prompt` (промпт дослівно), `### Plan changes` (українською зміни від користувача або `None`), `### Plan` (цей план дослівно, заголовки опущені на три рівні нижче).

#### Дані та зображення (рішення під час реалізації)
Живий `api.artic.edu` і IIIF-сервер `www.artic.edu/iiif` стоять за Cloudflare-перевіркою і не віддають дані/картинки сторінці на localhost. Тому `public/data/artworks.json` — вибірка з 20 картин (public domain, `Painting`) з офіційного дампа `artic-api-data.tar.bz2`; зображення — файли Wikimedia Commons, знайдені через Wikidata (властивість P4610 «ARTIC artwork ID»).
