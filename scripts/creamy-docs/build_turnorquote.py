# Tur-nor Impex Quote Template (Chapter 2.2, Approved suppliers/contractors), white Creamy Excel.
# usage: python build_turnorquote.py outDir DRAFT|"SIGNED OFF"   (sheets are never locked)
import sys, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.pagebreak import Break
from openpyxl.formatting.rule import FormulaRule

OUT = sys.argv[1]
SIGNED = len(sys.argv) > 2 and sys.argv[2] == 'SIGNED OFF'
STATUS = 'SIGNED OFF v1.0' if SIGNED else 'DRAFT v1.0'
STATUS_LINE = STATUS + ('. Signed off by Wesley Williams, 27 November 2026.' if SIGNED else '. Awaiting review. Not yet signed off.')
PINK, TEXT, MUTED, INPUT, HAIR = 'ED1589', '1A1A1A', '5F565C', 'FDE7F2', 'A89FA5'
F = 'Calibri'
DATE, MONEY, QTY, PCT = 'dd mmm yyyy', '#,##0.00', '0', '0.0%'
thin = Side(style='thin', color=HAIR)
box = Border(top=thin, bottom=thin, left=thin, right=thin)
under = Border(bottom=thin)
RED = PatternFill('solid', fgColor='F8D3D3')
AMBER = PatternFill('solid', fgColor='FCE9C8')
GREEN = PatternFill('solid', fgColor='D9EFDF')
NAME = 'Tur-nor Impex Quote Template'
KICKER = 'FIT-OUT, EQUIPMENT AND FURNITURE  |  CHAPTER 2.2'

def font(size=10, bold=False, color=TEXT, italic=False):
    return Font(name=F, size=size, bold=bold, color=color, italic=italic)

def title(ws, name, width_cols):
    ws.sheet_view.showGridLines = False
    ws['A1'] = 'creamy'; ws['A1'].font = font(22, True, PINK, True)
    ws['A2'] = name.upper(); ws['A2'].font = font(16, True, '0A0A0A')
    ws['A3'] = KICKER; ws['A3'].font = font(9, True, PINK)
    ws['A4'] = STATUS_LINE; ws['A4'].font = font(8, color=MUTED)
    for c in range(1, width_cols + 1):
        ws.cell(3, c).border = Border(bottom=Side(style='medium', color=PINK))
    ws.row_dimensions[1].height = 30

def merge(ws, r, c1, c2):
    if c2 > c1: ws.merge_cells(start_row=r, start_column=c1, end_row=r, end_column=c2)

def label(ws, r, c1, text, c2=None, bold=True):
    cell = ws.cell(r, c1, text); cell.font = font(10, bold)
    cell.alignment = Alignment(vertical='center', wrap_text=True)
    if c2: merge(ws, r, c1, c2)
    return cell

def entry(ws, r, c1, c2=None, fmt=None, value=None):
    for col in range(c1, (c2 or c1) + 1):
        x = ws.cell(r, col); x.fill = PatternFill('solid', fgColor=INPUT); x.border = box
    c = ws.cell(r, c1)
    if value is not None: c.value = value
    c.font = font(10); c.alignment = Alignment(vertical='center', horizontal='left' if fmt == DATE else None, wrap_text=True)
    if fmt: c.number_format = fmt
    if c2: merge(ws, r, c1, c2)
    return c

def fixed(ws, r, c1, text, c2=None, bold=False):
    for col in range(c1, (c2 or c1) + 1): ws.cell(r, col).border = under
    c = ws.cell(r, c1, text); c.font = font(10, bold); c.alignment = Alignment(vertical='center', wrap_text=True)
    if c2: merge(ws, r, c1, c2)
    return c

def calc(ws, r, c1, formula, c2=None, fmt=None, bold=False):
    c = fixed(ws, r, c1, formula, c2, bold)
    if fmt: c.number_format = fmt
    if fmt == DATE: c.alignment = Alignment(vertical='center', horizontal='left')
    return c

def heads(ws, row, spans, height=30):
    for text, c1, c2 in spans:
        for col in range(c1, c2 + 1): ws.cell(row, col).fill = PatternFill('solid', fgColor=PINK)
        c = ws.cell(row, c1, text.upper()); c.font = font(8, True, 'FFFFFF')
        c.alignment = Alignment(wrap_text=True, vertical='center')
        merge(ws, row, c1, c2)
    ws.row_dimensions[row].height = height

def section(ws, r, text, ncols):
    ws.cell(r, 1, text.upper()).font = font(10, True, PINK)
    for col in range(1, ncols + 1): ws.cell(r, col).border = Border(bottom=Side(style='medium', color=PINK))
    ws.row_dimensions[r].height = 22

def note(ws, r, text, ncols, height=26):
    c = ws.cell(r, 1, text); c.font = font(9, color=MUTED, italic=True)
    c.alignment = Alignment(wrap_text=True, vertical='center'); merge(ws, r, 1, ncols)
    ws.row_dimensions[r].height = height

def page(ws, landscape=False):
    ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.page_setup.orientation = 'landscape' if landscape else 'portrait'
    ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_options.horizontalCentered = True
    ws.page_margins.left = ws.page_margins.right = 0.5
    ws.page_margins.top = ws.page_margins.bottom = 0.6
    ws.oddFooter.right.text = ws.title + '  |  ' + STATUS + '  |  Page &P'
    ws.oddFooter.right.size = 8

def brk(ws, before_row):
    ws.row_breaks.append(Break(id=before_row - 1))

def widths(ws, w):
    for i, v in enumerate(w): ws.column_dimensions['ABCDEFGHI'[i]].width = v

wb = Workbook()

# ---------------------------------------------------------------- How to use
how = wb.active; how.title = 'How to use'
title(how, NAME, 2)
how.column_dimensions['A'].width = 4; how.column_dimensions['B'].width = 100
r = 6
for head, lines in [
    ('What it is for', [
        'Fit-out, equipment and furniture are supplied by Tur-nor Impex, the approved supplier. This workbook is how a quote is requested, priced, checked and compared with the final cost.',
        'Quotes are obtained against the Head Office equipment register and layout. No order is placed before Final Approval (Chapter 2.1, Sign-off & approval process).',
        'Keep one copy per quote, named with the unit and the quote reference.']),
    ('Who completes what', [
        'Franchise Owner / Operator: the request details at the top of the Quote sheet, and the quantities from the Head Office equipment register. Send the workbook to Tur-nor Impex with the register and the layout.',
        'Tur-nor Impex (post@turnorstore.no, 90424242): the make, model and capacity offered, unit prices, new and CE marking, warranty, and the totals and terms below the lines.',
        'Head Office and the Franchise Owner / Operator: the Acceptance sheet, before any order is placed.',
        'Franchise Owner / Operator: the Delivery and final cost sheet, once the work is invoiced and complete. Head Office reviews the result.']),
    ('Rules for every quote', [
        'Equipment is new and commercial grade. No domestic appliances. Secondhand equipment is not accepted in franchised units.',
        'Electrical equipment carries CE marking and fixed equipment is installed by qualified professionals.',
        'Ventilation is specified by a qualified professional against TEK17 and local requirements before purchase.',
        'The handwash sink is separate from all other sinks, with hot and cold water, soap and paper towels. Produce washing is never combined with equipment washing.',
        'Only black and pink are used. Furniture is pink. Any other colour needs Head Office approval.',
        'Any supplier other than Tur-nor Impex for fit-out, equipment or furniture needs written Head Office approval.']),
    ('Not quoted here', [
        'Waffle and crepe machines: supplied by Vaffelprinsen AS together with the mixes (Chapter 2.4).',
        'A drinks fridge supplied by Coca-Cola.',
        'Signage: ordered only through Head Office, on the Signage Order Form.']),
    ('Key', [
        'Pink cells are for entry. Line totals, totals, MVA, order status, differences and results are calculated. The sheets are not locked: type only in the pink cells, so the formulas stay intact.',
        'Prices are in NOK, excluding MVA. Enter the MVA rate as a percentage; if different rates apply, say so under Payment terms and notes.',
        'Fit-out is on target when the final cost is within 10% of the quote and the agreed schedule is met. An overrun leads to a supplier performance review.']),
]:
    section(how, r, head, 2); r += 1
    for i, line in enumerate(lines):
        n = how.cell(r, 1, str(i + 1) + '.'); n.font = font(10, True, PINK); n.alignment = Alignment(vertical='top')
        c = how.cell(r, 2, line); c.font = font(10); c.alignment = Alignment(wrap_text=True, vertical='top')
        how.row_dimensions[r].height = 15 * max(1, -(-len(line) // 100))
        r += 1
    r += 1
page(how)

# ---------------------------------------------------------------- Quote
q = wb.create_sheet('Quote')
N = 9
title(q, 'Quote', N)
widths(q, (36, 32, 8, 15, 16, 13, 14, 11, 24))
section(q, 6, 'Request (Franchise Owner / Operator)', N)
q.cell(6, 4, 'SUPPLIER AND QUOTE (TUR-NOR IMPEX)').font = font(10, True, PINK)
left = [('Unit', None), ('Unit address', None), ('Franchise Owner / Operator', None), ('Phone and email', None),
        ('Equipment register (version and date)', None), ('Layout plan (version and date)', None), ('Date requested', DATE)]
for i, (k, fmt) in enumerate(left):
    label(q, 7 + i, 1, k); entry(q, 7 + i, 2, fmt=fmt)
    q.row_dimensions[7 + i].height = 19
right = [('Supplier', 'Tur-nor Impex'), ('Supplier email and phone', 'post@turnorstore.no  |  90424242'), ('Tur-nor contact name', None),
         ('Quote reference', None), ('Quote date', DATE), ('Quote valid until', DATE)]
for i, (k, v) in enumerate(right):
    label(q, 7 + i, 4, k, 5)
    if v in (None, DATE): entry(q, 7 + i, 6, N, fmt=v)
    else: fixed(q, 7 + i, 6, v, N, True)
REF_UNIT, REF_QREF, REF_QDATE, REF_VALID = 'Quote!B7', 'Quote!F10', 'Quote!F11', 'Quote!F12'

SPANS = [('Item', 1, 1), ('Make, model and capacity offered', 2, 2), ('Qty', 3, 3), ('Unit price NOK excl. MVA', 4, 4),
         ('Line total NOK', 5, 5), ('New and commercial grade', 6, 6), ('CE marked', 7, 7), ('Warranty (months)', 8, 8), ('Notes', 9, 9)]
GROUPS = [
    ('Dessert preparation', ['Milkshake blenders', 'Chocolate warmers', 'Microwave'], 2),
    ('Beverage', ['Coffee machine'], 1),
    ('Cold storage and display', ['Bar refrigerators', 'Ice cream display unit', 'Ice cube machine', 'Freezer benches', 'Refrigerator benches'], 1),
    ('Sinks and hygiene', ['Separate handwash sink', 'Deep sink for plate washing', 'Separate fruit and vegetable washing sink', 'Commercial dishwasher'], 1),
    ('Ventilation', ['Food extraction system'], 1),
    ('Storage', ['Wall-mounted shelving', 'Garbage station supporting waste separation'], 1),
    ('Smallwares', ['Knives', 'Colour-coded cutting boards', 'Measuring spoons', 'Syrup bottle stand', 'Water bottles', 'Spoons for chocolate warmers (dedicated, not shared)'], 2),
    ('Furniture (pink)', [], 8),
    ('Interior and kitchen fit-out', [], 8),
    ('Delivery and installation', ['Delivery', 'Installation'], 2),
]
# page layout: these groups start a new printed page, so a group never splits from its heading
NEW_PAGE = {'Cold storage and display', 'Storage', 'Furniture (pink)', 'Delivery and installation'}
r = 15
subtotals, line_ranges = [], []
for name, items, blank in GROUPS:
    if name in NEW_PAGE: brk(q, r)
    section(q, r, name, N); r += 1
    heads(q, r, SPANS); r += 1
    first = r
    for item in items + [None] * blank:
        entry(q, r, 1, value=item); entry(q, r, 2); entry(q, r, 3, fmt=QTY); entry(q, r, 4, fmt=MONEY)
        calc(q, r, 5, f'=IF(OR(C{r}="",D{r}=""),"",C{r}*D{r})', fmt=MONEY)
        entry(q, r, 6); entry(q, r, 7); entry(q, r, 8, fmt=QTY); entry(q, r, 9)
        q.row_dimensions[r].height = 28 if item and len(item) > 38 else 19
        r += 1
    last = r - 1
    line_ranges.append((first, last))
    label(q, r, 1, 'Subtotal: ' + name.replace(' (pink)', ''), 4)
    calc(q, r, 5, f'=SUM(E{first}:E{last})', fmt=MONEY, bold=True)
    subtotals.append(f'E{r}'); q.row_dimensions[r].height = 19
    r += 2

section(q, r, 'Totals', N); r += 1
TOTAL = f'E{r}'
label(q, r, 1, 'Total NOK excluding MVA', 4); calc(q, r, 5, '=' + '+'.join(subtotals), fmt=MONEY, bold=True); r += 1
RATE = f'E{r}'
label(q, r, 1, 'MVA rate (%)', 4); entry(q, r, 5, fmt=PCT); r += 1
MVA = f'E{r}'
label(q, r, 1, 'MVA NOK', 4); calc(q, r, 5, f'=IF({RATE}="","",{TOTAL}*{RATE})', fmt=MONEY); r += 1
label(q, r, 1, 'Total NOK including MVA', 4); calc(q, r, 5, f'=IF({RATE}="","",{TOTAL}+{MVA})', fmt=MONEY, bold=True); r += 2
for x in range(r - 6, r - 1): q.row_dimensions[x].height = 20

section(q, r, 'Schedule and terms (Tur-nor Impex)', N); r += 1
terms = {}
for k, fmt, h in [('Delivery date', DATE, 20), ('Installation complete by', DATE, 20), ('Payment terms and notes', None, 40),
                  ('Warranty terms', None, 40), ('Not included in this quote', None, 40), ('Quoted by (name, date, signature)', None, 30)]:
    label(q, r, 1, k); entry(q, r, 2, N if fmt is None else None, fmt=fmt); q.row_dimensions[r].height = h
    terms[k] = f'B{r}'; r += 1
q.freeze_panes = 'A7'
page(q, landscape=True)

# counts used by the Acceptance sheet (a line counts once it has a price or a quantity)
def count(cond):
    parts = [f'SUMPRODUCT({cond(a, b)})' for a, b in line_ranges]
    return '+'.join(parts)
rng = lambda col, a, b: f'Quote!{col}{a}:{col}{b}'
NOPRICE = count(lambda a, b: f'({rng("C",a,b)}<>"")*({rng("C",a,b)}<>0)*({rng("D",a,b)}="")')
NOQTY = count(lambda a, b: f'({rng("D",a,b)}<>"")*({rng("C",a,b)}="")')
# delivery and installation are services: new and CE marking do not apply to them
goods = line_ranges[:-1]
def count_goods(cond):
    return '+'.join(f'SUMPRODUCT({cond(a, b)})' for a, b in goods)
NOTNEW = count_goods(lambda a, b: f'({rng("D",a,b)}<>"")*({rng("F",a,b)}<>"Yes")')
NOCE = count_goods(lambda a, b: f'({rng("D",a,b)}<>"")*({rng("G",a,b)}<>"Yes")*({rng("G",a,b)}<>"Not electrical")')

# ---------------------------------------------------------------- Acceptance
a = wb.create_sheet('Acceptance')
N = 4
title(a, 'Acceptance', N)
widths(a, (62, 16, 22, 30))
section(a, 6, 'The quote', N)
for i, (k, f, fmt) in enumerate([('Unit', f'=IF({REF_UNIT}="","",{REF_UNIT})', None),
                                 ('Quote reference', f'=IF({REF_QREF}="","",{REF_QREF})', None),
                                 ('Total NOK excluding MVA', f'=Quote!{TOTAL}', MONEY),
                                 ('Quote valid until', f'=IF({REF_VALID}="","",{REF_VALID})', DATE)]):
    label(a, 7 + i, 1, k); calc(a, 7 + i, 2, f, N, fmt, True); a.row_dimensions[7 + i].height = 19

section(a, 12, 'Line checks (calculated from the Quote sheet)', N)
heads(a, 13, [('Check', 1, 1), ('Lines', 2, 2), ('Result', 3, 4)], 20)
LC = [('Lines with a quantity but no price', NOPRICE), ('Lines with a price but no quantity', NOQTY),
      ('Priced items not marked new and commercial grade', NOTNEW), ('Priced items without CE marking confirmed', NOCE)]
for i, (k, f) in enumerate(LC):
    r = 14 + i
    label(a, r, 1, k, bold=False); calc(a, r, 2, '=' + f, fmt=QTY, bold=True)
    calc(a, r, 3, f'=IF(Quote!{TOTAL}=0,"",IF(B{r}=0,"Clear","Fix before ordering"))', 4)
    a.row_dimensions[r].height = 19

section(a, 19, 'Checks before accepting', N)
heads(a, 20, [('Check', 1, 1), ('Yes or no', 2, 2), ('Notes', 3, 4)], 20)
CHECKS = [
    'Quoted against the current Head Office equipment register and layout.',
    'Fixed equipment will be installed by qualified professionals.',
    'Ventilation specified by a qualified professional against TEK17 and local requirements.',
    'The layout shows the handwash sink and produce washing kept separate.',
    'Furniture is pink, and no colour other than black or pink is used without Head Office approval.',
    'No waffle or crepe machines and no signage are included.',
]
for i, k in enumerate(CHECKS):
    r = 21 + i
    label(a, r, 1, k, bold=False); entry(a, r, 2); entry(a, r, 3, 4)
    a.row_dimensions[r].height = 28
cl = 21 + len(CHECKS) - 1  # last check row

section(a, 28, 'Acceptance and order', N)
label(a, 29, 1, 'Date of Final Approval for the site (Chapter 2.1)'); entry(a, 29, 2, fmt=DATE)
heads(a, 30, [('Role', 1, 1), ('Date', 2, 2), ('Name', 3, 3), ('Signature', 4, 4)], 20)
label(a, 31, 1, 'Head Office: checked against register and layout', bold=False)
label(a, 32, 1, 'Franchise Owner / Operator: quote accepted', bold=False)
for r in (31, 32):
    entry(a, r, 2, fmt=DATE); entry(a, r, 3); entry(a, r, 4); a.row_dimensions[r].height = 30
label(a, 34, 1, 'Order status')
ready = f'AND(Quote!{TOTAL}>0,SUM(B14:B17)=0,COUNTIF(B21:B{cl},"Yes")={len(CHECKS)},B29<>"",B31<>"",B32<>"")'
calc(a, 34, 2, f'=IF(AND(B35<>"",OR(B29="",B35<B29)),"Ordered before Final Approval",'
               f'IF(AND({REF_VALID}<>"",IF(B35="",TODAY(),B35)>{REF_VALID}),"Quote expired: ask for a new one",'
               f'IF({ready},IF(B35="","Order may be placed","Ordered"),'
               f'IF(B35="","Do not order yet","Ordered with checks incomplete"))))', 4, bold=True)
label(a, 35, 1, 'Date order placed'); entry(a, 35, 2, fmt=DATE)
for r in (29, 34, 35): a.row_dimensions[r].height = 22
dv = DataValidation(type='list', formula1='"Yes,No"', allow_blank=True); a.add_data_validation(dv); dv.add(f'B21:B{cl}')
for word, fill in (('Clear', GREEN), ('Fix before ordering', RED)):
    a.conditional_formatting.add('C14:C17', FormulaRule(formula=[f'$C14="{word}"'], fill=fill))
a.conditional_formatting.add('B34', FormulaRule(formula=['OR($B$34="Order may be placed",$B$34="Ordered")'], fill=GREEN))
a.conditional_formatting.add('B34', FormulaRule(formula=['OR($B$34="Ordered before Final Approval",$B$34="Ordered with checks incomplete",LEFT($B$34,13)="Quote expired")'], fill=RED))
a.conditional_formatting.add('B34', FormulaRule(formula=['$B$34="Do not order yet"'], fill=AMBER))
page(a, landscape=True)
brk(a, 19)

# ---------------------------------------------------------------- Delivery and final cost
d = wb.create_sheet('Delivery and final cost')
title(d, 'Delivery and final cost', N)
widths(d, (52, 22, 22, 30))
note(d, 5, 'Complete once the work is finished and invoiced. Target: within 10% of the quote and the agreed schedule. An overrun leads to a supplier performance review.', N, 28)
section(d, 7, 'Cost', N)
label(d, 8, 1, 'Quoted total NOK excluding MVA'); calc(d, 8, 2, f'=Quote!{TOTAL}', fmt=MONEY, bold=True)
label(d, 9, 1, 'Final invoiced total NOK excluding MVA'); entry(d, 9, 2, fmt=MONEY)
label(d, 10, 1, 'Difference NOK (final less quoted)'); calc(d, 10, 2, '=IF(OR(B9="",B8=0),"",B9-B8)', fmt=MONEY)
label(d, 11, 1, 'Difference as a percentage of the quote'); calc(d, 11, 2, '=IF(B10="","",B10/B8)', fmt=PCT)
label(d, 12, 1, 'Cost result'); calc(d, 12, 2, '=IF(B11="","",IF(ROUND(B11,6)>0.1,"Over by more than 10%","Within 10%"))', 4, bold=True)
label(d, 13, 1, 'Reason for any difference'); entry(d, 13, 2, 4)
section(d, 15, 'Schedule', N)
DEL, INS = terms['Delivery date'], terms['Installation complete by']
label(d, 16, 1, 'Delivery date quoted'); calc(d, 16, 2, f'=IF(Quote!{DEL}="","",Quote!{DEL})', fmt=DATE)
label(d, 17, 1, 'Delivery date actual'); entry(d, 17, 2, fmt=DATE)
label(d, 18, 1, 'Installation completion quoted'); calc(d, 18, 2, f'=IF(Quote!{INS}="","",Quote!{INS})', fmt=DATE)
label(d, 19, 1, 'Installation completion actual'); entry(d, 19, 2, fmt=DATE)
label(d, 20, 1, 'Days late on delivery (0 if on time)'); calc(d, 20, 2, '=IF(OR(B16="",B17=""),"",MAX(0,B17-B16))', fmt=QTY)
label(d, 21, 1, 'Days late on installation (0 if on time)'); calc(d, 21, 2, '=IF(OR(B18="",B19=""),"",MAX(0,B19-B18))', fmt=QTY)
label(d, 22, 1, 'Schedule result'); calc(d, 22, 2, '=IF(OR(AND(B20<>"",B20>0),AND(B21<>"",B21>0)),"Late",IF(B21="","","On schedule"))', 4, bold=True)
section(d, 24, 'Review', N)
label(d, 25, 1, 'Supplier performance review needed'); calc(d, 25, 2, '=IF(OR(B12="Over by more than 10%",B22="Late"),"Yes",IF(AND(B12<>"",B22<>""),"No",""))', 4, bold=True)
label(d, 26, 1, 'Defects or service issues'); entry(d, 26, 2, 4)
heads(d, 27, [('Role', 1, 1), ('Date', 2, 2), ('Name', 3, 3), ('Signature', 4, 4)], 20)
for r, who in ((28, 'Franchise Owner / Operator'), (29, 'Head Office')):
    label(d, r, 1, who, bold=False); entry(d, r, 2, fmt=DATE); entry(d, r, 3); entry(d, r, 4)
for r in list(range(8, 13)) + list(range(16, 23)) + [25]: d.row_dimensions[r].height = 19
for r in (13, 26): d.row_dimensions[r].height = 34
for r in (28, 29): d.row_dimensions[r].height = 28
d.conditional_formatting.add('B12', FormulaRule(formula=['$B$12="Within 10%"'], fill=GREEN))
d.conditional_formatting.add('B12', FormulaRule(formula=['$B$12="Over by more than 10%"'], fill=RED))
d.conditional_formatting.add('B22', FormulaRule(formula=['$B$22="On schedule"'], fill=GREEN))
d.conditional_formatting.add('B22', FormulaRule(formula=['$B$22="Late"'], fill=RED))
d.conditional_formatting.add('B25', FormulaRule(formula=['$B$25="Yes"'], fill=RED))
page(d, landscape=True); d.page_setup.fitToHeight = 1

# drop-downs on the Quote lines (delivery and installation lines take no new / CE answer)
dvn = DataValidation(type='list', formula1='"Yes,No"', allow_blank=True); q.add_data_validation(dvn)
dvc = DataValidation(type='list', formula1='"Yes,No,Not electrical"', allow_blank=True); q.add_data_validation(dvc)
for a1, b1 in goods: dvn.add(f'F{a1}:F{b1}'); dvc.add(f'G{a1}:G{b1}')
a1, b1 = line_ranges[-1]
for r in range(a1, b1 + 1):
    for col in (6, 7):
        q.cell(r, col).fill = PatternFill(); q.cell(r, col).border = under

os.makedirs(OUT, exist_ok=True)
f = os.path.join(OUT, '2.2 Creamy ' + NAME + ' v1.0 ' + ('SIGNED OFF' if SIGNED else 'DRAFT') + '.xlsx')
wb.save(f)
print('written', f)
