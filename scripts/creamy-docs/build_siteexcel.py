# Chapter 2.1 Excel tools, white Creamy style: Site Economics Model and Stage Gate Tracker.
# usage: python build_siteexcel.py outDir DRAFT|"SIGNED OFF"
import sys, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side, Protection
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule, CellIsRule

OUT = sys.argv[1]
SIGNED = len(sys.argv) > 2 and sys.argv[2] == 'SIGNED OFF'
STATUS = 'SIGNED OFF v1.0' if SIGNED else 'DRAFT v1.0'
STATUS_LINE = STATUS + ('. Signed off by Wesley Williams, 27 November 2026.' if SIGNED else '. Awaiting review. Not yet signed off.')
PINK, TEXT, MUTED, STRIPE, INPUT, HAIR = 'ED1589', '1A1A1A', '5F565C', 'F6F2F4', 'FDE7F2', 'A89FA5'
F = 'Calibri'
NOK, PCT, DATE = '#,##0', '0.0%', 'dd mmm yyyy'
thin = Side(style='thin', color=HAIR)
box = Border(top=thin, bottom=thin, left=thin, right=thin)
under = Border(bottom=thin)
RED = PatternFill('solid', fgColor='F8D3D3')
GREEN = PatternFill('solid', fgColor='D9EFDF')

def font(size=10, bold=False, color=TEXT, italic=False):
    return Font(name=F, size=size, bold=bold, color=color, italic=italic)

def title(ws, name, kicker, width_cols):
    ws.sheet_view.showGridLines = False
    ws['A1'] = 'creamy'; ws['A1'].font = font(22, True, PINK, True)
    ws['A2'] = name.upper(); ws['A2'].font = font(16, True, '0A0A0A')
    ws['A3'] = kicker; ws['A3'].font = font(9, True, PINK)
    ws['A4'] = STATUS_LINE; ws['A4'].font = font(8, color=MUTED)
    for c in range(1, width_cols + 1):
        ws.cell(3, c).border = Border(bottom=Side(style='medium', color=PINK))
    ws.row_dimensions[1].height = 30

def section(ws, row, text, cols=4):
    ws.cell(row, 1, text.upper()).font = font(10, True, PINK)
    for c in range(1, cols + 1):
        ws.cell(row, c).border = Border(bottom=Side(style='thin', color=PINK))
    ws.row_dimensions[row].height = 22

def label(ws, row, text, note=None, bold=False, note_col=4):
    c = ws.cell(row, 1, text); c.font = font(10, bold); c.alignment = Alignment(wrap_text=True, vertical='center')
    if note:
        n = ws.cell(row, note_col, note); n.font = font(9, color=MUTED, italic=True); n.alignment = Alignment(wrap_text=True, vertical='center')

def entry(ws, ref, fmt=None, value=None):
    c = ws[ref]
    if value is not None: c.value = value
    c.fill = PatternFill('solid', fgColor=INPUT); c.border = box; c.font = font(10)
    c.protection = Protection(locked=False); c.alignment = Alignment(vertical='center')
    if fmt: c.number_format = fmt
    return c

def calc(ws, ref, formula, fmt=None, bold=False):
    c = ws[ref]; c.value = formula; c.font = font(10, bold); c.border = under; c.alignment = Alignment(vertical='center')
    if fmt: c.number_format = fmt
    return c

def text_sheet(ws, name, kicker, blocks):
    title(ws, name, kicker, 2)
    ws.column_dimensions['A'].width = 4; ws.column_dimensions['B'].width = 110
    r = 6
    for head, lines in blocks:
        ws.cell(r, 1, head.upper()).font = font(10, True, PINK)
        ws.cell(r, 1).border = Border(bottom=Side(style='thin', color=PINK)); ws.cell(r, 2).border = Border(bottom=Side(style='thin', color=PINK))
        r += 1
        for i, line in enumerate(lines):
            n = ws.cell(r, 1, (str(i + 1) + '.') if head != 'Key' else ''); n.font = font(10, True, PINK); n.alignment = Alignment(vertical='top')
            c = ws.cell(r, 2, line); c.font = font(10); c.alignment = Alignment(wrap_text=True, vertical='top')
            ws.row_dimensions[r].height = 15 * max(1, -(-len(line) // 105))
            r += 1
        r += 1
    return r

def page(ws, landscape=False):
    ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.page_setup.orientation = 'landscape' if landscape else 'portrait'
    ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.oddFooter.right.text = ws.title + '  |  ' + STATUS + '  |  Page &P'
    ws.oddFooter.right.size = 8

# ---------------------------------------------------------------- Site Economics Model
def economics():
    wb = Workbook()
    how = wb.active; how.title = 'How to use'
    text_sheet(how, 'Site Economics Model', 'OCCUPANCY-COST CEILING AND BREAK-EVEN  |  CHAPTER 2.1', [
        ('What it is for', [
            'Head Office runs the two financial tests of Commercial Review (stage 2) with this model: total occupancy cost at or below the ceiling, and break-even at no more than 80% of projected sales.',
            'Both tests must pass before a site can receive Conditional Approval. A site that breaks even only at or above projected sales fails.',
            'Keep one copy per site, named with the site address, and file it with the site approval documents.']),
        ('How to complete it', [
            'Ceiling sheet: Head Office enters the net sales and occupancy cost of the existing units and sets the ceiling. Until a ceiling is set there, the model uses 12% of projected net sales, the default in the manual.',
            'Model sheet, sections 1 to 4: enter the site, the projected annual net sales and its source, every occupancy charge from the Lease Summary, and the other costs from the site financial model. All amounts are NOK per year, excluding MVA.',
            'Read section 6. Record each result in section 4 of the Site Evaluation Scorecard, with this model named as the source.',
            'Section 7 shows unit profit and occupancy cost if sales come in above or below the projection. Use it in the decision discussion.']),
        ('Key', [
            'Pink cells are for entry. Every other figure is calculated. The sheets are not locked: type only in the pink cells, so the formulas stay intact.',
            'Unit economics follow the chain in Chapter 6.2: revenue, less cost of goods = gross margin, less labour = contribution after labour, less occupancy = site contribution, less remaining operating costs = unit profit.']),
    ])
    page(how)

    ce = wb.create_sheet('Ceiling')
    title(ce, 'Occupancy-cost ceiling', 'SET BY HEAD OFFICE FROM THE UNIT P&LS  |  CHAPTER 2.1', 5)
    for col, w in zip('ABCDE', (30, 20, 22, 22, 18)): ce.column_dimensions[col].width = w
    section(ce, 6, '1. Occupancy cost in the existing units', 5)
    heads = ['Unit', 'Period (12 months)', 'Net sales (NOK, excl. MVA)', 'Total occupancy cost (NOK)', 'Occupancy % of net sales']
    for i, h in enumerate(heads):
        c = ce.cell(7, i + 1, h.upper()); c.font = font(8, True, 'FFFFFF'); c.fill = PatternFill('solid', fgColor=PINK)
        c.alignment = Alignment(wrap_text=True, vertical='center')
    ce.row_dimensions[7].height = 30
    for i, unit in enumerate(['Creamy Strømmen', 'Creamy Grønland', '', '']):
        r = 8 + i
        entry(ce, f'A{r}', value=unit or None); entry(ce, f'B{r}'); entry(ce, f'C{r}', NOK); entry(ce, f'D{r}', NOK)
        calc(ce, f'E{r}', f'=IF(OR(C{r}="",D{r}="",C{r}=0),"",D{r}/C{r})', PCT)
    calc(ce, 'A12', 'All units together', bold=True); ce['A12'].value = 'All units together'
    calc(ce, 'C12', '=SUM(C8:C11)', NOK, True); calc(ce, 'D12', '=SUM(D8:D11)', NOK, True)
    calc(ce, 'E12', '=IF(C12=0,"",D12/C12)', PCT, True)
    section(ce, 14, '2. The ceiling', 5)
    label(ce, 15, 'Ceiling set by Head Office (% of projected net sales, excl. MVA)'); entry(ce, 'C15', PCT)
    label(ce, 16, 'Set by (name) and date'); entry(ce, 'C16'); ce.merge_cells('C16:D16')
    label(ce, 17, 'Default in the manual'); calc(ce, 'C17', 0.12, PCT)
    label(ce, 18, 'Ceiling in use', bold=True); calc(ce, 'C18', '=IF(C15="",C17,C15)', PCT, True)
    ce['A20'] = 'The ceiling in use is the Head Office figure once entered, otherwise the manual default. The Model sheet reads it from here.'
    ce['A20'].font = font(9, color=MUTED, italic=True)
    for r in (15, 16, 17, 18): ce.merge_cells(f'A{r}:B{r}')
    page(ce, True)

    m = wb.create_sheet('Model')
    title(m, 'Site Economics Model', 'OCCUPANCY-COST CEILING AND BREAK-EVEN  |  CHAPTER 2.1', 4)
    for col, w in zip('ABCD', (50, 18, 13, 52)): m.column_dimensions[col].width = w
    section(m, 6, '1. The site')
    for r, t in zip(range(7, 12), ['Site address', 'City', 'Franchise Owner / Operator', 'Prepared by (finance / commercial lead)', 'Date']):
        label(m, r, t); entry(m, f'B{r}', DATE if t == 'Date' else None); m.merge_cells(f'B{r}:D{r}')
    section(m, 13, '2. Projected sales')
    label(m, 14, 'Projected annual net sales (NOK, excl. MVA)', 'First full trading year'); entry(m, 'B14', NOK)
    label(m, 15, 'Source of the projection', 'For example the site financial model, with its date'); entry(m, 'B15'); m.merge_cells('B15:C15')
    section(m, 17, '3. Occupancy cost (NOK per year, excl. MVA)')
    occ = ['Base rent', 'Common-area and service charges', 'Marketing levies', 'Turnover-linked rent (at projected sales)', 'Other occupancy charges']
    for i, t in enumerate(occ):
        label(m, 18 + i, t, 'From the Lease Summary' if i == 0 else None); entry(m, f'B{18 + i}', NOK)
    label(m, 23, 'Total occupancy cost', bold=True); calc(m, 'B23', '=SUM(B18:B22)', NOK, True)
    section(m, 25, '4. Other costs')
    label(m, 26, 'Cost of goods sold (% of net sales)', 'Ingredients and packaging'); entry(m, 'B26', PCT)
    label(m, 27, 'Other costs that rise with sales (% of net sales)', 'For example card fees and any royalty or fee charged on sales'); entry(m, 'B27', PCT)
    label(m, 28, 'Labour (NOK per year)', 'Wages, holiday pay and employer costs at the planned rota'); entry(m, 'B28', NOK)
    label(m, 29, 'Remaining operating costs (NOK per year)', 'Utilities, maintenance, insurance, marketing, systems and other fixed costs'); entry(m, 'B29', NOK)
    label(m, 30, 'Fit-out cost (NOK, one-off)', 'From the fit-out plan'); entry(m, 'B30', NOK)

    section(m, 32, '5. Unit economics at projected sales')
    for i, h in enumerate(['', 'NOK per year', '% of sales']):
        if h: c = m.cell(32, i + 1, h.upper()); c.font = font(8, True, PINK); c.alignment = Alignment(horizontal='right')
    chain = [
        ('Net sales', '=B14', True), ('less cost of goods sold', '=-B14*B26', False), ('Gross margin', '=B33+B34', True),
        ('less labour', '=-B28', False), ('Contribution after labour', '=B35+B36', True),
        ('less occupancy', '=-B23', False), ('Site contribution', '=B37+B38', True),
        ('less remaining operating costs', '=-(B29+B14*B27)', False), ('Unit profit', '=B39+B40', True)]
    for i, (t, f, b) in enumerate(chain):
        r = 33 + i
        label(m, r, t, bold=b); calc(m, f'B{r}', f'=IF($B$14="","",{f[1:]})', NOK, b)
        calc(m, f'C{r}', f'=IF(OR($B$14="",$B$14=0),"",B{r}/$B$14)', PCT, b)

    section(m, 43, '6. The two tests')
    label(m, 44, 'Occupancy cost as % of projected net sales'); calc(m, 'B44', '=IF(OR(B14="",B14=0),"",B23/B14)', PCT)
    label(m, 45, 'Ceiling in use', 'From the Ceiling sheet'); calc(m, 'B45', '=Ceiling!C18', PCT)
    label(m, 46, 'Occupancy-cost test', 'Pass when occupancy cost is at or below the ceiling', True)
    calc(m, 'B46', '=IF(B44="","",IF(B44<=B45,"PASS","FAIL"))', None, True)
    label(m, 47, 'Break-even sales (NOK per year)', 'Labour, occupancy and remaining operating costs, divided by what is left of each krone after cost of goods and other sales-linked costs')
    calc(m, 'B47', '=IF(B14="","",IF(1-B26-B27<=0,"None",(B23+B28+B29)/(1-B26-B27)))', NOK)
    label(m, 48, 'Break-even as % of projected sales'); calc(m, 'B48', '=IF(OR(B14="",B14=0,B47="None"),"",B47/B14)', PCT)
    label(m, 49, 'Break-even limit'); calc(m, 'B49', 0.8, '0%')
    label(m, 50, 'Break-even test', 'Pass when break-even is at no more than 80% of projected sales', True)
    calc(m, 'B50', '=IF(B14="","",IF(B47="None","FAIL",IF(B48<=B49,"PASS","FAIL")))', None, True)
    label(m, 51, 'Commercial Review result', bold=True)
    calc(m, 'B51', '=IF(OR(B46="",B50=""),"",IF(AND(B46="PASS",B50="PASS"),"BOTH TESTS PASS","FAILS"))', None, True); m.merge_cells('B51:C51')
    label(m, 52, 'Fit-out payback (years, from unit profit)', 'For the decision discussion. No limit is set')
    calc(m, 'B52', '=IF(OR(B30="",B41=""),"",IF(B41<=0,"No payback",B30/B41))', '0.0')
    for ref in ('B46', 'B50', 'B51'):
        m.conditional_formatting.add(ref, FormulaRule(formula=[f'ISNUMBER(SEARCH("PASS",{ref}))'], fill=GREEN))
        m.conditional_formatting.add(ref, FormulaRule(formula=[f'ISNUMBER(SEARCH("FAIL",{ref}))'], fill=RED))

    section(m, 54, '7. If sales come in different')
    heads = ['Sales as % of projection', 'Net sales (NOK)', 'Occupancy %', 'Unit profit (NOK)']
    for i, h in enumerate(heads):
        c = m.cell(55, i + 1, h.upper()); c.font = font(8, True, 'FFFFFF'); c.fill = PatternFill('solid', fgColor=PINK)
        c.alignment = Alignment(horizontal='left' if i == 0 else 'right')
    for i, s in enumerate([0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2]):
        r = 56 + i
        c = m.cell(r, 1, s); c.number_format = '0%'; c.font = font(10, s == 1.0); c.alignment = Alignment(horizontal='left')
        calc(m, f'B{r}', f'=IF($B$14="","",$B$14*A{r})', NOK, s == 1.0)
        calc(m, f'C{r}', f'=IF(OR(B{r}="",B{r}=0),"",$B$23/B{r})', PCT, s == 1.0)
        calc(m, f'D{r}', f'=IF(B{r}="","",B{r}*(1-$B$26-$B$27)-$B$23-$B$28-$B$29)', NOK, s == 1.0)
        m[f'D{r}'].alignment = Alignment(horizontal='right')
        if i % 2 == 0:
            for col in 'ABCD': m[f'{col}{r}'].fill = PatternFill('solid', fgColor=STRIPE)
    m.conditional_formatting.add('D56:D62', CellIsRule(operator='lessThan', formula=['0'], font=Font(name=F, color='C00000', bold=True)))
    m['A64'] = 'Unit profit in this table holds labour, occupancy and remaining operating costs at their projected level.'
    m['A64'].font = font(9, color=MUTED, italic=True)
    for r in range(7, 65):
        if m.row_dimensions[r].height is None: m.row_dimensions[r].height = 18
    for r in (26, 27, 28, 29, 47): m.row_dimensions[r].height = 30
    page(m)
    m.print_area = 'A1:D64'
    from openpyxl.worksheet.pagebreak import Break
    m.row_breaks.append(Break(id=42))
    wb.active = 2
    return wb

# ---------------------------------------------------------------- Stage Gate Tracker
SITE_TYPES = ['High street', 'Mid-high street', 'Shopping centre with its own street entrance (exception pathway)',
              'Shopping centre without its own street entrance', 'Food court', 'Dark kitchen or delivery-only unit',
              'Kiosk or pop-up', 'Premises or identity shared with another food brand', 'Other']
EXCLUDED = SITE_TYPES[3:8]
REASONS = ['Shopping centre without its own street entrance', 'No evening and weekend culture', 'No window frontage',
           'Excluded site type', 'Failed the site visit test', 'Shopping centre exception condition missing',
           'Occupancy cost above the ceiling', 'Break-even above 80% of projected sales', 'Selection criteria not met',
           'Does not support premium pricing', 'Lease terms', 'Planning or licensing', 'Other']
COLS = [  # (header, width, kind)
    ('Site ref', 9, 'text'), ('Site address', 26, 'text'), ('City', 12, 'text'), ('Franchise Owner / Operator', 20, 'text'),
    ('Ownership', 14, 'own'), ('Site type', 22, 'type'), ('Date identified', 12, 'date'),
    ('Complete pack received', 12, 'date'),
    ('Head Office site visit', 12, 'date'), ('Occupancy-cost test', 11, 'pf'), ('Break-even test', 11, 'pf'),
    ('Written decision sent', 12, 'date'), ('Days to decision', 9, 'f'), ('14-day check', 13, 'f'), ('Decision', 15, 'dec'),
    ('Rejection reason', 24, 'reason'),
    ("Lawyer's review received", 12, 'date'), ('Lease signed', 12, 'date'), ('Lease check', 15, 'f'),
    ('Weeks from identified to lease', 10, 'f'), ('12-week check', 13, 'f'),
    ('Final Approval', 12, 'date'), ('Fit-out start', 12, 'date'), ('Fit-out check', 15, 'f'), ('Opening date', 12, 'date'),
    ('Withdrawn on', 12, 'date'), ('Current stage', 18, 'f'), ('Notes', 30, 'text')]
BANDS = [('THE SITE', 1, 7), ('STAGE 1  SITE EVALUATION', 8, 8), ('STAGE 2  COMMERCIAL REVIEW AND DECISION', 9, 16),
         ('STAGE 3  CONDITIONAL APPROVAL AND LEASE', 17, 21), ('STAGE 4  FINAL APPROVAL AND OPENING', 22, 25), ('STATUS', 26, 28)]
ROWS = 60

def tracker():
    wb = Workbook()
    how = wb.active; how.title = 'How to use'
    text_sheet(how, 'Stage Gate Tracker', 'FOUR STAGES FROM PROPOSAL TO OPENING  |  CHAPTER 2.1', [
        ('What it is for', [
            'Head Office tracks every proposed site, company-owned or franchised, through the four stages: (1) site evaluation, (2) commercial review, (3) conditional approval, (4) final approval.',
            'It checks the timing rules in Chapter 2.1 and gives the quarterly figures: sites evaluated against sites approved, and the reasons sites are rejected.']),
        ('How to complete it', [
            'Add a row on the Tracker sheet when a site is first put forward. Give it a site ref and fill in the dates as each stage happens.',
            'Record the two Commercial Review tests from the Site Economics Model, then the date the written decision was sent, the decision and, for a rejection, the main reason.',
            'Grey columns calculate themselves. The 14-day check counts from the complete pack to the written decision. The 12-week check counts from the date identified to lease signature, and while the lease is unsigned it counts to today.',
            'The lease check and fit-out check flag a lease signed before Conditional Approval or fit-out started before Final Approval. Either is a breach of the franchise agreement.',
            'Each quarter, set the year on the Quarterly summary sheet and review the figures at the Head Office meeting.']),
        ('Rules it checks', [
            'Written decision within 14 days of a complete submission.',
            'No lease or other binding commitment before at least Conditional Approval. No fit-out works before Final Approval.',
            'Time from identification to lease signature above 12 weeks: review the bottleneck.',
            'Sites evaluated against sites approved, reviewed quarterly. A low approval rate tightens pre-screening; a repeated rejection reason updates the recruitment material.']),
        ('Key', ['Pink header columns are for entry; grey header columns calculate. Red cells need attention. The Tracker holds 60 sites; insert rows above the last one to add more.']),
    ])
    page(how)

    t = wb.create_sheet('Tracker')
    t.sheet_view.showGridLines = False
    t['A1'] = 'creamy'; t['A1'].font = font(22, True, PINK, True); t.row_dimensions[1].height = 30
    t['A2'] = 'STAGE GATE TRACKER'; t['A2'].font = font(16, True, '0A0A0A')
    t['A3'] = 'FOUR STAGES FROM PROPOSAL TO OPENING  |  CHAPTER 2.1'; t['A3'].font = font(9, True, PINK)
    t['A4'] = STATUS_LINE; t['A4'].font = font(8, color=MUTED)
    for name, a, b in BANDS:
        c = t.cell(6, a, name); c.font = font(8, True, PINK)
        for col in range(a, b + 1): t.cell(6, col).border = Border(bottom=Side(style='medium', color=PINK))
        if b > a: t.merge_cells(start_row=6, start_column=a, end_row=6, end_column=b)
    from openpyxl.utils import get_column_letter as L
    for i, (h, w, kind) in enumerate(COLS):
        col = i + 1
        t.column_dimensions[L(col)].width = w
        c = t.cell(7, col, h.upper())
        c.font = font(8, True, 'FFFFFF' if kind != 'f' else TEXT)
        c.fill = PatternFill('solid', fgColor=PINK if kind != 'f' else 'D9D4D7')
        c.alignment = Alignment(wrap_text=True, vertical='center')
    t.row_dimensions[7].height = 42
    lists = wb.create_sheet('Lists')
    for j, (head, vals) in enumerate([('Ownership', ['Franchised', 'Company-owned']), ('Site type', SITE_TYPES), ('Test', ['Pass', 'Fail']),
                                       ('Decision', ['Conditional approval', 'Rejection']), ('Rejection reason', REASONS)]):
        lists.cell(1, j + 1, head).font = font(10, True, PINK)
        for k, v in enumerate(vals): lists.cell(k + 2, j + 1, v)
        lists.column_dimensions[L(j + 1)].width = 45
    rng = {'own': 'Lists!$A$2:$A$3', 'type': f'Lists!$B$2:$B${len(SITE_TYPES) + 1}', 'pf': 'Lists!$C$2:$C$3',
           'dec': 'Lists!$D$2:$D$3', 'reason': f'Lists!$E$2:$E${len(REASONS) + 1}'}
    first, last = 8, 8 + ROWS - 1
    for i, (h, w, kind) in enumerate(COLS):
        if kind in rng:
            dv = DataValidation(type='list', formula1='=' + rng[kind], allow_blank=True)
            t.add_data_validation(dv); dv.add(f'{L(i + 1)}{first}:{L(i + 1)}{last}')
    lists.sheet_state = 'hidden'
    for r in range(first, last + 1):
        f = {
            'M': f'=IF(H{r}="","",IF(L{r}="",TODAY()-H{r},L{r}-H{r}))',
            'N': f'=IF(H{r}="","",IF(L{r}="",IF(TODAY()-H{r}>14,"OVERDUE","Due "&TEXT(H{r}+14,"dd mmm")),IF(L{r}-H{r}<=14,"On time","LATE")))',
            'S': f'=IF(R{r}="","",IF(AND(O{r}="Conditional approval",L{r}<>"",R{r}>=L{r}),"OK","BREACH: before approval"))',
            'T': f'=IF(OR(G{r}="",Z{r}<>"",O{r}="Rejection"),"",ROUND((IF(R{r}="",TODAY(),R{r})-G{r})/7,1))',
            'U': f'=IF(T{r}="","",IF(T{r}>12,"Over 12 weeks: review","Within 12 weeks"))',
            'X': f'=IF(W{r}="","",IF(AND(V{r}<>"",W{r}>=V{r}),"OK","BREACH: before approval"))',
            'AA': f'=IF(AND(A{r}="",B{r}=""),"",IF(Z{r}<>"","Withdrawn",IF(O{r}="Rejection","Rejected",IF(Y{r}<>"","Open",IF(V{r}<>"","4. Final approval",IF(O{r}="Conditional approval","3. Conditional approval",IF(H{r}<>"","2. Commercial review","1. Site evaluation")))))))',
        }
        for i, (h, w, kind) in enumerate(COLS):
            c = t.cell(r, i + 1); col = L(i + 1)
            c.font = font(9); c.border = Border(bottom=Side(style='hair', color=HAIR))
            c.alignment = Alignment(vertical='center', wrap_text=kind in ('text', 'type', 'reason'))
            if kind == 'date': c.number_format = DATE
            if kind == 'f':
                c.value = f[col]; c.fill = PatternFill('solid', fgColor='F2F0F1')
                if col == 'M': c.number_format = '0'
                if col == 'T': c.number_format = '0.0'
            else:
                c.protection = Protection(locked=False)
                if r % 2 == 0: c.fill = PatternFill('solid', fgColor='FBF3F7')
    area = f'A{first}:AB{last}'
    for word, fill in (('LATE', RED), ('OVERDUE', RED), ('BREACH', RED), ('Over 12', RED), ('Fail', RED), ('Rejected', RED)):
        t.conditional_formatting.add(area, FormulaRule(formula=[f'ISNUMBER(SEARCH("{word}",A{first}))'], fill=fill))
    for word in ('On time', 'Within 12', 'Pass', 'Open'):
        t.conditional_formatting.add(area, FormulaRule(formula=[f'LEFT(A{first},{len(word)})="{word}"'], fill=GREEN))
    t.freeze_panes = 'C8'
    t.auto_filter.ref = f'A7:AB{last}'
    page(t, True)
    t.page_setup.paperSize = t.PAPERSIZE_A3; t.page_setup.fitToWidth = 2
    t.print_title_rows = '6:7'; t.print_title_cols = 'A:B'

    q = wb.create_sheet('Quarterly summary', 2)
    title(q, 'Quarterly summary', 'SITES EVALUATED AGAINST SITES APPROVED  |  CHAPTER 2.1', 12)
    q['A6'] = 'Year'; q['A6'].font = font(10, True); entry(q, 'B6', '0', '=YEAR(TODAY())')
    q['C6'] = 'Overwrite the year to look back at an earlier one.'; q['C6'].font = font(9, color=MUTED, italic=True)
    heads = ['Quarter', 'From', 'To', 'Sites proposed', 'Excluded-type proposals', 'Complete packs received', 'Decisions sent',
             'Conditional approvals', 'Rejections', 'Approval rate', 'Decisions later than 14 days', 'Leases signed',
             'Leases over 12 weeks', 'Openings']
    widths = [10, 12, 12, 11, 12, 12, 11, 12, 11, 11, 12, 11, 12, 10]
    for i, (h, w) in enumerate(zip(heads, widths)):
        c = q.cell(8, i + 1, h.upper()); c.font = font(8, True, 'FFFFFF'); c.fill = PatternFill('solid', fgColor=PINK)
        c.alignment = Alignment(wrap_text=True, vertical='center'); q.column_dimensions[L(i + 1)].width = w
    q.row_dimensions[8].height = 42
    T = lambda col: f'Tracker!${col}${first}:${col}${last}'
    excl = '{' + ','.join('"' + x + '"' for x in EXCLUDED) + '}'
    for k in range(5):
        r = 9 + k
        q.cell(r, 1, f'Q{k + 1}' if k < 4 else 'Year').font = font(10, True)
        if k < 4:
            q[f'B{r}'] = f'=DATE($B$6,{3 * k + 1},1)'; q[f'C{r}'] = f'=DATE($B$6,{3 * k + 4},1)-1'
        else:
            q[f'B{r}'] = '=DATE($B$6,1,1)'; q[f'C{r}'] = '=DATE($B$6,12,31)'
        w = lambda col: f'{T(col)},">="&$B{r},{T(col)},"<="&$C{r}'
        q[f'D{r}'] = f'=COUNTIFS({w("G")})'
        q[f'E{r}'] = f'=SUMPRODUCT(COUNTIFS({w("G")},{T("F")},{excl}))'
        q[f'F{r}'] = f'=COUNTIFS({w("H")})'
        q[f'G{r}'] = f'=COUNTIFS({w("L")})'
        q[f'H{r}'] = f'=COUNTIFS({w("L")},{T("O")},"Conditional approval")'
        q[f'I{r}'] = f'=COUNTIFS({w("L")},{T("O")},"Rejection")'
        q[f'J{r}'] = f'=IF(G{r}=0,"",H{r}/G{r})'
        q[f'K{r}'] = f'=COUNTIFS({w("L")},{T("N")},"LATE")'
        q[f'L{r}'] = f'=COUNTIFS({w("R")})'
        q[f'M{r}'] = f'=COUNTIFS({w("R")},{T("U")},"Over 12 weeks: review")'
        q[f'N{r}'] = f'=COUNTIFS({w("Y")})'
        for i in range(14):
            c = q.cell(r, i + 1); c.font = font(10, k == 4); c.border = under
            if k % 2 == 0: c.fill = PatternFill('solid', fgColor=STRIPE)
        for col in 'BC': q[f'{col}{r}'].number_format = 'dd mmm'
        q[f'J{r}'].number_format = '0%'
    section(q, 16, 'Rejection reasons in the year', 5)
    for i, h in enumerate(['Reason', '', '', '', 'Rejections']):
        if h:
            c = q.cell(17, i + 1, h.upper()); c.font = font(8, True, PINK)
    for k, reason in enumerate(REASONS):
        r = 18 + k
        q.cell(r, 1, reason).font = font(10); q.merge_cells(f'A{r}:D{r}')
        q[f'E{r}'] = f'=COUNTIFS({T("L")},">="&$B$13,{T("L")},"<="&$C$13,{T("P")},A{r})'
        q[f'E{r}'].font = font(10, True)
        for col in 'ABCDE': q[f'{col}{r}'].border = under
    q.cell(18 + len(REASONS) + 1, 1, 'Pending decisions (all years)').font = font(10, True)
    q.merge_cells(f'A{18 + len(REASONS) + 1}:D{18 + len(REASONS) + 1}')
    q[f'E{18 + len(REASONS) + 1}'] = f'=COUNTIFS({T("H")},"<>",{T("L")},"",{T("Z")},"")'
    q.cell(18 + len(REASONS) + 2, 1, 'Breaches flagged (all years)').font = font(10, True)
    q.merge_cells(f'A{18 + len(REASONS) + 2}:D{18 + len(REASONS) + 2}')
    q[f'E{18 + len(REASONS) + 2}'] = f'=COUNTIF({T("S")},"BREACH*")+COUNTIF({T("X")},"BREACH*")'
    page(q, True)
    wb.active = 1
    return wb

os.makedirs(OUT, exist_ok=True)
tag = 'SIGNED OFF' if SIGNED else 'DRAFT'
for name, wb in (('Site Economics Model', economics()), ('Stage Gate Tracker', tracker())):
    wb.properties.creator = 'Creamy Operations'; wb.properties.title = 'Creamy ' + name + ' ' + STATUS
    p = os.path.join(OUT, f'2.1 Creamy {name} v1.0 {tag}.xlsx'); wb.save(p); print('written', p)
