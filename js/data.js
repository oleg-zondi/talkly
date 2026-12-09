/*
 * Talkly course content: real spoken English for Ukrainian speakers.
 *
 * unit.phrases  – chunks people actually say. `book` = how a textbook would say it,
 *                 `note` = short explanation in Ukrainian.
 * unit.replies  – "what would you answer?" exercises (index 0 of options is correct).
 * unit.talk     – role-play conversation. `them` lines are spoken by the partner,
 *                 `you` lines are a task in Ukrainian; the learner speaks or types.
 *                 `accept` = model answers, `keys` = phrases that are enough to pass,
 *                 `wrong` = distractors for the easy (options) mode.
 *                 {name} is replaced with the learner's name.
 */
window.COURSE = [
  {
    id: "u1",
    title: "Знайомство",
    sub: "Привітатися й почати розмову як носій",
    icon: "👋",
    color: "#7C5CFF",
    phrases: [
      { en: "Hey, how's it going?", uk: "Привіт, як воно?", book: "Hello. How do you do?", note: "«How do you do?» у житті майже не почуєш. Носії кажуть «How's it going?» або «How are you doing?»" },
      { en: "Not bad, you?", uk: "Непогано, а ти?", book: "I am fine, thank you. And you?", note: "Шкільне «I'm fine, thank you, and you?» звучить як робот. Коротко й невимушено — саме те." },
      { en: "Nice to meet you.", uk: "Приємно познайомитися." },
      { en: "I'm from Ukraine.", uk: "Я з України.", note: "У розмові майже завжди скорочують: I'm, you're, it's." },
      { en: "So, what do you do?", uk: "То чим ти займаєшся?", note: "Це питання про роботу, а не «що ти зараз робиш»." },
      { en: "I work in IT.", uk: "Я працюю в айті.", note: "Про сферу кажуть «work in»: in IT, in marketing, in sales." },
      { en: "How long have you been here?", uk: "І давно ти тут?", note: "Present Perfect: почалося в минулому й триває досі." },
      { en: "Catch you later!", uk: "Побачимось!", book: "Goodbye.", note: "«Goodbye» звучить офіційно, ніби назавжди. Друзям кажуть «See you», «Catch you later», «Take care»." }
    ],
    replies: [
      { they: "Hey, I'm Alex.", uk: "Привіт, я Алекс.", options: ["Hi Alex, nice to meet you.", "Yes, I am Alex too.", "Goodbye, Alex."], why: "На знайомство відповідаємо привітанням і «nice to meet you»." },
      { they: "How are you doing?", uk: "Як справи?", options: ["Pretty good, thanks. You?", "I am doing homework.", "Yes, I do."], why: "«How are you doing?» — це «як справи», а не «що ти робиш»." },
      { they: "So, what do you do?", uk: "То чим ти займаєшся?", options: ["I'm a designer.", "I'm doing nothing.", "I do it."], why: "Питають про професію, тож відповідаємо, ким працюємо." },
      { they: "Where are you from?", uk: "Звідки ти?", options: ["I'm from Kyiv, Ukraine.", "I'm in the kitchen.", "From is Ukraine."], why: "Where are you from = звідки ти родом." }
    ],
    talk: {
      title: "Нова колега",
      partner: "Sam",
      avatar: "🧑‍💼",
      scene: "Перший день на новій роботі. Колега Сем підходить познайомитися.",
      lines: [
        { them: "Hey! You must be new here. I'm Sam.", uk: "Привіт! Ти, мабуть, новенький. Я Сем." },
        { you: "Привітайся, назви себе і скажи, що приємно познайомитися", accept: ["Hi Sam, I'm {name}. Nice to meet you.", "Hey Sam, nice to meet you."], keys: ["nice to meet"], wrong: ["Goodbye, Sam.", "Yes, I am new, I am."] },
        { them: "Nice to meet you too! So, what do you do?", uk: "Мені теж приємно! То чим ти займаєшся?" },
        { you: "Скажи, ким працюєш (наприклад, в айті)", accept: ["I work in IT.", "I'm a developer."], keys: ["work", "i am a"], wrong: ["I do my job now.", "I am doing coffee."] },
        { them: "Oh, cool! And where are you from?", uk: "О, круто! А звідки ти?" },
        { you: "Скажи, що ти з України", accept: ["I'm from Ukraine."], keys: ["ukraine", "kyiv", "from"], wrong: ["I am in Ukraine now here.", "Ukraine is from."] },
        { them: "No way! How long have you been here?", uk: "Та ну! І давно ти тут?" },
        { you: "Скажи, що десь два місяці", accept: ["About two months.", "I've been here for two months."], keys: ["month"], wrong: ["I am here two month ago.", "Long time ago."] },
        { them: "Nice. Well, I gotta run. Welcome aboard!", uk: "Клас. Ну, мені треба бігти. Ласкаво просимо в команду!" },
        { you: "Подякуй і невимушено попрощайся", accept: ["Thanks! Catch you later!", "Thanks, see you later!"], keys: ["later", "see you", "take care", "bye"], wrong: ["Goodbye forever.", "Thank you for the welcome aboard, goodbye."] },
        { them: "See ya!", uk: "Бувай!" }
      ]
    }
  },
  {
    id: "u2",
    title: "Кав'ярня",
    sub: "Замовити каву й не розгубитися",
    icon: "☕",
    color: "#FF9F1C",
    phrases: [
      { en: "Can I get a latte?", uk: "Можна мені лате?", book: "I want a latte.", note: "«I want» звучить грубувато. «Can I get…» або «Could I have…» — природно й ввічливо." },
      { en: "For here or to go?", uk: "Тут чи з собою?" },
      { en: "To go, please.", uk: "З собою, будь ласка." },
      { en: "Could I get it with oat milk?", uk: "Можна на вівсяному молоці?" },
      { en: "Anything else?", uk: "Щось іще?" },
      { en: "That's it, thanks.", uk: "Це все, дякую.", book: "No, I do not want anything more, thank you.", note: "Коротке «That's it» звучить природніше за довгі речення." },
      { en: "Can I pay by card?", uk: "Можна оплатити карткою?" },
      { en: "What's the name for the order?", uk: "На яке ім'я замовлення?", note: "У багатьох кав'ярнях пишуть ім'я на стаканчику." }
    ],
    replies: [
      { they: "Hi! What can I get you?", uk: "Привіт! Що вам приготувати?", options: ["Can I get a cappuccino, please?", "I am a cappuccino.", "You can get me."], why: "Замовлення починаємо з «Can I get…»." },
      { they: "For here or to go?", uk: "Тут чи з собою?", options: ["To go, please.", "Yes, please.", "Here is go."], why: "На питання «або-або» не відповідають «yes»." },
      { they: "Anything else?", uk: "Щось іще?", options: ["No, that's it, thanks.", "Yes, it is.", "Nothing is else."], why: "«That's it» = це все." },
      { they: "Cash or card?", uk: "Готівка чи картка?", options: ["Card, please.", "Yes, cash card.", "I'm card."], why: "Просто називаємо спосіб оплати." }
    ],
    talk: {
      title: "Кава в Лондоні",
      partner: "Mia",
      avatar: "👩‍🍳",
      scene: "Ти в кав'ярні в Лондоні. Підходить твоя черга, бариста Мія усміхається.",
      lines: [
        { them: "Hi there! What can I get you?", uk: "Привіт! Що вам приготувати?" },
        { you: "Попроси лате", accept: ["Can I get a latte, please?", "Could I have a latte?"], keys: ["latte"], wrong: ["I want latte now.", "Give latte."] },
        { them: "Sure! Any milk preference?", uk: "Звісно! Яке молоко?" },
        { you: "Попроси на вівсяному молоці", accept: ["Oat milk, please.", "Could I get it with oat milk?"], keys: ["oat"], wrong: ["Milk is preference.", "Yes, milk."] },
        { them: "Got it. For here or to go?", uk: "Зрозуміла. Тут чи з собою?" },
        { you: "Скажи, що з собою", accept: ["To go, please."], keys: ["to go"], wrong: ["Yes, please.", "I go here."] },
        { them: "Anything else?", uk: "Щось іще?" },
        { you: "Скажи, що це все, і подякуй", accept: ["That's it, thanks.", "No, that's all, thank you."], keys: ["that is it", "that is all", "nothing else", "no thank"], wrong: ["Yes, else.", "No more anything never."] },
        { them: "That'll be four fifty. Cash or card?", uk: "З вас 4,50. Готівка чи картка?" },
        { you: "Скажи, що карткою", accept: ["Card, please.", "Can I pay by card?"], keys: ["card"], wrong: ["Yes, please.", "I pay four fifty card cash."] },
        { them: "Perfect. What's the name for the order?", uk: "Чудово. На яке ім'я замовлення?" },
        { you: "Назви своє ім'я", accept: ["It's {name}.", "{name}."], keys: ["{name}", "it is", "my name"], wrong: ["The order name is coffee.", "I am order."] },
        { them: "Thanks, {name}! It'll be ready in a minute.", uk: "Дякую, {name}! Буде готово за хвилинку." }
      ]
    }
  },
  {
    id: "u3",
    title: "Small talk",
    sub: "Легка розмова ні про що — як у носіїв",
    icon: "🌤️",
    color: "#2BB673",
    phrases: [
      { en: "Crazy weather today, huh?", uk: "Ну й погодка сьогодні, га?", note: "«huh?» у кінці запрошує погодитися. Погода — класичний початок small talk." },
      { en: "Any plans for the weekend?", uk: "Є плани на вихідні?" },
      { en: "Not much, just chilling.", uk: "Нічого особливого, просто відпочиваю.", book: "I will rest at home.", note: "chill = розслаблятися. Дуже розмовне й дуже поширене." },
      { en: "How was your weekend?", uk: "Як минули вихідні?" },
      { en: "It was pretty good, actually.", uk: "Взагалі-то досить непогано.", note: "pretty = досить. «Actually» робить фразу живішою." },
      { en: "That sounds fun!", uk: "Звучить класно!" },
      { en: "No way!", uk: "Та ну! Не може бути!", note: "Це здивування або захват, а не відмова." },
      { en: "I know, right?", uk: "От і я про що!", note: "Погоджуємося з емоцією співрозмовника." }
    ],
    replies: [
      { they: "Crazy weather today, huh?", uk: "Ну й погодка сьогодні, га?", options: ["I know, right? So cold!", "Yes, weather is crazy man.", "No, I am not crazy."], why: "Погоджуємось і додаємо емоцію — розмова пішла." },
      { they: "Any plans for the weekend?", uk: "Є плани на вихідні?", options: ["Not much, just chilling. You?", "Yes, I have weekend.", "I plan."], why: "Відповідаємо й повертаємо питання — так small talk не обривається." },
      { they: "I just got a new job!", uk: "Я щойно отримав нову роботу!", options: ["No way! Congrats!", "No.", "Way is no."], why: "«No way!» тут означає «Та ну! Круто!»." },
      { they: "We're going hiking on Saturday.", uk: "Ми в суботу йдемо в похід.", options: ["That sounds fun!", "It sounds.", "You are going."], why: "«That sounds fun» — найпростіша жива реакція." }
    ],
    talk: {
      title: "Сусідка в ліфті",
      partner: "Kate",
      avatar: "👩",
      scene: "Ранок. Ти їдеш у ліфті із сусідкою Кейт. Мовчати незручно.",
      lines: [
        { them: "Morning! Crazy weather today, huh?", uk: "Доброго ранку! Ну й погодка сьогодні, га?" },
        { you: "Погодься з нею", accept: ["I know, right? It's freezing!", "I know, right?"], keys: ["i know", "yeah", "cold", "freezing"], wrong: ["No, I am not crazy.", "The weather is a weather."] },
        { them: "Ugh, I can't wait for spring. Any plans for the weekend?", uk: "Ох, скоріше б весна. Є плани на вихідні?" },
        { you: "Скажи, що нічого особливого, просто відпочиватимеш, і спитай у відповідь", accept: ["Not much, just chilling. You?", "Nothing special, just chilling. What about you?"], keys: ["chill", "not much", "nothing special"], wrong: ["I will rest at home in my bed.", "Yes, I have plans of weekend."] },
        { them: "We're going to a concert on Saturday!", uk: "А ми в суботу йдемо на концерт!" },
        { you: "Скажи, що звучить класно", accept: ["That sounds fun!", "Oh, that sounds fun!"], keys: ["sounds", "cool", "awesome", "fun", "nice"], wrong: ["It sounds.", "You are going to concert."] },
        { them: "Yeah, I got the tickets months ago. Oh, this is my floor!", uk: "Ага, я купила квитки ще кілька місяців тому. О, мій поверх!" },
        { you: "Попрощайся й побажай гарних вихідних", accept: ["Have a great weekend!", "Enjoy the concert! See you."], keys: ["weekend", "enjoy", "see you", "bye"], wrong: ["Goodbye floor.", "This is my floor too."] },
        { them: "Thanks, you too!", uk: "Дякую, і тобі!" }
      ]
    }
  },
  {
    id: "u4",
    title: "Не зрозумів?",
    sub: "Перепитати, уточнити, виграти час",
    icon: "🤔",
    color: "#1CB0F6",
    phrases: [
      { en: "Sorry, could you say that again?", uk: "Вибачте, можете повторити?", book: "Repeat, please.", note: "«Repeat» звучить як наказ. Краще «Sorry?» або «Could you say that again?»" },
      { en: "Could you speak a bit slower?", uk: "Можете говорити трохи повільніше?" },
      { en: "What do you mean?", uk: "Що ви маєте на увазі?" },
      { en: "How do you say it in English?", uk: "Як це сказати англійською?" },
      { en: "Sorry, I didn't catch that.", uk: "Вибачте, я не розчув.", note: "catch = розчути, вловити. Носії постійно так перепитують." },
      { en: "Let me think...", uk: "Дай подумати...", note: "Заповнює паузу замість мовчання. Ще: «Well…», «Hmm, good question»." },
      { en: "Got it.", uk: "Зрозумів.", book: "I have understood you.", note: "Коротко й природно. Також: «Gotcha», «Makes sense»." },
      { en: "That makes sense.", uk: "Тепер зрозуміло. Логічно." }
    ],
    replies: [
      { they: "Wanna grab some food real quick before the meeting?", uk: "(Говорить дуже швидко) Хочеш швиденько перекусити перед зустріччю?", options: ["Sorry, I didn't catch that. Could you say it again?", "Food is quick.", "I don't."], why: "Не розчув — сміливо перепитуй. Це нормально навіть для носіїв." },
      { they: "Just turn left at the lights, and it's right there.", uk: "Просто поверніть ліворуч на світлофорі, і воно там.", options: ["Got it, thanks!", "I turned.", "Left is lights."], why: "«Got it» = зрозумів." },
      { they: "Honestly, it's a no-brainer.", uk: "Чесно, тут і думати нема чого.", options: ["What do you mean?", "Yes, no brain.", "I have brain."], why: "Не знаєш ідіоми — питай «What do you mean?» (no-brainer = очевидне рішення)." },
      { they: "The meeting got moved to Thursday because the client is away.", uk: "Зустріч перенесли на четвер, бо клієнт у від'їзді.", options: ["Ah, that makes sense.", "Move the meeting.", "Client is away, yes yes."], why: "«That makes sense» — показуємо, що зрозуміли причину." }
    ],
    talk: {
      title: "Як пройти до вокзалу?",
      partner: "Jake",
      avatar: "🧔",
      scene: "Ти шукаєш вокзал і питаєш дорогу. Перехожий Джейк говорить дуже швидко.",
      lines: [
        { them: "Oh, the station? Yeah, you go down here, take the second left, then it's like right past the bakery.", uk: "А, вокзал? Ага, ідеш отут униз, другий поворот ліворуч, а там одразу за пекарнею." },
        { you: "Скажи, що не розчув, і попроси говорити повільніше", accept: ["Sorry, I didn't catch that. Could you speak a bit slower?"], keys: ["slower", "again", "did not catch", "sorry"], wrong: ["Repeat.", "Yes, the bakery."] },
        { them: "Sure, no problem. Go straight. Then take the second left.", uk: "Звісно, без проблем. Ідіть прямо. Потім другий поворот ліворуч." },
        { you: "Підтверди: «Другий ліворуч, зрозумів»", accept: ["Second left, got it."], keys: ["got it", "second left"], wrong: ["I have understood your words.", "Left is second."] },
        { them: "Then it's right past the bakery. You can't miss it.", uk: "А далі одразу за пекарнею. Не пропустите." },
        { you: "Спитай, що він має на увазі під «can't miss it»", accept: ["What do you mean by can't miss it?", "What do you mean?"], keys: ["mean"], wrong: ["I can miss it.", "Bakery is miss."] },
        { them: "Haha, it just means it's really easy to find!", uk: "Ха-ха, це просто означає, що його дуже легко знайти!" },
        { you: "Скажи, що тепер зрозуміло, і подякуй", accept: ["Ah, that makes sense. Thanks a lot!"], keys: ["makes sense", "thank", "got it"], wrong: ["Easy to find is easy.", "Goodbye, man."] },
        { them: "No worries. Have a good one!", uk: "Нема за що. Гарного дня!" }
      ]
    }
  },
  {
    id: "u5",
    title: "Плани й зустрічі",
    sub: "Домовитися, перенести, попередити",
    icon: "📅",
    color: "#FF4B8B",
    phrases: [
      { en: "Are you free on Friday?", uk: "Ти вільний у п'ятницю?" },
      { en: "Wanna grab a coffee?", uk: "Хочеш випити кави?", note: "wanna = want to (розмовне). grab = швидко взяти, перехопити." },
      { en: "What time works for you?", uk: "Коли тобі зручно?", note: "Дослівно «який час для тебе працює». Дуже поширено." },
      { en: "How about seven?", uk: "Може, о сьомій?" },
      { en: "Sounds good!", uk: "Домовились!", book: "Yes, I agree with this.", note: "Найчастіша відповідь-згода в листуванні й розмові." },
      { en: "Something came up.", uk: "У мене дещо змінилося.", note: "Ввічлива причина скасувати без зайвих подробиць." },
      { en: "Can we reschedule?", uk: "Можемо перенести?" },
      { en: "I'm running late.", uk: "Я трохи запізнююсь.", book: "I will be late.", note: "Running late = вже в дорозі, але не встигаю вчасно." }
    ],
    replies: [
      { they: "Wanna grab a coffee later?", uk: "Хочеш пізніше випити кави?", options: ["Sure, sounds good!", "Yes, I grab.", "Coffee is later."], why: "«Sure, sounds good» — швидка природна згода." },
      { they: "What time works for you?", uk: "Коли тобі зручно?", options: ["How about six?", "Time works.", "Yes, it works."], why: "Пропонуємо час через «How about…?»." },
      { they: "Hey, where are you? We're all here.", uk: "Агов, ти де? Ми всі вже тут.", options: ["Sorry, I'm running late! Be there in ten.", "I am where.", "Yes, here."], why: "Попереджаємо, що запізнюємось, і кажемо, коли будемо." },
      { they: "Are you free on Saturday?", uk: "Ти вільний у суботу?", options: ["Sorry, I've got plans. How about Sunday?", "I am not free, I cost money.", "Saturday is free day."], why: "Free тут = вільний час, а не «безкоштовний»." }
    ],
    talk: {
      title: "Друг кличе на вечерю",
      partner: "Max",
      avatar: "🧑",
      scene: "Тобі телефонує друг Макс — хоче зустрітися.",
      lines: [
        { them: "Hey! Are you free on Friday?", uk: "Привіт! Ти вільний у п'ятницю?" },
        { you: "Скажи, що так, і спитай, що він пропонує", accept: ["Yeah, I'm free. What's up?", "Yes, why?"], keys: ["free", "yeah", "yes", "what is up"], wrong: ["I am not money free.", "Friday is a day."] },
        { them: "Wanna grab some dinner?", uk: "Хочеш повечеряти разом?" },
        { you: "Погодься", accept: ["Sure, sounds good!", "Sounds good!"], keys: ["sure", "sounds good", "yes", "yeah", "of course"], wrong: ["I grab dinner.", "Yes, I agree with this proposal."] },
        { them: "Awesome. What time works for you?", uk: "Супер. Коли тобі зручно?" },
        { you: "Запропонуй о сьомій", accept: ["How about seven?", "Seven works for me."], keys: ["seven"], wrong: ["Time works.", "It is seven o'clock now."] },
        { them: "Perfect. Oh wait... something came up on Friday. Can we reschedule?", uk: "Ідеально. Ой, стривай… у п'ятницю в мене дещо змінилося. Можемо перенести?" },
        { you: "Скажи «без проблем» і запропонуй суботу", accept: ["No worries. How about Saturday?", "Sure, what about Saturday?"], keys: ["saturday"], wrong: ["You are late.", "Reschedule is no."] },
        { them: "Saturday at seven. Deal!", uk: "Субота, сьома. Домовились!" }
      ]
    }
  },
  {
    id: "u6",
    title: "Ресторан",
    sub: "Замовити, уточнити, розрахуватися",
    icon: "🍝",
    color: "#E5484D",
    phrases: [
      { en: "Table for two, please.", uk: "Столик на двох, будь ласка." },
      { en: "Could we see the menu?", uk: "Можна нам меню?" },
      { en: "What do you recommend?", uk: "Що порадите?" },
      { en: "I'll have the steak.", uk: "Я візьму стейк.", book: "I want steak.", note: "Замовляючи, кажуть «I'll have…» — «я візьму…»." },
      { en: "I'm allergic to nuts.", uk: "У мене алергія на горіхи." },
      { en: "Could we get the check, please?", uk: "Можна рахунок, будь ласка?", note: "У США — check, у Британії — bill." },
      { en: "Can we split the bill?", uk: "Можемо розділити рахунок?" },
      { en: "It was delicious, thank you!", uk: "Було дуже смачно, дякуємо!" }
    ],
    replies: [
      { they: "Hi, how many?", uk: "Добрий вечір, скільки вас?", options: ["Table for two, please.", "Two years.", "I'm many."], why: "Називаємо кількість людей: «Table for two»." },
      { they: "Are you ready to order?", uk: "Готові замовити?", options: ["Yes, I'll have the pasta, please.", "I am ready, order!", "Yes, I order you."], why: "«I'll have…» — стандартний спосіб замовити." },
      { they: "How is everything?", uk: "Як вам усе?", options: ["Great, thanks!", "Everything is how.", "Yes."], why: "Офіціант питає, чи все смакує. Коротко відповідаємо." },
      { they: "Will that be all together?", uk: "Рахунок разом?", options: ["Can we split it, please?", "All is together.", "No, I am alone."], why: "split = розділити рахунок." }
    ],
    talk: {
      title: "Вечеря з другом",
      partner: "Daniel",
      avatar: "🤵",
      scene: "Ви з другом заходите в ресторан. Вас зустрічає офіціант Деніел.",
      lines: [
        { them: "Good evening! Table for how many?", uk: "Добрий вечір! Столик на скількох?" },
        { you: "Попроси столик на двох", accept: ["Table for two, please."], keys: ["two"], wrong: ["Two years.", "We are many."] },
        { them: "Right this way. Can I get you something to drink?", uk: "Прошу сюди. Щось вам принести попити?" },
        { you: "Попроси просто води", accept: ["Just water, please.", "Could we get some water?"], keys: ["water"], wrong: ["I drink.", "Yes, something."] },
        { them: "Sure. Are you ready to order?", uk: "Звісно. Готові замовити?" },
        { you: "Спитай, що він порадить", accept: ["What do you recommend?"], keys: ["recommend", "suggest", "what is good"], wrong: ["I am ready, order!", "Give me food."] },
        { them: "The salmon is really popular tonight. It comes with a nut sauce.", uk: "Сьогодні дуже популярний лосось. Він подається з горіховим соусом." },
        { you: "Скажи, що в тебе алергія на горіхи", accept: ["Oh, I'm allergic to nuts."], keys: ["allergic", "nuts"], wrong: ["I like nuts sauce.", "Salmon is popular."] },
        { them: "No problem, we can make it without the sauce.", uk: "Без проблем, можемо приготувати без соусу." },
        { you: "Замов лосося без соусу", accept: ["Great, I'll have the salmon without the sauce, then."], keys: ["salmon", "i will have"], wrong: ["I want salmon.", "The sauce, please."] },
        { them: "Excellent choice!", uk: "Чудовий вибір!" }
      ]
    }
  },
  {
    id: "u7",
    title: "Магазин",
    sub: "Приміряти, купити, повернути",
    icon: "🛍️",
    color: "#8E6CEF",
    phrases: [
      { en: "I'm just looking, thanks.", uk: "Я просто дивлюся, дякую.", note: "Ввічлива відповідь, коли консультант пропонує допомогу." },
      { en: "Do you have this in a medium?", uk: "Є такий розміру M?" },
      { en: "Can I try it on?", uk: "Можна приміряти?" },
      { en: "How much is it?", uk: "Скільки це коштує?" },
      { en: "It doesn't fit.", uk: "Не підходить за розміром.", note: "fit — про розмір, suit — про стиль чи колір." },
      { en: "I'd like to return this.", uk: "Я хотів би це повернути.", book: "I want to give back this.", note: "I'd like = I would like — ввічливіше за I want." },
      { en: "Do you have the receipt?", uk: "У вас є чек?" },
      { en: "Could I get a refund?", uk: "Можна повернути гроші?" }
    ],
    replies: [
      { they: "Can I help you find anything?", uk: "Допомогти щось знайти?", options: ["I'm just looking, thanks.", "Yes, find me.", "I am anything."], why: "Ввічлива відмова від допомоги." },
      { they: "How does it fit?", uk: "Як сидить?", options: ["It's a bit too small.", "It fits me money.", "Yes, I fit."], why: "Кажемо, як сидить: too small / too big / perfect." },
      { they: "Do you have the receipt?", uk: "У вас є чек?", options: ["Yes, here you go.", "I have receive.", "No, I go."], why: "«Here you go» — коли щось передаєш." },
      { they: "Would you like an exchange or a refund?", uk: "Обміняти чи повернути гроші?", options: ["A refund, please.", "Yes, I would like.", "Exchange refund."], why: "На питання «або-або» обираємо один варіант." }
    ],
    talk: {
      title: "Повернути куртку",
      partner: "Lily",
      avatar: "👩‍💼",
      scene: "Ти купив куртку, але вона замала. Ти повертаєшся в магазин.",
      lines: [
        { them: "Hi! Can I help you with anything?", uk: "Привіт! Вам чимось допомогти?" },
        { you: "Скажи, що хочеш повернути цю куртку", accept: ["Hi, I'd like to return this jacket."], keys: ["return"], wrong: ["I want give back.", "I'm just looking, thanks."] },
        { them: "Sure. Is something wrong with it?", uk: "Звісно. З нею щось не так?" },
        { you: "Скажи, що вона не підходить — замала", accept: ["It doesn't fit. It's too small."], keys: ["fit", "small", "big"], wrong: ["It doesn't suit my money.", "Wrong is something."] },
        { them: "Oh, sorry about that. Do you have the receipt?", uk: "Ой, шкода. У вас є чек?" },
        { you: "Скажи «так, ось, тримайте»", accept: ["Yes, here you go."], keys: ["here you go", "here it is", "yes"], wrong: ["I have receive.", "No, I go."] },
        { them: "Thanks. Would you like to exchange it for a bigger size?", uk: "Дякую. Хочете обміняти на більший розмір?" },
        { you: "Попроси повернути гроші", accept: ["Could I get a refund instead?", "I'd prefer a refund, please."], keys: ["refund", "money back"], wrong: ["Yes, bigger.", "Exchange refund."] },
        { them: "No problem. The money will be back on your card in three days.", uk: "Без проблем. Гроші повернуться на картку протягом трьох днів." }
      ]
    }
  },
  {
    id: "u8",
    title: "Співбесіда",
    sub: "Розповісти про себе й справити враження",
    icon: "💼",
    color: "#0E9F8E",
    phrases: [
      { en: "Tell me a bit about yourself.", uk: "Розкажіть трохи про себе." },
      { en: "I've been working as a developer for three years.", uk: "Я працюю розробником уже три роки.", note: "Present Perfect Continuous: працюю й досі." },
      { en: "I'm really good at solving problems.", uk: "Я справді добре розв'язую проблеми.", note: "be good at + дія з -ing." },
      { en: "That's a great question.", uk: "Чудове питання.", note: "Дає секунду на роздуми. Так роблять і носії." },
      { en: "Let me give you an example.", uk: "Дозвольте навести приклад." },
      { en: "I'd love to be part of the team.", uk: "Я б дуже хотів бути частиною команди." },
      { en: "Do you have any questions for us?", uk: "У вас є питання до нас?" },
      { en: "Looking forward to hearing from you.", uk: "Чекаю на вашу відповідь.", note: "Стандартна фраза наприкінці листа чи співбесіди." }
    ],
    replies: [
      { they: "Tell me a bit about yourself.", uk: "Розкажіть трохи про себе.", options: ["Sure! I'm a designer from Kyiv, and I've been working in the field for five years.", "I am myself.", "Bit is about me."], why: "Хто ти, звідки, який досвід — коротко й по суті." },
      { they: "What's your biggest strength?", uk: "Яка ваша найсильніша сторона?", options: ["I'm really good at working with people.", "My strength is big.", "I am strong man."], why: "Strength тут — професійна сильна сторона." },
      { they: "Why do you want to work here?", uk: "Чому ви хочете працювати в нас?", options: ["I love what your company does, and I'd love to be part of the team.", "Because money.", "I want work here."], why: "Чесно, але на співбесіді краще про цінності й команду 🙂" },
      { they: "Do you have any questions for us?", uk: "У вас є питання до нас?", options: ["Yes, what does a typical day look like?", "No questions, bye.", "I have question for us."], why: "Своє питання наприкінці показує зацікавленість." }
    ],
    talk: {
      title: "Співбесіда",
      partner: "Ms. Carter",
      avatar: "👩‍💻",
      scene: "Співбесіда в міжнародну компанію. Рекрутерка міс Картер починає розмову.",
      lines: [
        { them: "Hi, thanks for coming in! So, tell me a bit about yourself.", uk: "Привіт, дякую, що прийшли! Розкажіть трохи про себе." },
        { you: "Скажи, ким і скільки років працюєш", accept: ["I've been working as a developer for three years."], keys: ["working as", "work as", "years", "i am a"], wrong: ["I am myself.", "I work three years ago."] },
        { them: "Great. What would you say is your biggest strength?", uk: "Чудово. Що б ви назвали своєю найсильнішою стороною?" },
        { you: "Скажи, у чому ти справді добрий", accept: ["I'm really good at solving problems."], keys: ["good at"], wrong: ["My strength is big.", "I am strong man."] },
        { them: "Can you give me an example?", uk: "Можете навести приклад?" },
        { you: "Скажи фразу, що виграє час, і пообіцяй приклад", accept: ["That's a great question. Let me give you an example."], keys: ["great question", "example", "let me"], wrong: ["No.", "Example is good."] },
        { them: "Perfect. Do you have any questions for us?", uk: "Чудово. У вас є питання до нас?" },
        { you: "Спитай, як виглядає типовий робочий день", accept: ["Yes, what does a typical day look like?"], keys: ["typical day", "day look"], wrong: ["No questions, bye.", "I have question for us."] },
        { them: "Mostly coding and a quick team call in the morning. We'll be in touch soon!", uk: "Здебільшого код і короткий дзвінок команди зранку. Ми скоро з вами зв'яжемося!" },
        { you: "Подякуй і скажи, що чекаєш на відповідь", accept: ["Thank you! Looking forward to hearing from you."], keys: ["looking forward", "thank"], wrong: ["Bye, call me.", "Touch soon."] },
        { them: "Thank you, {name}. Have a great day!", uk: "Дякуємо, {name}. Гарного дня!" }
      ]
    }
  }
];
