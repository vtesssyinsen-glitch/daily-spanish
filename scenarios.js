// 西班牙语日常情境数据库
const SCENARIOS = [
  {
    id: "cafe",
    day: 0, // 星期天
    title: "Pedir un café",
    titleCn: "在咖啡馆点单",
    description: "Aprende a pedir café, bebidas y desayuno en una cafetería española tradicional.",
    descriptionCn: "学习在传统的西班牙咖啡馆中点咖啡、饮料和早餐。",
    userRole: "Cliente (顾客)",
    aiRole: "Camarero/a (服务员)",
    bgImage: "cafe_bg",
    vocabulary: [
      { spanish: "El café con leche", translation: "牛奶咖啡 (拿铁)", pronunciation: "el ka-fe kon le-che" },
      { spanish: "Un café solo", translation: "浓缩咖啡 (黑咖啡)", pronunciation: "un ka-fe so-lo" },
      { spanish: "Un cruasán", translation: "牛角面包", pronunciation: "un kru-a-san" },
      { spanish: "Para llevar", translation: "外带", pronunciation: "pa-ra ye-bar" },
      { spanish: "Para tomar aquí", translation: "在这里用", pronunciation: "pa-ra to-mar a-ki" },
      { spanish: "La cuenta, por favor", translation: "请结账", pronunciation: "la kwen-ta por fa-bor" }
    ],
    dialogue: [
      {
        step: 0,
        ai: "¡Hola! Buenos días. ¿Qué le pongo?",
        aiCn: "你好！早上好。我给您拿点什么？",
        options: [
          {
            text: "Buenos días. Un café con leche y un cruasán, por favor.",
            translation: "早上好。请给我一杯牛奶咖啡和一个牛角包。"
          },
          {
            text: "Hola. Un café solo, doble y bien caliente, por favor.",
            translation: "你好。请给我一杯双份、非常烫的黑咖啡。"
          }
        ]
      },
      {
        step: 1,
        ai: "¿De acuerdo. ¿Para tomar aquí o para llevar?",
        aiCn: "好的。在这用还是带走？",
        options: [
          {
            text: "Para tomar aquí, por favor.",
            translation: "在这用，谢谢。"
          },
          {
            text: "Para llevar, por favor. Tengo un poco de prisa.",
            translation: "外带，谢谢。我有点赶时间。"
          }
        ]
      },
      {
        step: 2,
        ai: "Muy bien. ¿Desea alguna cosa más?",
        aiCn: "好的。您还需要别的吗？",
        options: [
          {
            text: "No, nada más, gracias. ¿Cuánto cuesta en total?",
            translation: "不用了，谢谢。一共多少钱？"
          },
          {
            text: "Sí, una botella de agua sin gas, por favor.",
            translation: "是的，请再给我一瓶不加气的矿泉水。"
          }
        ]
      },
      {
        step: 3,
        ai: "Son cuatro euros con cincuenta céntimos. ¿Va a pagar con tarjeta o en efectivo?",
        aiCn: "一共是4.50欧元。您用刷卡还是现金支付？",
        options: [
          {
            text: "Voy a pagar con tarjeta. ¿Puedo usar el móvil?",
            translation: "我刷卡。可以用手机支付吗？"
          },
          {
            text: "En efectivo. Aquí tiene un billete de diez euros.",
            translation: "现金。这是一张10欧元的纸币。"
          }
        ]
      },
      {
        step: 4,
        ai: "Perfecto. Aquí tiene su ticket. ¡Que tenga un buen día!",
        aiCn: "太好了。这是您的收据。祝您今天愉快！",
        options: [
          {
            text: "Muchas gracias. Igualmente, ¡adiós!",
            translation: "非常感谢。您也一样，再见！"
          }
        ]
      }
    ]
  },
  {
    id: "hotel",
    day: 1, // 星期一
    title: "Registrarse en el hotel",
    titleCn: "在酒店办理入住",
    description: "Cómo hacer el check-in en un hotel, preguntar por los servicios y el desayuno.",
    descriptionCn: "如何在酒店办理入住，询问服务和早餐时间。",
    userRole: "Huésped (住客)",
    aiRole: "Recepcionista (前台接待)",
    bgImage: "hotel_bg",
    vocabulary: [
      { spanish: "Tener una reserva", translation: "有预订", pronunciation: "te-ner u-na re-ser-ba" },
      { spanish: "El pasaporte", translation: "护照", pronunciation: "el pa-sa-por-te" },
      { spanish: "La llave de la habitación", translation: "房间钥匙/房卡", pronunciation: "la ya-be de la a-bi-ta-thyon" },
      { spanish: "El desayuno incluido", translation: "含早餐", pronunciation: "el de-sa-yu-no in-klui-do" },
      { spanish: "El wifi gratuito", translation: "免费无线网", pronunciation: "el wi-fi gra-tui-to" }
    ],
    dialogue: [
      {
        step: 0,
        ai: "Buenas tardes. Bienvenido al Hotel Sol. ¿Tiene una reserva?",
        aiCn: "下午好。欢迎来到太阳酒店。您有预订吗？",
        options: [
          {
            text: "Hola, buenas tardes. Sí, tengo una reserva a nombre de Juan Li.",
            translation: "你好，下午好。是的，我有一份以 Juan Li 为名义的预订。"
          },
          {
            text: "Sí, he reservado una habitación doble para tres noches.",
            translation: "是的，我预订了一间双人房，住三晚。"
          }
        ]
      },
      {
        step: 1,
        ai: "Perfecto, aquí lo veo. ¿Me permite su pasaporte o documento de identidad, por favor?",
        aiCn: "好的，我看到了。请出示您的护照或身份证件好吗？",
        options: [
          {
            text: "Sí, claro. Aquí tiene mi pasaporte.",
            translation: "当然可以。这是我的护照。"
          }
        ]
      },
      {
        step: 2,
        ai: "Gracias. Su habitación es la trescientos dos, en la tercera planta. Aquí tiene su tarjeta llave. ¿Sabe a qué hora se sirve el desayuno?",
        aiCn: "谢谢。您的房间是302，在三楼。这是您的房卡。您知道早餐供应时间吗？",
        options: [
          {
            text: "No, no lo sé. ¿Me lo podría decir, por favor?",
            translation: "不知道。您能告诉我吗？"
          },
          {
            text: "¿El desayuno está incluido en mi reserva? ¿Dónde está el comedor?",
            translation: "我的预订里包含早餐吗？餐厅在哪里？"
          }
        ]
      },
      {
        step: 3,
        ai: "El desayuno es buffet y se sirve de siete a diez de la mañana en la planta baja. El wifi es gratuito, la contraseña está escrita aquí.",
        aiCn: "早餐是自助餐，早上7点到10点在一楼供应。无线网是免费的，密码写在这里。",
        options: [
          {
            text: "Excelente. ¿A qué hora es la salida del hotel el último día?",
            translation: "太棒了。最后一天退房时间是几点？"
          },
          {
            text: "Muchas gracias por la información. ¿Hay ascensor?",
            translation: "非常感谢您的信息。有电梯吗？"
          }
        ]
      },
      {
        step: 4,
        ai: "La salida es antes de las doce del mediodía. Sí, el ascensor está a la derecha del pasillo. ¿Necesita ayuda con las maletas?",
        aiCn: "退房时间是中午12点前。是的，电梯在走廊右侧。您需要帮拿行李吗？",
        options: [
          {
            text: "No es necesario, puedo yo solo. ¡Muchas gracias por su amabilidad!",
            translation: "不用了，我自己可以。非常感谢您的友善！"
          }
        ]
      }
    ]
  },
  {
    id: "directions",
    day: 2, // 星期二
    title: "Preguntar por el camino",
    titleCn: "在街头问路",
    description: "Aprende a preguntar direcciones para llegar a monumentos, estaciones o museos en la ciudad.",
    descriptionCn: "学习如何在城市中询问去景点、车站或博物馆的路。",
    userRole: "Turista (游客)",
    aiRole: "Transeúnte (路人)",
    bgImage: "directions_bg",
    vocabulary: [
      { spanish: "¿Dónde está...?", translation: "...在哪里？", pronunciation: "don-de es-ta" },
      { spanish: "Todo recto", translation: "一直走", pronunciation: "to-do rek-to" },
      { spanish: "Girar a la derecha/izquierda", translation: "右转/左转", pronunciation: "ji-rar a la de-re-cha / ith-kyer-da" },
      { spanish: "La parada de metro", translation: "地铁站", pronunciation: "la pa-ra-da de me-tro" },
      { spanish: "Perdón / Disculpe", translation: "打扰一下/抱歉", pronunciation: "per-don / dis-kul-pe" }
    ],
    dialogue: [
      {
        step: 0,
        ai: "¡Hola! ¿Le puedo ayudar en algo? Le veo un poco perdido con el mapa.",
        aiCn: "你好！我能帮您什么吗？看您拿着地图好像有点迷路了。",
        options: [
          {
            text: "Disculpe, ¿me podría decir cómo ir a la Plaza Mayor?",
            translation: "打扰一下，您能告诉我去马约尔广场（Plaza Mayor）怎么走吗？"
          },
          {
            text: "Hola. Busco la parada de metro más cercana. ¿Está muy lejos?",
            translation: "你好。我正在找最近的地铁站。会很远吗？"
          }
        ]
      },
      {
        step: 1,
        ai: "Ah, la Plaza Mayor. No está lejos. Debe seguir todo recto por esta calle hasta el semáforo.",
        aiCn: "啊，马约尔广场啊。不远。您需要沿着这条街一直走到红绿灯那里。",
        options: [
          {
            text: "¿Y en el semáforo qué hago? ¿Tengo que cruzar o girar?",
            translation: "那在红绿灯那里我该怎么做？需要过马路还是转弯？"
          }
        ]
      },
      {
        step: 2,
        ai: "En el semáforo gira a la derecha. Luego camina unos cien metros y verá un arco de piedra grande. Cruce el arco y ya estará dentro.",
        aiCn: "在红绿灯处右转。然后走大约100米，您会看到一个很大的石拱门。穿过拱门，您就到了广场里面了。",
        options: [
          {
            text: "Entendido: todo recto, girar a la derecha en el semáforo y cruzar el arco.",
            translation: "明白了：直走，在红绿灯右转，穿过拱门。"
          },
          {
            text: "¿Cuánto tiempo se tarda a pie más o menos?",
            translation: "走路过去大概需要多长时间？"
          }
        ]
      },
      {
        step: 3,
        ai: "Sí, exacto. A pie son solo unos cinco o diez minutos. Es un paseo muy agradable.",
        aiCn: "是的，没错。步行只需要大约5到10分钟。是一段很惬意的散步路径。",
        options: [
          {
            text: "¡Perfecto! Muchísimas gracias por su ayuda.",
            translation: "太棒了！非常感谢您的帮助。"
          }
        ]
      },
      {
        step: 4,
        ai: "De nada. Disfrute mucho de la ciudad. ¡Buen viaje!",
        aiCn: "不客气。祝您在城市里玩得开心。旅途愉快！",
        options: [
          {
            text: "¡Gracias, igualmente! Adiós.",
            translation: "谢谢，您也一样！再见。"
          }
        ]
      }
    ]
  },
  {
    id: "restaurant",
    day: 3, // 星期三
    title: "Comer en un restaurante",
    titleCn: "在餐厅用餐",
    description: "Pedir mesa, ordenar el menú del día, platos típicos y pedir la cuenta.",
    descriptionCn: "如何要位子、点今日套餐（Menu del día）、特色菜并结账。",
    userRole: "Comensal (食客)",
    aiRole: "Camarero/a (服务员)",
    bgImage: "restaurant_bg",
    vocabulary: [
      { spanish: "Una mesa para dos", translation: "一张两人桌", pronunciation: "u-na me-sa pa-ra dos" },
      { spanish: "El menú del día", translation: "每日特惠套餐", pronunciation: "el me-nu del di-a" },
      { spanish: "De primero / De segundo", translation: "第一道菜 / 第二道菜", pronunciation: "de pri-me-ro / de se-gun-do" },
      { spanish: "El postre", translation: "甜点", pronunciation: "el pos-tre" },
      { spanish: "La cuenta", translation: "账单", pronunciation: "la kwen-ta" }
    ],
    dialogue: [
      {
        step: 0,
        ai: "Buenas noches. ¿Tienen reserva o quieren una mesa para cenar?",
        aiCn: "晚上好。两位有预订吗，还是需要一张桌子用晚餐？",
        options: [
          {
            text: "Buenas noches. No tenemos reserva. ¿Tienen una mesa para dos, por favor?",
            translation: "晚上好。我们没有预订。请问有一张两人桌吗？"
          }
        ]
      },
      {
        step: 1,
        ai: "Sí, claro. Acompáñenme por aquí, por favor. Aquí tienen la carta. ¿Qué les gustaría para beber mientras deciden?",
        aiCn: "有的，没问题。请跟我来这边。这是菜单。两位决定点什么菜之前需要喝点什么吗？",
        options: [
          {
            text: "Para beber, una copa de vino tinto y una cerveza, por favor.",
            translation: "饮料我们要一杯红葡萄酒和一杯啤酒，谢谢。"
          },
          {
            text: "Agua con gas con una rodaja de limón, por favor.",
            translation: "请给我们带柠檬片的加气矿水。"
          }
        ]
      },
      {
        step: 2,
        ai: "Muy bien, enseguida vuelvo con las bebidas. ¿Han decidido ya el plato principal?",
        aiCn: "好的，马上为您送上饮料。两位选好主菜了吗？",
        options: [
          {
            text: "Sí, queremos el menú del día. De primero la paella y de segundo el pescado frito.",
            translation: "是的，我们要今日特惠套餐。第一道菜要海鲜饭，第二道菜要炸鱼。"
          },
          {
            text: "Yo quiero probar las tapas variadas y las patatas bravas.",
            translation: "我想尝尝什锦塔帕斯（Tapas）和辣烤土豆（Patatas Bravas）。"
          }
        ]
      },
      {
        step: 3,
        ai: "Excelente elección. La paella de hoy está riquísima. ¿Desean postre o café después de la comida?",
        aiCn: "非常棒的选择。今天的海鲜饭味道极好。餐后需要甜点或咖啡吗？",
        options: [
          {
            text: "De postre queremos flan casero, y también un café cortado.",
            translation: "甜点我们要一份手工焦糖布丁，还要一杯葛塔多咖啡（加少量奶的浓缩）。"
          }
        ]
      },
      {
        step: 4,
        ai: "Perfecto. Les traigo todo ahora mismo. ¡Que aproveche!",
        aiCn: "好的。我立刻为您送来。祝您用餐愉快！",
        options: [
          {
            text: "Muchas gracias por todo. Estaba delicioso.",
            translation: "非常感谢。菜肴味道太美了。"
          }
        ]
      }
    ]
  },
  {
    id: "train",
    day: 4, // 星期四
    title: "Comprar billetes de tren",
    titleCn: "在火车站买票",
    description: "Pedir billetes de ida y vuelta, consultar horarios y andenes en la estación.",
    descriptionCn: "如何购买往返车票，咨询列车时刻和站台。",
    userRole: "Viajero/a (旅客)",
    aiRole: "Taquillero/a (售票员)",
    bgImage: "train_bg",
    vocabulary: [
      { spanish: "Un billete de ida y vuelta", translation: "一张往返票", pronunciation: "un bi-ye-te de i-da i bwel-ta" },
      { spanish: "La clase turista", translation: "二等座 / 经济舱", pronunciation: "la kla-se tu-ris-ta" },
      { spanish: "El próximo tren", translation: "下一班火车", pronunciation: "el prok-si-mo tren" },
      { spanish: "¿De qué andén sale...?", translation: "...从哪个站台出发？", pronunciation: "de ke an-den sa-le" },
      { spanish: "El descuento", translation: "折扣", pronunciation: "el des-kwen-to" }
    ],
    dialogue: [
      {
        step: 0,
        ai: "Buenos días. Siguiente en la cola. ¿Adónde desea viajar?",
        aiCn: "早上好。下一位。请问您想去哪里？",
        options: [
          {
            text: "Buenos días. Quisiera un billete de ida y vuelta para Toledo, por favor.",
            translation: "早上好。我想买一张去托莱多（Toledo）的往返车票，谢谢。"
          },
          {
            text: "Hola. ¿A qué hora sale el próximo tren para Barcelona?",
            translation: "你好。下一班去巴塞罗那的火车几点出发？"
          }
        ]
      },
      {
        step: 1,
        ai: "Para Toledo tenemos trenes cada hora. ¿Para qué hora prefiere la ida y la vuelta?",
        aiCn: "去托莱多我们每小时都有一班车。您希望去程和回程定在几点？",
        options: [
          {
            text: "Quiero salir en el tren de las diez de la mañana y volver sobre las seis de la tarde.",
            translation: "我想坐早上10点的火车出发，下午6点左右返回。"
          }
        ]
      },
      {
        step: 2,
        ai: "Muy bien, hay plazas en clase turista. ¿Tiene algún carnet de estudiante o de jubilado para descuento?",
        aiCn: "好的，经济舱还有位置。您有学生证或退休证等折扣卡吗？",
        options: [
          {
            text: "No, no tengo ningún descuento. ¿Cuánto cuesta el billete normal?",
            translation: "没有，我没有任何折扣。普通票多少钱？"
          },
          {
            text: "Sí, tengo la tarjeta de estudiante internacional. Aquí la tiene.",
            translation: "有的，我有国际学生证。给你。"
          }
        ]
      },
      {
        step: 3,
        ai: "El precio final es de veintidós euros. Su tren sale del andén número cuatro. Recuerde estar diez minutos antes.",
        aiCn: "最终价格是22欧元。您的火车从4号站台出发。请记得提前10分钟到场。",
        options: [
          {
            text: "Entendido. ¿Tengo que pasar por algún control de seguridad?",
            translation: "明白了。我需要通过安全检查吗？"
          }
        ]
      },
      {
        step: 4,
        ai: "Sí, hay un control de equipaje rápido antes de bajar al andén. ¡Buen viaje!",
        aiCn: "是的，下站台前有一个快速的行李检查。祝您旅途愉快！",
        options: [
          {
            text: "Muchas gracias por su ayuda. ¡Adiós!",
            translation: "非常感谢您的帮助。再见！"
          }
        ]
      }
    ]
  },
  {
    id: "shopping",
    day: 5, // 星期五
    title: "Comprar ropa",
    titleCn: "在服装店购物",
    description: "Pedir una talla diferente, buscar los probadores y preguntar si hay rebajas.",
    descriptionCn: "如何索要不同尺码、寻找试衣间并询问是否有折扣。",
    userRole: "Cliente (顾客)",
    aiRole: "Dependiente/a (店员)",
    bgImage: "shopping_bg",
    vocabulary: [
      { spanish: "La talla (M/L/XL)", translation: "尺码 (中/大/特大码)", pronunciation: "la ta-ya" },
      { spanish: "Los probadores", translation: "试衣间", pronunciation: "los pro-ba-do-res" },
      { spanish: "Me queda bien / mal", translation: "这件我穿合适 / 不合适", pronunciation: "me ke-da byen / mal" },
      { spanish: "¿Tiene otra talla?", translation: "有其他尺码吗？", pronunciation: "tye-ne o-tra ta-ya" },
      { spanish: "Las rebajas / el descuento", translation: "打折/折扣", pronunciation: "las re-ba-jas / el des-kwen-to" }
    ],
    dialogue: [
      {
        step: 0,
        ai: "¡Hola! Buenas tardes. ¿Le puedo ayudar a encontrar alguna prenda o talla?",
        aiCn: "你好！下午好。我能帮您找衣服或者尺码吗？",
        options: [
          {
            text: "Hola, buenas tardes. Sí, me gusta este abrigo, pero ¿tiene una talla más grande?",
            translation: "你好，下午好。是的，我喜欢这件外套，但您有更大一点的尺码吗？"
          },
          {
            text: "Hola. Estoy buscando unos vaqueros de color azul oscuro.",
            translation: "你好。我正在找一条深蓝色的牛仔裤。"
          }
        ]
      },
      {
        step: 1,
        ai: "Déjeme mirar en el almacén... Sí, aquí tiene una talla L. ¿Quiere probárselo?",
        aiCn: "让我去仓库看一下... 有的，给您这是一件L码。您要试穿一下吗？",
        options: [
          {
            text: "Sí, me gustaría. ¿Dónde están los probadores, por favor?",
            translation: "是的，我想试一下。请问试衣间在哪里？"
          }
        ]
      },
      {
        step: 2,
        ai: "Los probadores están al fondo a la izquierda, al lado de los espejos grandes. Si necesita otra talla, avíseme.",
        aiCn: "试衣间在最里面左手边，就在大镜子旁边。如果您需要其他尺寸，请叫我。",
        options: [
          {
            text: "Gracias. Me los voy a probar ahora mismo.",
            translation: "谢谢。我马上试穿。"
          }
        ]
      },
      {
        step: 3,
        ai: "¿Qué tal le queda? ¿Le gusta cómo le sienta el abrigo?",
        aiCn: "穿起来怎么样？您喜欢这件外套的上身效果吗？",
        options: [
          {
            text: "Me queda muy bien. Me lo llevo. ¿Tiene algún descuento esta prenda?",
            translation: "非常合适。这件我要了。这件衣服有打折吗？"
          },
          {
            text: "Creo que me queda un poco grande. ¿Tiene una talla menos?",
            translation: "我觉得穿起来有点大。有小一号的吗？"
          }
        ]
      },
      {
        step: 4,
        ai: "¡Estupendo! Sí, este abrigo tiene un veinte por ciento de descuento esta semana. Puede pagar en la caja del frente.",
        aiCn: "太好了！是的，这件大衣本周有百分之二十的折扣。您可以去前方的收银台结账。",
        options: [
          {
            text: "¡Qué bien! Muchas gracias por su ayuda. Voy a la caja.",
            translation: "太棒了！非常感谢您的帮助。我去收银台。"
          }
        ]
      }
    ]
  },
  {
    id: "introduce",
    day: 6, // 星期六
    title: "Conocer gente nueva",
    titleCn: "结识新朋友",
    description: "Presentarse a alguien, decir de dónde eres, tu profesión y compartir intereses.",
    descriptionCn: "如何向他人作自我介绍，谈论自己来自哪里、职业以及兴趣爱好。",
    userRole: "Estudiante (学生)",
    aiRole: "Compañero/a de intercambio (交流伙伴)",
    bgImage: "introduce_bg",
    vocabulary: [
      { spanish: "¿Cómo te llamas?", translation: "你叫什么名字？", pronunciation: "ko-mo te ya-mas" },
      { spanish: "Encantado/a de conocerte", translation: "很高兴认识你", pronunciation: "en-kan-ta-do / da de ko-no-ther-te" },
      { spanish: "Soy de...", translation: "我来自...", pronunciation: "soy de" },
      { spanish: "¿A qué te dedicas?", translation: "你是做什么的？", pronunciation: "a ke te de-di-kas" },
      { spanish: "Me gusta mucho...", translation: "我很喜欢...", pronunciation: "me gus-ta mu-cho" }
    ],
    dialogue: [
      {
        step: 0,
        ai: "¡Hola! ¿Qué tal? Eres nuevo en este club de idiomas, ¿verdad? Yo me llamo Sofía.",
        aiCn: "你好！怎么样？你是这个语言俱乐部的新成员吧？我叫索菲亚（Sofía）。",
        options: [
          {
            text: "¡Hola, Sofía! Sí, es mi primer día. Me llamo David. Encantado.",
            translation: "你好，索菲亚！是的，这是我第一天来。我叫大卫。很高兴认识你。"
          },
          {
            text: "Hola. Sí, soy nuevo. Me llamo Carlos, mucho gusto.",
            translation: "你好。是的，我是新来的。我叫卡洛斯，幸会。"
          }
        ]
      },
      {
        step: 1,
        ai: "¡Encantada, David! Tu español es muy bueno. ¿De dónde eres y cuánto tiempo llevas aquí?",
        aiCn: "很高兴认识你，大卫！你的西班牙语非常好。你来自哪里，来这里多久了？",
        options: [
          {
            text: "Soy de China. Llevo solo tres meses viviendo en Madrid para estudiar español.",
            translation: "我来自中国。为了学习西班牙语，我在马德里才住了三个月。"
          }
        ]
      },
      {
        step: 2,
        ai: "¡Qué interesante! China es un país precioso. ¿A qué te dedicas allí? ¿Estudias o trabajas?",
        aiCn: "太有意思了！中国是一个非常美丽的国家。你在那里是做什么的？是上学还是工作？",
        options: [
          {
            text: "Soy ingeniero de software, pero ahora estoy enfocado en los idiomas.",
            translation: "我是软件工程师，但现在我正专注于学习语言。"
          },
          {
            text: "Estudio diseño gráfico en la universidad, y me encanta dibujar.",
            translation: "我在大学学习平面设计，我很喜欢画画。"
          }
        ]
      },
      {
        step: 3,
        ai: "¡Vaya! Qué profesión tan genial. ¿Y qué te gusta hacer en tu tiempo libre aquí en España?",
        aiCn: "哇！真酷的职业。那你来西班牙后，空闲时间都喜欢做什么？",
        options: [
          {
            text: "Me gusta mucho visitar museos, comer tapas y viajar por diferentes ciudades.",
            translation: "我很喜欢参观博物馆、吃塔帕斯（Tapas）以及去不同的城市旅游。"
          }
        ]
      },
      {
        step: 4,
        ai: "¡Qué bien! A mí también me encanta viajar. Si quieres, un día podemos hacer un intercambio de idiomas. ¡Hasta luego!",
        aiCn: "太好了！我也很喜欢旅行。如果你想的话，改天我们可以做语言交换练习。回头见！",
        options: [
          {
            text: "¡Claro que sí! Me parece una idea fantástica. ¡Muchas gracias, hasta luego!",
            translation: "当然可以！我觉得这个主意棒极了。非常感谢，回头见！"
          }
        ]
      }
    ]
  }
];

// 如果是在 Node 环境，导出模块；在浏览器环境直接挂在 window 上
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SCENARIOS };
} else {
  window.SCENARIOS = SCENARIOS;
}
