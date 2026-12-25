/* Подписи движка на английском: русская строка → английская. Английская страница подключает этот файл первым,
   сборщик (scripts/parts.ts) берёт отсюда же. Новая русская подпись в движке = новая строка здесь. */
window.LX_EN = {
  /* вкладки и типы */
  'слова': 'words', 'картина': 'picture', 'история': 'story', 'фразы': 'phrases', 'тезисы': 'arguments', 'схемы': 'diagrams', 'диалоги': 'dialogues', 'практика': 'practice', 'квест': 'quest', 'тест': 'quiz', 'итог': 'recap',
  'лексика': 'vocabulary', 'ситуация': 'situation', 'дискуссия': 'discussion', 'знакомство': 'intro',
  /* части речи и формы */
  'сущ.': 'noun', 'глагол': 'verb', 'прил.': 'adj.', 'нареч.': 'adv.', 'местоим.': 'pronoun', 'числ.': 'numeral', 'предлог': 'preposition', 'союз': 'conjunction', 'частица': 'particle', 'межд.': 'interj.', 'фраза': 'phrase',
  'только ед. ч.': 'singular only', 'только мн. ч.': 'plural only', 'мн. ч.': 'pl.', 'сравнение': 'comparative', 'превосх.': 'superlative', 'управление': 'goes with', 'сочетание': 'phrase',
  'только узнавать': 'just recognize',
  /* словарь */
  'Словарь': 'Words', 'Нажми на карточку: она перевернётся и покажет произношение, формы и примеры.': 'Tap a card to flip it: you get the pronunciation, the forms and examples.',
  'Все слова': 'All words', 'Все': 'All', 'Поиск слова или перевода': 'Search a word or a translation', 'Найти слово': 'Find a word', 'Выучено': 'Learned', 'из': 'of', 'Скрыть перевод': 'Hide translation', 'Ничего не нашлось': 'Nothing found',
  'Послушать:': 'Listen:', 'Послушать: {0}': 'Listen: {0}', 'Примеры': 'Examples', 'Слово': 'Word', 'Знаю': 'Got it', 'Закрыть': 'Close',
  /* история и фразы */
  'Немецкие слова нажимаются: звучат и показывают перевод.': 'Tap the German words: they speak and show the translation.', 'Открыто': 'Opened', 'Разговор по шагам. Нажми на фразу, чтобы услышать её, и повтори вслух.': 'The conversation step by step. Tap a phrase to hear it, then say it out loud.',
  'Мне говорят': 'They say', 'Говорю я': 'I say',
  /* дискуссия */
  'За и против': 'For and against', 'За': 'For', 'Против': 'Against', 'Таблица': 'Table', 'Связки': 'Linkers', 'Устный ответ': 'Spoken answer', 'Письмо': 'Letter', 'Вид': 'View',
  /* диалоги */
  'Сценки': 'Scenes', 'Диалоги': 'Dialogues', 'Диалог': 'Dialogue', 'Реплики появляются по одной, как в мессенджере. Нажми на немецкую фразу, чтобы услышать её.': 'Lines appear one by one, like in a messenger. Tap a German line to hear it.', 'Реплики появляются по одной. Нажми на немецкую фразу, чтобы услышать её.': 'Lines appear one by one. Tap a German line to hear it.',
  'короткий': 'short', 'средний': 'medium', 'длинный': 'long', 'Следующая реплика': 'Next line', 'Показать всё': 'Show all', 'Перевод': 'Translation',
  /* картина */
  'Нажимай на предметы: они назовут себя.': 'Tap the objects: they say their names.', 'Играть: найди предмет': 'Play: find the object', 'Закончить игру': 'Stop the game', 'Найди:': 'Find:', 'Найдено': 'Found', 'Это': 'That is', 'Есть!': 'Yes!', 'Подсказка: смотри туда, где мигает рамка.': 'Hint: look where the frame is blinking.', 'Всё найдено! С первого раза: {0} из {1}.': 'All found! On the first try: {0} of {1}.', 'Ещё раз': 'Again', 'Послушать слово': 'Hear the word',
  /* схемы */
  'Схемы': 'Diagrams', 'Нажимай на схемы: немецкие слова звучат.': 'Tap the diagrams: the German words speak.', 'Убирай и клади доводы: весы ответят.': 'Take arguments off and put them back: the scales respond.', 'Нажми на номер на рисунке или на строку рядом.': 'Tap a number on the drawing or a line next to it.', 'Нажми на ступень, и стрелка встанет на неё.': 'Tap a step and the pointer moves there.', 'и снова по кругу': 'and around again', 'Шкала': 'Scale', 'Весы': 'Scales',
  /* практика, квест, тест, итог */
  'Практика': 'Practice', 'Послушай': 'Listen', 'Соедини': 'Match', 'Вставь слово': 'Fill in the word', 'Послушай и выбери перевод': 'Listen and pick the translation', 'Послушай и выбери картинку': 'Listen and pick the picture', 'Соедини слово и перевод': 'Match the word and the translation', 'Соедини слово и картинку': 'Match the word and the picture',
  'Проверь себя': 'Check yourself', 'Подходит:': 'The right one:', 'Переписка с персонажем. Выбирай реплики: если ошибёшься, будет подсказка.': 'A chat with a character. Pick your lines: if you miss, you get a hint.', 'Разговор с персонажем. Выбирай реплики: если ошибёшься, будет подсказка.': 'Talk to the character. Pick your lines: if you miss, you get a hint.',
  'Тест': 'Quiz', 'Вопросы по словам и фразам урока. Нужно 80%, чтобы урок засчитался.': 'Questions on the words and phrases of the lesson. You need 80% for the lesson to count.', 'Итог урока': 'Recap', 'Весь словарь урока на одном листе. Нажми на слово, чтобы услышать его.': 'All the words on one sheet. Tap a word to hear it.',
  'Дальше:': 'Next:', 'Часть': 'Part', 'часть': 'part', 'Часть {0} из {1} пройдена': 'Part {0} of {1} done', 'Урок пройден': 'Lesson done', 'в копилке': 'in your pocket', 'Эти слова теперь твои.': 'These words are yours now.',
  /* счёт */
  'слово': 'word', 'слова и фразы': 'words and phrases', 'слов и фраз': 'words and phrases', 'слов': 'words', 'сценка': 'scene', 'сценки': 'scenes', 'сценок': 'scenes', 'диалог': 'dialogue', 'диалога': 'dialogues', 'диалогов': 'dialogues', 'задание': 'task', 'задания': 'tasks', 'заданий': 'tasks', 'минута': 'minute', 'минуты': 'minutes', 'минут': 'minutes',
  /* служебное */
  'Части урока': 'Lesson parts', 'урок': 'lesson', 'Пройдено разделов урока': 'Sections done', 'Разделы урока': 'Lesson sections', 'Группы слов': 'Word groups', 'Пройдено разделов: {0} из {1}': 'Sections done: {0} of {1}',
  /* kit.js: озвучка, задания, ачивка */
  'Пишется так: {0}': 'Spelled like this: {0}', 'женский': 'female', 'мужской': 'male', 'Обычно': 'Normal', 'как в жизни': 'like in real life', 'Медленно': 'Slow', 'по слогам': 'syllable by syllable', 'Озвучка: {0}, {1}': 'Audio: {0}, {1}', 'Озвучка': 'Audio', 'Голос': 'Voice', 'Скорость': 'Speed',
  'Верно': 'Correct', 'Неверно': 'Wrong', 'Пропуск {0}': 'Gap {0}', 'Немецкие буквы': 'German letters', 'Как правильно?': 'What is right?', 'Нажми на слово с ошибкой': 'Tap the word with the mistake', 'Нет связи, упражнение не загрузилось.': 'No connection, the exercise did not load.', 'Повторить': 'Try again', 'Проверить': 'Check', 'Не совсем': 'Not quite', 'Правильно: ': 'Correct: ', 'Дальше': 'Next', 'Результат': 'Result', 'Проверка пройдена': 'Quiz passed', 'Нужно {0}%, попробуй ещё раз': 'You need {0}%, try again', 'Без ошибок': 'No mistakes', 'Готово': 'Done', '{0} из {1}': '{0} of {1}',
  'прочитано': 'read', 'проверка': 'quiz', ' мин': ' min', 'в уроке': 'in the lesson', 'Урок пройден!': 'Lesson done!', 'Урок {0} пройден': 'Lesson {0} done', 'Продолжить': 'Continue',
  /* lexicon.js */
  'Тест пройден': 'Quiz passed', 'Пока меньше 80%': 'Still under 80%', 'Верно {0} из {1}. {2}': 'Correct: {0} of {1}. {2}', 'Урок засчитается, когда разделы прочитаны.': 'The lesson counts once the sections are read.', 'Посмотри ошибки и пройди тест ещё раз.': 'Look at the mistakes and take the quiz again.', 'верно: {0}': 'correct: {0}', 'ошибок: {0}': 'mistakes: {0}', 'Ошибки и объяснения': 'Mistakes and explanations',
  'Начать переписку': 'Start the chat', 'Начать разговор': 'Start talking', 'Подсказка: {0}': 'Hint: {0}', '{0} из {1} с первой попытки': '{0} of {1} on the first try', 'Как местная!': 'Like a local!', 'Пройди ещё раз: станет легче.': 'Go again: it gets easier.',
};
