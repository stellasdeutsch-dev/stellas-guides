# -*- coding: utf-8 -*-
"""
Делает ad-free копию лендинга: вырезает блок рекламы платформы, липкую CTA-плашку
и все внешние ссылки. Исходный файл не изменяется.

    python3 make-free.py <src.html> <dst.html> \
        --foot-title "Немецкий по-человечески" \
        --foot-sub   "Разбор темы «В магазине» · уровень A1-A2" \
        --mq "Ich hätte gerne,Ich nehme das,an der Kasse"

Скрипт падает, если обязательный якорь не найден — молча пропустить рекламу нельзя.
"""
import re, os, argparse

ap = argparse.ArgumentParser()
ap.add_argument('src')
ap.add_argument('dst')
ap.add_argument('--foot-title', default='Немецкий по-человечески')
ap.add_argument('--foot-sub', default='Бесплатный разбор темы')
ap.add_argument('--mq', default='')
a = ap.parse_args()

s = open(a.src, encoding='utf-8').read()
before = len(s)
log = []


def cut(pattern, why, required=True, flags=re.S):
    global s
    new, n = re.subn(pattern, '', s, count=1, flags=flags)
    if n == 0:
        if required:
            raise SystemExit(f'ЯКОРЬ НЕ НАЙДЕН: {why}')
        log.append(f'  пропущено (нет в этом файле): {why}')
        return
    s = new
    log.append(f'  вырезано: {why}')


def sub(pattern, repl, why, required=True, flags=0):
    global s
    new, n = re.subn(pattern, repl, s, count=1, flags=flags)
    if n == 0:
        if required:
            raise SystemExit(f'ЯКОРЬ НЕ НАЙДЕН: {why}')
        log.append(f'  пропущено (нет в этом файле): {why}')
        return
    s = new
    log.append(f'  заменено: {why}')


# ---------- 1. рекламный блок целиком ----------
cut(r'<!-- ={3,} STELLAS AD ={3,} -->.*?(?=<!-- ={3,} FOOTER ={3,} -->)',
    'секции платформы: боли, статистика, скрины, фичи, отзывы, FAQ, цена, финальный CTA')

# ---------- 2. липкая плашка ----------
cut(r'<div class="sticky" id="sticky">.*?</a>\s*</div>\s*', 'липкая CTA-плашка «Забрать»')

# ---------- 3. кнопка в навигации ----------
sub(r'<a class="nav-cta" href="https://app\.lava\.top[^"]*"[^>]*>[^<]*</a>',
    '<a class="nav-cta" href="#cheat">Шпаргалка</a>',
    'кнопка навигации → якорь на шпаргалку')

# ---------- 4. кнопка героя (есть не везде) ----------
sub(r'href="#stellas"', 'href="#cheat"', 'кнопка героя → якорь на шпаргалку', required=False)
sub(r'>Где учить дальше<', '>Сразу к шпаргалке<', 'подпись кнопки героя', required=False)

# ---------- 5. подвал ----------
sub(r'<a class="big" href="https://t\.me/[^"]*"[^>]*>[^<]*</a>',
    lambda m: f'<span class="big">{a.foot_title}</span>',
    'подвал: телеграм → нейтральный заголовок')
sub(r'(<p style="font-size:14px;font-weight:600;color:rgba\(11,11,12,\.62\)">)[^<]*(</p>)',
    lambda m: m.group(1) + a.foot_sub + m.group(2),
    'подвал: подпись под заголовком')
cut(r'\s*<li><a href="https://app\.lava\.top[^"]*"[^>]*>[^<]*</a></li>', 'подвал: пункт «Купить»')
sub(r'<li><a href="#faq">Вопросы</a></li>', '<li><a href="#cheat">Шпаргалка</a></li>',
    'подвал: «Вопросы» → «Шпаргалка»')
sub(r'<p class="foot-legal">© \d{4} Stellas\. ', '<p class="foot-legal">', 'подвал: копирайт')
sub(r'\.foot a\.big\{font-size:22px;font-weight:800;color:var\(--ink\);letter-spacing:-\.02em;'
    r'word-break:break-word;transition:opacity \.2s\}\n\.foot a\.big:hover\{opacity:\.6\}',
    '.foot .big{display:block;font-size:22px;font-weight:800;color:var(--ink);'
    'letter-spacing:-.02em;word-break:break-word}',
    'подвал: селектор заголовка работает и на span')

# ---------- 6. бегущая строка ----------
if a.mq:
    words = ','.join("'" + w.strip().replace("'", "\\'") + "'" for w in a.mq.split(','))
    sub(r'const MQ2=\[[^\]]*\];', f'const MQ2=[{words}];', 'бегущая строка без упоминаний платформы')

# ---------- 7. JS: удалённые узлы ----------
cut(r"\n\$\('#stRows'\)\.innerHTML = rowsHTML\(ST_ROWS\);", 'сборка блока фич платформы')
sub(r"\$\('#faq'\)\.innerHTML = FAQ\.map\(", "if(false) $('#faq').innerHTML = [].map(",
    'сборка FAQ выключена')
sub(r'\n(\s*)sticky\.classList\.toggle\(', r'\n\1if(sticky) sticky.classList.toggle(',
    'обработчик скролла: защита от отсутствующей плашки', required=False)

# ---------- 8. мёртвые данные ----------
cut(r'\nconst ST_ROWS = \[.*?\n\];\n', 'массив ST_ROWS')
cut(r'\nconst FAQ = \[.*?\n\];\n', 'массив FAQ')

# ---------- проверка ----------
leftovers = [n for n in ('lava.top', 'stellasdeutsch', 'Stellas', 'id="sticky"',
                         'id="stellas"', 'ST_ROWS', 'const FAQ') if n in s]
if leftovers:
    raise SystemExit('ОСТАЛИСЬ УПОМИНАНИЯ: ' + ', '.join(leftovers))

os.makedirs(os.path.dirname(a.dst) or '.', exist_ok=True)
open(a.dst, 'w', encoding='utf-8').write(s)
print('\n'.join(log))
print(f'\n{a.src}: {before/1024:.0f} KB  →  {a.dst}: {len(s)/1024:.0f} KB '
      f'(минус {(before-len(s))/1024:.0f} KB)')
