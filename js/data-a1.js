/* Level A1 — «Старт»: survival conversations.
 * Adds level/order/grammar to the first units from data.js and new A1 units. */
(function () {
  const U = (id) => window.COURSE.find((u) => u.id === id);

  Object.assign(U("u1"), {
    level: "A1", order: 1,
    grammar: {
      title: "to be: I am / you are / it is",
      text: "Дієслово «бути» в англійській не пропускається, як в українській. «Я з України» = I am from Ukraine. У розмові майже завжди скорочують: I'm, you're, he's, it's, we're, they're.",
      ex: [["I'm from Kyiv.", "Я з Києва."], ["She's a designer.", "Вона дизайнерка."], ["Are you new here?", "Ти тут новенький?"]]
    }
  });
  Object.assign(U("u2"), {
    level: "A1", order: 3,
    grammar: {
      title: "Ввічливі прохання: Can I… / Could I…",
      text: "Щоб попросити щось, не кажуть «I want». Використовують Can I get…? / Could I have…? / I'd like… Could звучить ще ввічливіше. Наприкінці додають please.",
      ex: [["Can I get a tea, please?", "Можна мені чай?"], ["Could I have the menu?", "Можна меню?"], ["I'd like a small latte.", "Я б хотів маленьке лате."]]
    }
  });

  window.COURSE.push(
    {
      id: "a1me", level: "A1", order: 2,
      title: "Про себе й сім'ю", sub: "Розповісти, хто ти, де живеш і з ким", icon: "👨‍👩‍👧", color: "#5B8DEF",
      grammar: {
        title: "have got / have: що в мене є",
        text: "«У мене є» = I have (або I've got у Британії). Для he/she/it — has. Питання: Do you have…? Заперечення: I don't have…",
        ex: [["I have a younger brother.", "У мене є молодший брат."], ["She has two kids.", "У неї двоє дітей."], ["Do you have any pets?", "У тебе є домашні тварини?"]]
      },
      phrases: [
        { en: "I'm thirty years old.", uk: "Мені тридцять років.", book: "I have thirty years.", note: "Вік — через to be, а не have! «I have 30 years» — типова помилка українців." },
        { en: "I live in Lviv.", uk: "Я живу у Львові." },
        { en: "I have a younger sister.", uk: "У мене є молодша сестра." },
        { en: "Do you have any brothers or sisters?", uk: "У тебе є брати чи сестри?" },
        { en: "I'm married with two kids.", uk: "Я одружений, маю двох дітей.", note: "kids — розмовне «діти», частіше за children." },
        { en: "We have a dog.", uk: "У нас є собака." },
        { en: "I'm an only child.", uk: "Я єдина дитина в сім'ї." },
        { en: "My parents live in Odesa.", uk: "Мої батьки живуть в Одесі." }
      ],
      replies: [
        { they: "How old are you, if you don't mind me asking?", uk: "Скільки тобі років, якщо не секрет?", options: ["I'm twenty-five.", "I have twenty-five years.", "I am old."], why: "Вік — I'm + число." },
        { they: "Do you have any siblings?", uk: "У тебе є брати чи сестри?", options: ["Yeah, I have an older brother.", "Yes, I have siblings years.", "I am sibling."], why: "siblings = брати й сестри разом." },
        { they: "Where do you live?", uk: "Де ти живеш?", options: ["I live in Kharkiv.", "I am living Kharkiv in.", "Kharkiv lives."], why: "I live in + місто." },
        { they: "Any pets?", uk: "Є домашні улюбленці?", options: ["Yeah, we have a cat.", "Yes, pet is.", "I am a cat."], why: "We have a cat / dog." }
      ],
      talk: {
        title: "Нова подруга", partner: "Emma", avatar: "👩‍🦰",
        scene: "Ти на мовному обміні. Емма хоче дізнатися про тебе більше.",
        lines: [
          { them: "So, tell me, where do you live?", uk: "То розкажи, де ти живеш?" },
          { you: "Скажи, у якому місті живеш", accept: ["I live in Lviv.", "I live in Kyiv."], keys: ["i live"], wrong: ["I am live Lviv.", "Lviv is living."] },
          { them: "Oh nice! And do you have any brothers or sisters?", uk: "О, клас! А в тебе є брати чи сестри?" },
          { you: "Скажи, що маєш молодшу сестру", accept: ["Yes, I have a younger sister."], keys: ["sister", "brother", "only child"], wrong: ["I am sister.", "Yes, sister years."] },
          { them: "Cool! How old is she?", uk: "Круто! Скільки їй років?" },
          { you: "Скажи, що їй двадцять", accept: ["She's twenty.", "She is twenty years old."], keys: ["she is"], wrong: ["She has twenty years.", "Twenty she."] },
          { them: "And what about pets? I have two cats!", uk: "А домашні тварини? У мене два коти!" },
          { you: "Скажи, що в тебе є собака", accept: ["We have a dog.", "I have a dog."], keys: ["have a dog", "have a cat", "no pets"], wrong: ["I am a dog.", "Dog is have."] },
          { them: "Aww, I love dogs!", uk: "Ой, я обожнюю собак!" }
        ]
      }
    },
    {
      id: "a1num", level: "A1", order: 4,
      title: "Числа, час і гроші", sub: "Скільки коштує, котра година, коли зустрічаємось", icon: "🔢", color: "#F59E0B",
      grammar: {
        title: "Час: at, on, in",
        text: "at — для годин (at 7), on — для днів (on Monday), in — для місяців і частин дня (in May, in the morning). Котра година: It's ten thirty / half past ten.",
        ex: [["See you at six.", "Побачимось о шостій."], ["I'm free on Sunday.", "Я вільний у неділю."], ["I work in the morning.", "Я працюю зранку."]]
      },
      phrases: [
        { en: "What time is it?", uk: "Котра година?" },
        { en: "It's half past seven.", uk: "Пів на восьму (7:30).", note: "half past seven = 7:30. Простіше: seven thirty." },
        { en: "How much does it cost?", uk: "Скільки воно коштує? (повне питання)", note: "Повне питання. У магазині частіше коротко: How much is it?" },
        { en: "That's twelve ninety-nine.", uk: "Це 12,99.", note: "Ціни читають парами: 12.99 = twelve ninety-nine." },
        { en: "What's your phone number?", uk: "Який у тебе номер телефону?" },
        { en: "See you at eight.", uk: "Побачимось о восьмій." },
        { en: "It takes about twenty minutes.", uk: "Це займає хвилин двадцять." },
        { en: "Is it open on Sundays?", uk: "Це відчинено в неділю?" }
      ],
      replies: [
        { they: "Excuse me, do you know what time it is?", uk: "Перепрошую, не підкажете, котра година?", options: ["Sure, it's ten fifteen.", "Yes, I know.", "It is time."], why: "Do you know… — це прохання сказати, а не питання «так/ні»." },
        { they: "That'll be fifteen fifty.", uk: "З вас 15,50.", options: ["Here you go.", "Fifteen is fifty.", "I'll be fifteen."], why: "Передаючи гроші, кажуть «Here you go»." },
        { they: "How long does it take to get there?", uk: "Скільки часу туди добиратися?", options: ["About half an hour.", "It takes long.", "Get there."], why: "About + час = приблизно." },
        { they: "When should we meet?", uk: "Коли зустрінемося?", options: ["Let's say six thirty on Monday.", "At Monday six.", "Time is meet."], why: "Let's say… — пропонуємо варіант; дні — з on." }
      ],
      talk: {
        title: "Квитки в кіно", partner: "Tom", avatar: "🎟️",
        scene: "Ти купуєш квитки в кінотеатрі. Касир Том відповідає на питання.",
        lines: [
          { them: "Hi! Which movie would you like to see?", uk: "Привіт! Який фільм хочете подивитися?" },
          { you: "Спитай, о котрій наступний сеанс", accept: ["What time is the next show?", "When is the next showing?"], keys: ["what time", "when"], wrong: ["Time is movie.", "I want time."] },
          { them: "The next one starts at seven fifteen.", uk: "Наступний починається о 19:15." },
          { you: "Спитай, скільки коштує квиток", accept: ["How much is a ticket?", "How much does it cost?"], keys: ["how much"], wrong: ["How many money?", "Ticket is cost."] },
          { them: "It's ten fifty for adults.", uk: "10,50 для дорослих." },
          { you: "Попроси два квитки", accept: ["Two tickets, please.", "Can I get two tickets, please?"], keys: ["two tickets", "two please"], wrong: ["I want two ticket now.", "Two adults years."] },
          { them: "That'll be twenty-one. Enjoy the movie!", uk: "З вас 21. Приємного перегляду!" },
          { you: "Подякуй", accept: ["Thanks a lot!", "Thank you!"], keys: ["thank"], wrong: ["Enjoy too much.", "Goodbye movie."] },
          { them: "You're welcome!", uk: "Будь ласка!" }
        ]
      }
    },
    {
      id: "a1day", level: "A1", order: 5,
      title: "Мій день", sub: "Звички, розпорядок, що ти робиш зазвичай", icon: "⏰", color: "#10B981",
      grammar: {
        title: "Present Simple: звички й факти",
        text: "Коли кажемо, що робимо зазвичай: I work, I get up. Для he/she/it додаємо -s: she works. Питання з do/does: Do you work? Does she cook? Заперечення: I don't, she doesn't.",
        ex: [["I usually get up at seven.", "Зазвичай я встаю о сьомій."], ["He works from home.", "Він працює з дому."], ["Do you cook?", "Ти готуєш?"]]
      },
      phrases: [
        { en: "I usually get up at seven.", uk: "Зазвичай я встаю о сьомій." },
        { en: "I work from home.", uk: "Я працюю з дому." },
        { en: "I grab a coffee on the way.", uk: "Беру каву дорогою." },
        { en: "I have lunch around one.", uk: "Обідаю десь о першій.", note: "have lunch / have dinner — «їсти» тут через have." },
        { en: "After work, I go to the gym.", uk: "Після роботи я йду в спортзал." },
        { en: "I'm not a morning person.", uk: "Я не жайворонок.", note: "morning person = людина, яка любить ранок. Дуже поширена фраза." },
        { en: "What do you do in your free time?", uk: "Що ти робиш у вільний час?" },
        { en: "I go to bed pretty late.", uk: "Я лягаю спати досить пізно." }
      ],
      replies: [
        { they: "What time do you usually get up?", uk: "О котрій ти зазвичай встаєш?", options: ["Around seven, on weekdays.", "I am get up seven.", "Usually time."], why: "Around + час = приблизно о." },
        { they: "Do you work from home or the office?", uk: "Ти працюєш з дому чи в офісі?", options: ["Mostly from home.", "Yes, I do.", "Office is home."], why: "На питання «або-або» не відповідають «yes»." },
        { they: "Are you a morning person?", uk: "Ти жайворонок?", options: ["Not really, I'm a night owl.", "I am morning.", "Yes, person."], why: "night owl = сова (людина, що пізно лягає)." },
        { they: "What do you do in your free time?", uk: "Що робиш у вільний час?", options: ["I read and play football.", "I do free time.", "Time is free."], why: "Перелічуємо хобі в Present Simple." }
      ],
      talk: {
        title: "Розпорядок дня", partner: "Leo", avatar: "🧑‍🎤",
        scene: "Колега Лео питає, як минають твої дні.",
        lines: [
          { them: "You always look so fresh in the morning! What time do you get up?", uk: "Ти завжди такий бадьорий зранку! О котрій ти встаєш?" },
          { you: "Скажи, що зазвичай встаєш о сьомій", accept: ["I usually get up at seven."], keys: ["get up", "wake up"], wrong: ["I am get up seven.", "Seven is up."] },
          { them: "Wow. I'm not a morning person at all. Do you have breakfast?", uk: "Ого. Я зовсім не жайворонок. А ти снідаєш?" },
          { you: "Скажи, що просто береш каву дорогою", accept: ["Not really, I just grab a coffee on the way."], keys: ["coffee", "breakfast"], wrong: ["I eat a coffee.", "Breakfast is way."] },
          { them: "Same here. And what do you do after work?", uk: "Я теж. А що робиш після роботи?" },
          { you: "Скажи, що ходиш у спортзал", accept: ["I go to the gym.", "After work, I go to the gym."], keys: ["gym", "go to"], wrong: ["I am gym.", "Work after gym."] },
          { them: "Impressive! I just watch TV and go to bed late.", uk: "Вражає! Я просто дивлюся телевізор і пізно лягаю." },
          { you: "Скажи, що ти теж лягаєш досить пізно", accept: ["Me too, I go to bed pretty late."], keys: ["me too", "late", "same"], wrong: ["I am bed late.", "TV is late."] },
          { them: "Haha, we're the same then!", uk: "Ха-ха, то ми однакові!" }
        ]
      }
    },
    {
      id: "a1go", level: "A1", order: 6,
      title: "Транспорт", sub: "Таксі, автобус, квитки, як доїхати", icon: "🚌", color: "#6366F1",
      grammar: {
        title: "Питання з Where / How / Which",
        text: "Where — де/куди, How — як, Which — який (з кількох). Порядок: питальне слово + do/does/is + підмет: Where is the stop? How do I get to…? Which bus goes to…?",
        ex: [["Where is the nearest station?", "Де найближча станція?"], ["How do I get to the airport?", "Як дістатися до аеропорту?"], ["Which bus goes downtown?", "Який автобус їде в центр?"]]
      },
      phrases: [
        { en: "How do I get to the city center?", uk: "Як дістатися до центру?" },
        { en: "Which bus goes to the airport?", uk: "Який автобус їде до аеропорту?" },
        { en: "Where's the nearest bus stop?", uk: "Де найближча зупинка?" },
        { en: "A single ticket, please.", uk: "Квиток в один бік, будь ласка.", note: "single = в один бік, return (UK) / round trip (US) = туди й назад." },
        { en: "Does this train stop at Central?", uk: "Цей потяг зупиняється на Центральній?" },
        { en: "Could you take me to this address?", uk: "Відвезете мене за цією адресою?" },
        { en: "You can drop me off here.", uk: "Можете висадити мене тут.", note: "drop off = висадити, pick up = забрати." },
        { en: "I think I missed my stop.", uk: "Здається, я проїхав свою зупинку." }
      ],
      replies: [
        { they: "Where to?", uk: "Куди їдемо?", options: ["To the train station, please.", "Where to you.", "I am to station."], why: "Таксист питає коротко — і ти відповідай коротко." },
        { they: "Single or return?", uk: "В один бік чи туди й назад?", options: ["Return, please.", "Yes, single.", "I return."], why: "Обираємо один варіант." },
        { they: "This bus doesn't go to the airport.", uk: "Цей автобус не їде до аеропорту.", options: ["Oh, which one does?", "Yes, airport.", "I go airport."], why: "Перепитуємо, який потрібен." },
        { they: "Here we are. That's eighteen.", uk: "Приїхали. З вас 18.", options: ["Great, keep the change.", "Here we are too.", "Eighteen is here."], why: "keep the change = решти не треба." }
      ],
      talk: {
        title: "Таксі з вокзалу", partner: "Driver", avatar: "🚕",
        scene: "Ти сідаєш у таксі біля вокзалу в Лондоні.",
        lines: [
          { them: "Hi there! Where to?", uk: "Привіт! Куди їдемо?" },
          { you: "Попроси відвезти тебе за цією адресою", accept: ["Could you take me to this address, please?"], keys: ["address", "take me"], wrong: ["Where to you.", "I am address."] },
          { them: "Sure. Is this your first time in London?", uk: "Звісно. Ви вперше в Лондоні?" },
          { you: "Скажи, що так, і що ти тут на тиждень", accept: ["Yes, I'm here for a week."], keys: ["week", "first time", "yes"], wrong: ["I am first.", "London is time."] },
          { them: "Great. Traffic's bad today, it'll take about twenty minutes.", uk: "Чудово. Сьогодні затори, їхати хвилин двадцять." },
          { you: "Скажи, що це нормально", accept: ["No problem.", "That's fine."], keys: ["no problem", "fine", "ok", "no worries"], wrong: ["Traffic is me.", "Twenty is bad."] },
          { them: "Here we are. That's twenty-two pounds.", uk: "Приїхали. З вас 22 фунти." },
          { you: "Скажи «ось, тримайте» і що решти не треба", accept: ["Here you go. Keep the change."], keys: ["keep the change", "here you go"], wrong: ["Here we are too.", "Change is keep."] },
          { them: "Thanks! Enjoy London!", uk: "Дякую! Насолоджуйтеся Лондоном!" }
        ]
      }
    },
    {
      id: "a1hotel", level: "A1", order: 7,
      title: "Готель", sub: "Заселитися, попросити щось, вирішити проблему", icon: "🏨", color: "#EC4899",
      grammar: {
        title: "There is / There are",
        text: "«Є / немає» про наявність чогось: There is (одне), There are (багато). Питання: Is there…? Are there…? Заперечення: There isn't any…",
        ex: [["Is there Wi-Fi in the room?", "У номері є вайфай?"], ["There's no hot water.", "Немає гарячої води."], ["Are there any restaurants nearby?", "Поблизу є ресторани?"]]
      },
      phrases: [
        { en: "I have a reservation under Petrenko.", uk: "У мене бронювання на прізвище Петренко." },
        { en: "Is breakfast included?", uk: "Сніданок включено?" },
        { en: "What's the Wi-Fi password?", uk: "Який пароль від вайфаю?" },
        { en: "Is there a pharmacy nearby?", uk: "Поблизу є аптека?" },
        { en: "The air conditioning isn't working.", uk: "Кондиціонер не працює." },
        { en: "Could I get some extra towels?", uk: "Можна ще рушників?" },
        { en: "What time is check-out?", uk: "О котрій виселення?" },
        { en: "Can I leave my bags here?", uk: "Можна залишити тут сумки?" }
      ],
      replies: [
        { they: "Welcome! Do you have a reservation?", uk: "Ласкаво просимо! У вас є бронювання?", options: ["Yes, under the name Bondar.", "Yes, I reserve.", "I am reservation."], why: "under the name… = на ім'я…" },
        { they: "Breakfast is from seven to ten.", uk: "Сніданок з сьомої до десятої.", options: ["Great, thanks.", "Seven is ten.", "I am breakfast."], why: "Коротко дякуємо." },
        { they: "Is everything OK with your room?", uk: "З номером усе гаразд?", options: ["Actually, the shower isn't working.", "Room is OK me.", "Yes, room."], why: "Actually… — м'який початок скарги." },
        { they: "Check-out is at eleven.", uk: "Виселення об одинадцятій.", options: ["Can I leave my bags here after that?", "I check eleven.", "Out is eleven."], why: "Корисне прохання після виселення." }
      ],
      talk: {
        title: "Заселення", partner: "Receptionist", avatar: "🛎️",
        scene: "Пізній вечір, ти приїхав у готель.",
        lines: [
          { them: "Good evening! How can I help you?", uk: "Добрий вечір! Чим можу допомогти?" },
          { you: "Скажи, що маєш бронювання на своє ім'я", accept: ["Hi, I have a reservation under {name}."], keys: ["reservation", "booking", "booked"], wrong: ["I am reservation.", "Evening is help."] },
          { them: "Yes, here it is. Three nights, right?", uk: "Так, ось воно. Три ночі, правильно?" },
          { you: "Підтверди й спитай, чи включено сніданок", accept: ["That's right. Is breakfast included?"], keys: ["breakfast"], wrong: ["Three is right nights.", "I eat included."] },
          { them: "It is, from seven to ten. Here's your key, room 405.", uk: "Так, з сьомої до десятої. Ось ключ, номер 405." },
          { you: "Спитай пароль від вайфаю", accept: ["Thanks! What's the Wi-Fi password?"], keys: ["wi-fi", "wifi", "password", "internet"], wrong: ["Wi-Fi is key.", "Give internet."] },
          { them: "It's on the card with your key. Anything else?", uk: "Він на картці разом із ключем. Щось іще?" },
          { you: "Спитай, чи є поблизу аптека", accept: ["Is there a pharmacy nearby?"], keys: ["pharmacy", "drugstore", "nearby"], wrong: ["Pharmacy is me.", "I want near."] },
          { them: "Yes, just around the corner. Have a good night!", uk: "Так, одразу за рогом. На добраніч!" }
        ]
      }
    },
    {
      id: "a1like", level: "A1", order: 8,
      title: "Що я люблю", sub: "Смаки, хобі, «люблю / не терплю»", icon: "❤️", color: "#EF4444",
      grammar: {
        title: "like / love / hate + -ing",
        text: "Після like, love, hate, enjoy, don't mind дія зазвичай з -ing: I love cooking. «Мені подобається» = I like, а не «to me likes». Посилити: I really like… / I'm really into…",
        ex: [["I love traveling.", "Я обожнюю подорожувати."], ["I don't mind cooking.", "Я не проти готувати."], ["I'm really into hiking.", "Я дуже захоплююся походами."]]
      },
      phrases: [
        { en: "I'm really into photography.", uk: "Я дуже захоплююсь фотографією.", note: "be into something = захоплюватися. Дуже розмовне." },
        { en: "I love cooking for friends.", uk: "Я обожнюю готувати для друзів." },
        { en: "I can't stand horror movies.", uk: "Терпіти не можу фільми жахів.", book: "I do not like horror movies very much.", note: "can't stand = терпіти не можу. Живіше за «I don't like»." },
        { en: "I don't mind waiting.", uk: "Я не проти почекати." },
        { en: "What kind of music are you into?", uk: "Яку музику ти слухаєш?" },
        { en: "It's not really my thing.", uk: "Це не зовсім моє." },
        { en: "I'm a big fan of football.", uk: "Я великий фанат футболу." },
        { en: "Me neither.", uk: "Я теж ні.", note: "Погоджуємось із запереченням: «I don't like it» — «Me neither». Зі ствердженням — «Me too»." }
      ],
      replies: [
        { they: "I love Italian food!", uk: "Я обожнюю італійську кухню!", options: ["Me too! Pasta is my favorite.", "Me neither!", "I am Italian food."], why: "Погоджуємось із ствердженням — Me too." },
        { they: "I don't really like jazz.", uk: "Я не дуже люблю джаз.", options: ["Me neither.", "Me too.", "Jazz is no."], why: "Погоджуємось із запереченням — Me neither." },
        { they: "Do you like hiking?", uk: "Ти любиш походи?", options: ["Not really, it's not my thing.", "I like hike.", "No, it's my thing."], why: "«Not my thing» — м'яка відмова." },
        { they: "What kind of music are you into?", uk: "Яку музику ти слухаєш?", options: ["Mostly rock and some indie.", "I am into music.", "Kind is music."], why: "Mostly… = здебільшого." }
      ],
      talk: {
        title: "Спільні інтереси", partner: "Nina", avatar: "👩‍🎨",
        scene: "На вечірці ти знайомишся з Ніною. Шукаєте спільні теми.",
        lines: [
          { them: "So what are you into? Any hobbies?", uk: "То чим ти захоплюєшся? Є хобі?" },
          { you: "Скажи, що дуже захоплюєшся фотографією", accept: ["I'm really into photography."], keys: ["into", "love", "like", "hobby"], wrong: ["I am hobby photo.", "Photography is into."] },
          { them: "No way, me too! What kind of photos do you take?", uk: "Та ну, я теж! А що ти фотографуєш?" },
          { you: "Скажи, що здебільшого людей і вулиці", accept: ["Mostly people and streets."], keys: ["mostly", "people", "street", "nature"], wrong: ["I take photo kind.", "Photos is people."] },
          { them: "Cool. Do you like horror movies? There's a new one out.", uk: "Круто. А ти любиш фільми жахів? Вийшов новий." },
          { you: "Скажи, що терпіти їх не можеш", accept: ["I can't stand horror movies."], keys: ["can not stand", "cannot stand", "hate", "not my thing", "not really"], wrong: ["I can stand it.", "Horror is me."] },
          { them: "Haha, me neither, honestly. Comedies are more my thing.", uk: "Ха-ха, чесно, я теж ні. Комедії — більше моє." },
          { you: "Скажи, що в тебе теж", accept: ["Me too! Let's watch one sometime."], keys: ["me too", "same"], wrong: ["Me neither too.", "Comedy is thing."] },
          { them: "Deal!", uk: "Домовились!" }
        ]
      }
    }
  );
})();
