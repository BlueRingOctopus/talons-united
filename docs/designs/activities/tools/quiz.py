"""Puts quizzes.json into pages/Main.dc.html. Run from docs/designs/activities.

Each question is [question, right answer, wrong, wrong, wrong]. The page mixes the answers up.
"""
import json
import re

LEVELS = ['easy', 'medium', 'hard', 'extreme']
PAGE = 'pages/Main.dc.html'

with open('quizzes.json', encoding='utf-8') as f:
    books = json.load(f)
assert list(books) == [str(n) for n in range(1, 17)], 'books 1 to 16, in order'
for book, levels in books.items():
    assert list(levels) == LEVELS, f'book {book}: levels'
    for level, questions in levels.items():
        assert len(questions) == 10, f'book {book} {level}: needs ten questions'
        for q in questions:
            assert len(q) == 5 and all(q) and len({a.lower() for a in q[1:]}) == 4, f'book {book} {level}: {q}'

line = lambda q: json.dumps(q, ensure_ascii=False, separators=(',', ':'))
level = lambda name, qs: name + ': [\n' + ',\n'.join(map(line, qs)) + ']'
block = 'const QUIZ = {\n' + ',\n'.join(
    book + ': {' + ',\n'.join(level(n, qs) for n, qs in levels.items()) + '}' for book, levels in books.items()) + '};\n'

with open(PAGE, encoding='utf-8') as f:
    page = f.read()
page, found = re.subn(r'const QUIZ = \{\n.*?\n?\};\n(?=const QLEVELS)', lambda m: block, page, flags=re.S)
assert found == 1, 'could not find the quizzes in the page'
with open(PAGE, 'w', encoding='utf-8') as f:
    f.write(page)
print('64 quizzes saved in', PAGE)
