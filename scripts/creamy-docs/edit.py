import re, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
P = 'x/word/document.xml'
x = open(P, encoding='utf8').read()
D = '—'
log = []

def para_list(s):
    return [m for m in re.finditer(r'<w:p[ >].*?</w:p>', s, flags=re.S)]
def txt(p):
    return ''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>', p))

def set_para(index, expect, new):
    """Replace the whole text of paragraph `index` (must currently equal `expect`) with `new`, kept in the first run."""
    global x
    ps = para_list(x)
    m = ps[index]; p = m.group(0)
    assert txt(p) == expect, (index, txt(p))
    n = [0]
    def rep(t):
        n[0] += 1
        return t.group(1) + (new if n[0] == 1 else '') + '</w:t>'
    p2 = re.sub(r'(<w:t[^>]*>)[^<]*</w:t>', rep, p)
    p2 = p2.replace('<w:t>', '<w:t xml:space="preserve">', 1)
    x = x[:m.start()] + p2 + x[m.end():]
    log.append(f'para {index}: "{expect[:70]}" -> "{new[:70]}"')

# 1. Roadmap 10-year row (Chapter 1.1): Total column held the geography; put the total in and merge the geography.
set_para(166, 'Comprehensive Norwegian coverage, first Swedish sites', '24')
set_para(167, 'Norway-wide, then Sweden', 'Comprehensive Norwegian coverage, then first Swedish sites')

# 2. Customer perception feedback method (Chapter 1.1, Positioning, Tools & Resources): HARLYY is now in use.
set_para(310, '[ADNAN INPUT REQUIRED: method]992 feedback system', 'In use: HARLYY customer feedback platform')

# 3. Tag explanations in "How to read this manual" and the later status note.
set_para(59, 'Chapter tags. FINAL DRAFT: built from Adnan’s input or the YSF template. FINAL DRAFT ' + D + ' KEY ITEMS FOR ADNAN TO CONFIRM: the chapter is complete and adopted, with a small number of highlighted thresholds still to confirm. FINAL DRAFT ' + D + ' TOOL-DEPENDENT: the standard is complete but relies on a tool or model still to be produced.',
         'Chapter tags. No tag: the chapter is complete. KEY ITEMS FOR ADNAN TO CONFIRM: the chapter is complete and adopted, with a small number of highlighted thresholds still to confirm. TOOL-DEPENDENT: the standard is complete but relies on a tool or model still to be produced.')
before = x.count('FINAL DRAFT (complete)')
x = x.replace('FINAL DRAFT (complete)', 'no tag (complete)')
log.append(f'"FINAL DRAFT (complete)" -> "no tag (complete)": {before}')

# 4. Section tags: drop the FINAL DRAFT piece.
for old, new in [('[FINAL DRAFT ' + D + ' KEY ITEMS FOR ADNAN TO CONFIRM]', '[KEY ITEMS FOR ADNAN TO CONFIRM]'),
                 ('[FINAL DRAFT ' + D + ' TOOL-DEPENDENT]', '[TOOL-DEPENDENT]'),
                 (' [FINAL DRAFT]', ''), ('[FINAL DRAFT]', '')]:
    c = x.count(old); x = x.replace(old, new); log.append(f'{old!r}: {c}')

# 5. Version on the cover and in "What this is".
for old, new in [('Final draft v1.1', 'Final draft v1.2'), ('final draft v1.1', 'final draft v1.2')]:
    c = x.count(old); x = x.replace(old, new); log.append(f'{old!r}: {c}')
c = x.count('>9 October 2026<'); x = x.replace('>9 October 2026<', '>24 November 2026<'); log.append(f'cover date: {c}')

open(P, 'w', encoding='utf8').write(x)
t = re.sub(r'<[^>]+>', '', x)
print('\n'.join(log))
print('FINAL DRAFT left in text:', t.count('FINAL DRAFT'), '| 992 feedback left:', t.count('992 feedback'))
