import re, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
x = open('x/word/document.xml', encoding='utf8').read()
ps = re.findall(r'<w:p[ >].*?</w:p>', x, flags=re.S)
t = lambda p: ''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>', p))
pat = re.compile(sys.argv[1], re.I)
for i, p in enumerate(ps):
    s = t(p)
    if pat.search(s):
        print(f'{i} [{len(re.findall(r"<w:t[ >]", p))}t]: {s}\n')
