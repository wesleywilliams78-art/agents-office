# Licence Register (Chapter 2.3): Head Office log, one register for every unit. Sheets are never locked.
# Fields and rules are the manual's 2.3 wording. The [PROPOSED] 60-day reminder is left out; insurance sits on its own tracker.
# usage: python build_licreg.py outDir DRAFT|"SIGNED OFF"
import sys, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule

OUT = sys.argv[1]
SIGNED = len(sys.argv) > 2 and sys.argv[2] == 'SIGNED OFF'
STATUS = 'SIGNED OFF v1.0' if SIGNED else 'DRAFT v1.0'
STATUS_LINE = STATUS + ('. Signed off by Wesley Williams, 27 November 2026.' if SIGNED else '. Awaiting review. Not yet signed off.')
PINK, TEXT, MUTED, ENTRY, HAIR = 'ED1589', '1A1A1A', '5F565C', 'FBF3F7', 'A89FA5'
NAME = 'Licence Register'
UNITS, ROWS, CHECKS = 30, 120, 20
FIRST = 8  # first entry row on every log sheet
TYPES = ['Business registration (Brønnøysundregistrene)', 'Serveringsbevilling', 'Etablererprøve certificate', 'Mattilsynet registration']

def font(size=10, bold=False, color=TEXT, italic=False):
    return Font(name='Calibri', size=size, bold=bold, color=color, italic=italic)

def fill(c):
    return PatternFill('solid', fgColor=c)

def title(ws, name, kicker, cols):
    ws.sheet_view.showGridLines = False
    ws['A1'] = 'creamy'; ws['A1'].font = font(22, True, PINK, True)
    ws['A2'] = name.upper(); ws['A2'].font = font(16, True, '0A0A0A')
    ws['A3'] = kicker; ws['A3'].font = font(9, True, PINK)
    ws['A4'] = STATUS_LINE; ws['A4'].font = font(8, color=MUTED)
    for c in range(1, cols + 1):
        ws.cell(3, c).border = Border(bottom=Side(style='medium', color=PINK))
    ws.row_dimensions[1].height = 30

def page(ws, landscape=True):
    ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.page_setup.orientation = 'landscape' if landscape else 'portrait'
    ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.oddFooter.right.text = ws.title + '  |  ' + STATUS + '  |  Page &P'
    ws.oddFooter.right.size = 8

def log(ws, cols, rows, intro):
    """cols: (heading, width, kind) where kind is 'text', 'date' or a formula string using {r}."""
    ws['A6'] = intro; ws['A6'].font = font(9, color=MUTED, italic=True)
    for i, (head, width, kind) in enumerate(cols):
        letter = chr(65 + i)
        ws.column_dimensions[letter].width = width
        h = ws.cell(FIRST - 1, i + 1, head.upper()); h.font = font(8, True, 'FFFFFF'); h.fill = fill(PINK)
        h.alignment = Alignment(wrap_text=True, vertical='center')
        for r in range(FIRST, FIRST + rows):
            c = ws.cell(r, i + 1)
            c.border = Border(bottom=Side(style='thin', color=HAIR), right=Side(style='thin', color='E4DCE0'))
            c.alignment = Alignment(vertical='center', wrap_text=True)
            c.font = font(10)
            if kind not in ('text', 'date'):
                c.value = kind.format(r=r); c.font = font(10, True)
                if width < 15: c.alignment = Alignment(horizontal='center', vertical='center')
            else:
                c.fill = fill(ENTRY)
                if kind == 'date':
                    c.number_format = 'dd mmm yyyy'; c.alignment = Alignment(horizontal='center', vertical='center')
        if kind == 'date':
            dv = DataValidation(type='date', operator='greaterThan', formula1='40000', allow_blank=True,
                                showErrorMessage=True, errorTitle='Date needed', error='Type a date, for example 05/03/2027.')
            ws.add_data_validation(dv); dv.add(f'{letter}{FIRST}:{letter}{FIRST + rows - 1}')
    ws.row_dimensions[FIRST - 1].height = 28
    for r in range(FIRST, FIRST + rows): ws.row_dimensions[r].height = 18
    ws.freeze_panes = f'B{FIRST}'; ws.print_title_rows = f'{FIRST - 1}:{FIRST - 1}'
    page(ws)

def flag(ws, ref, formula, colour, text):
    ws.conditional_formatting.add(ref, FormulaRule(formula=[formula], fill=PatternFill('solid', bgColor=colour), font=Font(bold=True, color=text)))

wb = Workbook()
how = wb.active; how.title = 'How to use'
title(how, NAME, 'CHAPTER 2.3  |  HELD BY CREAMY HEAD OFFICE', 2)
how.column_dimensions['A'].width = 4; how.column_dimensions['B'].width = 100
blocks = [
    ('What it is for', [
        'The per-unit register of licence type, date obtained, renewal date and responsible person.',
        'No unit is authorised to trade until Head Office confirms in writing that the register is complete.']),
    ('How to use it', [
        'Units sheet: add each unit once, with its planned opening date.',
        'Register sheet: one line for each licence a unit holds or needs. Pick the unit and the licence type (or type another), then enter the reference number, date obtained, renewal date and responsible person. Leave the renewal date empty where a licence has none.',
        'Before opening: when the register is complete, confirm it to the unit in writing, then enter the date and your name on the Units sheet. Any gap: the unit is not authorised to trade.',
        'Every quarter: filter the Register by Status, deal with anything EXPIRED and record the check on the Quarterly check sheet. Target: no expired item.',
        'Shaded cells are for typing. White cells calculate.']),
    ('Status on the Register sheet', [
        'Not obtained: no date obtained entered.',
        'No renewal date: obtained, with no renewal date entered.',
        'EXPIRED: the renewal date has passed.',
        'In date: the renewal date is today or later.']),
]
r = 6
for head, items in blocks:
    how.cell(r, 1, head.upper()).font = font(10, True, PINK)
    for c in (1, 2): how.cell(r, c).border = Border(bottom=Side(style='thin', color=PINK))
    r += 1
    for i, line in enumerate(items):
        n = how.cell(r, 1, str(i + 1) + '.'); n.font = font(10, True, PINK); n.alignment = Alignment(vertical='top')
        c = how.cell(r, 2, line); c.font = font(10); c.alignment = Alignment(wrap_text=True, vertical='top')
        how.row_dimensions[r].height = 15 * max(1, -(-len(line) // 105))
        r += 1
    r += 1
page(how, landscape=False)

last_u, last_r = FIRST + UNITS - 1, FIRST + ROWS - 1
col = lambda c: f'Register!${c}${FIRST}:${c}${last_r}'
units = wb.create_sheet('Units')
title(units, 'Units', 'WRITTEN CONFIRMATION THAT EACH REGISTER IS COMPLETE', 8)
log(units, [
    ('Unit', 28, 'text'),
    ('Planned opening date', 15, 'date'),
    ('Lines on register', 11, f'=IF($A{{r}}="","",COUNTIF({col("A")},$A{{r}}))'),
    ('Not obtained', 11, f'=IF($A{{r}}="","",COUNTIFS({col("A")},$A{{r}},{col("G")},"Not obtained"))'),
    ('Expired', 10, f'=IF($A{{r}}="","",COUNTIFS({col("A")},$A{{r}},{col("G")},"EXPIRED"))'),
    ('Written confirmation sent (date)', 17, 'date'),
    ('Confirmed by', 22, 'text'),
    ('Position', 40, '=IF($A{r}="","",IF(NOT(ISNUMBER($F{r})),"Not authorised to trade: no written confirmation",IF(OR($C{r}=0,$D{r}>0),"Check: confirmed with a gap",IF($E{r}>0,"Confirmed: has an expired item","Confirmed in writing"))))'),
], UNITS, 'One line per unit. The counts and the position come from the Register sheet.')
ref = f'H{FIRST}:H{last_u}'
flag(units, ref, f'LEFT($H{FIRST},3)="Not"', 'F8D7DA', '8A1C25')
flag(units, ref, f'OR(LEFT($H{FIRST},5)="Check",ISNUMBER(SEARCH("expired",$H{FIRST})))', 'FFF0C2', '6B4E00')
flag(units, ref, f'$H{FIRST}="Confirmed in writing"', 'D5EEDB', '14562A')

reg = wb.create_sheet('Register')
title(reg, 'Register', 'ONE LINE PER LICENCE PER UNIT', 7)
log(reg, [
    ('Unit', 28, 'text'),
    ('Licence type', 44, 'text'),
    ('Reference number', 18, 'text'),
    ('Date obtained', 15, 'date'),
    ('Renewal date', 15, 'date'),
    ('Responsible person', 24, 'text'),
    ('Status', 18, '=IF(COUNTA($A{r}:$F{r})=0,"",IF(NOT(ISNUMBER($D{r})),"Not obtained",IF(NOT(ISNUMBER($E{r})),"No renewal date",IF($E{r}<TODAY(),"EXPIRED","In date"))))'),
], ROWS, 'Add the unit on the Units sheet first, so it appears in the Unit list here.')
unit_list = DataValidation(type='list', formula1=f'Units!$A${FIRST}:$A${last_u}', allow_blank=True, showErrorMessage=True,
                           errorTitle='Unit not listed', error='Add the unit on the Units sheet first.')
types = DataValidation(type='list', formula1='"' + ','.join(TYPES) + '"', allow_blank=True, showErrorMessage=False)
reg.add_data_validation(unit_list); reg.add_data_validation(types)
unit_list.add(f'A{FIRST}:A{last_r}'); types.add(f'B{FIRST}:B{last_r}')
ref = f'G{FIRST}:G{last_r}'
flag(reg, ref, f'$G{FIRST}="EXPIRED"', 'F8D7DA', '8A1C25')
flag(reg, ref, f'$G{FIRST}="Not obtained"', 'FFF0C2', '6B4E00')
flag(reg, ref, f'$G{FIRST}="In date"', 'D5EEDB', '14562A')
reg.auto_filter.ref = f'A{FIRST - 1}:G{last_r}'

qc = wb.create_sheet('Quarterly check')
title(qc, 'Quarterly check', 'LICENCE RENEWALS, EVERY QUARTER  |  TARGET: NO EXPIRED ITEM', 5)
log(qc, [
    ('Quarter', 14, 'text'),
    ('Date checked', 15, 'date'),
    ('Checked by', 24, 'text'),
    ('Expired items found', 14, 'text'),
    ('Action taken', 60, 'text'),
], CHECKS, 'Record each check, including one that finds nothing.')
qc['D5'] = 'Expired today:'; qc['D5'].font = font(10, True, PINK); qc['D5'].alignment = Alignment(horizontal='right')
qc['E5'] = f'=COUNTIF({col("G")},"EXPIRED")'; qc['E5'].font = font(12, True); qc['E5'].alignment = Alignment(horizontal='left')

os.makedirs(OUT, exist_ok=True)
f = os.path.join(OUT, '2.3 Creamy ' + NAME + ' v1.0 ' + ('SIGNED OFF' if SIGNED else 'DRAFT') + '.xlsx')
wb.save(f)
print('written', f)
