/* Level A2 — «Щоденне життя». */
(function () {
  const U = (id) => window.COURSE.find((u) => u.id === id);

  Object.assign(U("u4"), {
    level: "A2", order: 1,
    grammar: {
      title: "Could you…? — ввічливі прохання",
      text: "Could you + дієслово — ввічливе прохання до іншої людини: Could you repeat that? Would you mind + -ing — ще ввічливіше: Would you mind speaking slower?",
      ex: [["Could you say that again?", "Можете повторити?"], ["Would you mind speaking slower?", "Ви не проти говорити повільніше?"], ["Could you spell that?", "Можете сказати по літерах?"]]
    }
  });
  Object.assign(U("u3"), {
    level: "A2", order: 2,
    grammar: {
      title: "Короткі питання-хвостики: …, huh? / …, right?",
      text: "Щоб запросити до розмови, в кінці додають right? / huh? / isn't it? Відповідь-реакція: I know, right? / Totally. / Tell me about it! (= ой, і не кажи).",
      ex: [["Nice day, isn't it?", "Гарний день, правда?"], ["You're new here, right?", "Ти тут новенький, так?"], ["Tell me about it!", "І не кажи!"]]
    }
  });
  Object.assign(U("u5"), {
    level: "A2", order: 3,
    grammar: {
      title: "Майбутнє для планів: be going to / Present Continuous",
      text: "Про домовлені плани кажуть I'm meeting… (Present Continuous) або I'm going to… «Will» — для рішень у моменті: OK, I'll call you.",
      ex: [["I'm meeting Max on Friday.", "У п'ятницю я зустрічаюся з Максом."], ["We're going to watch a movie.", "Ми збираємося подивитися фільм."], ["OK, I'll text you later.", "Добре, напишу тобі пізніше."]]
    }
  });
  Object.assign(U("u6"), {
    level: "A2", order: 4,
    grammar: {
      title: "I'll have… / I'd like… — замовлення",
      text: "I'll have — «я візьму» (рішення зараз). I'd like — «я б хотів». Питання офіціанта: Would you like…? — «Чи бажаєте…?» Відповідь: Yes, please / No, thanks.",
      ex: [["I'll have the soup.", "Я візьму суп."], ["Would you like some dessert?", "Бажаєте десерт?"], ["I'd like it medium, please.", "Мені середньої прожарки."]]
    }
  });
  Object.assign(U("u7"), {
    level: "A2", order: 5,
    grammar: {
      title: "too / enough",
      text: "too + прикметник = занадто: too small, too expensive. Прикметник + enough = достатньо: big enough. Not … enough = недостатньо.",
      ex: [["It's too tight.", "Він затісний."], ["It's not big enough.", "Він недостатньо великий."], ["That's a bit too expensive.", "Це трохи задорого."]]
    }
  });

  window.COURSE.push(
    {
      id: "a2past", level: "A2", order: 6,
      title: "Як минули вихідні", sub: "Розповідати про минуле: Past Simple", icon: "📸", color: "#0EA5E9",
      grammar: {
        title: "Past Simple: що сталося",
        text: "Минулий час: правильні дієслова + -ed (worked, watched), неправильні треба знати (go → went, see → saw, have → had, get → got). Питання й заперечення з did: Did you go? I didn't go (дієслово без -ed!).",
        ex: [["We went to the mountains.", "Ми їздили в гори."], ["Did you have fun?", "Тобі було весело?"], ["I didn't do much.", "Я нічого особливого не робив."]]
      },
      phrases: [
        { en: "What did you get up to on the weekend?", uk: "Чим займався на вихідних?", note: "get up to = займатися чимось (розмовне). Дуже часте питання в понеділок." },
        { en: "We went to the mountains.", uk: "Ми їздили в гори." },
        { en: "I didn't do much, to be honest.", uk: "Чесно кажучи, нічого особливого не робив." },
        { en: "It was so much fun!", uk: "Було так весело!" },
        { en: "Did you go anywhere?", uk: "Ти кудись їздив?" },
        { en: "I caught up with some old friends.", uk: "Зустрівся зі старими друзями.", note: "catch up with = наздогнати новини, побачитися після перерви." },
        { en: "I stayed in and watched Netflix.", uk: "Я сидів удома й дивився Netflix.", note: "stay in = залишатися вдома, протилежне go out." },
        { en: "The weather was terrible.", uk: "Погода була жахлива." }
      ],
      replies: [
        { they: "How was your weekend?", uk: "Як минули вихідні?", options: ["Pretty good! I went hiking.", "It is good weekend.", "I go hiking."], why: "Про минуле — Past Simple: went, не go." },
        { they: "Did you go anywhere?", uk: "Ти кудись їздив?", options: ["No, I just stayed in.", "No, I didn't went.", "Yes, I go."], why: "Після didn't дієслово без минулої форми, але краще просто «I stayed in»." },
        { they: "We went to a really cool concert.", uk: "Ми ходили на дуже класний концерт.", options: ["Oh nice! Who did you see?", "Concert is cool.", "I went too much."], why: "Цікавимось деталями — розмова живе." },
        { they: "I didn't do much, to be honest.", uk: "Чесно, нічого особливого не робив.", options: ["Sometimes that's the best kind of weekend.", "You did much.", "Honest is good."], why: "Легка підтримка — класичний small talk." }
      ],
      talk: {
        title: "Понеділок в офісі", partner: "Chris", avatar: "🧑‍💻",
        scene: "Понеділок, кухня в офісі. Колега Кріс питає про вихідні.",
        lines: [
          { them: "Morning! How was your weekend?", uk: "Доброго ранку! Як вихідні?" },
          { you: "Скажи, що було дуже весело", accept: ["It was so much fun!", "Pretty good, actually!"], keys: ["fun", "good", "great", "nice"], wrong: ["It is fun weekend.", "I am weekend."] },
          { them: "Oh yeah? What did you do?", uk: "Та ну? А що робив?" },
          { you: "Скажи, що ви їздили в гори", accept: ["We went to the mountains."], keys: ["went"], wrong: ["We go to mountains.", "Mountains did."] },
          { them: "Nice! How was the weather?", uk: "Клас! А погода яка була?" },
          { you: "Скажи, що погода була жахлива, але все одно було класно", accept: ["The weather was terrible, but it was still great."], keys: ["weather was", "terrible", "was"], wrong: ["The weather is terrible.", "Weather did bad."] },
          { them: "Haha, classic. I just stayed in and watched Netflix.", uk: "Ха-ха, класика. Я просто сидів удома й дивився Netflix." },
          { you: "Спитай, що він дивився", accept: ["What did you watch?"], keys: ["what did you", "watch"], wrong: ["What you watched?", "Netflix is what."] },
          { them: "A new crime series. I'll send you the name!", uk: "Новий детективний серіал. Скину тобі назву!" }
        ]
      }
    },
    {
      id: "a2doc", level: "A2", order: 7,
      title: "Лікар і аптека", sub: "Описати симптоми, купити ліки", icon: "🩺", color: "#14B8A6",
      grammar: {
        title: "I have a… / My … hurts",
        text: "Про симптоми: I have a headache / a cold / a fever. Біль: My back hurts. Скільки триває: for two days / since Monday. I feel… + прикметник: I feel dizzy.",
        ex: [["I have a sore throat.", "У мене болить горло."], ["My stomach hurts.", "У мене болить живіт."], ["I've had it for three days.", "Це в мене вже три дні."]]
      },
      phrases: [
        { en: "I don't feel well.", uk: "Я погано почуваюся." },
        { en: "I have a terrible headache.", uk: "У мене жахливо болить голова." },
        { en: "I've had a fever since yesterday.", uk: "У мене температура з учорашнього дня." },
        { en: "My back hurts.", uk: "У мене болить спина." },
        { en: "I'd like to make an appointment.", uk: "Я хотів би записатися на прийом." },
        { en: "Do I need a prescription?", uk: "Мені потрібен рецепт?" },
        { en: "How often should I take it?", uk: "Як часто це приймати?" },
        { en: "I'm allergic to penicillin.", uk: "У мене алергія на пеніцилін." }
      ],
      replies: [
        { they: "What seems to be the problem?", uk: "Що вас турбує?", options: ["I have a bad cough.", "Problem is seem.", "I am problem."], why: "Лікар питає про симптоми — називаємо їх." },
        { they: "How long have you had it?", uk: "Як довго це триває?", options: ["Since Monday.", "Long time I had.", "I have it long."], why: "since + момент, for + період." },
        { they: "Are you allergic to anything?", uk: "У вас є на щось алергія?", options: ["Not that I know of.", "I am anything.", "Yes, allergic."], why: "Not that I know of = наскільки я знаю, ні." },
        { they: "Take one tablet twice a day.", uk: "Приймайте одну таблетку двічі на день.", options: ["Before or after meals?", "Twice is tablet.", "I take day."], why: "Уточнюємо, як приймати." }
      ],
      talk: {
        title: "У лікаря", partner: "Dr. Brown", avatar: "👨‍⚕️",
        scene: "Ти захворів у відрядженні й прийшов до лікаря.",
        lines: [
          { them: "Hello, please have a seat. What seems to be the problem?", uk: "Добрий день, сідайте. Що вас турбує?" },
          { you: "Скажи, що погано почуваєшся і болить голова", accept: ["I don't feel well. I have a terrible headache."], keys: ["headache", "feel well", "not feel"], wrong: ["I am headache.", "My head is problem."] },
          { them: "I see. Do you have a fever?", uk: "Зрозуміло. Температура є?" },
          { you: "Скажи, що температура з учорашнього дня", accept: ["Yes, I've had a fever since yesterday."], keys: ["fever", "since yesterday", "temperature"], wrong: ["I have fever from yesterday ago.", "Yesterday is fever."] },
          { them: "OK. Are you allergic to any medication?", uk: "Добре. У вас є алергія на якісь ліки?" },
          { you: "Скажи, що маєш алергію на пеніцилін", accept: ["I'm allergic to penicillin."], keys: ["allergic", "penicillin"], wrong: ["I like penicillin.", "Medication is me."] },
          { them: "Good to know. I'll prescribe something else. Take it twice a day.", uk: "Добре, що сказали. Я випишу інше. Приймайте двічі на день." },
          { you: "Спитай, до їжі чи після", accept: ["Before or after meals?"], keys: ["before", "after", "meal", "food"], wrong: ["Twice is meals.", "I take day."] },
          { them: "After meals. Get some rest and drink lots of water.", uk: "Після їжі. Відпочивайте й пийте багато води." }
        ]
      }
    },
    {
      id: "a2air", level: "A2", order: 8,
      title: "Аеропорт", sub: "Реєстрація, багаж, затримки", icon: "✈️", color: "#3B82F6",
      grammar: {
        title: "Present Perfect: щойно / вже / ще не",
        text: "Результат до цього моменту: I've lost my bag. My flight has been delayed. Слова-маркери: just (щойно), already (вже), yet (ще не — в кінці заперечення).",
        ex: [["My flight has been cancelled.", "Мій рейс скасували."], ["I've just landed.", "Я щойно приземлився."], ["Has boarding started yet?", "Посадка вже почалася?"]]
      },
      phrases: [
        { en: "I'd like to check in, please.", uk: "Я хотів би зареєструватися." },
        { en: "Can I take this as hand luggage?", uk: "Можна взяти це як ручну поклажу?" },
        { en: "Could I get a window seat?", uk: "Можна місце біля вікна?" },
        { en: "Which gate is it?", uk: "Який вихід на посадку?" },
        { en: "My flight has been delayed.", uk: "Мій рейс затримали." },
        { en: "I've missed my connection.", uk: "Я пропустив пересадку." },
        { en: "My luggage didn't arrive.", uk: "Мій багаж не прибув." },
        { en: "I'm here on vacation.", uk: "Я тут у відпустці.", note: "На паспортному контролі: on vacation / on business / visiting friends." }
      ],
      replies: [
        { they: "Window or aisle?", uk: "Біля вікна чи біля проходу?", options: ["Window, please.", "Yes, window.", "Aisle is window."], why: "aisle (вимова «айл») = прохід." },
        { they: "What's the purpose of your visit?", uk: "Мета вашого візиту?", options: ["I'm here on vacation.", "My purpose is visit.", "I visit purpose."], why: "Стандартна відповідь на кордоні." },
        { they: "Did you pack your bags yourself?", uk: "Ви самі пакували багаж?", options: ["Yes, I did.", "Yes, I packed myself.", "Bags are yes."], why: "Коротка відповідь: Yes, I did." },
        { they: "I'm sorry, your flight has been cancelled.", uk: "Перепрошуємо, ваш рейс скасовано.", options: ["Oh no. What are my options?", "Cancel is OK.", "I am cancelled."], why: "Питаємо про варіанти — конструктивно." }
      ],
      talk: {
        title: "Втрачена пересадка", partner: "Agent", avatar: "🧑‍✈️",
        scene: "Твій перший рейс затримався, і ти пропустив пересадку в Амстердамі.",
        lines: [
          { them: "Hi, next please! How can I help?", uk: "Добрий день, наступний! Чим допомогти?" },
          { you: "Скажи, що пропустив пересадку, бо рейс затримали", accept: ["Hi, I've missed my connection because my flight was delayed."], keys: ["missed", "connection", "delayed"], wrong: ["I miss connect.", "My flight is miss."] },
          { them: "I'm sorry about that. Let me check. There's another flight at six p.m.", uk: "Мені шкода. Зараз перевірю. Є інший рейс о 18:00." },
          { you: "Скажи, що підходить, і попроси місце біля вікна", accept: ["That works. Could I get a window seat?"], keys: ["window"], wrong: ["Six is window.", "I want aisle window."] },
          { them: "Sure, 14A. Is your luggage checked through?", uk: "Звісно, 14A. Ваш багаж оформлено до кінцевого пункту?" },
          { you: "Скажи, що не знаєш, і попроси перевірити", accept: ["I'm not sure. Could you check, please?"], keys: ["not sure", "check", "do not know"], wrong: ["Luggage is through.", "I am checked."] },
          { them: "Yes, it'll go on the same flight. Here's a meal voucher too.", uk: "Так, він полетить тим самим рейсом. Ось ще талон на харчування." },
          { you: "Подякуй і спитай, який вихід", accept: ["Thanks a lot! Which gate is it?"], keys: ["gate"], wrong: ["Voucher is gate.", "Thank gate."] },
          { them: "Gate D7. Have a safe flight!", uk: "Вихід D7. Гарного польоту!" }
        ]
      }
    },
    {
      id: "a2phone", level: "A2", order: 9,
      title: "Телефонний дзвінок", sub: "Подзвонити, залишити повідомлення, записатися", icon: "📞", color: "#8B5CF6",
      grammar: {
        title: "Фрази телефонної розмови",
        text: "По телефону не кажуть «I am Andrii» — кажуть This is Andrii. Попросити когось: Can I speak to…? Зачекати: Hold on / One moment. Передзвонити: call back.",
        ex: [["Hi, this is Anna from ABC.", "Добрий день, це Анна з ABC."], ["Could you hold on a second?", "Можете хвилинку зачекати?"], ["I'll call you back.", "Я вам передзвоню."]]
      },
      phrases: [
        { en: "Hi, this is Andrii calling.", uk: "Добрий день, це Андрій.", book: "Hello, I am Andrii.", note: "По телефону представляються через «This is…»." },
        { en: "Can I speak to Sarah, please?", uk: "Можна Сару, будь ласка?" },
        { en: "Hold on a second.", uk: "Зачекайте секунду." },
        { en: "She's not available right now.", uk: "Вона зараз не може підійти." },
        { en: "Can I leave a message?", uk: "Можна залишити повідомлення?" },
        { en: "Could you ask her to call me back?", uk: "Попросіть її мені передзвонити." },
        { en: "Sorry, you're breaking up.", uk: "Вибачте, вас погано чути.", note: "breaking up = зв'язок переривається." },
        { en: "I'm calling about the apartment.", uk: "Я телефоную щодо квартири." }
      ],
      replies: [
        { they: "Hello, Green Dental, how can I help?", uk: "Добрий день, стоматологія «Грін», чим допомогти?", options: ["Hi, I'd like to make an appointment.", "Hello, I am teeth.", "Help is dental."], why: "Одразу кажемо мету дзвінка." },
        { they: "Who's calling, please?", uk: "Хто телефонує?", options: ["This is Ivan Koval.", "I am calling.", "Who is Ivan."], why: "Представляємось через This is…" },
        { they: "I'm afraid he's in a meeting.", uk: "На жаль, він на нараді.", options: ["Could you ask him to call me back?", "Afraid of meeting.", "He is meeting me."], why: "I'm afraid… = на жаль (ввічливо)." },
        { they: "Hello? Can you hear me?", uk: "Алло? Ви мене чуєте?", options: ["Sorry, you're breaking up.", "Yes, I hear you not.", "Hear is me."], why: "Повідомляємо про поганий зв'язок." }
      ],
      talk: {
        title: "Дзвінок щодо квартири", partner: "Landlord", avatar: "📱",
        scene: "Ти побачив оголошення про оренду квартири й телефонуєш власниці.",
        lines: [
          { them: "Hello?", uk: "Алло?" },
          { you: "Привітайся, представся і скажи, що дзвониш щодо квартири", accept: ["Hi, this is {name}. I'm calling about the apartment."], keys: ["apartment", "flat", "calling about"], wrong: ["Hello, I am apartment.", "I call apartment you."] },
          { them: "Ah yes, it's still available. When would you like to see it?", uk: "А, так, вона ще вільна. Коли хочете подивитися?" },
          { you: "Спитай, чи можна завтра ввечері", accept: ["Could I come tomorrow evening?", "Is tomorrow evening OK?"], keys: ["tomorrow"], wrong: ["Tomorrow is see.", "I see evening."] },
          { them: "Tomorrow at six works. Sorry, can you hear me OK?", uk: "Завтра о шостій підходить. Перепрошую, мене добре чути?" },
          { you: "Скажи, що зв'язок переривається, і попроси повторити час", accept: ["Sorry, you're breaking up. What time did you say?"], keys: ["breaking up", "what time", "again"], wrong: ["I hear you not.", "Time is six."] },
          { them: "Six o'clock. Six!", uk: "О шостій. О шостій!" },
          { you: "Підтверди й подякуй", accept: ["Got it, six o'clock. Thanks, see you tomorrow!"], keys: ["six", "got it", "thank"], wrong: ["Six is tomorrow.", "Bye apartment."] },
          { them: "See you then!", uk: "До зустрічі!" }
        ]
      }
    },
    {
      id: "a2home", level: "A2", order: 10,
      title: "Житло й сусіди", sub: "Оренда, поломки, домовитися з сусідами", icon: "🏠", color: "#84CC16",
      grammar: {
        title: "Модальні: can / have to / need to",
        text: "can — можна/можу, have to — мусиш (обставини), need to — треба. Питання: Do I have to…? Can I…? Заперечення: You don't have to = не обов'язково.",
        ex: [["Do I have to pay a deposit?", "Я мушу платити заставу?"], ["You can't smoke inside.", "Палити всередині не можна."], ["We need to fix the heating.", "Треба полагодити опалення."]]
      },
      phrases: [
        { en: "Is the rent monthly?", uk: "Оренда помісячна?" },
        { en: "Are utilities included?", uk: "Комунальні включені?", note: "utilities = комунальні послуги (світло, вода, газ)." },
        { en: "Do I have to pay a deposit?", uk: "Треба платити заставу?" },
        { en: "The heating isn't working.", uk: "Опалення не працює." },
        { en: "There's a leak in the bathroom.", uk: "У ванній протікає." },
        { en: "When can someone come and fix it?", uk: "Коли хтось може прийти полагодити?" },
        { en: "Could you keep it down a bit?", uk: "Можна трохи тихіше?", note: "keep it down = бути тихіше. Ввічливо попросити сусідів." },
        { en: "Sorry to bother you.", uk: "Вибачте, що турбую." }
      ],
      replies: [
        { they: "The rent is twelve hundred a month.", uk: "Оренда — 1200 на місяць.", options: ["Are utilities included?", "Month is rent.", "I am twelve."], why: "Уточнюємо, що входить у ціну." },
        { they: "Hi, how can I help you?", uk: "Привіт, чим можу допомогти?", options: ["Sorry to bother you, but the music is a bit loud.", "Music is you.", "Help me music."], why: "Почати м'яко — Sorry to bother you." },
        { they: "Oh, sorry! We'll turn it down.", uk: "Ой, вибачте! Зробимо тихіше.", options: ["Thanks, I really appreciate it.", "Down is turn.", "Yes, sorry."], why: "I appreciate it = я дуже ціную." },
        { they: "What's wrong with the apartment?", uk: "Що не так із квартирою?", options: ["There's a leak in the kitchen.", "Apartment is wrong.", "I am leak."], why: "There's… — описуємо проблему." }
      ],
      talk: {
        title: "Гучні сусіди", partner: "Neighbor", avatar: "🎧",
        scene: "Північ, у сусідів гучна музика. Ти стукаєш у двері.",
        lines: [
          { them: "Oh, hi! What's up?", uk: "О, привіт! Що сталося?" },
          { you: "Вибачся, що турбуєш, і скажи, що музика гучна", accept: ["Sorry to bother you, but the music is pretty loud."], keys: ["loud", "music", "bother"], wrong: ["Music is you.", "You are loud man."] },
          { them: "Oh, really? I didn't realize.", uk: "Справді? Я не помітив." },
          { you: "Попроси зробити трохи тихіше, бо тобі завтра рано вставати", accept: ["Could you keep it down a bit? I have to get up early tomorrow."], keys: ["keep it down", "turn it down", "quieter", "early"], wrong: ["Keep music up.", "I am early tomorrow."] },
          { them: "Of course, I'm so sorry! We'll turn it down right now.", uk: "Звісно, мені так шкода! Зараз зробимо тихіше." },
          { you: "Подякуй — ти це дуже цінуєш", accept: ["Thanks, I really appreciate it."], keys: ["appreciate", "thank"], wrong: ["Down is right.", "Sorry is you."] },
          { them: "No problem. Good night!", uk: "Без проблем. На добраніч!" }
        ]
      }
    },
    {
      id: "a2feel", level: "A2", order: 11,
      title: "Почуття й настрій", sub: "Сказати, як ти, і зрозуміти інших", icon: "😊", color: "#F97316",
      grammar: {
        title: "-ed vs -ing прикметники",
        text: "-ed — що ти відчуваєш: I'm bored, I'm tired, I'm excited. -ing — яке щось є: The movie is boring. «I'm boring» означає «я нудна людина»!",
        ex: [["I'm so tired today.", "Я сьогодні такий втомлений."], ["The lecture was boring.", "Лекція була нудна."], ["I'm really excited about the trip!", "Я в захваті від поїздки!"]]
      },
      phrases: [
        { en: "I'm exhausted.", uk: "Я виснажений.", book: "I am very tired.", note: "exhausted = дуже втомлений. Звучить живіше." },
        { en: "I'm really excited about it!", uk: "Я в захваті від цього!" },
        { en: "I'm a bit stressed out.", uk: "Я трохи на стресі." },
        { en: "I'm so bored.", uk: "Мені так нудно.", note: "Не плутай: I'm bored (мені нудно) і I'm boring (я нудний)." },
        { en: "I'm in a really good mood.", uk: "У мене чудовий настрій." },
        { en: "That's so annoying!", uk: "Це так дратує!" },
        { en: "I'm worried about the exam.", uk: "Я хвилююся через іспит." },
        { en: "What's wrong? You look upset.", uk: "Що сталося? Ти виглядаєш засмученим." }
      ],
      replies: [
        { they: "You look tired. Are you OK?", uk: "Ти виглядаєш втомленим. Усе гаразд?", options: ["Yeah, just exhausted. Long week.", "I am tiring.", "Yes, OK tired."], why: "Коротко пояснюємо причину." },
        { they: "I got the job!", uk: "Мене взяли на роботу!", options: ["That's amazing! You must be so excited!", "I'm boring.", "Job is got."], why: "Радіємо разом — must be = мабуть." },
        { they: "My train got cancelled again.", uk: "Мій потяг знову скасували.", options: ["Ugh, that's so annoying!", "That's so annoyed.", "Train is cancel."], why: "annoying — про ситуацію, annoyed — про людину." },
        { they: "How are you feeling about the interview?", uk: "Як ти почуваєшся перед співбесідою?", options: ["A bit nervous, to be honest.", "I am interview.", "Feeling is good me."], why: "Чесно називаємо емоцію." }
      ],
      talk: {
        title: "Подруга засмучена", partner: "Sofia", avatar: "😔",
        scene: "Твоя подруга Софія сидить мовчки. Ти помічаєш, що щось не так.",
        lines: [
          { them: "Hey...", uk: "Привіт…" },
          { you: "Спитай, що сталося, бо вона виглядає засмученою", accept: ["What's wrong? You look upset."], keys: ["what is wrong", "upset", "are you ok", "what happened"], wrong: ["You are boring.", "Hey is wrong."] },
          { them: "I'm just really stressed out about work.", uk: "Я просто дуже напружена через роботу." },
          { you: "Скажи, що тобі шкода, і спитай, що сталося", accept: ["I'm sorry to hear that. What happened?"], keys: ["sorry", "what happened"], wrong: ["Work is stressed.", "I'm stressing you."] },
          { them: "My boss keeps giving me more tasks. I'm exhausted.", uk: "Бос постійно дає мені нові завдання. Я виснажена." },
          { you: "Скажи, що це дуже дратує", accept: ["That's so annoying."], keys: ["annoying", "sounds hard", "tough"], wrong: ["That's so annoyed.", "Boss is tasks."] },
          { them: "Yeah. Thanks for listening, though. I feel a bit better.", uk: "Ага. Дякую, що вислухав. Мені трохи краще." },
          { you: "Запропонуй піти випити кави, щоб відволіктися", accept: ["Wanna grab a coffee and take a break?"], keys: ["coffee", "grab", "break"], wrong: ["You are better.", "Listen is coffee."] },
          { them: "That sounds perfect. Let's go!", uk: "Звучить ідеально. Ходімо!" }
        ]
      }
    }
  );
})();
