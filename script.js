/* =====================================================================
   Казино «Путь» — macOS 27 Liquid Glass Edition (script.js)
   10 languages • 8 accent palettes • Dark/Light themes • 5 mini-games
   ===================================================================== */

const ACCENTS = [
  { id: 'gold',   hex: '#f5b942' },
  { id: 'blue',   hex: '#0a84ff' },
  { id: 'purple', hex: '#bf5af2' },
  { id: 'pink',   hex: '#ff375f' },
  { id: 'red',    hex: '#ff453a' },
  { id: 'orange', hex: '#ff9f0a' },
  { id: 'green',  hex: '#30d158' },
  { id: 'cyan',   hex: '#32d2e6' }
];

const ACCENT_LABELS = {
  ru:      { label: 'Акцент',  gold: 'Золото',   blue: 'Синий',  purple: 'Пурпур',  pink: 'Розовый', red: 'Красный', orange: 'Оранж',   green: 'Зелёный', cyan: 'Бирюза' },
  en:      { label: 'Accent',  gold: 'Gold',     blue: 'Blue',   purple: 'Purple',  pink: 'Pink',    red: 'Red',     orange: 'Orange',  green: 'Green',   cyan: 'Cyan' },
  es:      { label: 'Acento',  gold: 'Oro',      blue: 'Azul',   purple: 'Púrpura', pink: 'Rosa',    red: 'Rojo',    orange: 'Naranja', green: 'Verde',   cyan: 'Cian' },
  fr:      { label: 'Accent',  gold: 'Or',       blue: 'Bleu',   purple: 'Violet',  pink: 'Rose',    red: 'Rouge',   orange: 'Orange',  green: 'Vert',    cyan: 'Cyan' },
  'zh-CN': { label: '强调色',   gold: '金色',     blue: '蓝色',   purple: '紫色',    pink: '粉色',    red: '红色',    orange: '橙色',    green: '绿色',    cyan: '青色' },
  'zh-TW': { label: '強調色',   gold: '金色',     blue: '藍色',   purple: '紫色',    pink: '粉色',    red: '紅色',    orange: '橙色',    green: '綠色',    cyan: '青色' },
  kk:      { label: 'Акцент',  gold: 'Алтын',    blue: 'Көк',    purple: 'Күлгін',  pink: 'Қызғылт', red: 'Қызыл',   orange: 'Қызғ. сары', green: 'Жасыл', cyan: 'Көгілдір' },
  be:      { label: 'Акцэнт',  gold: 'Золата',   blue: 'Сіні',   purple: 'Пурпур',  pink: 'Ружовы',  red: 'Чырвоны', orange: 'Аранжавы', green: 'Зялёны', cyan: 'Біруза' },
  uk:      { label: 'Акцент',  gold: 'Золото',   blue: 'Синій',  purple: 'Пурпур',  pink: 'Рожевий', red: 'Червоний', orange: 'Помаранч', green: 'Зелений', cyan: 'Бірюза' },
  uz:      { label: 'Aksent',  gold: 'Oltin',    blue: 'Koʻk',   purple: 'Binafsha', pink: 'Pushti', red: 'Qizil',   orange: 'Toʻq sariq', green: 'Yashil', cyan: 'Moviy' }
};

/* Exact 10 preferred languages in order */
const LANGS = [
  { code: 'ru',    flag: '🇷🇺', name: 'Русский',    short: 'RU' },
  { code: 'en',    flag: '🇺🇸', name: 'English',    short: 'EN' },
  { code: 'es',    flag: '🇪🇸', name: 'Español',    short: 'ES' },
  { code: 'fr',    flag: '🇫🇷', name: 'Français',   short: 'FR' },
  { code: 'zh-CN', flag: '🇨🇳', name: '简体中文',    short: 'ZH-CN' },
  { code: 'zh-TW', flag: '🇹🇼', name: '繁體中文',    short: 'ZH-TW' },
  { code: 'kk',    flag: '🇰🇿', name: 'Қазақша',    short: 'KK' },
  { code: 'be',    flag: '🇧🇾', name: 'Беларуская', short: 'BY' },
  { code: 'uk',    flag: '🇺🇦', name: 'Українська', short: 'UK' },
  { code: 'uz',    flag: '🇺🇿', name: 'Oʻzbekcha',  short: 'UZ' }
];

const I18N = {
  ru: {
    locale: 'ru-RU',
    currency: '₽',
    title: 'Казино «Путь»',
    sub: 'Вы сами решаете, когда перейти в следующий дом',
    themeDark: 'Тёмная',
    themeLight: 'Светлая',
    capital: 'Капитал',
    profit: 'Чистый профит',
    house: 'Текущий дом',
    completed: 'Сыграно домов',
    start: 'Старт',
    finish: 'Финиш',
    pathHint: '💡 Вы сами управляете переходом: оставайтесь в доме сколько хотите или переходите в следующий дом в любой момент.',
    prevHouse: '← Предыдущий',
    nextHouse: 'Следующий дом →',
    toFinish: '🏁 Завершить путь →',
    logTitle: 'Журнал событий',
    newGameBtn: '🔁 Новая игра',
    welcomeTitle: 'Добро пожаловать в Казино «Путь»',
    welcomeDesc: 'У вас <b>{money}</b> и <b>{len} домов</b> впереди.<br>Теперь <b>вы сами решаете</b>, когда переходить в следующий дом: после раунда вы можете изучить результат, сыграть ещё раз или перейти дальше.<br>Потеряете всё — тюрьма. Выйдете в плюс — триумф!',
    enterFirst: '🚪 Войти в 1-й дом',
    houseBadge: 'Дом {pos} из {len}',
    playedBadge: '✓ Сыграно раундов: {cnt}',
    betLabel: 'Ваша ставка',
    allIn: 'ВА-БАНК',
    placeBetBtn: '🎲 Сделать ставку и играть',
    playAgainHouseBtn: '🎲 Сделать ещё ставку в этом доме',
    goNextHouseBtn: '🚪 Перейти в следующий дом →',
    finishJourneyBtn: '🏁 Завершить путь и подвести итог →',
    finishRichTitle: '💰 Вы обыграли казино!',
    finishSafeTitle: '🏁 Путь успешно пройден',
    finishDesc: 'Вы завершили путь с капиталом <b>{money}</b> (результат: <b>{profit}</b>).<br>{extra}',
    finishExtraWin: 'Блестящая стратегия! Вы вовремя переходили между домами и приумножили капитал.',
    finishExtraEven: 'Вы сохранили свободу, но казино осталось при своих.',
    playAgainMain: '🔁 Начать новый путь',
    backToHouses: '⬅ Вернуться к домам',
    prisonTitle: 'Тюрьма',
    prisonDesc: 'Вы проиграли весь капитал до окончания пути. Казино не прощает долгов.',
    logStart: 'Старт игры! Капитал: {money}. Впереди {len} домов.',
    logBet: 'Дом {pos}: ставка {bet} в игре «{game}».',
    logResult: '{icon} {game}: {net} (выплата ×{mult})',
    logMoved: 'Переход в Дом {pos} («{game}»).',
    logPrison: 'Капитал исчерпан. Вы попали в тюрьму.',
    games: {
      cockroach: {
        name: 'Тараканьи бега',
        desc: 'Вы против трёх тараканов. Все бросают кубик и бегут к 30-й клетке. Кто первый добежит — забирает банк. Победа: <b>×3</b>.',
        rollBtn: '🎲 Бросить кубик',
        racers: ['Вы', 'Рыжий', 'Усатый', 'Чёрный'],
        win: '🏆 Вы прибежали первым! Выплата ×3.',
        lose: '😞 {name} прибежал первым. Ставка потеряна.'
      },
      blackjack: {
        name: 'Очко 21',
        desc: 'Поле 6×6. Бросок двух кубиков открывает карту на пересечении строки и столбца. Наберите ближе к 21, чем дилер (дилер берёт до 17). Победа: <b>×2</b>, ничья — возврат.',
        you: 'Вы',
        dealer: 'Дилер',
        hit: '🃏 Взять карту',
        stand: '✋ Хватит',
        bust: '💥 Перебор ({sum})! Ставка потеряна.',
        dBust: '🎉 У дилера перебор ({dSum}) — победа! ×2',
        dWin: '😞 Дилер ближе к 21 ({dSum} против {pSum}). Проигрыш.',
        pWin: '🏆 У вас больше ({pSum} против {dSum}) — победа! ×2',
        push: '🤝 Ничья ({pSum}). Ставка возвращена.'
      },
      slots: {
        name: 'Слот-автомат',
        desc: 'Три барабана по 6 ячеек: три 🍒, два 🍉 и одна 7️⃣. Три кубика выбирают ячейку в каждом столбце. Три 🍒 = <b>×2</b>, три 🍉 = <b>×5</b>, три 7️⃣ = <b>×10</b>.',
        spin: '🎰 Крутить барабаны',
        c2: '🍒🍒🍒 Три вишни! Выигрыш ×2',
        c5: '🍉🍉🍉 Три арбуза! Выигрыш ×5',
        c10: '7️⃣7️⃣7️⃣ ДЖЕКПОТ! Три семёрки! ×10',
        miss: '{syms} — комбинация не совпала. Ставка потеряна.'
      },
      darts: {
        name: 'Дартс',
        desc: '5 бросков по два кубика (очки перемножаются). Наберите <b>111+</b> очков за 5 бросков для выплаты <b>×6</b> (85+ очков = <b>×2</b>, 60+ = возврат).',
        sum: 'Сумма очков',
        throwBtn: '🎯 Бросок ({cur}/{max})',
        w6: '🎯 {total} очков — ЦЕЛЬ ВЗЯТА! Выплата ×6',
        w2: '🎯 {total} очков — отличный результат! Выплата ×2',
        w1: '🎯 {total} очков — ставка возвращается (×1).',
        lose: '🎯 Всего {total} очков. Не хватило до 60.'
      },
      roulette: {
        name: 'Рулетка кубиков',
        desc: 'Бросок двух кубиков перемножается (число от 1 до 36). Ставьте на красное (×2), чёрное (×2) или точное произведение (×8).',
        redOpt: '🔴 Красное ×2',
        blackOpt: '⚫ Чёрное ×2',
        numOpt: '🎯 Число ×8',
        redList: 'Красные числа',
        blackList: 'Чёрные числа',
        spin: '🎡 Крутить рулетку',
        redWord: '🔴 красное',
        blackWord: '⚫ чёрное',
        winColor: 'Выпало {p} ({color}). Вы угадали! ×2',
        loseColor: 'Выпало {p} ({color}). Не угадали.',
        winNum: 'Выпало {p} — точное попадание! ×8',
        loseNum: 'Выпало {p}, а ваша ставка — {n}. Мимо.'
      }
    }
  },
  en: {
    locale: 'en-US',
    currency: '$',
    title: 'Casino "The Path"',
    sub: 'You decide when to advance to the next house',
    themeDark: 'Dark',
    themeLight: 'Light',
    capital: 'Bankroll',
    profit: 'Net Profit',
    house: 'Current House',
    completed: 'Houses Played',
    start: 'Start',
    finish: 'Finish',
    pathHint: '💡 You control progression: stay in a house for another round or click "Next House →" whenever you are ready.',
    prevHouse: '← Previous',
    nextHouse: 'Next House →',
    toFinish: '🏁 Finish Path →',
    logTitle: 'Activity Log',
    newGameBtn: '🔁 New Game',
    welcomeTitle: 'Welcome to Casino "The Path"',
    welcomeDesc: 'You start with <b>{money}</b> and <b>{len} houses</b> ahead.<br><b>You decide</b> when to move to the next house: review your round result, play another round, or move forward at your own pace.<br>Lose everything and go to prison; finish ahead to win big!',
    enterFirst: '🚪 Enter House #1',
    houseBadge: 'House {pos} of {len}',
    playedBadge: '✓ Rounds played: {cnt}',
    betLabel: 'Your Bet',
    allIn: 'ALL-IN',
    placeBetBtn: '🎲 Place Bet & Play',
    playAgainHouseBtn: '🎲 Play Another Round Here',
    goNextHouseBtn: '🚪 Go to Next House →',
    finishJourneyBtn: '🏁 Complete Journey & Cash Out →',
    finishRichTitle: '💰 You Beat the Casino!',
    finishSafeTitle: '🏁 Path Completed',
    finishDesc: 'You completed the path with <b>{money}</b> (Net: <b>{profit}</b>).<br>{extra}',
    finishExtraWin: 'Great strategy! You timed your house transitions well and grew your bankroll.',
    finishExtraEven: 'You survived the path intact, though the house edge held firm.',
    playAgainMain: '🔁 Start New Run',
    backToHouses: '⬅ Back to Houses',
    prisonTitle: 'Prison',
    prisonDesc: 'You lost your entire bankroll before finishing the path. The casino never forgives debts.',
    logStart: 'Game started with {money}. {len} houses ahead.',
    logBet: 'House {pos}: bet {bet} on "{game}".',
    logResult: '{icon} {game}: {net} (payout ×{mult})',
    logMoved: 'Entered House {pos} ("{game}").',
    logPrison: 'Bankroll depleted. Sent to prison.',
    games: {
      cockroach: {
        name: 'Roach Derby',
        desc: 'You vs. three roaches. Everyone rolls a die and races to tile 30. First to reach 30 wins! Payout: <b>×3</b>.',
        rollBtn: '🎲 Roll Die',
        racers: ['You', 'Rusty', 'Whiskers', 'Shadow'],
        win: '🏆 You crossed the finish line first! Payout ×3.',
        lose: '😞 {name} finished first. Bet lost.'
      },
      blackjack: {
        name: 'Grid 21',
        desc: '6×6 card grid. Two dice pick row & column. Get closer to 21 than the dealer without busting (dealer stands on 17). Win: <b>×2</b>, Push: <b>×1</b>.',
        you: 'You',
        dealer: 'Dealer',
        hit: '🃏 Hit Card',
        stand: '✋ Stand',
        bust: '💥 Bust ({sum})! Bet lost.',
        dBust: '🎉 Dealer busts ({dSum}) — You win! ×2',
        dWin: '😞 Dealer is closer ({dSum} vs {pSum}). You lose.',
        pWin: '🏆 You beat the dealer ({pSum} vs {dSum})! ×2',
        push: '🤝 Push ({pSum}). Bet returned.'
      },
      slots: {
        name: 'Slot Machine',
        desc: 'Three reels with 6 cells each: three 🍒, two 🍉, one 7️⃣. Dice select the row on each reel. 3×🍒 = <b>×2</b>, 3×🍉 = <b>×5</b>, 3×7️⃣ = <b>×10</b>.',
        spin: '🎰 Spin Reels',
        c2: '🍒🍒🍒 Triple Cherries! Payout ×2',
        c5: '🍉🍉🍉 Triple Melons! Payout ×5',
        c10: '7️⃣7️⃣7️⃣ JACKPOT! Triple Sevens! ×10',
        miss: '{syms} — no match. Bet lost.'
      },
      darts: {
        name: 'Dice Darts',
        desc: '5 throws of two dice multiplied together. Score <b>111+</b> for <b>×6</b> (85+ = <b>×2</b>, 60+ = push).',
        sum: 'Total Score',
        throwBtn: '🎯 Throw ({cur}/{max})',
        w6: '🎯 {total} pts — BULLSEYE GOAL! Payout ×6',
        w2: '🎯 {total} pts — Nice series! Payout ×2',
        w1: '🎯 {total} pts — Bet returned (×1).',
        lose: '🎯 Only {total} pts. Missed the 60 threshold.'
      },
      roulette: {
        name: 'Dice Roulette',
        desc: 'Two dice multiplied together produce a number from 1 to 36. Bet on Red (×2), Black (×2), or Exact Product (×8).',
        redOpt: '🔴 Red ×2',
        blackOpt: '⚫ Black ×2',
        numOpt: '🎯 Exact ×8',
        redList: 'Red numbers',
        blackList: 'Black numbers',
        spin: '🎡 Spin Wheel',
        redWord: '🔴 Red',
        blackWord: '⚫ Black',
        winColor: 'Rolled {p} ({color}). You won! ×2',
        loseColor: 'Rolled {p} ({color}). Missed.',
        winNum: 'Rolled {p} — Exact hit! ×8',
        loseNum: 'Rolled {p}, your pick was {n}. Missed.'
      }
    }
  },
  es: {
    locale: 'es-ES',
    currency: '€',
    title: 'Casino «El Camino»',
    sub: 'Tú decides cuándo avanzar a la siguiente casa',
    themeDark: 'Oscuro',
    themeLight: 'Claro',
    capital: 'Capital',
    profit: 'Beneficio neto',
    house: 'Casa actual',
    completed: 'Casas jugadas',
    start: 'Inicio',
    finish: 'Meta',
    pathHint: '💡 Tú decides cuándo avanzar: juega otra ronda aquí o pulsa «Siguiente casa →» cuando quieras.',
    prevHouse: '← Anterior',
    nextHouse: 'Siguiente casa →',
    toFinish: '🏁 Finalizar camino →',
    logTitle: 'Registro',
    newGameBtn: '🔁 Nueva partida',
    welcomeTitle: 'Bienvenido al Casino «El Camino»',
    welcomeDesc: 'Empiezas con <b>{money}</b> y <b>{len} casas</b> por delante.<br><b>Tú decides</b> cuándo pasar a la siguiente casa tras cada ronda.',
    enterFirst: '🚪 Entrar a la 1.ª casa',
    houseBadge: 'Casa {pos} de {len}',
    playedBadge: '✓ Rondas jugadas: {cnt}',
    betLabel: 'Tu apuesta',
    allIn: 'TODO',
    placeBetBtn: '🎲 Apostar y jugar',
    playAgainHouseBtn: '🎲 Jugar otra ronda aquí',
    goNextHouseBtn: '🚪 Ir a la siguiente casa →',
    finishJourneyBtn: '🏁 Terminar camino y cobrar →',
    finishRichTitle: '💰 ¡Venciste al casino!',
    finishSafeTitle: '🏁 Camino completado',
    finishDesc: 'Terminaste con <b>{money}</b> (Balance: <b>{profit}</b>).<br>{extra}',
    finishExtraWin: '¡Excelente estrategia! Multiplicaste tu dinero.',
    finishExtraEven: 'Conservaste tu libertad, pero la banca ganó.',
    playAgainMain: '🔁 Jugar de nuevo',
    backToHouses: '⬅ Volver a las casas',
    prisonTitle: 'Prisión',
    prisonDesc: 'Perdiste todo tu capital antes de llegar al final.',
    logStart: 'Partida iniciada con {money}. {len} casas por delante.',
    logBet: 'Casa {pos}: apuesta de {bet} en «{game}».',
    logResult: '{icon} {game}: {net} (pago ×{mult})',
    logMoved: 'Avanzaste a la Casa {pos} («{game}»).',
    logPrison: 'Sin fondos. Enviado a prisión.',
    games: {
      cockroach: {
        name: 'Carrera de cucarachas',
        desc: 'Compites contra tres cucarachas hasta la casilla 30. Victoria: <b>×3</b>.',
        rollBtn: '🎲 Lanzar dado',
        racers: ['Tú', 'Roja', 'Bigotes', 'Sombra'],
        win: '🏆 ¡Llegaste primero! Pago ×3.',
        lose: '😞 {name} llegó primero.'
      },
      blackjack: {
        name: '21 en Cuadrícula',
        desc: 'Cuadrícula 6×6. Dos dados eligen fila y columna. Acércate a 21 más que el crupier. Victoria: <b>×2</b>.',
        you: 'Tú',
        dealer: 'Crupier',
        hit: '🃏 Pedir carta',
        stand: '✋ Plantarse',
        bust: '💥 ¡Te pasaste ({sum})!',
        dBust: '🎉 El crupier se pasó ({dSum}) — ¡Ganas! ×2',
        dWin: '😞 El crupier gana ({dSum} vs {pSum}).',
        pWin: '🏆 ¡Superas al crupier ({pSum} vs {dSum})! ×2',
        push: '🤝 Empate ({pSum}). Apuesta devuelta.'
      },
      slots: {
        name: 'Tragamonedas',
        desc: 'Tres rodillos: 3×🍒 = <b>×2</b>, 3×🍉 = <b>×5</b>, 3×7️⃣ = <b>×10</b>.',
        spin: '🎰 Girar',
        c2: '🍒🍒🍒 ¡Tres cerezas! ×2',
        c5: '🍉🍉🍉 ¡Tres sandías! ×5',
        c10: '7️⃣7️⃣7️⃣ ¡PREMIO MAYOR! ×10',
        miss: '{syms} — sin premio.'
      },
      darts: {
        name: 'Dardos con dados',
        desc: '5 tiros multiplicando dos dados. Suma <b>111+</b> para <b>×6</b> (85+ = ×2, 60+ = ×1).',
        sum: 'Puntos totales',
        throwBtn: '🎯 Tiro ({cur}/{max})',
        w6: '🎯 {total} pts — ¡META LOGRADA! ×6',
        w2: '🎯 {total} pts — ¡Buen tiro! ×2',
        w1: '🎯 {total} pts — Apuesta devuelta.',
        lose: '🎯 Solo {total} pts.'
      },
      roulette: {
        name: 'Ruleta de dados',
        desc: 'Dos dados multiplicados (1–36). Apuesta al Rojo (×2), Negro (×2) o Número exacto (×8).',
        redOpt: '🔴 Rojo ×2',
        blackOpt: '⚫ Negro ×2',
        numOpt: '🎯 Exacto ×8',
        redList: 'Números rojos',
        blackList: 'Números negros',
        spin: '🎡 Girar ruleta',
        redWord: '🔴 rojo',
        blackWord: '⚫ negro',
        winColor: 'Salió {p} ({color}). ¡Acertaste! ×2',
        loseColor: 'Salió {p} ({color}). Fallaste.',
        winNum: 'Salió {p} — ¡Pleno! ×8',
        loseNum: 'Salió {p}, apostaste al {n}.'
      }
    }
  },
  fr: {
    locale: 'fr-FR',
    currency: '€',
    title: 'Casino « Le Chemin »',
    sub: 'Choix libre pour passer d’une maison à l’autre',
    themeDark: 'Sombre',
    themeLight: 'Clair',
    capital: 'Capital',
    profit: 'Bilan du chemin',
    house: 'Maison actuelle',
    completed: 'Maisons terminées',
    start: 'Départ',
    finish: 'Arrivée',
    pathHint: '💡 Cliquez sur n’importe quelle maison ouverte ou sur « Maison suivante → » quand vous souhaitez avancer.',
    prevHouse: '← Précédent',
    nextHouse: 'Maison suivante →',
    toFinish: 'Vers l’arrivée →',
    logTitle: 'Journal des événements',
    newGameBtn: '🔁 Nouvelle partie',
    welcomeTitle: 'Bienvenue au Casino « Le Chemin »',
    welcomeDesc: 'Capital de départ : <b>{money}</b>. Devant vous : <b>{len} maisons</b> avec des mini-jeux aléatoires. Vous choisissez librement quand jouer ou passer à la maison suivante.',
    enterFirst: 'Entrer dans la maison #1 →',
    houseBadge: 'Maison {pos} sur {len}',
    playedBadge: 'Manches jouées : {cnt}',
    betLabel: 'Votre mise :',
    allIn: 'TAPIS',
    placeBetBtn: 'Miser et jouer',
    goNextHouseBtn: 'Passer à la maison suivante →',
    finishJourneyBtn: 'Voir les résultats →',
    playAgainHouseBtn: '🔁 Rejouer ici',
    finishRichTitle: '🎉 Vous avez battu le chemin !',
    finishSafeTitle: '🏁 Chemin terminé !',
    finishDesc: 'Capital final : <b>{money}</b> (bilan : <b>{profit}</b>). {extra}',
    finishExtraWin: 'Beau bénéfice — la chance était de votre côté !',
    finishExtraEven: 'Vous êtes arrivé sain et sauf au bout.',
    backToHouses: '← Retour aux maisons',
    playAgainMain: '🔁 Rejouer',
    prisonTitle: 'Prison !',
    prisonDesc: 'Votre capital est tombé à zéro avant la fin. Les créanciers vous ont rattrapé…',
    logStart: '🎮 Nouvelle partie : {money}, {len} maisons.',
    logMoved: '➡️ Entrée dans la maison #{pos} ({game}).',
    logBet: '🎲 Maison #{pos} — mise {bet} ({game}).',
    logResult: '{icon} {game} : {net} (×{mult})',
    logPrison: '🚔 Capital à 0 — direction la prison.',
    games: {
      cockroach: {
        name: 'Course de cafards',
        desc: 'Course jusqu’à la case 30 contre 3 bots. À chaque tour, chacun lance un dé. Victoire : <b>×3</b>.',
        racers: ['Vous', 'Sprinteur', 'Éclair', 'Turbo'],
        rollBtn: '🎲 Lancer les dés',
        win: '🏆 Votre cafard franchit la ligne en premier ! Gain ×3',
        lose: '😔 {name} est arrivé le premier.'
      },
      blackjack: {
        name: 'Vingt-et-un',
        desc: 'Grille 6×6 avec des cartes de 2 à 11. Deux dés choisissent la ligne et la colonne. Le croupier s’arrête à <b>17</b>. Victoire <b>×2</b>.',
        you: 'Vous',
        dealer: 'Croupier',
        hit: '🃏 Tirer',
        stand: '✋ Rester',
        bust: 'Vous avez {sum} — dépassé !',
        dBust: 'Le croupier dépasse ({dSum}) ! Vous gagnez ×2',
        dWin: 'Le croupier gagne ({dSum} contre {pSum}).',
        pWin: 'Vous gagnez ({pSum} contre {dSum}) ! ×2',
        push: 'Égalité ({pSum}) — mise remboursée.'
      },
      slots: {
        name: 'Machine à sous',
        desc: 'Trois rouleaux : trois 🍒 = <b>×2</b>, trois 🍉 = <b>×5</b>, trois 7️⃣ = <b>×10</b>.',
        spin: '🎰 Lancer',
        c2: '🍒🍒🍒 Trois cerises ! ×2',
        c5: '🍉🍉🍉 Trois pastèques ! ×5',
        c10: '7️⃣7️⃣7️⃣ JACKPOT ! Trois sept ! ×10',
        miss: '{syms} — rien cette fois.'
      },
      darts: {
        name: 'Fléchettes',
        desc: '5 lancers de deux dés multipliés. Atteignez <b>111+</b> pour <b>×6</b> (85+ = ×2, 60+ = remboursé).',
        sum: 'Score total',
        throwBtn: '🎯 Lancer ({cur}/{max})',
        w6: '🎯 {total} pts — Objectif atteint ! ×6',
        w2: '🎯 {total} pts — Beau score ! ×2',
        w1: '🎯 {total} pts — Mise remboursée.',
        lose: '🎯 Seulement {total} pts — sous 60.'
      },
      roulette: {
        name: 'Roulette',
        desc: 'Deux dés multipliés (1–36). Misez sur Rouge (×2), Noir (×2) ou un numéro exact (×8).',
        redOpt: '🔴 Rouge ×2',
        blackOpt: '⚫ Noir ×2',
        numOpt: '🎯 Numéro exact ×8',
        redList: 'Numéros rouges',
        blackList: 'Numéros noirs',
        spin: '🎡 Tourner la roulette',
        redWord: '🔴 Rouge',
        blackWord: '⚫ Noir',
        winColor: '{p} ({color}) — gagné ! ×2',
        loseColor: '{p} ({color}) — perdu.',
        winNum: '{p} — numéro exact ! ×8',
        loseNum: '{p} sorti, vous aviez misé {n}.'
      }
    }
  },
  'zh-CN': {
    locale: 'zh-CN',
    currency: '¥',
    title: '“征途”娱乐场',
    sub: '由您自己决定何时前往下一间屋子',
    themeDark: '深色',
    themeLight: '浅色',
    capital: '本金',
    profit: '净收益',
    house: '当前房间',
    completed: '已玩房间',
    start: '起点',
    finish: '终点',
    pathHint: '💡 自由掌控节奏：您可以在当前房间继续游玩，或随时点击“下一间屋子 →”前进。',
    prevHouse: '← 上一间',
    nextHouse: '下一间屋子 →',
    toFinish: '🏁 完成征途 →',
    logTitle: '事件日志',
    newGameBtn: '🔁 新游戏',
    welcomeTitle: '欢迎来到“征途”娱乐场',
    welcomeDesc: '初始资金 <b>{money}</b>，前方共有 <b>{len} 间屋子</b>。<br>每局结束后<b>由您自己决定</b>何时进入下一间屋子：可留在本屋再来一局，也可随时前进。',
    enterFirst: '🚪 进入第 1 间屋子',
    houseBadge: '第 {pos} / {len} 间屋子',
    playedBadge: '✓ 已玩局数：{cnt}',
    betLabel: '下注金额',
    allIn: '全押',
    placeBetBtn: '🎲 下注并开始',
    playAgainHouseBtn: '🎲 在本屋再玩一局',
    goNextHouseBtn: '🚪 前往下一间屋子 →',
    finishJourneyBtn: '🏁 结束征途并结算 →',
    finishRichTitle: '💰 您赢过了赌场！',
    finishSafeTitle: '🏁 征途完成',
    finishDesc: '您以 <b>{money}</b> 完成了征途（净收益：<b>{profit}</b>）。<br>{extra}',
    finishExtraWin: '精彩的策略！您把握住了前进的时机，成功让资金翻倍。',
    finishExtraEven: '您全身而退，但未能赚取更多筹码。',
    playAgainMain: '🔁 重新开始',
    backToHouses: '⬅ 返回房间列表',
    prisonTitle: '入狱',
    prisonDesc: '您在抵达终点前输光了所有筹码。',
    logStart: '游戏开始！初始本金 {money}，共 {len} 间屋子。',
    logBet: '第 {pos} 间屋子：在“{game}”下注 {bet}。',
    logResult: '{icon} {game}：{net}（赔率 ×{mult}）',
    logMoved: '进入第 {pos} 间屋子（“{game}”）。',
    logPrison: '本金耗尽，入狱。',
    games: {
      cockroach: {
        name: '蟑螂赛跑',
        desc: '您与三只蟑螂赛跑，掷骰子先到第 30 格者获胜。赔率：<b>×3</b>。',
        rollBtn: '🎲 掷骰子',
        racers: ['您', '小紅', '长须', '黑影'],
        win: '🏆 您率先冲线！赔率 ×3。',
        lose: '😞 {name} 率先冲线，下注失败。'
      },
      blackjack: {
        name: '21点棋盘',
        desc: '6×6 牌阵，两颗骰子决定行列。点数比庄家更接近 21 点即胜（庄家 17 点停牌）。获胜：<b>×2</b>。',
        you: '您',
        dealer: '庄家',
        hit: '🃏 要牌',
        stand: '✋ 停牌',
        bust: '💥 爆牌 ({sum})！',
        dBust: '🎉 庄家爆牌 ({dSum}) — 您赢了！×2',
        dWin: '😞 庄家更接近 21 ({dSum} 对 {pSum})。',
        pWin: '🏆 您战胜了庄家 ({pSum} 对 {dSum})！×2',
        push: '🤝 平局 ({pSum})，退还本金。'
      },
      slots: {
        name: '老虎机',
        desc: '三列转轮：三个 🍒 = <b>×2</b>，三个 🍉 = <b>×5</b>，三个 7️⃣ = <b>×10</b>。',
        spin: '🎰 旋转',
        c2: '🍒🍒🍒 三个樱桃！×2',
        c5: '🍉🍉🍉 三个西瓜！×5',
        c10: '7️⃣7️⃣7️⃣ 头奖！三个七！×10',
        miss: '{syms} — 未中奖。'
      },
      darts: {
        name: '骰子飞镖',
        desc: '5 次投掷，每次两颗骰子点数相乘。累计 <b>111+</b> 分获 <b>×6</b>（85+ = ×2，60+ = 退还）。',
        sum: '当前总分',
        throwBtn: '🎯 投掷 ({cur}/{max})',
        w6: '🎯 {total} 分 — 达成目标！赔率 ×6',
        w2: '🎯 {total} 分 — 表现不错！赔率 ×2',
        w1: '🎯 {total} 分 — 退还本金。',
        lose: '🎯 仅得 {total} 分，未达 60 分。'
      },
      roulette: {
        name: '骰子轮盘',
        desc: '两颗骰子点数相乘（1–36）。可押红色 (×2)、黑色 (×2) 或精确数字 (×8)。',
        redOpt: '🔴 红色 ×2',
        blackOpt: '⚫ 黑色 ×2',
        numOpt: '🎯 精确数字 ×8',
        redList: '红号',
        blackList: '黑号',
        spin: '🎡 旋转轮盘',
        redWord: '🔴 红色',
        blackWord: '⚫ 黑色',
        winColor: '开出 {p} ({color})，猜中！×2',
        loseColor: '开出 {p} ({color})，未猜中。',
        winNum: '开出 {p} — 精确命中！×8',
        loseNum: '开出 {p}，您押的是 {n}。'
      }
    }
  },
  'zh-TW': {
    locale: 'zh-TW',
    currency: '¥',
    title: '賭場「之路」',
    sub: '自由選擇在各間賭屋之間移動',
    themeDark: '深色',
    themeLight: '淺色',
    capital: '資金',
    profit: '淨收益',
    house: '目前賭屋',
    completed: '已完成賭屋',
    start: '起點',
    finish: '終點',
    pathHint: '💡 點擊任意已開啟的賭屋，或在準備好前進時點擊「下一間賭屋 →」。',
    prevHouse: '← 上一間',
    nextHouse: '下一間賭屋 →',
    toFinish: '前往終點 →',
    logTitle: '事件紀錄',
    newGameBtn: '🔁 新遊戲',
    welcomeTitle: '歡迎來到賭場「之路」',
    welcomeDesc: '初始資金：<b>{money}</b>。前方共有 <b>{len} 間賭屋</b>，隨機配置迷你遊戲。您可以自由決定何時下注或前往下一間。',
    enterFirst: '進入第 1 間賭屋 →',
    houseBadge: '第 {pos} / {len} 間',
    playedBadge: '已玩回合：{cnt}',
    betLabel: '您的賭注：',
    allIn: '全押',
    placeBetBtn: '下注並開始',
    goNextHouseBtn: '前往下一間 →',
    finishJourneyBtn: '查看結果 →',
    playAgainHouseBtn: '🔁 再玩一次',
    finishRichTitle: '🎉 您成功征服了這條路！',
    finishSafeTitle: '🏁 旅程結束！',
    finishDesc: '最終資金：<b>{money}</b>（收益：<b>{profit}</b>）。{extra}',
    finishExtraWin: '獲利豐厚——幸運站在您這邊！',
    finishExtraEven: '您平安抵達終點。',
    backToHouses: '← 返回賭屋',
    playAgainMain: '🔁 再玩一局',
    prisonTitle: '入獄！',
    prisonDesc: '您的資金在抵達終點前歸零。債主找上門了……',
    logStart: '🎮 新遊戲：{money}，共 {len} 間賭屋。',
    logMoved: '➡️ 進入第 #{pos} 間（{game}）。',
    logBet: '🎲 第 #{pos} 間 — 下注 {bet}（{game}）。',
    logResult: '{icon} {game}：{net}（×{mult}）',
    logPrison: '🚔 資金歸零 — 進入監獄。',
    games: {
      cockroach: {
        name: '蟑螂賽跑',
        desc: '與 3 名電腦對手競速至第 30 格。每回合擲骰前進。獲勝賠率 <b>×3</b>。',
        racers: ['您', '衝刺者', '閃電', '渦輪'],
        rollBtn: '🎲 擲骰子',
        win: '🏆 您的蟑螂率先衝線！贏得 ×3',
        lose: '😔 {name} 率先抵達終點。'
      },
      blackjack: {
        name: '二十一點',
        desc: '6×6 方格填入 2–11 點牌。擲兩顆骰子決定行列。莊家滿 <b>17</b> 停牌。獲勝 <b>×2</b>。',
        you: '您',
        dealer: '莊家',
        hit: '🃏 要牌',
        stand: '✋ 停牌',
        bust: '您獲得 {sum} 點 — 爆牌！',
        dBust: '莊家爆牌（{dSum}）！您贏得 ×2',
        dWin: '莊家獲勝（{dSum} 對 {pSum}）。',
        pWin: '您獲勝（{pSum} 對 {dSum}）！×2',
        push: '平手（{pSum}）— 退還賭注。'
      },
      slots: {
        name: '老虎機',
        desc: '三列轉輪：三個 🍒 = <b>×2</b>，三個 🍉 = <b>×5</b>，三個 7️⃣ = <b>×10</b>。',
        spin: '🎰 旋轉',
        c2: '🍒🍒🍒 三個櫻桃！×2',
        c5: '🍉🍉🍉 三個西瓜！×5',
        c10: '7️⃣7️⃣7️⃣ 頭獎！三個七！×10',
        miss: '{syms} — 未中獎。'
      },
      darts: {
        name: '骰子飛鏢',
        desc: '5 次投擲，每次兩顆骰子點數相乘。累計 <b>111+</b> 分獲 <b>×6</b>（85+ = ×2，60+ = 退還）。',
        sum: '目前總分',
        throwBtn: '🎯 投擲（{cur}/{max}）',
        w6: '🎯 {total} 分 — 達成目標！×6',
        w2: '🎯 {total} 分 — 表現出色！×2',
        w1: '🎯 {total} 分 — 退還本金。',
        lose: '🎯 僅得 {total} 分，未達 60 分。'
      },
      roulette: {
        name: '骰子輪盤',
        desc: '兩顆骰子點數相乘（1–36）。可押紅色（×2）、黑色（×2）或精確數字（×8）。',
        redOpt: '🔴 紅色 ×2',
        blackOpt: '⚫ 黑色 ×2',
        numOpt: '🎯 精確數字 ×8',
        redList: '紅號',
        blackList: '黑號',
        spin: '🎡 旋轉輪盤',
        redWord: '🔴 紅色',
        blackWord: '⚫ 黑色',
        winColor: '開出 {p}（{color}），猜中！×2',
        loseColor: '開出 {p}（{color}），未猜中。',
        winNum: '開出 {p} — 精確命中！×8',
        loseNum: '開出 {p}，您押的是 {n}。'
      }
    }
  },
  kk: {
    locale: 'kk-KZ',
    currency: '₸',
    title: '«Жол» Казиносы',
    sub: 'Келесі үйге қашан өтуді өзіңіз шешесіз',
    themeDark: 'Қараңғы',
    themeLight: 'Жарық',
    capital: 'Капитал',
    profit: 'Таза пайда',
    house: 'Ағымдағы үй',
    completed: 'Ойналған үйлер',
    start: 'Бастау',
    finish: 'Мәре',
    pathHint: '💡 Келесі үйге өту өз қолыңызда: осы үйде тағы ойнаңыз немесе дайын болғанда «Келесі үй →» батырмасын басыңыз.',
    prevHouse: '← Алдыңғы',
    nextHouse: 'Келесі үй →',
    toFinish: '🏁 Жолды аяқтау →',
    logTitle: 'Оқиғалар журналы',
    newGameBtn: '🔁 Жаңа ойын',
    welcomeTitle: '«Жол» Казиносына қош келдіңіз',
    welcomeDesc: 'Сізде <b>{money}</b> бар, алда <b>{len} үй</b> тұр.<br>Келесі үйге қашан өтуді <b>өзіңіз шешесіз</b>: раундтан соң нәтижені көріп, қайта ойнауға немесе алға жылжуға болады.',
    enterFirst: '🚪 1-үйге кіру',
    houseBadge: '{pos}-үй / {len}',
    playedBadge: '✓ Ойналған раунд: {cnt}',
    betLabel: 'Сіздің бәсіңіз',
    allIn: 'БАРЛЫҒЫН ТІГУ',
    placeBetBtn: '🎲 Бәс тігу және ойнау',
    playAgainHouseBtn: '🎲 Осы үйде тағы ойнау',
    goNextHouseBtn: '🚪 Келесі үйге өту →',
    finishJourneyBtn: '🏁 Жолды аяқтап, қорытындылау →',
    finishRichTitle: '💰 Сіз казиноны жеңдіңіз!',
    finishSafeTitle: '🏁 Жол сәтті өтілді',
    finishDesc: 'Сіз жолды <b>{money}</b> капиталымен аяқтадыңыз (Нәтиже: <b>{profit}</b>).<br>{extra}',
    finishExtraWin: 'Керемет стратегия! Капиталыңызды көбейттіңіз.',
    finishExtraEven: 'Ақшаңызды сақтап қалдыңыз, бірақ көбейте алмадыңыз.',
    playAgainMain: '🔁 Қайта бастау',
    backToHouses: '⬅ Үйлерге оралу',
    prisonTitle: 'Түрме',
    prisonDesc: 'Сіз жол бітпей тұрып барлық ақшадан айырылдыңыз.',
    logStart: 'Ойын басталды! Капитал: {money}. Алда {len} үй.',
    logBet: '{pos}-үй: «{game}» ойынына {bet} тігілді.',
    logResult: '{icon} {game}: {net} (төлем ×{mult})',
    logMoved: '{pos}-үйге өтті («{game}»).',
    logPrison: 'Қаражат таусылды. Түрме.',
    games: {
      cockroach: {
        name: 'Тарақан жарысы',
        desc: 'Сіз үш тарақанға қарсысыз. 30-торға кім бірінші жетсе, сол жеңеді. Төлем: <b>×3</b>.',
        rollBtn: '🎲 Сүйек лақтыру',
        racers: ['Сіз', 'Жирен', 'Мұртты', 'Қара'],
        win: '🏆 Сіз бірінші келдіңіз! Төлем ×3.',
        lose: '😞 {name} бірінші келді. Бәс ұтылды.'
      },
      blackjack: {
        name: '21 ұпай',
        desc: '6×6 кесте. Екі сүйек картаны ашады. 21-ден аспай дилерден көп жинаңыз (дилер 17-де тоқтайды). Жеңіс: <b>×2</b>.',
        you: 'Сіз',
        dealer: 'Дилер',
        hit: '🃏 Карта алу',
        stand: '✋ Жетеді',
        bust: '💥 Асып кетті ({sum})! Ұтылыс.',
        dBust: '🎉 Дилер асып кетті ({dSum}) — жеңіс! ×2',
        dWin: '😞 Дилер жақынырақ ({dSum} қарсы {pSum}).',
        pWin: '🏆 Сіз басым түстіңіз ({pSum} қарсы {dSum})! ×2',
        push: '🤝 Тең ойын ({pSum}). Бәс қайтарылды.'
      },
      slots: {
        name: 'Слот-автомат',
        desc: 'Үш баған: үш 🍒, екі 🍉, бір 7️⃣. 3×🍒 = <b>×2</b>, 3×🍉 = <b>×5</b>, 3×7️⃣ = <b>×10</b>.',
        spin: '🎰 Айналдыру',
        c2: '🍒🍒🍒 Үш шие! ×2',
        c5: '🍉🍉🍉 Үш қарбыз! ×5',
        c10: '7️⃣7️⃣7️⃣ ДЖЕКПОТ! Үш жетілік! ×10',
        miss: '{syms} — сәйкес келмеді.'
      },
      darts: {
        name: 'Дартс',
        desc: '5 лақтыру (екі сүйек көбейтіледі). Мақсат — <b>111+</b> ұпай (×6), 85+ (×2), 60+ (×1).',
        sum: 'Ұпай саны',
        throwBtn: '🎯 Лақтыру ({cur}/{max})',
        w6: '🎯 {total} ұпай — МАҚСАТ ОРЫНДАЛДЫ! ×6',
        w2: '🎯 {total} ұпай — жақсы нәтиже! ×2',
        w1: '🎯 {total} ұпай — бәс қайтарылды.',
        lose: '🎯 Бар болғаны {total} ұпай. Ұтылыс.'
      },
      roulette: {
        name: 'Рулетка',
        desc: 'Екі сүйектің көбейтіндісі (1–36). Қызылға (×2), қараға (×2) немесе нақты санға (×8) тігіңіз.',
        redOpt: '🔴 Қызыл ×2',
        blackOpt: '⚫ Қара ×2',
        numOpt: '🎯 Нақты сан ×8',
        redList: 'Қызыл сандар',
        blackList: 'Қара сандар',
        spin: '🎡 Айналдыру',
        redWord: '🔴 қызыл',
        blackWord: '⚫ қара',
        winColor: '{p} ({color}) түсті. Таптыңыз! ×2',
        loseColor: '{p} ({color}) түсті. Қателестіңіз.',
        winNum: '{p} түсті — дәл тиді! ×8',
        loseNum: '{p} түсті, сіз {n} таңдадыңыз.'
      }
    }
  },
  be: {
    locale: 'be-BY',
    currency: 'Br',
    title: 'Казіно «Шлях»',
    sub: 'Свабодны выбар пераходу паміж дамамі',
    themeDark: 'Цёмная',
    themeLight: 'Светлая',
    capital: 'Капітал',
    profit: 'Баланс шляху',
    house: 'Бягучы дом',
    completed: 'Пройдзена дамоў',
    start: 'Старт',
    finish: 'Фініш',
    pathHint: '💡 Націсніце на любы адкрыты дом або кнопку «Наступны дом →», калі самі вырашыце рухацца далей.',
    prevHouse: '← Назад',
    nextHouse: 'Наступны дом →',
    toFinish: 'Да фінішу →',
    logTitle: 'Журнал падзей',
    newGameBtn: '🔁 Новая гульня',
    welcomeTitle: 'Сардэчна запрашаем у Казіно «Шлях»',
    welcomeDesc: 'Стартавы капітал: <b>{money}</b>. Наперадзе <b>{len} дамоў</b> з выпадковымі міні-гульнямі. Вы самі вырашаеце, калі гуляць і калі ісці далей.',
    enterFirst: 'Зайсці ў дом #1 →',
    houseBadge: 'Дом {pos} з {len}',
    playedBadge: 'Згуляна раўндаў: {cnt}',
    betLabel: 'Ваша стаўка:',
    allIn: 'ВА-БАНК',
    placeBetBtn: 'Зрабіць стаўку і гуляць',
    goNextHouseBtn: 'Ісці ў наступны дом →',
    finishJourneyBtn: 'Завяршыць шлях →',
    playAgainHouseBtn: '🔁 Згуляць яшчэ раз',
    finishRichTitle: '🎉 Вы пакарылі шлях!',
    finishSafeTitle: '🏁 Шлях пройдзены!',
    finishDesc: 'Фінальны капітал: <b>{money}</b> (баланс: <b>{profit}</b>). {extra}',
    finishExtraWin: 'Выдатны прыбытак — удача на вашым баку!',
    finishExtraEven: 'Вы дабраліся да фінішу без страты ўсяго.',
    backToHouses: '← Вярнуцца да дамоў',
    playAgainMain: '🔁 Гуляць зноў',
    prisonTitle: 'Турма!',
    prisonDesc: 'Капітал упаў да нуля раней за фініш. Крэдыторы дагналі вас…',
    logStart: '🎮 Новая гульня: {money}, {len} дамоў.',
    logMoved: '➡️ Пераход у дом #{pos} ({game}).',
    logBet: '🎲 Дом #{pos} — стаўка {bet} ({game}).',
    logResult: '{icon} {game}: {net} (×{mult})',
    logPrison: '🚔 Капітал 0 — турма.',
    games: {
      cockroach: {
        name: 'Тараканавыя бегі',
        desc: 'Гонка да 30-й клеткі супраць 3 ботаў. Кожны ход кідаем кубік. Перамога: <b>×3</b>.',
        racers: ['Вы', 'Спрынтар', 'Маланка', 'Турба'],
        rollBtn: '🎲 Кінуць кубікі',
        win: '🏆 Ваш таракан прыйшоў першым! Выйгрыш ×3',
        lose: '😔 Першым да фінішу дабег {name}.'
      },
      blackjack: {
        name: 'Ачко 21',
        desc: 'Поле 6×6 з картамі ад 2 да 11. Два кубікі выбіраюць радок і слупок. Дылер спыняецца на <b>17</b>. Перамога <b>×2</b>.',
        you: 'Вы',
        dealer: 'Дылер',
        hit: '🃏 Яшчэ карту',
        stand: '✋ Хопіць',
        bust: 'У вас {sum} — перабор!',
        dBust: 'У дылера перабор ({dSum})! Перамога ×2',
        dWin: 'Дылер перамог ({dSum} супраць {pSum}).',
        pWin: 'Вы перамаглі ({pSum} супраць {dSum})! ×2',
        push: 'Нічыя ({pSum}) — вяртанне стаўкі.'
      },
      slots: {
        name: 'Аўтамат',
        desc: 'Тры барабаны: тры 🍒 = <b>×2</b>, тры 🍉 = <b>×5</b>, тры 7️⃣ = <b>×10</b>.',
        spin: '🎰 Круціць',
        c2: '🍒🍒🍒 Тры вішні! ×2',
        c5: '🍉🍉🍉 Тры кавуны! ×5',
        c10: '7️⃣7️⃣7️⃣ ДЖЭКПОТ! Тры сямёркі! ×10',
        miss: '{syms} — не пашанцавала.'
      },
      darts: {
        name: 'Дартс',
        desc: '5 кідкоў па два кубікі (лікі перамнажаюцца). Набярыце <b>111+</b> для <b>×6</b> (85+ = ×2, 60+ = вяртанне).',
        sum: 'Бягучая сума',
        throwBtn: '🎯 Кінуць ({cur}/{max})',
        w6: '🎯 {total} ачкоў — мэта дасягнута! ×6',
        w2: '🎯 {total} ачкоў — добры вынік! ×2',
        w1: '🎯 {total} ачкоў — вяртанне стаўкі.',
        lose: '🎯 Толькі {total} ачкоў — менш за 60.'
      },
      roulette: {
        name: 'Рулетка',
        desc: 'Два кубікі перамнажаюцца (1–36). Стаўце на чырвонае (×2), чорнае (×2) або дакладны лік (×8).',
        redOpt: '🔴 Чырвонае ×2',
        blackOpt: '⚫ Чорнае ×2',
        numOpt: '🎯 Дакладны лік ×8',
        redList: 'Чырвоныя лікі',
        blackList: 'Чорныя лікі',
        spin: '🎡 Круціць рулетку',
        redWord: '🔴 Чырвонае',
        blackWord: '⚫ Чорнае',
        winColor: 'Выпала {p} ({color}) — выйгрыш! ×2',
        loseColor: 'Выпала {p} ({color}) — не ўгадалі.',
        winNum: 'Выпала {p} — дакладнае трапленне! ×8',
        loseNum: 'Выпала {p}, а вы ставілі на {n}.'
      }
    }
  },
  uk: {
    locale: 'uk-UA',
    currency: '₴',
    title: 'Казино «Шлях»',
    sub: 'Вільний вибір переходу між будинками',
    themeDark: 'Темна',
    themeLight: 'Світла',
    capital: 'Капітал',
    profit: 'Баланс шляху',
    house: 'Поточний будинок',
    completed: 'Пройдено будинків',
    start: 'Старт',
    finish: 'Фініш',
    pathHint: '💡 Натисніть на будь-який відкритий будинок або кнопку «Наступний будинок →», коли вирішите рухатися далі.',
    prevHouse: '← Назад',
    nextHouse: 'Наступний будинок →',
    toFinish: 'До фінішу →',
    logTitle: 'Журнал подій',
    newGameBtn: '🔁 Нова гра',
    welcomeTitle: 'Ласкаво просимо до Казино «Шлях»',
    welcomeDesc: 'Стартовий капітал: <b>{money}</b>. Попереду <b>{len} будинків</b> із випадковими міні-іграми. Ви самі вирішуєте, коли грати та коли рухатися далі.',
    enterFirst: 'Увійти в будинок #1 →',
    houseBadge: 'Будинок {pos} із {len}',
    playedBadge: 'Зіграно раундів: {cnt}',
    betLabel: 'Ваша ставка:',
    allIn: 'ВА-БАНК',
    placeBetBtn: 'Зробити ставку і грати',
    goNextHouseBtn: 'Перейти далі →',
    finishJourneyBtn: 'Завершити шлях →',
    playAgainHouseBtn: '🔁 Зіграти ще раз',
    finishRichTitle: '🎉 Ви підкорили шлях!',
    finishSafeTitle: '🏁 Шлях пройдено!',
    finishDesc: 'Фінальний капітал: <b>{money}</b> (баланс: <b>{profit}</b>). {extra}',
    finishExtraWin: 'Чудовий прибуток — удача на вашому боці!',
    finishExtraEven: 'Ви дісталися фінішу цілими та неушкодженими.',
    backToHouses: '← Назад до будинків',
    playAgainMain: '🔁 Грати знову',
    prisonTitle: 'В’язниця!',
    prisonDesc: 'Капітал упав до нуля раніше фінішу. Кредитори наздогнали вас…',
    logStart: '🎮 Нова гра: {money}, {len} будинків.',
    logMoved: '➡️ Перехід до будинку #{pos} ({game}).',
    logBet: '🎲 Будинок #{pos} — ставка {bet} ({game}).',
    logResult: '{icon} {game}: {net} (×{mult})',
    logPrison: '🚔 Капітал 0 — в’язниця.',
    games: {
      cockroach: {
        name: 'Тарганячі перегони',
        desc: 'Перегони до 30-ї клітинки проти 3 ботів. Кожен хід кидаємо кубик. Перемога: <b>×3</b>.',
        racers: ['Ви', 'Спринтер', 'Блискавка', 'Турбо'],
        rollBtn: '🎲 Кинути кубики',
        win: '🏆 Ваш тарган фінішував першим! Виграш ×3',
        lose: '😔 Першим фінішував {name}.'
      },
      blackjack: {
        name: 'Очко 21',
        desc: 'Поле 6×6 із картами від 2 до 11. Два кубики обирають рядок і стовпець. Дилер зупиняється на <b>17</b>. Перемога <b>×2</b>.',
        you: 'Ви',
        dealer: 'Дилер',
        hit: '🃏 Ще карту',
        stand: '✋ Досить',
        bust: 'У вас {sum} — перебір!',
        dBust: 'У дилера перебір ({dSum})! Перемога ×2',
        dWin: 'Дилер переміг ({dSum} проти {pSum}).',
        pWin: 'Ви перемогли ({pSum} проти {dSum})! ×2',
        push: 'Нічия ({pSum}) — повернення ставки.'
      },
      slots: {
        name: 'Автомат',
        desc: 'Три барабани: три 🍒 = <b>×2</b>, три 🍉 = <b>×5</b>, три 7️⃣ = <b>×10</b>.',
        spin: '🎰 Крутити',
        c2: '🍒🍒🍒 Три вишні! ×2',
        c5: '🍉🍉🍉 Три кавуни! ×5',
        c10: '7️⃣7️⃣7️⃣ ДЖЕКПОТ! Три сімки! ×10',
        miss: '{syms} — не пощастило.'
      },
      darts: {
        name: 'Дартс',
        desc: '5 кидків по два кубики (числа перемножуються). Наберіть <b>111+</b> для <b>×6</b> (85+ = ×2, 60+ = повернення).',
        sum: 'Поточна сума',
        throwBtn: '🎯 Кинути ({cur}/{max})',
        w6: '🎯 {total} очок — ціль досягнуто! ×6',
        w2: '🎯 {total} очок — гарний результат! ×2',
        w1: '🎯 {total} очок — повернення ставки.',
        lose: '🎯 Лише {total} очок — менше 60.'
      },
      roulette: {
        name: 'Рулетка',
        desc: 'Два кубики перемножуються (1–36). Ставте на червоне (×2), чорне (×2) або точне число (×8).',
        redOpt: '🔴 Червоне ×2',
        blackOpt: '⚫ Чорне ×2',
        numOpt: '🎯 Точне число ×8',
        redList: 'Червоні числа',
        blackList: 'Чорні числа',
        spin: '🎡 Крутити рулетку',
        redWord: '🔴 Червоне',
        blackWord: '⚫ Чорне',
        winColor: 'Випало {p} ({color}) — виграш! ×2',
        loseColor: 'Випало {p} ({color}) — не вгадали.',
        winNum: 'Випало {p} — точне влучання! ×8',
        loseNum: 'Випало {p}, а ви ставили на {n}.'
      }
    }
  },
  uz: {
    locale: 'uz-UZ',
    currency: 'soʻm',
    title: '«Yoʻl» Kazinosi',
    sub: 'Uylar orasida erkin harakatlanish',
    themeDark: 'Tungi',
    themeLight: 'Yorugʻ',
    capital: 'Kapital',
    profit: 'Yoʻl balansi',
    house: 'Joriy uy',
    completed: 'Bajarilgan uylar',
    start: 'Boshlanish',
    finish: 'Finish',
    pathHint: '💡 Oʻzingiz xohlagan paytda istalgan uyni bosing yoki «Keyingi uy →» tugmasidan foydalaning.',
    prevHouse: '← Orqaga',
    nextHouse: 'Keyingi uy →',
    toFinish: 'Finishga →',
    logTitle: 'Voqealar jurnali',
    newGameBtn: '🔁 Yangi oʻyin',
    welcomeTitle: '«Yoʻl» Kazinosiga xush kelibsiz',
    welcomeDesc: 'Boshlangʻich kapital: <b>{money}</b>. Oldinda tasodifiy mini-oʻyinlari bor <b>{len} ta uy</b> kutmoqda. Qachon oʻynash va qachon oldinga oʻtishni oʻzingiz hal qilasiz.',
    enterFirst: '1-uyga kirish →',
    houseBadge: '{pos} / {len} uy',
    playedBadge: 'Oʻynalgan raundlar: {cnt}',
    betLabel: 'Sizning garovingiz:',
    allIn: 'BORINI',
    placeBetBtn: 'Garov tikish va oʻynash',
    goNextHouseBtn: 'Keyingi uyga oʻtish →',
    finishJourneyBtn: 'Natijani koʻrish →',
    playAgainHouseBtn: '🔁 Yana oʻynash',
    finishRichTitle: '🎉 Yoʻlni muvaffaqiyatli yengdingiz!',
    finishSafeTitle: '🏁 Yoʻl yakunlandi!',
    finishDesc: 'Yakuniy kapital: <b>{money}</b> (balans: <b>{profit}</b>). {extra}',
    finishExtraWin: 'Ajoyib foyda — omad siz tomonda!',
    finishExtraEven: 'Finishga sogʻ-salomat yetib keldingiz.',
    backToHouses: '← Uylarga qaytish',
    playAgainMain: '🔁 Qayta oʻynash',
    prisonTitle: 'Qamoq!',
    prisonDesc: 'Kapital finishdan oldin nolga tushdi. Qarzdorlar sizni topib kelishdi…',
    logStart: '🎮 Yangi oʻyin: {money}, {len} ta uy.',
    logMoved: '➡️ #{pos}-uyga oʻtish ({game}).',
    logBet: '🎲 #{pos}-uy — garov {bet} ({game}).',
    logResult: '{icon} {game}: {net} (×{mult})',
    logPrison: '🚔 Kapital 0 — qamoq.',
    games: {
      cockroach: {
        name: 'Tarakan poygasi',
        desc: '3 ta botga qarshi 30-katakkacha poyga. Har yurishda zar tashlanadi. Gʻalaba: <b>×3</b>.',
        racers: ['Siz', 'Sprinter', 'Chaqmoq', 'Turbo'],
        rollBtn: '🎲 Zar tashlash',
        win: '🏆 Tarakaningiz birinchi keldi! Yutuq ×3',
        lose: '😔 Birinchi boʻlib {name} yetib keldi.'
      },
      blackjack: {
        name: '21 Ochko',
        desc: '6×6 kataklarda 2–11 kartalar. Ikki zar qator va ustunni tanlaydi. Diler <b>17</b> da toʻxtaydi. Gʻalaba <b>×2</b>.',
        you: 'Siz',
        dealer: 'Diler',
        hit: '🃏 Yana karta',
        stand: '✋ Yetarli',
        bust: 'Sizda {sum} — oshib ketdi!',
        dBust: 'Dilerda oshib ketdi ({dSum})! Gʻalaba ×2',
        dWin: 'Diler yutdi ({dSum} qarshi {pSum}).',
        pWin: 'Siz yutdingiz ({pSum} qarshi {dSum})! ×2',
        push: 'Durang ({pSum}) — garov qaytariladi.'
      },
      slots: {
        name: 'Avtomat (Slotlar)',
        desc: 'Uch baraban: uchta 🍒 = <b>×2</b>, uchta 🍉 = <b>×5</b>, uchta 7️⃣ = <b>×10</b>.',
        spin: '🎰 Aylantirish',
        c2: '🍒🍒🍒 Uchta olcha! ×2',
        c5: '🍉🍉🍉 Uchta tarvuz! ×5',
        c10: '7️⃣7️⃣7️⃣ JEKPOT! Uchta yetti! ×10',
        miss: '{syms} — bu safar omad kelmadi.'
      },
      darts: {
        name: 'Darts',
        desc: '5 ta tashlash, har safar ikki zar koʻpaytiriladi. <b>111+</b> ball uchun <b>×6</b> (85+ = ×2, 60+ = qaytariladi).',
        sum: 'Joriy jami',
        throwBtn: '🎯 Tashlash ({cur}/{max})',
        w6: '🎯 {total} ball — maqsad bajarildi! ×6',
        w2: '🎯 {total} ball — yaxshi natija! ×2',
        w1: '🎯 {total} ball — garov qaytarildi.',
        lose: '🎯 Atigi {total} ball — 60 dan kam.'
      },
      roulette: {
        name: 'Ruletka',
        desc: 'Ikki zar koʻpaytiriladi (1–36). Qizil (×2), qora (×2) yoki aniq raqamga (×8) garov tiking.',
        redOpt: '🔴 Qizil ×2',
        blackOpt: '⚫ Qora ×2',
        numOpt: '🎯 Aniq raqam ×8',
        redList: 'Qizil raqamlar',
        blackList: 'Qora raqamlar',
        spin: '🎡 Ruletkani aylantirish',
        redWord: '🔴 Qizil',
        blackWord: '⚫ Qora',
        winColor: '{p} ({color}) tushdi — yutuq! ×2',
        loseColor: '{p} ({color}) tushdi — topa olmadingiz.',
        winNum: '{p} tushdi — aniq zarba! ×8',
        loseNum: '{p} tushdi, siz esa {n} ga tikdingiz.'
      }
    }
  }
};

const GAME_ICONS = {
  cockroach: '🪳',
  blackjack: '🃏',
  slots: '🎰',
  darts: '🎯',
  roulette: '🎡'
};

/* =====================================================================
   УТИЛИТЫ, ЗВУК, ТЕМА, АКЦЕНТ, ЯЗЫК, ЧАСЫ
   ===================================================================== */
const d6 = () => 1 + Math.floor(Math.random() * 6);
const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const $ = id => document.getElementById(id);

let currentLang = 'ru';
let currentTheme = 'dark';
let currentAccent = 'gold';
let soundEnabled = true;
let audioCtx = null;

try {
  const savedLang = localStorage.getItem('casino_lang');
  if (savedLang && I18N[savedLang]) currentLang = savedLang;
  const savedTheme = localStorage.getItem('casino_theme');
  if (savedTheme === 'light' || savedTheme === 'dark') currentTheme = savedTheme;
  const savedAccent = localStorage.getItem('casino_accent');
  if (savedAccent && ACCENTS.some(a => a.id === savedAccent)) currentAccent = savedAccent;
  const savedSound = localStorage.getItem('casino_sound');
  if (savedSound === '0') soundEnabled = false;
} catch (e) {}

const t = () => I18N[currentLang] || I18N.ru;
const tpl = (str, vars = {}) => str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ''));

function fmt(n) {
  const cfg = t();
  const formatted = Math.round(n).toLocaleString(cfg.locale);
  return cfg.currency === '$' || cfg.currency === '¥' || cfg.currency === '€'
    ? `${cfg.currency}${formatted}`
    : `${formatted} ${cfg.currency}`;
}

function playTone(freq = 440, dur = 0.09, type = 'sine', gainVal = 0.06) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function sfxRoll() {
  playTone(320, 0.07, 'triangle', 0.05);
  setTimeout(() => playTone(480, 0.07, 'triangle', 0.05), 55);
}
function sfxWin() {
  playTone(523, 0.1, 'sine', 0.07);
  setTimeout(() => playTone(659, 0.1, 'sine', 0.07), 90);
  setTimeout(() => playTone(784, 0.18, 'sine', 0.08), 180);
}
function sfxLose() {
  playTone(240, 0.14, 'sawtooth', 0.05);
  setTimeout(() => playTone(180, 0.2, 'sawtooth', 0.05), 110);
}

function updateClock() {
  const now = new Date();
  const locale = t().locale;
  try {
    $('clockTime').textContent = new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(now);
    $('clockDate').textContent = new Intl.DateTimeFormat(locale, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(now);
  } catch (e) {
    $('clockTime').textContent = now.toLocaleTimeString();
    $('clockDate').textContent = now.toLocaleDateString();
  }
}
setInterval(updateClock, 1000);

function applyTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  $('themeIcon').textContent = currentTheme === 'dark' ? '🌙' : '☀️';
  $('themeLabel').textContent = currentTheme === 'dark' ? t().themeDark : t().themeLight;
  try { localStorage.setItem('casino_theme', currentTheme); } catch (e) {}
}

function applyAccent() {
  document.documentElement.setAttribute('data-accent', currentAccent);
  const al = ACCENT_LABELS[currentLang] || ACCENT_LABELS.ru;
  $('accentLabel').textContent = al.label;
  renderAccentMenu();
  try { localStorage.setItem('casino_accent', currentAccent); } catch (e) {}
}

function renderAccentMenu() {
  const al = ACCENT_LABELS[currentLang] || ACCENT_LABELS.ru;
  const menu = $('accentMenu');
  menu.innerHTML = ACCENTS.map(a => `
    <button class="menu-item ${a.id === currentAccent ? 'active' : ''}" type="button" role="menuitem" data-accent="${a.id}">
      <span class="menu-left">
        <span class="swatch-dot" style="background:${a.hex}"></span>
        <span>${al[a.id] || a.id}</span>
      </span>
      ${a.id === currentAccent ? '<span class="menu-check">✓</span>' : ''}
    </button>
  `).join('');

  menu.querySelectorAll('.menu-item').forEach(btn => {
    btn.addEventListener('click', () => {
      currentAccent = btn.dataset.accent;
      applyAccent();
      closeAllMenus();
      playTone(540, 0.05, 'sine', 0.035);
    });
  });
}

function renderLangMenu() {
  const activeObj = LANGS.find(l => l.code === currentLang) || LANGS[0];
  $('langFlag').textContent = activeObj.flag;
  $('langCode').textContent = activeObj.short;

  const menu = $('langMenu');
  menu.innerHTML = LANGS.map(l => `
    <button class="menu-item ${l.code === currentLang ? 'active' : ''}" type="button" role="menuitem" data-lang="${l.code}">
      <span class="menu-left">
        <span class="menu-flag">${l.flag}</span>
        <span>${l.name}</span>
      </span>
      <span class="menu-left" style="gap:6px">
        <span class="menu-code">${l.short}</span>
        ${l.code === currentLang ? '<span class="menu-check">✓</span>' : ''}
      </span>
    </button>
  `).join('');

  menu.querySelectorAll('.menu-item').forEach(btn => {
    btn.addEventListener('click', () => {
      currentLang = btn.dataset.lang;
      try { localStorage.setItem('casino_lang', currentLang); } catch (err) {}
      closeAllMenus();
      renderLangMenu();
      applyAccent();
      if (!activeRound) renderBoard();
      else {
        applyStaticLabels();
        renderStats();
        renderPath();
      }
      playTone(500, 0.05, 'sine', 0.035);
    });
  });
}

function closeAllMenus() {
  $('accentDropdown').classList.remove('open');
  $('langDropdown').classList.remove('open');
  $('btnAccent').setAttribute('aria-expanded', 'false');
  $('btnLang').setAttribute('aria-expanded', 'false');
}

function applyStaticLabels() {
  const L = t();
  document.documentElement.lang = currentLang;
  document.title = `${L.title} — macOS 27`;
  $('appTitle').textContent = L.title;
  $('appSub').textContent = L.sub;
  $('lblCapital').textContent = L.capital;
  $('lblProfit').textContent = L.profit;
  $('lblHouse').textContent = L.house;
  $('lblCompleted').textContent = L.completed;
  $('pathHint').textContent = L.pathHint;
  $('prevHouseTopBtn').textContent = L.prevHouse;
  $('nextHouseTopBtn').textContent = S && S.pos === PATH_LENGTH ? L.toFinish : L.nextHouse;
  $('lblLog').textContent = L.logTitle;
  $('restartTopBtn').textContent = L.newGameBtn;
  $('soundIcon').textContent = soundEnabled ? '🔊' : '🔇';
  applyTheme();
  applyAccent();
  renderLangMenu();
  updateClock();
}

/* =====================================================================
   КОНСТАНТЫ И СОСТОЯНИЕ ИГРЫ
   ===================================================================== */
const START_MONEY = 5000;
const MIN_BET = 100;
const PATH_LENGTH = 10;

let S = null;
let activeRound = false;

function newGame() {
  const bag = [];
  const keys = Object.keys(GAME_ICONS);
  while (bag.length < PATH_LENGTH) bag.push(...shuffle([...keys]));
  S = {
    money: START_MONEY,
    pos: 0,
    houses: bag.slice(0, PATH_LENGTH).map(type => ({ type, done: false, rounds: 0, lastResult: null })),
    over: false,
    log: []
  };
  activeRound = false;
  $('overlay').classList.add('hidden');
  $('logList').innerHTML = '';
  addLog(tpl(t().logStart, { money: fmt(START_MONEY), len: PATH_LENGTH }));
  renderBoard();
}

/* =====================================================================
   ЖУРНАЛ
   ===================================================================== */
function addLog(text, cls = '') {
  S.log.unshift({ text, cls });
  const el = document.createElement('div');
  el.className = 'logitem ' + cls;
  el.textContent = text;
  const list = $('logList');
  list.insertBefore(el, list.firstChild);
  while (list.children.length > 40) list.removeChild(list.lastChild);
}

/* =====================================================================
   НАВИГАЦИЯ МЕЖДУ ДОМАМИ
   ===================================================================== */
function goToHouse(targetPos) {
  if (S.over || activeRound) return;
  if (targetPos < 0 || targetPos > PATH_LENGTH + 1) return;
  S.pos = targetPos;
  if (S.pos >= 1 && S.pos <= PATH_LENGTH) {
    const h = S.houses[S.pos - 1];
    const gName = t().games[h.type].name;
    addLog(tpl(t().logMoved, { pos: S.pos, game: gName }));
  }
  playTone(400, 0.06, 'sine', 0.04);
  renderBoard();
}

/* =====================================================================
   ОТРИСОВКА ИНТЕРФЕЙСА
   ===================================================================== */
function renderStats() {
  $('money').textContent = fmt(S.money);
  $('money').style.color = S.money < 1000 ? 'var(--red-text)' : 'var(--accent)';

  const diff = S.money - START_MONEY;
  const sign = diff > 0 ? '+' : '';
  $('profitVal').textContent = sign + fmt(diff);
  $('profitVal').style.color = diff > 0 ? 'var(--green-text)' : diff < 0 ? 'var(--red-text)' : 'var(--accent)';

  const doneCnt = S.houses.filter(h => h.done).length;
  $('doneCount').textContent = `${doneCnt} / ${PATH_LENGTH}`;

  const L = t();
  $('posLabel').textContent = S.pos === 0 ? L.start : (S.pos > PATH_LENGTH ? L.finish : `${S.pos} / ${PATH_LENGTH}`);

  $('prevHouseTopBtn').disabled = activeRound || S.pos <= 1 || S.pos > PATH_LENGTH;
  $('nextHouseTopBtn').disabled = activeRound || S.pos > PATH_LENGTH;
  $('nextHouseTopBtn').textContent = S.pos === PATH_LENGTH ? L.toFinish : L.nextHouse;
}

function renderPath() {
  const L = t();
  $('path').innerHTML = S.houses.map((h, i) => {
    const idx = i + 1;
    const cls = ['house'];
    if (h.done) cls.push('done');
    if (idx === S.pos) cls.push('active');
    const gName = L.games[h.type].name;
    return `<div class="${cls.join(' ')}" data-idx="${idx}" title="${idx}. ${gName}">
      ${h.done ? '<span class="status-dot">✅</span>' : ''}
      <div class="num">#${idx}</div>
      <div class="ic">${GAME_ICONS[h.type]}</div>
      <div class="hname">${gName}</div>
    </div>`;
  }).join('');

  $('path').querySelectorAll('.house').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.dataset.idx, 10);
      if (!activeRound) goToHouse(idx);
    });
  });
}

function renderBoard() {
  applyStaticLabels();
  renderStats();
  renderPath();
  const area = $('gameArea');
  area.innerHTML = '';

  if (S.over) return;
  if (S.pos === 0) return renderStart();
  if (S.pos > PATH_LENGTH) return renderFinish();

  const house = S.houses[S.pos - 1];
  return renderHouse(house);
}

function renderStart() {
  const L = t();
  $('gameArea').innerHTML = `
    <div class="panel center">
      <h2>${L.welcomeTitle}</h2>
      <p class="hint">${tpl(L.welcomeDesc, { money: fmt(START_MONEY), len: PATH_LENGTH })}</p>
      <div class="row">
        <button class="btn primary" id="startBtn" type="button">${L.enterFirst}</button>
      </div>
    </div>`;
  $('startBtn').addEventListener('click', () => goToHouse(1));
}

function renderFinish() {
  const L = t();
  const diff = S.money - START_MONEY;
  const rich = diff > 0;
  const sign = diff > 0 ? '+' : '';
  $('gameArea').innerHTML = `
    <div class="panel center">
      <h2>${rich ? L.finishRichTitle : L.finishSafeTitle}</h2>
      <p class="hint">
        ${tpl(L.finishDesc, {
          money: fmt(S.money),
          profit: sign + fmt(diff),
          extra: rich ? L.finishExtraWin : L.finishExtraEven
        })}
      </p>
      <div class="row">
        <button class="btn" id="backHousesBtn" type="button">${L.backToHouses}</button>
        <button class="btn primary" id="againBtn" type="button">${L.playAgainMain}</button>
      </div>
    </div>`;
  $('backHousesBtn').addEventListener('click', () => goToHouse(PATH_LENGTH));
  $('againBtn').addEventListener('click', newGame);
}

function renderHouse(house) {
  const L = t();
  const g = L.games[house.type];
  const icon = GAME_ICONS[house.type];
  const isLast = S.pos === PATH_LENGTH;

  const area = $('gameArea');
  area.innerHTML = `
    <div class="panel">
      <div class="house-top">
        <div class="house-badge">${tpl(L.houseBadge, { pos: S.pos, len: PATH_LENGTH })}</div>
        ${house.rounds > 0 ? `<div class="house-badge" style="border-color:rgba(48,209,88,0.45);background:var(--green-soft);color:var(--green-text)">${tpl(L.playedBadge, { cnt: house.rounds })}</div>` : ''}
      </div>
      <h2>${icon} ${g.name}</h2>
      <p class="hint">${g.desc}</p>

      <div class="betbox" id="betbox">
        <div class="bet-row">
          <span style="color:var(--muted);font-size:13px;font-weight:600">${L.betLabel}</span>
          <input type="range" id="betRange">
          <strong id="betVal"></strong>
        </div>
        <div class="quick" id="quickBets">
          <button type="button" data-b="100">100</button>
          <button type="button" data-b="500">500</button>
          <button type="button" data-b="1000">1000</button>
          <button type="button" data-b="half">1/2</button>
          <button type="button" data-b="all">${L.allIn}</button>
        </div>
        <div class="row" style="margin-top:6px">
          <button class="btn primary" id="playBtn" type="button">${L.placeBetBtn}</button>
          <button class="btn next-house" id="skipOrNextBtn" type="button">
            ${isLast ? L.finishJourneyBtn : L.goNextHouseBtn}
          </button>
        </div>
      </div>

      <div id="gameBody" style="display:none"></div>
      <div id="postRoundControls" class="decision-bar" style="display:none">
        <button class="btn" id="playAgainInHouseBtn" type="button">${L.playAgainHouseBtn}</button>
        <button class="btn next-house" id="manualNextHouseBtn" type="button">
          ${isLast ? L.finishJourneyBtn : L.goNextHouseBtn}
        </button>
      </div>
    </div>`;

  const minBet = Math.min(MIN_BET, S.money);
  const maxBet = S.money;
  const step = Math.max(10, Math.floor((maxBet - minBet) / 50) || 10);
  const range = $('betRange');
  range.min = minBet;
  range.max = maxBet;
  range.step = step;
  range.value = Math.min(maxBet, Math.max(minBet, 200));

  const betVal = $('betVal');
  const updateBet = () => {
    const v = Math.min(maxBet, Math.max(minBet, Math.round(range.value)));
    betVal.textContent = fmt(v);
  };
  range.addEventListener('input', updateBet);
  updateBet();

  $('quickBets').addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const b = btn.dataset.b;
    if (b === 'all') range.value = maxBet;
    else if (b === 'half') range.value = Math.max(minBet, Math.round(maxBet / 2));
    else range.value = Math.min(maxBet, Math.max(minBet, +b));
    updateBet();
  });

  $('skipOrNextBtn').addEventListener('click', () => goToHouse(S.pos + 1));
  $('playAgainInHouseBtn').addEventListener('click', () => renderBoard());
  $('manualNextHouseBtn').addEventListener('click', () => goToHouse(S.pos + 1));

  $('playBtn').addEventListener('click', () => {
    const bet = Math.min(maxBet, Math.max(minBet, Math.round(range.value)));
    $('betbox').style.display = 'none';
    const body = $('gameBody');
    body.style.display = 'block';
    activeRound = true;
    S.money -= bet;
    renderStats();
    addLog(tpl(L.logBet, { pos: S.pos, bet: fmt(bet), game: g.name }));

    let finished = false;
    const finish = mult => {
      if (finished) return;
      finished = true;
      activeRound = false;

      const ret = Math.round(bet * mult);
      S.money += ret;
      house.done = true;
      house.rounds++;
      renderStats();
      renderPath();

      const net = ret - bet;
      if (net > 0) sfxWin();
      else if (net < 0) sfxLose();

      addLog(
        tpl(t().logResult, {
          icon,
          game: t().games[house.type].name,
          net: (net > 0 ? '+' : '') + fmt(net),
          mult
        }),
        net > 0 ? 'win' : net < 0 ? 'lose' : ''
      );

      if (S.money <= 0) {
        setTimeout(() => gameOver(), 900);
        return;
      }

      const postBar = $('postRoundControls');
      if (postBar) postBar.style.display = 'flex';
    };

    startGame(house.type, body, bet, finish);
  });
}

function gameOver() {
  S.over = true;
  activeRound = false;
  const L = t();
  const ov = $('overlay');
  $('modal').innerHTML = `
    <div class="big">🚔</div>
    <h2>${L.prisonTitle}</h2>
    <p>${L.prisonDesc}</p>
    <button class="btn primary" id="ovBtn" type="button" style="margin-top:18px">${L.newGameBtn}</button>`;
  ov.classList.remove('hidden');
  $('ovBtn').addEventListener('click', newGame);
  addLog(L.logPrison, 'lose');
}

/* =====================================================================
   ИГРА 1 — ТАРАКАНЬИ БЕГА
   ===================================================================== */
function gameCockroach(root, bet, done) {
  const GOAL = 30;
  const g = t().games.cockroach;
  const emojis = ['🪳', '🐜', '🐞', '🦗'];
  const racers = g.racers.map((name, idx) => ({
    name,
    emoji: emojis[idx],
    pos: 0,
    human: idx === 0
  }));
  let over = false;

  root.innerHTML = `
    <div class="lanes" id="lanes"></div>
    <div class="row" id="diceRow" style="min-height:50px"></div>
    <div class="row"><button class="btn primary" id="rollBtn" type="button">${g.rollBtn}</button></div>
    <div id="res"></div>`;

  const lanesEl = root.querySelector('#lanes');
  const diceEl = root.querySelector('#diceRow');
  const rollBtn = root.querySelector('#rollBtn');
  const resEl = root.querySelector('#res');

  const drawLanes = () => {
    lanesEl.innerHTML = racers.map(r => `
      <div class="lane ${r.human ? 'human' : ''}">
        <span class="lane-name">${r.emoji} ${r.name}</span>
        <div class="lane-bar"><div class="lane-fill" style="width:${Math.min(100, (r.pos / GOAL) * 100)}%"></div></div>
        <span class="lane-pos">${r.pos}/${GOAL}</span>
      </div>`).join('');
  };
  drawLanes();

  rollBtn.addEventListener('click', () => {
    if (over) return;
    rollBtn.disabled = true;
    sfxRoll();

    const rolls = racers.map(() => d6());
    diceEl.innerHTML = rolls.map((v, i) => `<span class="die ${i === 0 ? 'human' : ''}">${v}</span>`).join('');
    racers.forEach((r, i) => { r.pos += rolls[i]; });

    setTimeout(() => {
      drawLanes();
      if (racers[0].pos >= GOAL) return endRound(true, g.win);
      const bot = racers.slice(1).find(r => r.pos >= GOAL);
      if (bot) return endRound(false, tpl(g.lose, { name: `${bot.emoji} ${bot.name}` }));
      rollBtn.disabled = false;
    }, 350);
  });

  function endRound(win, msg) {
    over = true;
    rollBtn.style.display = 'none';
    resEl.innerHTML = `<div class="result ${win ? 'win' : 'lose'}">${msg}</div>`;
    done(win ? 3 : 0);
  }
}

/* =====================================================================
   ИГРА 2 — ОЧКО 21
   ===================================================================== */
function gameBlackjack(root, bet, done) {
  const g = t().games.blackjack;
  const grid = [];
  for (let r = 0; r < 6; r++) {
    grid.push([]);
    for (let c = 0; c < 6; c++) grid[r].push(2 + Math.floor(Math.random() * 10));
  }
  let pSum = 0, dSum = 0, over = false;
  const pCards = [], dCards = [];

  root.innerHTML = `
    <div class="sumline">
      <div>${g.you}: <b id="pSum">0</b> <span id="pCards" style="color:var(--muted);font-size:13px"></span></div>
      <div>${g.dealer}: <b id="dSum">0</b> <span id="dCards" style="color:var(--muted);font-size:13px"></span></div>
    </div>
    <div id="gridBox"></div>
    <div class="row" id="bjActionRow">
      <button class="btn primary" id="hitBtn" type="button">${g.hit}</button>
      <button class="btn" id="standBtn" type="button">${g.stand}</button>
    </div>
    <div id="res"></div>`;

  const gridBox = root.querySelector('#gridBox');
  const resEl = root.querySelector('#res');
  const hitBtn = root.querySelector('#hitBtn');
  const standBtn = root.querySelector('#standBtn');
  const actionRow = root.querySelector('#bjActionRow');

  function drawGrid(hl) {
    let html = '<table class="cardgrid"><tr><th></th>';
    for (let c = 1; c <= 6; c++) html += `<th>${c}</th>`;
    html += '</tr>';
    for (let r = 0; r < 6; r++) {
      html += `<tr><th>${r + 1}</th>`;
      for (let c = 0; c < 6; c++) {
        const on = hl && hl[0] === r && hl[1] === c;
        html += `<td class="${on ? 'hl' : ''}">${grid[r][c]}</td>`;
      }
      html += '</tr>';
    }
    gridBox.innerHTML = html + '</table>';
  }
  drawGrid();

  function drawCard() {
    const r = d6() - 1, c = d6() - 1;
    return { r, c, v: grid[r][c] };
  }

  function updateUI() {
    root.querySelector('#pSum').textContent = pSum;
    root.querySelector('#dSum').textContent = dSum;
    root.querySelector('#pCards').textContent = pCards.length ? `(${pCards.map(x => x.v).join(' + ')})` : '';
    root.querySelector('#dCards').textContent = dCards.length ? `(${dCards.map(x => x.v).join(' + ')})` : '';
  }

  hitBtn.addEventListener('click', () => {
    if (over) return;
    sfxRoll();
    const card = drawCard();
    pSum += card.v;
    pCards.push(card);
    drawGrid([card.r, card.c]);
    updateUI();

    if (pSum > 21) {
      over = true;
      actionRow.style.display = 'none';
      resEl.innerHTML = `<div class="result lose">${tpl(g.bust, { sum: pSum })}</div>`;
      done(0);
    } else if (pSum === 21) {
      standBtn.click();
    }
  });

  standBtn.addEventListener('click', () => {
    if (over) return;
    over = true;
    actionRow.style.display = 'none';
    dealerTurn();
  });

  function dealerTurn() {
    if (dSum >= 17) return resolve();
    sfxRoll();
    const card = drawCard();
    dSum += card.v;
    dCards.push(card);
    drawGrid([card.r, card.c]);
    updateUI();
    setTimeout(dealerTurn, 550);
  }

  function resolve() {
    let mult, msg, cls;
    if (dSum > 21) {
      mult = 2; msg = tpl(g.dBust, { dSum }); cls = 'win';
    } else if (dSum > pSum) {
      mult = 0; msg = tpl(g.dWin, { dSum, pSum }); cls = 'lose';
    } else if (dSum < pSum) {
      mult = 2; msg = tpl(g.pWin, { pSum, dSum }); cls = 'win';
    } else {
      mult = 1; msg = tpl(g.push, { pSum }); cls = 'push';
    }
    resEl.innerHTML = `<div class="result ${cls}">${msg}</div>`;
    done(mult);
  }
}

/* =====================================================================
   ИГРА 3 — АВТОМАТ (СЛОТЫ)
   ===================================================================== */
function gameSlots(root, bet, done) {
  const g = t().games.slots;
  const base = ['🍒', '🍒', '🍒', '🍉', '🍉', '7️⃣'];
  const reels = [0, 1, 2].map(() => shuffle([...base]));
  let over = false;

  root.innerHTML = `
    <div class="reels" id="reels"></div>
    <div class="row" id="diceRow" style="min-height:50px"></div>
    <div class="row"><button class="btn primary" id="spinBtn" type="button">${g.spin}</button></div>
    <div id="res"></div>`;

  const reelsEl = root.querySelector('#reels');
  const diceEl = root.querySelector('#diceRow');
  const spinBtn = root.querySelector('#spinBtn');
  const resEl = root.querySelector('#res');

  function drawReels(hits) {
    reelsEl.innerHTML = reels.map((reel, ci) => `
      <div class="reel">
        ${reel.map((s, ri) => `<div class="cell ${hits && hits[ci] === ri ? 'hl' : ''}">${s}</div>`).join('')}
      </div>`).join('');
  }
  drawReels();

  spinBtn.addEventListener('click', () => {
    if (over) return;
    over = true;
    spinBtn.style.display = 'none';
    sfxRoll();

    const rolls = [d6(), d6(), d6()];
    const hits = rolls.map(r => r - 1);
    diceEl.innerHTML = rolls.map(v => `<span class="die">${v}</span>`).join('');

    setTimeout(() => {
      drawReels(hits);
      const syms = hits.map((h, i) => reels[i][h]);

      let mult = 0, msg, cls = 'lose';
      if (syms[0] === syms[1] && syms[1] === syms[2]) {
        if (syms[0] === '🍒') { mult = 2; msg = g.c2; cls = 'win'; }
        else if (syms[0] === '🍉') { mult = 5; msg = g.c5; cls = 'win'; }
        else { mult = 10; msg = g.c10; cls = 'win'; }
      } else {
        msg = tpl(g.miss, { syms: syms.join(' ') });
      }

      resEl.innerHTML = `<div class="result ${cls}">${msg}</div>`;
      done(mult);
    }, 420);
  });
}

/* =====================================================================
   ИГРА 4 — ДАРТС
   ===================================================================== */
function gameDarts(root, bet, done) {
  const g = t().games.darts;
  const THROWS = 5;
  const list = [];
  let over = false;

  root.innerHTML = `
    <div class="throws" id="throws"></div>
    <div class="sumline"><div>${g.sum}: <b id="total">0</b> / 111</div></div>
    <div class="row" id="diceRow" style="min-height:50px"></div>
    <div class="row"><button class="btn primary" id="throwBtn" type="button">${tpl(g.throwBtn, { cur: 1, max: THROWS })}</button></div>
    <div id="res"></div>`;

  const throwsEl = root.querySelector('#throws');
  const diceEl = root.querySelector('#diceRow');
  const totalEl = root.querySelector('#total');
  const throwBtn = root.querySelector('#throwBtn');
  const resEl = root.querySelector('#res');

  function drawThrows() {
    throwsEl.innerHTML = list.map(item =>
      `<div class="throw">${item.a} × ${item.b}<b>${item.p}</b></div>`).join('');
    totalEl.textContent = list.reduce((s, item) => s + item.p, 0);
  }

  throwBtn.addEventListener('click', () => {
    if (over) return;
    sfxRoll();
    const a = d6(), b = d6();
    list.push({ a, b, p: a * b });
    diceEl.innerHTML = `<span class="die">${a}</span><span class="die">${b}</span>`;
    drawThrows();

    if (list.length >= THROWS) {
      over = true;
      throwBtn.style.display = 'none';
      setTimeout(resolve, 450);
    } else {
      throwBtn.textContent = tpl(g.throwBtn, { cur: list.length + 1, max: THROWS });
    }
  });

  function resolve() {
    const total = list.reduce((s, item) => s + item.p, 0);
    let mult, msg, cls;
    if (total >= 111) { mult = 6; msg = tpl(g.w6, { total }); cls = 'win'; }
    else if (total >= 85) { mult = 2; msg = tpl(g.w2, { total }); cls = 'win'; }
    else if (total >= 60) { mult = 1; msg = tpl(g.w1, { total }); cls = 'push'; }
    else { mult = 0; msg = tpl(g.lose, { total }); cls = 'lose'; }
    resEl.innerHTML = `<div class="result ${cls}">${msg}</div>`;
    done(mult);
  }
}

/* =====================================================================
   ИГРА 5 — РУЛЕТКА
   ===================================================================== */
const RED_NUMS = [1, 2, 4, 6, 8, 10, 12];
const BLACK_NUMS = [3, 5, 9, 15, 16, 18, 20, 24, 25, 30, 36];

function gameRoulette(root, bet, done) {
  const g = t().games.roulette;
  let choice = 'red';
  let over = false;

  root.innerHTML = `
    <div class="opts" id="opts">
      <div class="opt sel" data-c="red">${g.redOpt}</div>
      <div class="opt" data-c="black">${g.blackOpt}</div>
      <div class="opt" data-c="num">${g.numOpt}
        <input class="numinput" id="numIn" type="number" min="1" max="36" value="6">
      </div>
    </div>
    <div class="legend">
      <span class="r">${g.redList}: ${RED_NUMS.join(', ')}</span><br>
      <span class="b">${g.blackList}: ${BLACK_NUMS.join(', ')}</span>
    </div>
    <div class="row" id="diceRow" style="min-height:50px;margin-top:12px"></div>
    <div class="row"><button class="btn primary" id="spinBtn" type="button">${g.spin}</button></div>
    <div id="res"></div>`;

  const optsEl = root.querySelector('#opts');
  const numIn = root.querySelector('#numIn');
  const diceEl = root.querySelector('#diceRow');
  const spinBtn = root.querySelector('#spinBtn');
  const resEl = root.querySelector('#res');

  optsEl.addEventListener('click', e => {
    const opt = e.target.closest('.opt');
    if (!opt || e.target === numIn) return;
    choice = opt.dataset.c;
    [...optsEl.children].forEach(o => o.classList.toggle('sel', o === opt));
  });

  numIn.addEventListener('input', () => {
    choice = 'num';
    [...optsEl.children].forEach(o => o.classList.toggle('sel', o.dataset.c === 'num'));
  });

  spinBtn.addEventListener('click', () => {
    if (over) return;
    over = true;
    spinBtn.style.display = 'none';
    sfxRoll();

    const a = d6(), b = d6();
    const p = a * b;
    diceEl.innerHTML = `<span class="die">${a}</span><span class="die">${b}</span>
      <span style="font-size:22px;color:var(--muted);align-self:center;margin-left:8px">= <b style="color:var(--accent);font-size:26px">${p}</b></span>`;

    setTimeout(() => {
      const isRed = RED_NUMS.includes(p);
      const colorName = isRed ? g.redWord : g.blackWord;
      let mult = 0, msg, cls = 'lose';

      if (choice === 'red' || choice === 'black') {
        const hit = (choice === 'red') === isRed;
        if (hit) { mult = 2; msg = tpl(g.winColor, { p, color: colorName }); cls = 'win'; }
        else { msg = tpl(g.loseColor, { p, color: colorName }); }
      } else {
        const n = Math.max(1, Math.min(36, parseInt(numIn.value, 10) || 1));
        if (p === n) { mult = 8; msg = tpl(g.winNum, { p }); cls = 'win'; }
        else { msg = tpl(g.loseNum, { p, n }); }
      }

      resEl.innerHTML = `<div class="result ${cls}">${msg}</div>`;
      done(mult);
    }, 450);
  });
}

/* =====================================================================
   ЗАПУСК И ОБРАБОТЧИКИ ВЕРХНЕЙ ПАНЕЛИ
   ===================================================================== */
function startGame(type, root, bet, done) {
  switch (type) {
    case 'cockroach': return gameCockroach(root, bet, done);
    case 'blackjack': return gameBlackjack(root, bet, done);
    case 'slots':     return gameSlots(root, bet, done);
    case 'darts':     return gameDarts(root, bet, done);
    case 'roulette':  return gameRoulette(root, bet, done);
  }
}

// Dropdown toggles (macOS 27 Liquid Glass menus)
$('btnAccent').addEventListener('click', e => {
  e.stopPropagation();
  const isOpen = $('accentDropdown').classList.contains('open');
  closeAllMenus();
  if (!isOpen) {
    $('accentDropdown').classList.add('open');
    $('btnAccent').setAttribute('aria-expanded', 'true');
  }
});

$('btnLang').addEventListener('click', e => {
  e.stopPropagation();
  const isOpen = $('langDropdown').classList.contains('open');
  closeAllMenus();
  if (!isOpen) {
    $('langDropdown').classList.add('open');
    $('btnLang').setAttribute('aria-expanded', 'true');
  }
});

document.addEventListener('click', e => {
  if (!e.target.closest('.dropdown-wrap')) closeAllMenus();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeAllMenus();
});

$('themeBtn').addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme();
});

$('soundBtn').addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  $('soundIcon').textContent = soundEnabled ? '🔊' : '🔇';
  try { localStorage.setItem('casino_sound', soundEnabled ? '1' : '0'); } catch (e) {}
});

$('prevHouseTopBtn').addEventListener('click', () => {
  if (S.pos > 1) goToHouse(S.pos - 1);
});

$('nextHouseTopBtn').addEventListener('click', () => {
  if (S.pos === 0) goToHouse(1);
  else if (S.pos <= PATH_LENGTH) goToHouse(S.pos + 1);
});

$('restartTopBtn').addEventListener('click', newGame);

newGame();
