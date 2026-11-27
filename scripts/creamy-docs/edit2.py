import re, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
P = 'x/word/document.xml'
x = open(P, encoding='utf8').read()
HL = '<w:shd w:fill="fff1a8" w:val="clear"/>'
log = []

def paras():
    return list(re.finditer(r'<w:p[ >].*?</w:p>', x, flags=re.S))
def txt(p):
    return ''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>', p))

def sub_in(i, old, new):
    """Replace `old` with `new` inside paragraph i only (old must be inside one text run)."""
    global x
    m = paras()[i]; p = m.group(0)
    assert p.count(old) == 1, (i, old, txt(p))
    x = x[:m.start()] + p.replace(old, new) + x[m.end():]
    log.append(f'{i}: "{old}" -> "{new}"')

def set_para(i, new, unhighlight=True):
    global x
    m = paras()[i]; p = m.group(0); old = txt(p)
    n = [0]
    def rep(t):
        n[0] += 1
        return '<w:t xml:space="preserve">' + (new if n[0] == 1 else '') + '</w:t>'
    p2 = re.sub(r'<w:t[^>]*>[^<]*</w:t>', rep, p)
    if unhighlight: p2 = p2.replace(HL, '')
    x = x[:m.start()] + p2 + x[m.end():]
    log.append(f'{i}: "{old[:80]}" -> "{new[:80]}"')

# Sweden (Chapter 1.1): Adnan's answer, unhighlighted, not bold.
m = paras()[173]; p = m.group(0)
old_run_text = '[ADNAN INPUT REQUIRED: separate workstream or future manual revision, and start year] Not sure what to answer.'
i0 = p.index(old_run_text); rs = p.rindex('<w:r ', 0, i0); re_ = p.index('</w:r>', i0)
run = p[rs:re_]
run2 = run.replace(HL, '<w:shd w:fill="auto" w:val="clear"/>').replace('<w:b w:val="1"/><w:bCs w:val="1"/>', '<w:b w:val="0"/><w:bCs w:val="0"/>') \
          .replace(old_run_text, 'When Creamy plans to move outside Norway, YSF Advisory will review what work is needed.')
x = x[:m.start()] + p[:rs] + run2 + p[re_:] + x[m.end():]
log.append('173: Sweden placeholder -> Adnan\'s answer')

# Customer feedback references -> HARLYY
sub_in(401, 'reviews quality feedback monthly', 'reviews quality feedback from HARLYY monthly')
sub_in(1276, 'Customer feedback on look and comfort', 'Customer feedback on look and comfort (HARLYY)')
sub_in(1740, 'customer feedback,', 'customer feedback (in person and HARLYY),')
sub_in(1766, 'Informal customer feedback', 'Customer feedback (in person and HARLYY)')
sub_in(4325, 'guest feedback', 'guest feedback via HARLYY')
sub_in(4902, 'in-store feedback', 'in-store feedback via HARLYY')
sub_in(5993, 'reviews service feedback monthly', 'reviews service feedback from HARLYY monthly')
sub_in(6585, 'Customer feedback form (optional)', 'Customer feedback (HARLYY)')
sub_in(6586, 'Template', 'Tool')
sub_in(6587, 'To be produced', 'In use: HARLYY')
sub_in(7390, 'customer feedback and', 'customer feedback from HARLYY and')
sub_in(7401, 'customer feedback,', 'customer feedback from HARLYY,')
sub_in(7472, 'notable feedback', 'notable HARLYY feedback')
# Appendix A register rows
sub_in(9292, '[ADNAN INPUT REQUIRED: method]', 'In use: HARLYY')
m = paras()[9292]; x = x[:m.start()] + m.group(0).replace(HL, '') + x[m.end():]
sub_in(11151, 'Customer feedback form (optional)', 'Customer feedback (HARLYY)')
sub_in(11152, 'Template', 'Tool')
sub_in(11153, 'To be produced', 'In use: HARLYY')
# Appendix B open items now answered
set_para(11445, '10 years (c. 2036) · RESOLVED in v1.2: 4 company-owned, 20 franchised, 24 in total; comprehensive Norwegian coverage, then first Swedish sites.')
set_para(11446, 'Sweden. RESOLVED in v1.3: when Creamy plans to move outside Norway, YSF Advisory will review what work is needed.')
set_para(11448, 'Customer perception feedback method · RESOLVED in v1.2: HARLYY customer feedback platform, now in use.')

# Version
for f_old, f_new in [('Final draft v1.2', 'Final draft v1.3'), ('final draft v1.2', 'final draft v1.3')]:
    c = x.count(f_old); x = x.replace(f_old, f_new); log.append(f'{f_old}: {c}')

open(P, 'w', encoding='utf8').write(x)
print('\n'.join(log))
t = re.sub(r'<[^>]+>', '', x)
print('HARLYY mentions:', t.count('HARLYY'), '| feedback form left:', t.count('Customer feedback form'), '| ADNAN method left:', t.count('INPUT REQUIRED: method'))
