# Вхід через Google: налаштування Firebase (~10 хвилин)

Без цього Talkly працює в гостьовому режимі: прогрес зберігається лише на пристрої. Після налаштування з'являється кнопка «Увійти через Google», і прогрес кожного акаунта зберігається окремо в хмарі.

Безкоштовного тарифу Firebase (Spark) вистачає з великим запасом.

1. **Створи проєкт.** Відкрий <https://console.firebase.google.com> → «Створити проєкт» → назва, наприклад `talkly`. Google Analytics можна вимкнути.
2. **Увімкни вхід через Google.** Build → **Authentication** → Get started → вкладка **Sign-in method** → **Google** → Enable → вибери пошту підтримки → Save.
3. **Дозволь свій сайт.** Authentication → **Settings** → **Authorized domains** → Add domain → `ТВІЙ-ЛОГІН.github.io`. Домен `localhost` там уже є.
4. **Створи базу.** Build → **Firestore Database** → Create database → **Production mode** → регіон, наприклад `europe-central2 (Warsaw)`.
5. **Встав правила безпеки.** Firestore → вкладка **Rules** → заміни весь текст вмістом файлу [`firestore.rules`](firestore.rules) → **Publish**. Без цього кроку база або закрита, або відкрита для всіх, тож **не пропускай його**.
6. **Отримай налаштування сайту.** ⚙️ Project settings → General → Your apps → значок `</>` (Web) → назва `Talkly` → Register app. Скопіюй з показаного `firebaseConfig` значення `apiKey`, `authDomain`, `projectId`, `appId`.
7. **Встав їх у `js/firebase-config.js`** замість `null`:

   ```js
   window.TALKLY_FIREBASE = {
     apiKey: "AIza...",
     authDomain: "talkly-xxxx.firebaseapp.com",
     projectId: "talkly-xxxx",
     appId: "1:1234567890:web:abcdef"
   };
   ```

   Ці значення **не секретні**: вони лише вказують на проєкт. Захист забезпечують правила з кроку 5 і список дозволених доменів з кроку 3.
8. Опублікуй зміни (commit + push). Через хвилину-дві на сайті з'явиться кнопка «Увійти через Google».

## Що бачать і зберігають

- У базі зберігається лише документ `users/{uid}` з прогресом. Ім'я й пошта з Google у базу **не записуються**: вони показуються тільки в профілі на твоєму пристрої.
- Кожен користувач може читати й змінювати лише свій документ. Переглянути список чужих користувачів неможливо.
- Кнопка «Видалити мої дані» в профілі назавжди стирає прогрес акаунта з хмари й з пристрою.

## Додатковий захист (необов'язково)

- **App Check** (Build → App Check → reCAPTCHA Enterprise) не дає звертатися до бази програмам, які не є сайтом Talkly.
- **Бюджетне сповіщення** в Google Cloud Console: лист, якщо раптом почнуться витрати.
