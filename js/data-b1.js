/* Level B1 — «Вільна розмова»: opinions, stories, work, hypotheticals. */
(function () {
  const U = (id) => window.COURSE.find((u) => u.id === id);

  Object.assign(U("u8"), {
    level: "B1", order: 4,
    grammar: {
      title: "Present Perfect Continuous: досвід триває досі",
      text: "Про те, що почалось у минулому й триває: I've been working here for 3 years. for — період (for two years), since — точка відліку (since 2021).",
      ex: [["I've been learning English for a year.", "Я вчу англійську вже рік."], ["She's been working here since May.", "Вона працює тут з травня."], ["How long have you been doing this?", "Як довго ти цим займаєшся?"]]
    }
  });

  window.COURSE.push(
    {
      id: "b1op", level: "B1", order: 1,
      title: "Думки й суперечки", sub: "Погодитися, заперечити, аргументувати", icon: "🗯️", color: "#7C3AED",
      grammar: {
        title: "Як м'яко висловити думку",
        text: "Англійці рідко кажуть різко «You are wrong». Пом'якшують: I see your point, but… / I'm not so sure about that. / To be honest, I think… Посилити згоду: Absolutely. / Totally. / Fair enough.",
        ex: [["I see your point, but I disagree.", "Я розумію твою думку, але не погоджуюсь."], ["That's a fair point.", "Слушне зауваження."], ["I'm not so sure about that.", "Я не впевнений щодо цього."]]
      },
      phrases: [
        { en: "In my opinion, it's a great idea.", uk: "На мою думку, це чудова ідея." },
        { en: "I totally agree.", uk: "Цілком згоден." },
        { en: "I see your point, but...", uk: "Я розумію, про що ти, але…", book: "You are wrong.", note: "Пряме «You're wrong» звучить грубо. Спочатку визнай думку співрозмовника." },
        { en: "I'm not so sure about that.", uk: "Я не дуже впевнений щодо цього." },
        { en: "That's a fair point.", uk: "Слушне зауваження." },
        { en: "It depends on the situation.", uk: "Залежить від ситуації." },
        { en: "Let's agree to disagree.", uk: "Залишимось кожен при своїй думці." },
        { en: "What makes you say that?", uk: "Чому ти так вважаєш?" }
      ],
      replies: [
        { they: "Remote work is way better than the office.", uk: "Віддалена робота набагато краща за офіс.", options: ["I see your point, but I miss my colleagues.", "You are wrong.", "Office is way."], why: "Спершу визнаємо думку, потім своя." },
        { they: "Social media is ruining our lives.", uk: "Соцмережі руйнують наше життя.", options: ["Hmm, what makes you say that?", "Yes, ruins.", "Our life is social."], why: "Просимо аргумент — розмова поглиблюється." },
        { they: "Cities are too expensive now.", uk: "Міста зараз занадто дорогі.", options: ["Totally agree. Rent is crazy.", "I agree you.", "Expensive is city."], why: "Totally agree — жива згода." },
        { they: "Well, it's cheaper if you cook at home.", uk: "Ну, дешевше, якщо готувати вдома.", options: ["That's a fair point.", "Fair is cook.", "You are fair."], why: "Визнаємо слушний аргумент." }
      ],
      talk: {
        title: "Суперечка за обідом", partner: "Jake", avatar: "🧔",
        scene: "За обідом колега Джейк заводить розмову про віддалену роботу.",
        lines: [
          { them: "Honestly, I think everyone should work from home. Offices are pointless.", uk: "Чесно, я вважаю, що всі мають працювати з дому. Офіси безглузді." },
          { you: "Скажи, що розумієш його думку, але не дуже впевнений", accept: ["I see your point, but I'm not so sure about that."], keys: ["see your point", "not so sure", "not sure"], wrong: ["You are wrong.", "Office is pointless me."] },
          { them: "Really? What's wrong with working from home?", uk: "Справді? А що поганого в роботі з дому?" },
          { you: "Скажи, що іноді тобі бракує спілкування з колегами", accept: ["Sometimes I miss talking to my colleagues."], keys: ["miss", "colleagues", "people", "lonely"], wrong: ["Home is wrong.", "I am colleagues."] },
          { them: "Hmm, but you save so much time on commuting.", uk: "Хм, але ж ти економиш стільки часу на дорогу." },
          { you: "Визнай, що це слушне зауваження", accept: ["That's a fair point."], keys: ["fair point", "true", "good point"], wrong: ["Commuting is fair.", "You are point."] },
          { them: "So, hybrid is the answer?", uk: "Тож гібрид — це відповідь?" },
          { you: "Скажи, що, на твою думку, залежить від людини", accept: ["In my opinion, it depends on the person."], keys: ["depends", "in my opinion", "i think"], wrong: ["Hybrid is answer me.", "Depends is."] },
          { them: "Fair enough. Let's agree on that!", uk: "Справедливо. На цьому й погодимось!" }
        ]
      }
    },
    {
      id: "b1adv", level: "B1", order: 2,
      title: "Поради й прохання", sub: "Порадити, попросити про послугу, відмовити", icon: "🤝", color: "#059669",
      grammar: {
        title: "should / you'd better / Would you mind…?",
        text: "Порада: You should… (варто), If I were you, I'd… (на твоєму місці). Сильніше: You'd better… (краще б тобі). Прохання про послугу: Would you mind + -ing? / Could you do me a favor?",
        ex: [["You should talk to her.", "Тобі варто з нею поговорити."], ["If I were you, I'd take the job.", "На твоєму місці я б погодився на роботу."], ["Would you mind helping me?", "Ти не проти мені допомогти?"]]
      },
      phrases: [
        { en: "Could you do me a favor?", uk: "Можеш зробити мені послугу?" },
        { en: "Would you mind helping me move?", uk: "Ти не проти допомогти з переїздом?" },
        { en: "You should definitely try it.", uk: "Тобі обов'язково варто спробувати." },
        { en: "If I were you, I'd talk to him.", uk: "На твоєму місці я б з ним поговорив." },
        { en: "Have you thought about asking for a raise?", uk: "Ти не думав попросити підвищення?" },
        { en: "I'd love to, but I can't.", uk: "Я б із радістю, але не можу.", note: "М'яка відмова: спочатку позитив, потім «але»." },
        { en: "No worries, it's no big deal.", uk: "Не переймайся, нічого страшного." },
        { en: "I owe you one!", uk: "Я твій боржник!", note: "Так дякують за послугу." }
      ],
      replies: [
        { they: "Could you do me a favor?", uk: "Можеш зробити мені послугу?", options: ["Sure, what do you need?", "Yes, favor.", "I do you."], why: "Спершу питаємо, що треба." },
        { they: "Would you mind closing the window?", uk: "Ти не проти зачинити вікно?", options: ["Not at all.", "Yes, I mind.", "Window is mind."], why: "Would you mind…? — «Not at all» означає «звісно, зроблю»." },
        { they: "Can you help me this Saturday?", uk: "Можеш допомогти мені в суботу?", options: ["I'd love to, but I'm away this weekend.", "No.", "Saturday is help."], why: "Ввічлива відмова з причиною." },
        { they: "I can't decide whether to quit my job.", uk: "Не можу вирішити, чи звільнятися.", options: ["If I were you, I'd wait for a better offer.", "If I am you, I quit.", "Job is decide."], why: "If I were you, I'd… — класична порада." }
      ],
      talk: {
        title: "Порада другові", partner: "Mark", avatar: "😟",
        scene: "Друг Марк скаржиться: він 3 роки на роботі без підвищення.",
        lines: [
          { them: "I've been at this job for three years and still the same salary. What should I do?", uk: "Я три роки на цій роботі, і зарплата та сама. Що робити?" },
          { you: "Спитай, чи думав він попросити підвищення", accept: ["Have you thought about asking for a raise?"], keys: ["raise", "asking", "promotion"], wrong: ["You should quit now man.", "Salary is same."] },
          { them: "Not really. I'm kind of scared to ask.", uk: "Не дуже. Я трохи боюся просити." },
          { you: "Скажи, що на його місці ти б поговорив з босом", accept: ["If I were you, I'd talk to my boss."], keys: ["if i were you", "should", "talk to"], wrong: ["If I am you, I talk.", "Boss is scared."] },
          { them: "You're right. Could you do me a favor and help me prepare?", uk: "Ти маєш рацію. Можеш допомогти мені підготуватися?" },
          { you: "Погодься охоче", accept: ["Sure, I'd be happy to help!"], keys: ["sure", "happy to", "of course", "no problem"], wrong: ["I'd love to, but I can't.", "Favor is prepare."] },
          { them: "Thanks, man. I owe you one!", uk: "Дякую, друже. Я твій боржник!" },
          { you: "Скажи, що нічого страшного", accept: ["No worries, it's no big deal."], keys: ["no worries", "no big deal", "no problem", "anytime"], wrong: ["You owe me two.", "Deal is big."] },
          { them: "Seriously, thank you.", uk: "Серйозно, дякую." }
        ]
      }
    },
    {
      id: "b1meet", level: "B1", order: 3,
      title: "Робота й наради", sub: "Онлайн-зустрічі, оновлення, дедлайни", icon: "💻", color: "#2563EB",
      grammar: {
        title: "Будова фраз на нарадах",
        text: "Почати: Let's get started. Оновлення: Quick update on… Попросити слово: Can I add something? Уточнити: Just to clarify… Підсумувати: So, to sum up… Наступні кроки: Next steps are…",
        ex: [["Just to clarify, is the deadline Friday?", "Уточню: дедлайн у п'ятницю?"], ["Can I jump in here?", "Можна я тут додам?"], ["Let's wrap it up.", "Давайте завершувати."]]
      },
      phrases: [
        { en: "Can everyone see my screen?", uk: "Усім видно мій екран?" },
        { en: "Sorry, I was on mute.", uk: "Вибачте, у мене був вимкнений мікрофон." },
        { en: "Just a quick update on the project.", uk: "Коротке оновлення щодо проєкту." },
        { en: "Can I jump in here?", uk: "Можна я тут додам?", note: "jump in = втрутитися в розмову, взяти слово." },
        { en: "Just to clarify, is the deadline Friday?", uk: "Уточню: дедлайн у п'ятницю?" },
        { en: "We're a bit behind schedule.", uk: "Ми трохи відстаємо від графіка." },
        { en: "I'll follow up by email.", uk: "Я надішлю підсумки листом.", note: "follow up = продовжити тему, нагадати, надіслати деталі." },
        { en: "Let's wrap it up.", uk: "Давайте завершувати." }
      ],
      replies: [
        { they: "You're on mute!", uk: "У тебе вимкнений мікрофон!", options: ["Oops, sorry! Can you hear me now?", "I am mute.", "Mute is you."], why: "Класика онлайн-нарад." },
        { they: "Any questions so far?", uk: "Є питання на цей момент?", options: ["Just to clarify, who's leading this?", "Questions is far.", "Yes, so far."], why: "Just to clarify — ввічливе уточнення." },
        { they: "How's the project going?", uk: "Як іде проєкт?", options: ["We're a bit behind schedule, but it's under control.", "Project is going.", "I go project."], why: "Чесно, але спокійно." },
        { they: "Can you send me the details?", uk: "Можеш надіслати деталі?", options: ["Sure, I'll follow up by email.", "Details is send.", "I send you me."], why: "Обіцяємо follow-up." }
      ],
      talk: {
        title: "Щотижнева нарада", partner: "Manager", avatar: "👩‍💼",
        scene: "Онлайн-нарада команди. Менеджерка Лора просить оновлення.",
        lines: [
          { them: "OK, let's get started. {name}, can you give us a quick update?", uk: "Отже, починаймо. {name}, можеш коротко оновити нас?" },
          { you: "Спитай, чи всім видно твій екран", accept: ["Sure. Can everyone see my screen?"], keys: ["see my screen", "screen"], wrong: ["Screen is see.", "I update you."] },
          { them: "Yes, we can see it.", uk: "Так, видно." },
          { you: "Скажи, що ви трохи відстаєте від графіка", accept: ["So, we're a bit behind schedule."], keys: ["behind schedule", "behind", "delay"], wrong: ["Schedule is behind me.", "We are late man."] },
          { them: "I see. Will we make the Friday deadline?", uk: "Зрозуміло. Ми встигнемо до дедлайну в п'ятницю?" },
          { you: "Уточни: дедлайн — ця п'ятниця чи наступна?", accept: ["Just to clarify, is it this Friday or next Friday?"], keys: ["clarify", "this friday", "next friday"], wrong: ["Friday is deadline.", "We make Friday."] },
          { them: "Next Friday.", uk: "Наступна п'ятниця." },
          { you: "Скажи, що тоді все добре, і пообіцяй надіслати деталі листом", accept: ["Then we should be fine. I'll follow up by email."], keys: ["follow up", "email", "fine"], wrong: ["Email is fine.", "I am Friday."] },
          { them: "Perfect, thanks! Let's wrap it up.", uk: "Чудово, дякую! Завершуймо." }
        ]
      }
    },
    {
      id: "b1story", level: "B1", order: 5,
      title: "Розповісти історію", sub: "Цікаво переказати, що сталося", icon: "📖", color: "#DB2777",
      grammar: {
        title: "Past Continuous + Past Simple",
        text: "Тло — Past Continuous (was/were + -ing): I was walking home… Подія, що перервала, — Past Simple: …when it started raining. Зв'язки: Then… / Suddenly… / In the end…",
        ex: [["I was waiting for the bus when I saw him.", "Я чекав автобус, коли побачив його."], ["Suddenly, the lights went out.", "Раптом згасло світло."], ["In the end, everything was fine.", "Зрештою, усе було добре."]]
      },
      phrases: [
        { en: "You won't believe what happened.", uk: "Ти не повіриш, що сталося." },
        { en: "So I was walking home, right?", uk: "Отже, йду я додому, так?", note: "Носії часто розповідають історії в теперішньому часі або з «So…, right?» для залучення." },
        { en: "And then, out of nowhere...", uk: "І тут, невідомо звідки…" },
        { en: "It turned out he was my neighbor.", uk: "Виявилось, він мій сусід.", note: "it turned out = виявилося." },
        { en: "I was like, are you serious?", uk: "Я такий: ти серйозно?", note: "«I was like…» — розмовне «я такий/кажу». Дуже поширено." },
        { en: "Long story short, I missed the flight.", uk: "Коротше, я спізнився на рейс." },
        { en: "In the end, it all worked out.", uk: "Зрештою, усе вийшло." },
        { en: "What happened next?", uk: "А що було далі?" }
      ],
      replies: [
        { they: "You won't believe what happened yesterday.", uk: "Ти не повіриш, що сталося вчора.", options: ["What? Tell me!", "I believe.", "Yesterday is happened."], why: "Показуємо цікавість — історія почнеться." },
        { they: "...and then my phone just died.", uk: "…і тут мій телефон просто розрядився.", options: ["No way! What did you do?", "Phone is dead.", "I am died."], why: "Реакція + питання підтримує історію." },
        { they: "It turned out she was the new boss.", uk: "Виявилося, що вона нова начальниця.", options: ["Oh no, awkward!", "She turned.", "Boss is out."], why: "awkward = незручно, ніяково." },
        { they: "Long story short, we got lost.", uk: "Коротше, ми загубилися.", options: ["Haha, classic. Did you find the way in the end?", "Story is short.", "Lost is long."], why: "Питаємо про розв'язку." }
      ],
      talk: {
        title: "Кумедна історія", partner: "Lucy", avatar: "👩‍🦱",
        scene: "Ти розповідаєш подрузі Люсі, що сталося вранці. Вона зацікавлено слухає.",
        lines: [
          { them: "You look like something happened. What's up?", uk: "Схоже, щось сталося. Що там?" },
          { you: "Скажи, що вона не повірить, що сталося", accept: ["You won't believe what happened."], keys: ["believe", "what happened"], wrong: ["I believe it happened.", "Up is something."] },
          { them: "Tell me!", uk: "Розказуй!" },
          { you: "Почни: ти чекав автобус, коли почалася злива", accept: ["I was waiting for the bus when it started raining."], keys: ["was waiting", "was", "raining", "rain"], wrong: ["I wait bus and rain start.", "Bus is raining."] },
          { them: "Oh no! What happened next?", uk: "Ой, ні! А далі що?" },
          { you: "Скажи, що якийсь чоловік дав тобі парасольку, і виявилось, що він твій новий начальник", accept: ["A man gave me his umbrella, and it turned out he was my new boss."], keys: ["turned out", "boss", "umbrella"], wrong: ["Man is umbrella boss.", "He turns my boss."] },
          { them: "No way! That's hilarious!", uk: "Та ну! Це так смішно!" },
          { you: "Підсумуй: зрештою, усе вийшло", accept: ["Yeah, in the end, it all worked out."], keys: ["in the end", "worked out", "fine"], wrong: ["The end is out.", "Work is all."] },
          { them: "Best way to meet your boss, honestly!", uk: "Чесно, найкращий спосіб познайомитися з босом!" }
        ]
      }
    },
    {
      id: "b1comp", level: "B1", order: 6,
      title: "Скарги й проблеми", sub: "Поскаржитися ввічливо, але домогтися свого", icon: "📢", color: "#DC2626",
      grammar: {
        title: "Ввічлива наполегливість",
        text: "Почати м'яко: I'm afraid there's a problem with… / I'm not happy with… Вимога: I'd like a refund / I'd like to speak to the manager. Пасив, щоб не звинувачувати: My order was sent to the wrong address.",
        ex: [["I'm afraid there's a problem with my order.", "На жаль, з моїм замовленням проблема."], ["It was supposed to arrive on Monday.", "Воно мало прийти в понеділок."], ["I'd like to speak to a manager.", "Я хотів би поговорити з менеджером."]]
      },
      phrases: [
        { en: "I'm afraid there's a problem with my order.", uk: "На жаль, з моїм замовленням проблема." },
        { en: "It was supposed to arrive last week.", uk: "Воно мало прийти минулого тижня.", note: "be supposed to = мало б, планувалося." },
        { en: "This isn't what I ordered.", uk: "Це не те, що я замовляв." },
        { en: "I've been waiting for over an hour.", uk: "Я чекаю вже понад годину." },
        { en: "I'd like a full refund.", uk: "Я хотів би повне відшкодування." },
        { en: "Could I speak to a manager, please?", uk: "Можна поговорити з менеджером?" },
        { en: "I understand, but that's not acceptable.", uk: "Я розумію, але це неприйнятно." },
        { en: "Thanks for sorting it out.", uk: "Дякую, що вирішили це.", note: "sort out = розібратися, вирішити." }
      ],
      replies: [
        { they: "How can I help you today?", uk: "Чим можу допомогти?", options: ["I'm afraid there's a problem with my order.", "Order is problem you.", "I am afraid."], why: "I'm afraid… — ввічливий початок." },
        { they: "Unfortunately, we can't offer a refund.", uk: "На жаль, ми не можемо повернути кошти.", options: ["I understand, but that's not acceptable. Could I speak to a manager?", "OK, bye.", "Refund is offer."], why: "Ввічливо, але наполегливо." },
        { they: "We can send a replacement tomorrow.", uk: "Можемо надіслати заміну завтра.", options: ["That works. Thanks for sorting it out.", "Tomorrow is replace.", "I sort you."], why: "Дякуємо, коли проблему вирішили." },
        { they: "Your food will be out shortly.", uk: "Ваша страва скоро буде.", options: ["We've been waiting for over an hour, though.", "Food is short.", "I wait you."], why: "Present Perfect Continuous — скільки вже чекаємо." }
      ],
      talk: {
        title: "Служба підтримки", partner: "Support", avatar: "🎧",
        scene: "Ти замовив навушники онлайн, а прийшла чохол для телефону. Телефонуєш у підтримку.",
        lines: [
          { them: "Thanks for calling. How can I help you today?", uk: "Дякуємо за дзвінок. Чим можу допомогти?" },
          { you: "Скажи, що, на жаль, є проблема із замовленням", accept: ["Hi, I'm afraid there's a problem with my order."], keys: ["problem", "order"], wrong: ["Order is help.", "I am afraid order."] },
          { them: "I'm sorry to hear that. What's the issue?", uk: "Шкода це чути. У чому проблема?" },
          { you: "Скажи, що це не те, що ти замовляв: замовляв навушники", accept: ["This isn't what I ordered. I ordered headphones."], keys: ["not what i ordered", "headphones", "wrong"], wrong: ["I order case.", "Headphones is phone."] },
          { them: "I see. We can offer you a ten percent discount on your next order.", uk: "Зрозуміло. Можемо запропонувати знижку 10% на наступне замовлення." },
          { you: "Скажи, що розумієш, але хочеш повне відшкодування", accept: ["I understand, but I'd like a full refund."], keys: ["refund", "money back"], wrong: ["Discount is good, bye.", "I like ten percent."] },
          { them: "Of course. I'll process the refund today.", uk: "Звісно. Оформлю повернення сьогодні." },
          { you: "Подякуй, що вирішили питання", accept: ["Great, thanks for sorting it out."], keys: ["thank", "sorting", "appreciate"], wrong: ["Process is today.", "Sort is you."] },
          { them: "You're welcome. Have a nice day!", uk: "Будь ласка. Гарного дня!" }
        ]
      }
    },
    {
      id: "b1fut", level: "B1", order: 7,
      title: "Плани на майбутнє", sub: "Мрії, цілі, ймовірності", icon: "🚀", color: "#0891B2",
      grammar: {
        title: "will / going to / might",
        text: "going to — план чи намір: I'm going to move abroad. will — прогноз чи рішення: I think it'll be great. might — можливо: I might change jobs. Hope + Present: I hope it works out.",
        ex: [["I'm going to learn to drive.", "Я збираюся навчитися водити."], ["I might move to Canada.", "Можливо, я переїду до Канади."], ["I hope it works out.", "Сподіваюсь, усе вийде."]]
      },
      phrases: [
        { en: "I'm planning to move abroad.", uk: "Я планую переїхати за кордон." },
        { en: "I might change careers.", uk: "Можливо, я зміню професію." },
        { en: "In five years, I see myself running my own business.", uk: "За п'ять років я бачу себе власником бізнесу." },
        { en: "I've always wanted to live by the sea.", uk: "Я завжди хотів жити біля моря." },
        { en: "It's on my bucket list.", uk: "Це в моєму списку мрій.", note: "bucket list = список того, що хочеш зробити за життя." },
        { en: "We'll see how it goes.", uk: "Подивимось, як піде." },
        { en: "I hope it works out.", uk: "Сподіваюсь, усе вийде." },
        { en: "Fingers crossed!", uk: "Тримаю кулаки!", note: "Буквально «схрещені пальці». Так бажають удачі." }
      ],
      replies: [
        { they: "Where do you see yourself in five years?", uk: "Де ти бачиш себе через п'ять років?", options: ["Hopefully running my own business.", "I see five years.", "In five years I am see."], why: "Hopefully… — м'яко про мрії." },
        { they: "I have my visa interview tomorrow.", uk: "Завтра в мене співбесіда на візу.", options: ["Fingers crossed! I hope it works out.", "Fingers are crossed.", "Visa is tomorrow."], why: "Підтримуємо побажанням удачі." },
        { they: "Are you going to stay here long-term?", uk: "Ти плануєш залишитися тут надовго?", options: ["We'll see how it goes.", "I go long.", "Term is long."], why: "Чесне «подивимось»." },
        { they: "What's on your bucket list?", uk: "Що в тебе в списку мрій?", options: ["I'd love to see the northern lights.", "Bucket is list.", "I am bucket."], why: "I'd love to… — про мрію." }
      ],
      talk: {
        title: "Розмова про мрії", partner: "Alex", avatar: "🧑‍🚀",
        scene: "Пізній вечір біля вогнища. Друг Алекс питає про твої плани.",
        lines: [
          { them: "So, what are your plans for the future?", uk: "То які в тебе плани на майбутнє?" },
          { you: "Скажи, що плануєш переїхати за кордон", accept: ["I'm planning to move abroad."], keys: ["planning", "going to", "move", "abroad"], wrong: ["I plan move abroad yesterday.", "Future is plan."] },
          { them: "Wow! Where to?", uk: "Ого! Куди?" },
          { you: "Скажи, що, можливо, до Канади", accept: ["I might move to Canada."], keys: ["might", "maybe", "probably", "canada"], wrong: ["I will maybe might.", "Canada is where."] },
          { them: "Nice. And what about work?", uk: "Круто. А що з роботою?" },
          { you: "Скажи, що за п'ять років бачиш себе власником бізнесу", accept: ["In five years, I see myself running my own business."], keys: ["own business", "see myself", "business"], wrong: ["I am business five.", "Work is years."] },
          { them: "That's amazing. I really hope it works out for you.", uk: "Це чудово. Дуже сподіваюся, що в тебе все вийде." },
          { you: "Подякуй і скажи «тримаю кулаки»", accept: ["Thanks! Fingers crossed!"], keys: ["fingers crossed", "thank", "hope so"], wrong: ["Crossed is fingers.", "Works is out."] },
          { them: "To the future!", uk: "За майбутнє!" }
        ]
      }
    },
    {
      id: "b1film", level: "B1", order: 8,
      title: "Фільми, серіали, книги", sub: "Порекомендувати, обговорити, без спойлерів", icon: "🎬", color: "#9333EA",
      grammar: {
        title: "Порівняння: -er / more / the most",
        text: "Короткі прикметники: better, funnier, the best. Довгі: more interesting, the most boring. Не настільки: not as good as. Посилення: way better, much more.",
        ex: [["The book is way better than the movie.", "Книга набагато краща за фільм."], ["It's not as good as season one.", "Він не такий добрий, як перший сезон."], ["It's the funniest show I've ever seen.", "Це найсмішніше шоу, яке я бачив."]]
      },
      phrases: [
        { en: "Have you seen it yet?", uk: "Ти вже бачив?" },
        { en: "You have to watch it!", uk: "Ти маєш це подивитися!" },
        { en: "No spoilers, please!", uk: "Без спойлерів, будь ласка!" },
        { en: "The book is way better than the movie.", uk: "Книга набагато краща за фільм." },
        { en: "It's a bit slow at the beginning.", uk: "Спочатку трохи затягнуто." },
        { en: "I binge-watched the whole season.", uk: "Я подивився весь сезон за раз.", note: "binge-watch = дивитися серію за серією без перерви." },
        { en: "The ending blew my mind.", uk: "Фінал мене просто вразив.", note: "blow someone's mind = приголомшити." },
        { en: "It's not really my cup of tea.", uk: "Це не моя чашка чаю (не до смаку).", note: "Британська ідіома: не до смаку. Схоже на «not my thing»." }
      ],
      replies: [
        { they: "Have you seen the new season?", uk: "Ти бачив новий сезон?", options: ["Not yet! No spoilers, please!", "I seen it yesterday.", "Season is new."], why: "Not yet — ще ні." },
        { they: "What did you think of the ending?", uk: "Що думаєш про фінал?", options: ["It blew my mind!", "Ending is think.", "I thought end."], why: "Емоційна реакція." },
        { they: "You should read the book.", uk: "Тобі варто прочитати книгу.", options: ["Is it better than the movie?", "Book is should.", "I read you."], why: "Порівняння — гарне продовження." },
        { they: "I'm watching a documentary about bees.", uk: "Я дивлюся документалку про бджіл.", options: ["Interesting, but not really my cup of tea.", "Bees is tea.", "I am bee."], why: "Ввічливо кажемо, що це не наше." }
      ],
      talk: {
        title: "Що подивитися", partner: "Mia", avatar: "🍿",
        scene: "Вечір п'ятниці. Подруга Мія не знає, що подивитися.",
        lines: [
          { them: "I need something good to watch tonight. Any ideas?", uk: "Мені треба щось класне на вечір. Є ідеї?" },
          { you: "Скажи, що вона має подивитися «Dark» — ти подивився весь сезон за раз", accept: ["You have to watch Dark! I binge-watched the whole season."], keys: ["have to watch", "binge", "watch"], wrong: ["You watch Dark yesterday.", "Season is whole."] },
          { them: "Hmm, is it scary? I don't like horror.", uk: "Хм, він страшний? Я не люблю жахи." },
          { you: "Скажи, що не дуже страшний, але спочатку трохи затягнутий", accept: ["Not really, but it's a bit slow at the beginning."], keys: ["slow", "not really", "not scary"], wrong: ["It's very horror.", "Beginning is scary."] },
          { them: "OK... and how does it end?", uk: "Добре… а чим закінчується?" },
          { you: "Скажи: без спойлерів! Але фінал тебе вразив", accept: ["No spoilers! But the ending blew my mind."], keys: ["spoiler", "blew my mind", "ending"], wrong: ["The end is dead.", "Spoil you."] },
          { them: "Haha, OK, you convinced me!", uk: "Ха-ха, добре, ти мене переконав!" }
        ]
      }
    },
    {
      id: "b1if", level: "B1", order: 9,
      title: "А якби…?", sub: "Уявні ситуації й мрії: умовні речення", icon: "💭", color: "#4F46E5",
      grammar: {
        title: "Second Conditional: If I had…, I would…",
        text: "Нереальна ситуація зараз: If + Past Simple, would + дієслово. If I had more time, I'd travel. Для «я був би» — If I were (а не was) — у розмові допустимо й was.",
        ex: [["If I won the lottery, I'd buy a house.", "Якби я виграв у лотерею, купив би будинок."], ["What would you do if you were me?", "Що б ти зробив на моєму місці?"], ["If I could live anywhere, I'd pick Lisbon.", "Якби я міг жити будь-де, обрав би Лісабон."]]
      },
      phrases: [
        { en: "What would you do if you won the lottery?", uk: "Що б ти зробив, якби виграв у лотерею?" },
        { en: "If I had more time, I'd learn to play guitar.", uk: "Якби в мене було більше часу, я б навчився грати на гітарі." },
        { en: "I'd probably travel the world.", uk: "Я б, мабуть, мандрував світом." },
        { en: "If I were you, I'd say yes.", uk: "На твоєму місці я б погодився." },
        { en: "If I could live anywhere, I'd pick Lisbon.", uk: "Якби я міг жити будь-де, обрав би Лісабон." },
        { en: "That would be a dream come true.", uk: "Це була б мрія, що здійснилася." },
        { en: "I wish I had more free time.", uk: "Шкода, що в мене мало вільного часу.", note: "I wish + Past = шкодуємо про теперішнє." },
        { en: "I wouldn't change a thing.", uk: "Я б нічого не змінював." }
      ],
      replies: [
        { they: "What would you do if you won a million?", uk: "Що б ти зробив, якби виграв мільйон?", options: ["I'd probably travel the world.", "I will win a million.", "I do million."], why: "would + дієслово — уявна ситуація." },
        { they: "If you could have any superpower, what would it be?", uk: "Якби ти міг мати будь-яку суперсилу, яку б обрав?", options: ["I'd want to teleport.", "I can teleport.", "Superpower is would."], why: "Відповідаємо з I'd." },
        { they: "Do you like your life right now?", uk: "Тобі подобається твоє життя зараз?", options: ["Honestly, I wouldn't change a thing.", "I wouldn't life.", "Life is now."], why: "Природна фраза задоволення." },
        { they: "I'm always so busy.", uk: "Я завжди такий зайнятий.", options: ["Same. I wish I had more free time.", "I wish I have time.", "Busy is always."], why: "I wish + had — правильна форма." }
      ],
      talk: {
        title: "Гра «А якби?»", partner: "Ben", avatar: "🎲",
        scene: "Довга поїздка в машині. Друг Бен пропонує гру «А якби?».",
        lines: [
          { them: "OK, first question: what would you do if you won the lottery?", uk: "Отже, перше питання: що б ти зробив, якби виграв у лотерею?" },
          { you: "Скажи, що, мабуть, мандрував би світом", accept: ["I'd probably travel the world."], keys: ["i would", "travel"], wrong: ["I will travel world.", "Lottery is world."] },
          { them: "Classic! Next: if you could live anywhere, where would it be?", uk: "Класика! Далі: якби ти міг жити будь-де, де б це було?" },
          { you: "Скажи, що обрав би Лісабон", accept: ["If I could live anywhere, I'd pick Lisbon."], keys: ["i would", "lisbon", "pick", "choose"], wrong: ["I live Lisbon.", "Anywhere is Lisbon."] },
          { them: "Nice choice. And if you had more free time?", uk: "Гарний вибір. А якби в тебе було більше вільного часу?" },
          { you: "Скажи, що навчився б грати на гітарі", accept: ["If I had more time, I'd learn to play guitar."], keys: ["would learn", "i would", "guitar"], wrong: ["I learn guitar now.", "Time is guitar."] },
          { them: "Last one: would you change anything about your life now?", uk: "Останнє: ти б щось змінив у своєму житті зараз?" },
          { you: "Скажи, що нічого б не змінював", accept: ["Honestly, I wouldn't change a thing."], keys: ["would not change", "nothing", "wouldn't"], wrong: ["I will change all.", "Life is thing."] },
          { them: "That's the best answer!", uk: "Це найкраща відповідь!" }
        ]
      }
    },
    {
      id: "b1sup", level: "B1", order: 10,
      title: "Підтримати людину", sub: "Співчуття, підбадьорення, привітання", icon: "🫂", color: "#E11D48",
      grammar: {
        title: "Фрази співчуття й підтримки",
        text: "Співчуття: I'm so sorry to hear that. / That must be hard. Підтримка: I'm here for you. / Let me know if you need anything. Підбадьорити: You've got this! / Hang in there. Привітати: Congrats! / I'm so happy for you!",
        ex: [["That must be really hard.", "Це, мабуть, дуже важко."], ["Let me know if you need anything.", "Скажи, якщо щось буде потрібно."], ["You've got this!", "Ти впораєшся!"]]
      },
      phrases: [
        { en: "I'm so sorry to hear that.", uk: "Мені дуже шкода це чути." },
        { en: "That must be really hard.", uk: "Це, мабуть, дуже важко." },
        { en: "I'm here for you.", uk: "Я поруч." },
        { en: "Let me know if you need anything.", uk: "Скажи, якщо щось буде потрібно." },
        { en: "You've got this!", uk: "Ти впораєшся!" },
        { en: "Hang in there.", uk: "Тримайся." },
        { en: "I'm so happy for you!", uk: "Я так за тебе радий!" },
        { en: "You deserve it.", uk: "Ти на це заслуговуєш." }
      ],
      replies: [
        { they: "I didn't get the job.", uk: "Мене не взяли на роботу.", options: ["I'm so sorry to hear that. Their loss!", "You deserve it!", "Job is got."], why: "Their loss = вони багато втратили (підтримка)." },
        { they: "I'm getting married!", uk: "Я виходжу заміж!", options: ["Congrats! I'm so happy for you!", "Hang in there.", "I'm sorry to hear that."], why: "Радісна новина — вітаємо." },
        { they: "I have my exam tomorrow and I'm so nervous.", uk: "Завтра іспит, я так нервую.", options: ["You've got this!", "That must be nervous.", "Exam is tomorrow."], why: "Підбадьорюємо." },
        { they: "My grandma is in the hospital.", uk: "Моя бабуся в лікарні.", options: ["That must be really hard. I'm here for you.", "Congrats!", "Hospital is grandma."], why: "Співчуття + підтримка." }
      ],
      talk: {
        title: "Підтримати колегу", partner: "Anna", avatar: "😢",
        scene: "Колега Анна каже, що її скоротили. Вона дуже засмучена.",
        lines: [
          { them: "I just found out... they're letting me go.", uk: "Я щойно дізналася… мене звільняють." },
          { you: "Скажи, що тобі дуже шкода це чути", accept: ["Oh no, I'm so sorry to hear that."], keys: ["sorry to hear", "sorry"], wrong: ["Congrats!", "Go is let."] },
          { them: "I don't know what to do now.", uk: "Я не знаю, що тепер робити." },
          { you: "Скажи, що це, мабуть, дуже важко, але ти поруч", accept: ["That must be really hard. But I'm here for you."], keys: ["must be", "here for you", "hard"], wrong: ["You've got job.", "I don't know too."] },
          { them: "Thanks. I'm just scared I won't find anything.", uk: "Дякую. Я просто боюся, що нічого не знайду." },
          { you: "Підбадьор її: вона впорається, вона чудовий спеціаліст", accept: ["You've got this. You're great at what you do."], keys: ["got this", "great", "you will", "find"], wrong: ["You won't find.", "Scared is me."] },
          { them: "That really means a lot.", uk: "Це для мене дуже багато важить." },
          { you: "Скажи: дай знати, якщо щось потрібно", accept: ["Let me know if you need anything."], keys: ["let me know", "need anything", "anything"], wrong: ["You need me.", "Means a lot."] },
          { them: "I will. Thank you.", uk: "Обов'язково. Дякую." }
        ]
      }
    },
    {
      id: "b1idiom", level: "B1", order: 11,
      title: "Сленг та ідіоми", sub: "Фрази, яких немає в підручниках", icon: "😎", color: "#0D9488",
      grammar: {
        title: "Фразові дієслова",
        text: "Дієслово + частка = новий сенс: figure out (зрозуміти), hang out (тусуватися), come up with (вигадати), give up (здатися), look forward to (чекати з нетерпінням). Їх треба вчити як окремі слова.",
        ex: [["Let's hang out this weekend.", "Давай потусуємось на вихідних."], ["I can't figure it out.", "Не можу це зрозуміти."], ["Don't give up!", "Не здавайся!"]]
      },
      phrases: [
        { en: "Let's hang out sometime.", uk: "Давай якось потусуємось." },
        { en: "I'm so down for that!", uk: "Я за, однозначно!", note: "be down for something = бути «за», погоджуватися (сленг)." },
        { en: "It's a piece of cake.", uk: "Це простіше простого." },
        { en: "I'm broke this month.", uk: "Я цього місяця без грошей.", note: "broke = без грошей (розмовне)." },
        { en: "Let's call it a day.", uk: "На сьогодні досить." },
        { en: "I'll figure it out.", uk: "Я розберуся." },
        { en: "That's a rip-off!", uk: "Це обдирання!", note: "rip-off = надто дорого, обдурили з ціною." },
        { en: "I'm feeling under the weather.", uk: "Мені щось нездоровиться." }
      ],
      replies: [
        { they: "Wanna hang out on Saturday?", uk: "Хочеш потусуватися в суботу?", options: ["I'm so down for that!", "I'm down, sorry.", "Hang is out."], why: "down for it = за." },
        { they: "Twenty bucks for a coffee? Seriously?", uk: "20 баксів за каву? Серйозно?", options: ["I know, that's a rip-off!", "It's a piece of cake.", "Coffee is bucks."], why: "rip-off = обдирання." },
        { they: "Is the test hard?", uk: "Тест складний?", options: ["Nah, it's a piece of cake.", "Test is cake.", "It's a rip-off."], why: "piece of cake = легко." },
        { they: "You don't look so good.", uk: "Ти не дуже добре виглядаєш.", options: ["Yeah, I'm feeling a bit under the weather.", "I am weather.", "Good is look."], why: "under the weather = нездоровиться." }
      ],
      talk: {
        title: "Пізно в офісі", partner: "Dan", avatar: "😴",
        scene: "8 вечора, ви з колегою Деном досі в офісі.",
        lines: [
          { them: "Man, I've been staring at this bug for hours.", uk: "Друже, я годинами дивлюся на цей баг." },
          { you: "Скажи, що час на сьогодні закінчувати", accept: ["Let's call it a day."], keys: ["call it a day", "go home", "stop"], wrong: ["Call me day.", "Bug is hours."] },
          { them: "Yeah, you're right. I'll figure it out tomorrow.", uk: "Ага, маєш рацію. Розберуся завтра." },
          { you: "Запропонуй якось потусуватися на вихідних", accept: ["Wanna hang out this weekend?", "Let's hang out sometime."], keys: ["hang out"], wrong: ["Hang is weekend.", "Let's call it weekend."] },
          { them: "I'm so down for that! But I'm kind of broke this month.", uk: "Я однозначно за! Але я цього місяця трохи без грошей." },
          { you: "Скажи: без проблем, можна просто погуляти в парку", accept: ["No worries, we can just walk in the park."], keys: ["no worries", "park", "free", "cheap"], wrong: ["You are broke.", "Month is down."] },
          { them: "Perfect. See you Saturday!", uk: "Ідеально. До суботи!" }
        ]
      }
    },
    {
      id: "b1party", level: "B1", order: 12,
      title: "Вечірка й нетворкінг", sub: "Познайомитися, підтримати розмову, гарно піти", icon: "🥂", color: "#C026D3",
      grammar: {
        title: "Питання для підтримки розмови",
        text: "Відкриті питання (How… / What… / Why…) тримають розмову краще, ніж «так/ні». Перепитування: Oh really? How come? Перехід: Speaking of… / By the way… Вихід: It was great talking to you!",
        ex: [["How do you know the host?", "Звідки ти знаєш господаря?"], ["How come?", "Як так? / Чому?"], ["Speaking of travel, have you been to Spain?", "До речі про подорожі, ти був в Іспанії?"]]
      },
      phrases: [
        { en: "How do you know the host?", uk: "Звідки ти знаєш господаря вечірки?" },
        { en: "I don't think we've met. I'm Andrii.", uk: "Здається, ми не знайомі. Я Андрій." },
        { en: "What brings you here?", uk: "Що тебе сюди привело?" },
        { en: "Oh really? How come?", uk: "Справді? Як так?" },
        { en: "Speaking of which...", uk: "До речі про це…" },
        { en: "Let's keep in touch.", uk: "Давай залишатися на зв'язку." },
        { en: "It was great talking to you!", uk: "Було дуже приємно поговорити!", note: "Ввічливий спосіб завершити розмову й відійти." },
        { en: "I'm gonna grab another drink.", uk: "Піду візьму ще напій." }
      ],
      replies: [
        { they: "Hi! I don't think we've met.", uk: "Привіт! Здається, ми не знайомі.", options: ["Hi, I'm Andrii. How do you know the host?", "Yes, we met not.", "I think met."], why: "Представляємось + відкрите питання." },
        { they: "I just moved here from Berlin.", uk: "Я щойно переїхав сюди з Берліна.", options: ["Oh really? How come?", "Berlin is here.", "I moved too much."], why: "How come? — чому?" },
        { they: "I work in marketing.", uk: "Я працюю в маркетингу.", options: ["Cool! What do you like most about it?", "Marketing is work.", "Yes, I know."], why: "Відкрите питання про співрозмовника." },
        { they: "Here's my card.", uk: "Ось моя візитка.", options: ["Thanks! Let's keep in touch.", "Card is mine.", "I keep card."], why: "keep in touch = на зв'язку." }
      ],
      talk: {
        title: "Нетворкінг-вечір", partner: "Olivia", avatar: "👩‍💼",
        scene: "Ти на IT-конференції. До тебе підходить Олівія з келихом.",
        lines: [
          { them: "Hi! I don't think we've met. I'm Olivia.", uk: "Привіт! Здається, ми не знайомі. Я Олівія." },
          { you: "Представся і спитай, що її сюди привело", accept: ["Hi Olivia, I'm {name}. What brings you here?"], keys: ["brings you", "i am", "nice to meet"], wrong: ["Met is you.", "I am here brings."] },
          { them: "I'm here for the AI talks. I just moved to London from Berlin.", uk: "Я тут заради доповідей про AI. Щойно переїхала до Лондона з Берліна." },
          { you: "Здивуйся і спитай, чому переїхала", accept: ["Oh really? How come?"], keys: ["how come", "why", "really"], wrong: ["Berlin is how.", "You moved me."] },
          { them: "New job! I'm a product manager at a startup.", uk: "Нова робота! Я продакт-менеджерка в стартапі." },
          { you: "Скажи, що це круто, і запропонуй залишатися на зв'язку", accept: ["That's awesome! Let's keep in touch."], keys: ["keep in touch", "linkedin", "contact"], wrong: ["Touch is keep.", "Job is awesome me."] },
          { them: "Definitely! Here's my card.", uk: "Обов'язково! Ось моя візитка." },
          { you: "Подякуй і ввічливо заверши розмову", accept: ["Thanks! It was great talking to you!"], keys: ["great talking", "nice talking", "nice to meet", "thank"], wrong: ["Card is great.", "Bye card."] },
          { them: "You too! Enjoy the conference!", uk: "Мені теж! Гарної конференції!" }
        ]
      }
    },
    {
      id: "b1tech", level: "B1", order: 13,
      title: "Новини й технології", sub: "Обговорити новини, AI, гаджети", icon: "📰", color: "#475569",
      grammar: {
        title: "Пасивний стан: «було зроблено»",
        text: "Коли важливо що сталося, а не хто: be + 3-тя форма. It was announced… / Thousands of jobs will be replaced… Також: I read that… / Apparently… / According to…",
        ex: [["A new law was passed yesterday.", "Учора ухвалили новий закон."], ["Apparently, it's going to be banned.", "Кажуть, це заборонять."], ["According to the article, prices will go up.", "Згідно зі статтею, ціни зростуть."]]
      },
      phrases: [
        { en: "Did you hear about the new AI model?", uk: "Ти чув про нову модель штучного інтелекту?" },
        { en: "Apparently, it can write code.", uk: "Кажуть, вона вміє писати код.", note: "apparently = як виявляється / кажуть." },
        { en: "I read that prices are going up.", uk: "Я читав, що ціни зростають." },
        { en: "It was announced yesterday.", uk: "Про це оголосили вчора." },
        { en: "It's a bit scary, to be honest.", uk: "Чесно кажучи, трохи лячно." },
        { en: "On the other hand, it saves a lot of time.", uk: "З іншого боку, це економить багато часу." },
        { en: "I'm not really into gadgets.", uk: "Я не дуже захоплююсь гаджетами." },
        { en: "It's all over the news.", uk: "Про це говорять усі новини." }
      ],
      replies: [
        { they: "Did you hear the news?", uk: "Ти чув новини?", options: ["No, what happened?", "Yes, news.", "I hear news you."], why: "Просимо розповісти." },
        { they: "AI is going to take all our jobs.", uk: "AI забере всі наші роботи.", options: ["Maybe some, but on the other hand, it'll create new ones.", "Jobs is taken.", "AI is job."], why: "On the other hand — аргумент з іншого боку." },
        { they: "Apparently, they're banning cars downtown.", uk: "Кажуть, в центрі заборонять машини.", options: ["Really? When was that announced?", "Cars is down.", "I ban town."], why: "Уточнюємо джерело / деталі." },
        { they: "Have you seen the new phone?", uk: "Бачив новий телефон?", options: ["Not really, I'm not into gadgets.", "Phone is new.", "I see phone you."], why: "Чесно — не цікавить." }
      ],
      talk: {
        title: "Кава й новини", partner: "Sam", avatar: "🧑‍💼",
        scene: "Ранкова кава з колегою Семом. Він читає новини на телефоні.",
        lines: [
          { them: "Whoa, did you hear about the new AI model?", uk: "Ого, ти чув про нову модель AI?" },
          { you: "Скажи, що так, і що кажуть, вона вміє писати код", accept: ["Yeah, apparently it can write code."], keys: ["apparently", "write code", "code"], wrong: ["AI is code me.", "I hear model."] },
          { them: "Exactly. It's all over the news. Kind of scary, right?", uk: "Точно. Про це всі новини. Трохи лячно, так?" },
          { you: "Погодься, що трохи лячно, але з іншого боку економить час", accept: ["A bit, to be honest. But on the other hand, it saves a lot of time."], keys: ["other hand", "saves", "time"], wrong: ["It's scary hand.", "Time is AI."] },
          { them: "True. My sister already uses it for her emails.", uk: "Правда. Моя сестра вже пише ним листи." },
          { you: "Скажи, що ти читав, що скоро всі компанії будуть його використовувати", accept: ["I read that soon all companies will use it."], keys: ["i read", "companies", "will"], wrong: ["I read companies yesterday.", "Emails is sister."] },
          { them: "Wild times we live in!", uk: "Ну й часи настали!" }
        ]
      }
    }
  );
})();
