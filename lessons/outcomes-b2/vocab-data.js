// vocab-data.js — Outcomes 3e Upper-Intermediate · Vocabulary Builder drill
// k: "w" слово | "c" колокація | "pv" фразове дієслово | "ph" фраза/ідіома
// Рівень 1 (remember) будується з items: показати ua або def → студент каже en.
// q.understand: {i, q, o:[...], a, why}  (a — індекс правильного; o перемішувати)
// q.apply:      {i, s, a}  (s містить ___)
// q.analyse:    {i, t:"replace"|"fix", s, a, why?}  (*курсив* = що замінити)
// q.evaluate:   {i:[...], q, m}  (m — модельна відповідь)
// q.create:     {i:[...], task, m}

const VOCAB = {
  course: "Outcomes 3e Upper-Intermediate",
  units: [
  {
    u: 1, title: "Entertainment",
    parts: { A: "pp. 8–9", B: "pp. 10–11", C: "pp. 12–13" },
    items: [
      {id:"u1-01",p:"A",k:"c",en:"be addicted to",ua:"бути залежним від, «підсісти» на",def:"unable to stop doing or using something"},
      {id:"u1-02",p:"A",k:"c",en:"in the background",ua:"на фоні",def:"seen or heard, but not the main focus"},
      {id:"u1-03",p:"A",k:"c",en:"a big-budget / low-budget film",ua:"високобюджетний / малобюджетний фільм",def:"a film that cost a lot / very little to make"},
      {id:"u1-04",p:"A",k:"c",en:"a catchy tune",ua:"мелодія, що чіпляє",def:"a tune that is very easy to remember"},
      {id:"u1-05",p:"A",k:"c",en:"a commercial success",ua:"комерційний успіх",def:"something that makes a lot of money"},
      {id:"u1-06",p:"A",k:"ph",en:"on demand",ua:"на замовлення, будь-коли",def:"available whenever you ask for it"},
      {id:"u1-07",p:"A",k:"c",en:"find something disturbing",ua:"вважати щось тривожним",def:"feel worried or upset by something"},
      {id:"u1-08",p:"A",k:"c",en:"be glued to the screen",ua:"не відриватися від екрана",def:"be unable to stop watching"},
      {id:"u1-09",p:"A",k:"c",en:"a gripping story",ua:"захоплива історія",def:"an extremely exciting story"},
      {id:"u1-10",p:"A",k:"w",en:"hilarious",ua:"шалено смішний",def:"extremely funny"},
      {id:"u1-11",p:"A",k:"w",en:"over-the-top",ua:"перебільшений, «занадто»",def:"so extreme that it seems silly"},
      {id:"u1-12",p:"A",k:"c",en:"burst into tears",ua:"розплакатися",def:"suddenly start crying"},
      {id:"u1-13",p:"A",k:"w",en:"uplifting",ua:"що піднімає настрій, дає надію",def:"making you feel happy and hopeful"},
      {id:"u1-14",p:"A",k:"w",en:"astonishing",ua:"приголомшливий",def:"extremely surprising"},
      {id:"u1-15",p:"B",k:"c",en:"an adaptation of",ua:"екранізація, адаптація (чогось)",def:"a film or play based on a book, play, etc."},
      {id:"u1-16",p:"B",k:"c",en:"my all-time favourite",ua:"мій улюблений за всі часи",def:"the best one I have ever known"},
      {id:"u1-17",p:"B",k:"c",en:"an all-time high / low",ua:"рекордно високий / низький рівень",def:"the highest / lowest level ever"},
      {id:"u1-18",p:"B",k:"c",en:"a box office hit",ua:"касовий хіт",def:"a film that earns a lot of money in cinemas"},
      {id:"u1-19",p:"B",k:"c",en:"be cast as",ua:"отримати роль (когось)",def:"be chosen to play a particular character"},
      {id:"u1-20",p:"B",k:"c",en:"find common ground",ua:"знайти спільну мову, точки дотику",def:"find things that both sides agree on"},
      {id:"u1-21",p:"B",k:"c",en:"be heavily reliant on",ua:"сильно залежати від",def:"depend a lot on something"},
      {id:"u1-22",p:"B",k:"c",en:"revolve around",ua:"будуватися довкола (про сюжет)",def:"have something as its main focus"},
      {id:"u1-23",p:"B",k:"c",en:"a sequel to",ua:"продовження (фільму, книжки)",def:"a film or book that continues an earlier story"},
      {id:"u1-24",p:"B",k:"c",en:"a plot twist",ua:"несподіваний поворот сюжету",def:"an unexpected change in a story"},
      {id:"u1-25",p:"B",k:"ph",en:"just the tip of the iceberg",ua:"лише верхівка айсберга",def:"a small visible part of a much bigger problem"},
      {id:"u1-26",p:"B",k:"c",en:"touch on a subject",ua:"торкнутися теми",def:"mention a topic briefly"},
      {id:"u1-27",p:"B",k:"c",en:"tackle a problem",ua:"взятися за проблему",def:"make a serious effort to deal with a problem"},
      {id:"u1-28",p:"B",k:"c",en:"the tension builds",ua:"напруга наростає",def:"the feeling of excitement or fear gets stronger"},
      {id:"u1-29",p:"C",k:"c",en:"beneath the surface",ua:"під поверхнею, за зовнішнім",def:"hidden, not obvious at first"},
      {id:"u1-30",p:"C",k:"c",en:"be depicted as",ua:"бути зображеним як",def:"be shown or described in a particular way"},
      {id:"u1-31",p:"C",k:"c",en:"hard to digest",ua:"важко осмислити",def:"difficult to understand or accept"},
      {id:"u1-32",p:"C",k:"c",en:"in the foreground",ua:"на передньому плані",def:"in the part of a picture closest to you"},
      {id:"u1-33",p:"C",k:"c",en:"a heated argument",ua:"гаряча суперечка",def:"an angry, emotional argument"},
      {id:"u1-34",p:"C",k:"ph",en:"in the heat of the moment",ua:"зопалу, на емоціях",def:"while feeling very angry or excited"},
      {id:"u1-35",p:"C",k:"c",en:"get the impression that",ua:"складається враження, що",def:"start to believe that something is true"},
      {id:"u1-36",p:"C",k:"c",en:"open to interpretation",ua:"можна тлумачити по-різному",def:"can be understood in different ways"},
      {id:"u1-37",p:"C",k:"c",en:"the underlying message",ua:"глибинний посил",def:"the real meaning that is not obvious"},
      {id:"u1-38",p:"C",k:"c",en:"bold colours",ua:"яскраві, насичені кольори",def:"very bright colours that catch your eye"},
      {id:"u1-39",p:"C",k:"w",en:"ambiguous",ua:"неоднозначний",def:"having more than one possible meaning"},
      {id:"u1-40",p:"C",k:"c",en:"a conventional approach",ua:"традиційний підхід",def:"a usual, not original way of doing something"}
    ],
    q: {
      understand: [
        {i:"u1-11",q:"A critic says the acting was over-the-top. She means it was…",o:["too exaggerated to believe","the best she has seen","quiet and subtle","made only for money"],a:0,why:"over-the-top — настільки перебільшено, що виглядає безглуздо."},
        {i:"u1-25",q:"'The fires were just the tip of the iceberg.' This means…",o:["the real problem is much bigger","the problem is almost solved","the fires were in a cold place","nobody noticed the fires"],a:0,why:"Видно лише малу частину більшої проблеми."},
        {i:"u1-36",q:"If a painting is open to interpretation, …",o:["people can understand it in different ways","it is open to the public","nobody likes it","its meaning is very clear"],a:0,why:"open to interpretation — допускає різні тлумачення."},
        {i:"u1-34",q:"'I said it in the heat of the moment.' The speaker…",o:["said it while emotional and probably regrets it","planned it carefully","said it on a hot day","said it as a joke"],a:0,why:"in the heat of the moment — зопалу, під впливом емоцій."},
        {i:"u1-26",q:"If a film touches on loneliness, it…",o:["mentions loneliness briefly","is mainly about loneliness","ignores loneliness","solves loneliness"],a:0,why:"touch on — коротко згадати; «головна тема» — це revolve around."},
        {i:"u1-17",q:"Ticket prices are at an all-time high. They are…",o:["higher than ever before","a bit higher than usual","the same as last year","falling fast"],a:0,why:"all-time high — найвищий рівень за всю історію."}
      ],
      apply: [
        {i:"u1-01",s:"I can't start my day without coffee – I'm totally ___ it.",a:"addicted to"},
        {i:"u1-08",s:"The match was so exciting that we were ___ the screen for two hours.",a:"glued to"},
        {i:"u1-12",s:"When she heard the news, she ___ tears.",a:"burst into"},
        {i:"u1-04",s:"I can't stop humming that song – the chorus is so ___.",a:"catchy"},
        {i:"u1-19",s:"She is usually ___ the villain because of her cold stare.",a:"cast as"},
        {i:"u1-21",s:"The film industry is now heavily ___ streaming platforms.",a:"reliant on"},
        {i:"u1-22",s:"The plot ___ a young boy looking for his father.",a:"revolves around"},
        {i:"u1-23",s:"Fans are already asking for a ___ the first film.",a:"sequel to"},
        {i:"u1-28",s:"The ___ slowly until the final scene.",a:"tension builds"},
        {i:"u1-32",s:"In the ___, you can see a small dog looking at the viewer.",a:"foreground"},
        {i:"u1-35",s:"I got the ___ that they didn't really want us there.",a:"impression"},
        {i:"u1-20",s:"We disagree on a lot, but we managed to find some ___.",a:"common ground"}
      ],
      analyse: [
        {i:"u1-10",t:"replace",s:"Honestly, the show was *extremely funny* from start to finish.",a:"hilarious"},
        {i:"u1-09",t:"replace",s:"It's a *really exciting* story – I read it in one night.",a:"gripping"},
        {i:"u1-27",t:"replace",s:"The new mayor promised to *deal seriously with* the traffic problem.",a:"tackle"},
        {i:"u1-31",t:"replace",s:"The news was *difficult to take in*.",a:"hard to digest"},
        {i:"u1-37",t:"replace",s:"The *real hidden meaning* of the film is that small things matter.",a:"underlying message"},
        {i:"u1-06",t:"replace",s:"You can watch all our shows online *whenever you want*.",a:"on demand"},
        {i:"u1-01",t:"fix",s:"I'm addicted on reality TV.",a:"I'm addicted to reality TV.",why:"addicted + to"},
        {i:"u1-23",t:"fix",s:"Is there a sequel of this book?",a:"Is there a sequel to this book?",why:"a sequel to"},
        {i:"u1-35",t:"fix",s:"I took the impression that he was lying.",a:"I got the impression that he was lying.",why:"get / have the impression"},
        {i:"u1-33",t:"fix",s:"They had a hot argument about money.",a:"They had a heated argument about money.",why:"стала колокація — heated argument"},
        {i:"u1-22",t:"fix",s:"The story revolves on a family secret.",a:"The story revolves around a family secret.",why:"revolve around"}
      ],
      evaluate: [
        {i:["u1-01"],q:"Can people really be addicted to TV series? Why?",m:"Yes, I think you can be addicted to series – if you keep watching episode after episode and can't stop, it's a habit. I try to limit myself to two a night."},
        {i:["u1-15"],q:"Are film adaptations usually better or worse than the books?",m:"In my view, most adaptations of novels are worse, because the film has to cut half the plot. Still, a few are better than the original."},
        {i:["u1-25"],q:"Is traffic in your city just the tip of the iceberg?",m:"Yes, traffic is just the tip of the iceberg – the real problem is poor public transport, so everyone drives."},
        {i:["u1-36"],q:"Should art be open to interpretation or have a clear message?",m:"I think art should be open to interpretation, because then every viewer finds something personal in it. But if it's too ambiguous, people just get lost."},
        {i:["u1-03","u1-05"],q:"Can a low-budget film be a commercial success?",m:"Absolutely – some low-budget horror films become a huge commercial success because the idea is strong, not the effects."},
        {i:["u1-11"],q:"Is it OK for comedies to be over-the-top?",m:"For comedies, being a bit over-the-top is fine – that's part of the fun. In a drama, though, it would ruin everything."}
      ],
      create: [
        {i:["u1-09","u1-24","u1-12"],task:"Розкажи про фільм чи серіал, який тебе зачепив: 4–5 речень з усіма трьома фразами.",m:"Last month I watched a gripping Korean thriller. Halfway through there's a plot twist I really didn't see coming. By the end, I nearly burst into tears."},
        {i:["u1-32","u1-38","u1-35","u1-37"],task:"Опиши картину чи фото як екскурсовод: 4–5 речень.",m:"In the foreground there's a woman in bold red. I get the impression that she is waiting for someone. The underlying message, I think, is loneliness in a big city."},
        {i:["u1-33","u1-34","u1-20"],task:"Діалог на 6 реплік: двоє друзів посварилися через вибір фільму й миряться.",m:"A: Sorry about yesterday – I said that in the heat of the moment. B: Me too, it turned into a heated argument over nothing. A: Let's find some common ground – a comedy?"}
      ]
    }
  },
  {
    u: 2, title: "Sightseeing",
    parts: { A: "pp. 16–17", B: "pp. 18–19", C: "pp. 20–21", D: "pp. 22–23" },
    items: [
      {id:"u2-01",p:"A",k:"pv",en:"date back to",ua:"сягати (часу), датуватися",def:"have existed since a time in the past"},
      {id:"u2-02",p:"A",k:"pv",en:"do up (a building)",ua:"відремонтувати, оновити",def:"repair and decorate an old building"},
      {id:"u2-03",p:"A",k:"pv",en:"knock down",ua:"знести (будівлю)",def:"destroy a building"},
      {id:"u2-04",p:"A",k:"c",en:"a historic landmark",ua:"історична пам'ятка",def:"a famous place that was important in the past"},
      {id:"u2-05",p:"A",k:"ph",en:"keep an eye on",ua:"наглянути за",def:"watch or look after something"},
      {id:"u2-06",p:"A",k:"c",en:"a residential area",ua:"житловий район",def:"an area mainly with houses and flats"},
      {id:"u2-07",p:"A",k:"c",en:"a rough neighbourhood",ua:"неблагополучний район",def:"an area with a lot of crime"},
      {id:"u2-08",p:"A",k:"c",en:"a stunning view",ua:"приголомшливий краєвид",def:"a very beautiful view"},
      {id:"u2-09",p:"A",k:"c",en:"the venue for",ua:"місце проведення (події)",def:"the place where an event happens"},
      {id:"u2-10",p:"A",k:"w",en:"hideous",ua:"потворний, жахливий",def:"extremely ugly"},
      {id:"u2-11",p:"A",k:"c",en:"a high-rise building",ua:"висотка, багатоповерхівка",def:"a tall modern building with many floors"},
      {id:"u2-12",p:"A",k:"w",en:"trendy",ua:"модний",def:"fashionable and modern"},
      {id:"u2-13",p:"A",k:"c",en:"be based in",ua:"базуватися в",def:"have your main office or home in a place"},
      {id:"u2-14",p:"B",k:"c",en:"a live band",ua:"живий гурт",def:"musicians playing in person"},
      {id:"u2-15",p:"B",k:"pv",en:"blast out",ua:"гриміти на повну",def:"be played very loudly"},
      {id:"u2-16",p:"B",k:"c",en:"culminate in",ua:"завершитися (кульмінацією)",def:"end with an important event"},
      {id:"u2-17",p:"B",k:"c",en:"in fancy dress",ua:"у карнавальному костюмі",def:"wearing a costume for a party"},
      {id:"u2-18",p:"B",k:"c",en:"a fireworks display",ua:"феєрверк-шоу",def:"a public show of fireworks"},
      {id:"u2-19",p:"B",k:"pv",en:"set off fireworks",ua:"запускати феєрверки",def:"make fireworks explode"},
      {id:"u2-20",p:"B",k:"pv",en:"set up a sound system",ua:"встановити звукову систему",def:"prepare equipment so it works"},
      {id:"u2-21",p:"B",k:"pv",en:"kick off",ua:"розпочати(ся)",def:"start"},
      {id:"u2-22",p:"B",k:"pv",en:"take off",ua:"злетіти, стати популярним",def:"suddenly become successful"},
      {id:"u2-23",p:"B",k:"c",en:"grab the headlines",ua:"потрапити в заголовки",def:"get a lot of attention in the news"},
      {id:"u2-24",p:"B",k:"c",en:"around the globe",ua:"по всьому світу",def:"all over the world"},
      {id:"u2-25",p:"B",k:"c",en:"protest against",ua:"протестувати проти",def:"show publicly that you disagree"},
      {id:"u2-26",p:"C",k:"c",en:"be bound to",ua:"неодмінно (статися)",def:"be certain to happen"},
      {id:"u2-27",p:"C",k:"pv",en:"give in",ua:"поступитися, здатися",def:"finally agree after refusing"},
      {id:"u2-28",p:"C",k:"c",en:"insist on",ua:"наполягати на",def:"demand that something happens"},
      {id:"u2-29",p:"C",k:"c",en:"on display",ua:"виставлений, на виставці",def:"placed where people can see it"},
      {id:"u2-30",p:"C",k:"c",en:"face opposition from",ua:"наштовхнутися на опір",def:"meet people who disagree and try to stop it"},
      {id:"u2-31",p:"C",k:"c",en:"money is tight",ua:"грошей обмаль",def:"there isn't much money"},
      {id:"u2-32",p:"C",k:"c",en:"get your own way",ua:"добитися свого",def:"get what you want"},
      {id:"u2-33",p:"C",k:"c",en:"scream with laughter",ua:"верещати від сміху",def:"laugh very loudly"},
      {id:"u2-34",p:"D",k:"c",en:"be better off (doing)",ua:"краще (зробити), бути в кращому становищі",def:"be in a better situation"},
      {id:"u2-35",p:"D",k:"ph",en:"out of the way",ua:"на відшибі",def:"far from main routes, hard to reach"},
      {id:"u2-36",p:"D",k:"ph",en:"steer clear of",ua:"триматися подалі від",def:"avoid something deliberately"},
      {id:"u2-37",p:"D",k:"c",en:"a tourist trap",ua:"туристична пастка",def:"a crowded, overpriced place for tourists"},
      {id:"u2-38",p:"D",k:"c",en:"an up-and-coming neighbourhood",ua:"район, що набирає популярності",def:"an area that is about to become popular"},
      {id:"u2-39",p:"D",k:"c",en:"in the suburbs",ua:"у передмісті",def:"in the area outside the city centre"},
      {id:"u2-40",p:"D",k:"c",en:"a lively area",ua:"жвавий район",def:"a busy area with lots happening"},
      {id:"u2-41",p:"D",k:"c",en:"a rural area",ua:"сільська місцевість",def:"an area far from towns"}
    ],
    q: {
      understand: [
        {i:"u2-37",q:"A friend says a restaurant is a tourist trap. Expect it to be…",o:["crowded and overpriced","cheap and local","closed in summer","hard to find"],a:0,why:"tourist trap — людно, дорого, розраховано на туристів."},
        {i:"u2-38",q:"An up-and-coming neighbourhood is one that…",o:["is starting to become popular","is very old and historic","is already very expensive","is full of crime"],a:0,why:"Район ще не розкрився, але от-от стане популярним."},
        {i:"u2-22",q:"'Her career took off after the film.' Her career…",o:["suddenly became successful","ended","started going badly","moved abroad"],a:0,why:"take off — різко піти вгору."},
        {i:"u2-26",q:"'They're bound to be late.' The speaker is…",o:["almost sure they'll be late","hoping they'll be late","sure they'll be on time","angry they're late"],a:0,why:"be bound to — майже напевно."},
        {i:"u2-02",q:"They decided to do up the old house. They…",o:["repaired and decorated it","destroyed it","sold it","locked it"],a:0,why:"do up — відремонтувати; знести — knock down."},
        {i:"u2-35",q:"A café that is a bit out of the way is…",o:["not easy to get to","closed","very expensive","blocking the road"],a:0,why:"out of the way — далеко від основних маршрутів."}
      ],
      apply: [
        {i:"u2-01",s:"The castle ___ the 12th century.",a:"dates back to"},
        {i:"u2-05",s:"Could you keep an ___ my bag while I get a coffee?",a:"eye on"},
        {i:"u2-03",s:"They want to ___ the old cinema and build a car park.",a:"knock down"},
        {i:"u2-16",s:"The festival ___ a huge parade on the last night.",a:"culminates in"},
        {i:"u2-17",s:"Everyone came to the party in ___ dress.",a:"fancy"},
        {i:"u2-19",s:"People were ___ fireworks in the street all night.",a:"setting off"},
        {i:"u2-21",s:"What time does the match ___?",a:"kick off"},
        {i:"u2-23",s:"The new law has been ___ the headlines all week.",a:"grabbing"},
        {i:"u2-28",s:"My dad always ___ paying for dinner.",a:"insists on"},
        {i:"u2-31",s:"I can't go on holiday this year – money's really ___.",a:"tight"},
        {i:"u2-36",s:"It's a rough area – I'd ___ clear of it at night.",a:"steer"},
        {i:"u2-30",s:"The plan has faced strong ___ from local residents.",a:"opposition"}
      ],
      analyse: [
        {i:"u2-08",t:"replace",s:"From the hotel window there's an *incredibly beautiful* view.",a:"stunning"},
        {i:"u2-06",t:"replace",s:"We live in a quiet *area with mostly houses and flats*.",a:"residential area"},
        {i:"u2-27",t:"replace",s:"The kids kept asking, and in the end we *agreed*.",a:"gave in"},
        {i:"u2-34",t:"replace",s:"You'd *be in a better position* taking the train.",a:"be better off"},
        {i:"u2-20",t:"replace",s:"We need to *get the speakers and music ready* before the guests arrive.",a:"set up the sound system"},
        {i:"u2-01",t:"fix",s:"The tradition dates back from the 17th century.",a:"The tradition dates back to the 17th century.",why:"date back to"},
        {i:"u2-28",t:"fix",s:"She insisted to pay for everything.",a:"She insisted on paying for everything.",why:"insist on + -ing"},
        {i:"u2-29",t:"fix",s:"Her paintings are in display at the gallery.",a:"Her paintings are on display at the gallery.",why:"on display"},
        {i:"u2-39",t:"fix",s:"They live on the suburbs.",a:"They live in the suburbs.",why:"in the suburbs"},
        {i:"u2-25",t:"fix",s:"Students protested to the new rules.",a:"Students protested against the new rules.",why:"protest against"}
      ],
      evaluate: [
        {i:["u2-37"],q:"Is it worth visiting famous places if they're tourist traps?",m:"Sometimes, yes – even if it's a tourist trap, you should see the main landmark once. I'd just eat somewhere else."},
        {i:["u2-03","u2-02"],q:"Should old buildings be knocked down or done up?",m:"I think historic buildings should be done up, not knocked down – once they're gone, the city loses its character."},
        {i:["u2-38"],q:"Is there an up-and-coming neighbourhood in your city? Would you move there?",m:"Yes, the old factory district is an up-and-coming neighbourhood – lots of cafés and studios. I'd move there before prices go up."},
        {i:["u2-36"],q:"What would you tell tourists to steer clear of in your city?",m:"I'd tell them to steer clear of the restaurants on the main square – they're overpriced and the food is average."},
        {i:["u2-34","u2-39"],q:"Are families better off in the suburbs or in the centre?",m:"I think families with kids are better off in the suburbs – more space and parks. But teenagers would probably disagree."},
        {i:["u2-18"],q:"Are fireworks displays worth the noise and the cost?",m:"Honestly, I'm not sure a fireworks display is worth it – it's over in ten minutes, and pets suffer for hours."}
      ],
      create: [
        {i:["u2-01","u2-04","u2-08","u2-35"],task:"Пост-рекомендація: одне місце у твоєму місті, яке варто побачити (5 речень).",m:"If you visit my city, find the old monastery. It dates back to the 11th century and it's a real historic landmark. It's a bit out of the way, but the stunning view from the hill is worth it."},
        {i:["u2-21","u2-14","u2-16","u2-17"],task:"Опиши ідеальний фестиваль: як починається, що відбувається, чим завершується.",m:"The festival kicks off on Friday with a live band in the square. Everyone comes in fancy dress. It all culminates in a night parade on Sunday."},
        {i:["u2-27","u2-28","u2-32"],task:"Діалог на 6 реплік: дитина хоче сувенір у туристичній пастці, батьки — ні.",m:"Kid: Please! I insist on that magnet! Mum: No, it's ten euros. Kid: Please… Dad: Fine, we give in. Mum: You always get your own way!"}
      ]
    }
  },
  {
    u: 3, title: "Things you need",
    parts: { A: "pp. 28–29", B: "pp. 30–31", C: "pp. 32–33" },
    items: [
      {id:"u3-01",p:"A",k:"pv",en:"clear out",ua:"розчистити, розібрати (від мотлоху)",def:"remove things you no longer need"},
      {id:"u3-02",p:"A",k:"c",en:"a needle and thread",ua:"голка з ниткою",def:"what you use to sew"},
      {id:"u3-03",p:"A",k:"c",en:"a dustpan and brush",ua:"совок і щітка",def:"tools for sweeping up dirt"},
      {id:"u3-04",p:"A",k:"c",en:"spring a leak",ua:"дати течу",def:"suddenly start leaking"},
      {id:"u3-05",p:"A",k:"c",en:"mend clothes",ua:"латати, лагодити одяг",def:"repair something that is damaged"},
      {id:"u3-06",p:"A",k:"c",en:"put a plaster on",ua:"наклеїти пластир",def:"cover a cut with a sticky strip"},
      {id:"u3-07",p:"A",k:"c",en:"get rid of a stain",ua:"вивести пляму",def:"remove a mark that is hard to clean"},
      {id:"u3-08",p:"A",k:"c",en:"a steam iron",ua:"праска з парою",def:"a device that smooths clothes using steam"},
      {id:"u3-09",p:"A",k:"c",en:"a pair of scissors",ua:"ножиці",def:"a tool with two blades for cutting"},
      {id:"u3-10",p:"A",k:"c",en:"a tin opener",ua:"відкривачка для консерв",def:"a tool for opening tins of food"},
      {id:"u3-11",p:"A",k:"c",en:"a clothes peg",ua:"прищіпка",def:"a small clip for hanging washing"},
      {id:"u3-12",p:"A",k:"c",en:"a roll of Sellotape",ua:"рулон скотчу",def:"sticky transparent tape"},
      {id:"u3-13",p:"A",k:"w",en:"stepladder",ua:"стрем'янка",def:"a small folding ladder"},
      {id:"u3-14",p:"A",k:"w",en:"charger",ua:"зарядка",def:"a device for recharging a battery"},
      {id:"u3-15",p:"A",k:"w",en:"smash",ua:"розбити(ся) вщент",def:"break into many small pieces"},
      {id:"u3-16",p:"B",k:"c",en:"sell something at auction",ua:"продати на аукціоні",def:"sell to the person who offers the most"},
      {id:"u3-17",p:"B",k:"c",en:"bid for",ua:"робити ставку на",def:"offer money for something at an auction"},
      {id:"u3-18",p:"B",k:"c",en:"be ashamed of",ua:"соромитися (чогось)",def:"feel guilty or embarrassed about something"},
      {id:"u3-19",p:"B",k:"c",en:"distinguish between",ua:"розрізняти",def:"see the difference between things"},
      {id:"u3-20",p:"B",k:"c",en:"donate to charity",ua:"пожертвувати на благодійність",def:"give something to help others"},
      {id:"u3-21",p:"B",k:"c",en:"a fine line between",ua:"тонка межа між",def:"two things are very close and easy to confuse"},
      {id:"u3-22",p:"B",k:"ph",en:"get out of hand",ua:"вийти з-під контролю",def:"become impossible to control"},
      {id:"u3-23",p:"B",k:"c",en:"an obsession with",ua:"одержимість (чимось)",def:"thinking about something all the time"},
      {id:"u3-24",p:"B",k:"c",en:"a passion for",ua:"пристрасть до",def:"a very strong interest in something"},
      {id:"u3-25",p:"B",k:"c",en:"take pride in",ua:"пишатися (своєю справою)",def:"feel satisfied because you do something well"},
      {id:"u3-26",p:"B",k:"pv",en:"show off",ua:"хизуватися",def:"show something proudly so others admire it"},
      {id:"u3-27",p:"B",k:"c",en:"swap something for",ua:"обміняти щось на",def:"give one thing and get another"},
      {id:"u3-28",p:"B",k:"c",en:"trigger memories",ua:"пробуджувати спогади",def:"cause memories to come back"},
      {id:"u3-29",p:"B",k:"c",en:"be keen on",ua:"захоплюватися, дуже хотіти",def:"like something very much"},
      {id:"u3-30",p:"B",k:"c",en:"subscribe to",ua:"підписатися на",def:"agree to receive a service regularly"},
      {id:"u3-31",p:"C",k:"pv",en:"come off",ua:"відірватися, відпасти",def:"become separated from the thing it was on"},
      {id:"u3-32",p:"C",k:"pv",en:"fall apart",ua:"розвалюватися",def:"break into pieces because it's old or badly made"},
      {id:"u3-33",p:"C",k:"c",en:"claim compensation",ua:"вимагати компенсацію",def:"ask for money because you were harmed"},
      {id:"u3-34",p:"C",k:"c",en:"a replacement for",ua:"заміна (чогось)",def:"something that takes the place of another thing"},
      {id:"u3-35",p:"C",k:"c",en:"claim a refund",ua:"вимагати повернення коштів",def:"ask for your money back"},
      {id:"u3-36",p:"C",k:"c",en:"resolve an issue",ua:"розв'язати питання",def:"find a solution to a problem"},
      {id:"u3-37",p:"C",k:"c",en:"faulty brakes",ua:"несправні гальма",def:"brakes that don't work properly"},
      {id:"u3-38",p:"C",k:"c",en:"a cracked screen",ua:"тріснутий екран",def:"a screen with thin broken lines"},
      {id:"u3-39",p:"C",k:"c",en:"ripped jeans",ua:"рвані джинси",def:"jeans with long tears in them"},
      {id:"u3-40",p:"C",k:"c",en:"a valid reason",ua:"поважна причина",def:"a reason that is reasonable and acceptable"},
      {id:"u3-41",p:"C",k:"c",en:"implications for",ua:"наслідки для",def:"likely results or effects of something"},
      {id:"u3-42",p:"C",k:"c",en:"retain customers",ua:"утримувати клієнтів",def:"keep customers from leaving"},
      {id:"u3-43",p:"C",k:"ph",en:"in short",ua:"коротше кажучи",def:"used to summarise what you've said"}
    ],
    q: {
      understand: [
        {i:"u3-21",q:"'There's a fine line between collecting and hoarding.' This means…",o:["the two are close and easy to confuse","they are completely different","collecting is illegal","hoarding is a hobby"],a:0,why:"a fine line between — тонка межа, легко переступити."},
        {i:"u3-22",q:"If a situation gets out of hand, it…",o:["can't be controlled anymore","is finished","becomes easy","is handled by someone else"],a:0,why:"get out of hand — вийти з-під контролю."},
        {i:"u3-31",q:"'The strap has come off my watch.' The strap…",o:["is no longer attached to the watch","has broken into many pieces","was stolen","is too tight"],a:0,why:"come off — відпасти; розвалитися на шматки — fall apart."},
        {i:"u3-40",q:"'That's a valid reason.' The speaker thinks the reason…",o:["is reasonable and acceptable","is a lie","is too long","is a legal document"],a:0,why:"valid — обґрунтований, прийнятний."},
        {i:"u3-26",q:"A person who likes to show off…",o:["wants others to admire what they have","is very shy","is good at performing","hates attention"],a:0,why:"show off — хизуватися."},
        {i:"u3-35",q:"You return a faulty kettle and the shop gives your money back. You got…",o:["a refund","a replacement","compensation for an injury","a bid"],a:0,why:"refund — повернення грошей; replacement — нова річ замість старої."}
      ],
      apply: [
        {i:"u3-01",s:"This weekend I'm going to ___ the garage – it's full of junk.",a:"clear out"},
        {i:"u3-04",s:"Our dishwasher has ___ a leak, and the floor is wet.",a:"sprung"},
        {i:"u3-06",s:"It's only a small cut – just put a ___ on it.",a:"plaster"},
        {i:"u3-16",s:"The painting was sold at ___ for £2 million.",a:"auction"},
        {i:"u3-17",s:"Three collectors ___ for the same vintage guitar.",a:"bid"},
        {i:"u3-25",s:"She takes real ___ in her work.",a:"pride"},
        {i:"u3-19",s:"Small kids can't always ___ between fantasy and reality.",a:"distinguish"},
        {i:"u3-23",s:"He has an unhealthy ___ with his phone.",a:"obsession"},
        {i:"u3-27",s:"The kids ___ stickers during the break.",a:"swapped"},
        {i:"u3-32",s:"My old trainers are ___ apart – I need new ones.",a:"falling"},
        {i:"u3-36",s:"The issue was ___ within three hours.",a:"resolved"},
        {i:"u3-35",s:"Passengers can claim a ___ if the train is over two hours late.",a:"refund"}
      ],
      analyse: [
        {i:"u3-29",t:"replace",s:"My brother is *really into* studying chemistry.",a:"keen on"},
        {i:"u3-28",t:"replace",s:"That smell always *brings back* memories of my grandma's kitchen.",a:"triggers"},
        {i:"u3-43",t:"replace",s:"The battery died, the screen cracked… *to sum up*, it was a bad buy.",a:"in short"},
        {i:"u3-42",t:"replace",s:"It's cheaper to *keep* existing customers than to find new ones.",a:"retain"},
        {i:"u3-37",t:"replace",s:"The accident was caused by brakes that *didn't work properly*.",a:"faulty brakes"},
        {i:"u3-18",t:"fix",s:"He was ashamed for his behaviour.",a:"He was ashamed of his behaviour.",why:"ashamed of"},
        {i:"u3-24",t:"fix",s:"She has a big passion to cooking.",a:"She has a real passion for cooking.",why:"passion for"},
        {i:"u3-30",t:"fix",s:"I subscribed on their newsletter.",a:"I subscribed to their newsletter.",why:"subscribe to"},
        {i:"u3-34",t:"fix",s:"They gave me a replacement of my broken phone.",a:"They gave me a replacement for my broken phone.",why:"a replacement for"},
        {i:"u3-20",t:"fix",s:"We donated our old toys for charity.",a:"We donated our old toys to charity.",why:"donate to"}
      ],
      evaluate: [
        {i:["u3-21"],q:"Where is the fine line between collecting and hoarding?",m:"I'd say there's a fine line between them: collecting is when you choose and organise things, hoarding is when you can't throw anything away."},
        {i:["u3-26"],q:"Is it OK to show off on social media?",m:"A little is fine – everyone shows off a new job or a trip. But if every post is about money, it becomes annoying."},
        {i:["u3-33"],q:"Should passengers always get compensation for delays?",m:"Yes, I think passengers should be able to claim compensation for long delays – it makes companies take time seriously."},
        {i:["u3-20","u3-01"],q:"When you clear out your stuff, do you throw it away, sell it or donate it?",m:"When I clear out my wardrobe, I usually donate clothes to charity – selling takes too much time."},
        {i:["u3-23","u3-24"],q:"What's the difference between a passion and an obsession?",m:"A passion for something makes your life richer; an obsession with something starts to control your life."},
        {i:["u3-40"],q:"What's a valid reason to return something to a shop?",m:"A valid reason is when the item is faulty or very different from the description – not just because you changed your mind."}
      ],
      create: [
        {i:["u3-37","u3-35","u3-34","u3-36"],task:"Лист-скарга в магазин про несправну річ (5–6 речень).",m:"I bought a kettle from you last week, but it's faulty – it switches off after a minute. I'd like either a replacement for it or a full refund. I hope we can resolve this issue quickly."},
        {i:["u3-16","u3-17","u3-26","u3-25"],task:"Історія колекціонера: що він купив на аукціоні й чому (5 речень).",m:"My uncle bid for an old radio at an auction last year. He won it and now shows it off to every guest. He takes real pride in fixing it himself."},
        {i:["u3-01","u3-22","u3-21"],task:"Діалог на 6 реплік: друг не може розлучитися зі старими речами, ти допомагаєш.",m:"A: Your flat is full! It's getting out of hand. B: But I might need it all. A: There's a fine line between saving and hoarding. Let's clear out one shelf today."}
      ]
    }
  }
  ]
};