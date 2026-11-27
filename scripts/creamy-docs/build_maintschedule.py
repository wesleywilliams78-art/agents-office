# Equipment Maintenance Schedule (Chapter 2.2 template, Chapter 5.6 preventive schedule per item), white Creamy Excel.
# usage: python build_maintschedule.py outDir DRAFT|"SIGNED OFF"   (sheets are never locked)
import sys, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule

OUT = sys.argv[1]
SIGNED = len(sys.argv) > 2 and sys.argv[2] == 'SIGNED OFF'
STATUS = 'SIGNED OFF v1.0' if SIGNED else 'DRAFT v1.0'
STATUS_LINE = STATUS + ('. Signed off by Wesley Williams, 27 November 2026.' if SIGNED else '. Awaiting review. Not yet signed off.')
PINK, TEXT, MUTED, STRIPE, INPUT, HAIR = 'ED1589', '1A1A1A', '5F565C', 'F6F2F4', 'FDE7F2', 'A89FA5'
F = 'Calibri'
PCT, DATE = '0%', 'dd mmm yyyy'
thin = Side(style='thin', color=HAIR)
box = Border(top=thin, bottom=thin, left=thin, right=thin)
under = Border(bottom=thin)
RED = PatternFill('solid', fgColor='F8D3D3')
AMBER = PatternFill('solid', fgColor='FCE9C8')
GREEN = PatternFill('solid', fgColor='D9EFDF')
NAME = 'Equipment Maintenance Schedule'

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

def entry(ws, ref, fmt=None, value=None):
    c = ws[ref]
    if value is not None: c.value = value
    c.fill = PatternFill('solid', fgColor=INPUT); c.border = box; c.font = font(10)
    c.alignment = Alignment(vertical='center', wrap_text=True)
    if fmt: c.number_format = fmt
    return c

def calc(ws, ref, formula, fmt=None, bold=False):
    c = ws[ref]; c.value = formula; c.font = font(10, bold); c.border = under
    c.alignment = Alignment(vertical='center', wrap_text=True)
    if fmt: c.number_format = fmt
    return c

def heads(ws, row, names, height=30):
    for i, h in enumerate(names):
        c = ws.cell(row, i + 1, h.upper()); c.font = font(8, True, 'FFFFFF'); c.fill = PatternFill('solid', fgColor=PINK)
        c.alignment = Alignment(wrap_text=True, vertical='center')
    ws.row_dimensions[row].height = height

def page(ws, landscape=False):
    ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.page_setup.orientation = 'landscape' if landscape else 'portrait'
    ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.oddFooter.right.text = ws.title + '  |  ' + STATUS + '  |  Page &P'
    ws.oddFooter.right.size = 8

def text_sheet(ws, blocks):
    title(ws, NAME, 'PREVENTIVE MAINTENANCE PER ITEM  |  CHAPTERS 2.2 AND 5.6', 2)
    ws.column_dimensions['A'].width = 4; ws.column_dimensions['B'].width = 110
    r = 6
    for head, lines in blocks:
        ws.cell(r, 1, head.upper()).font = font(10, True, PINK)
        ws.cell(r, 1).border = Border(bottom=Side(style='thin', color=PINK)); ws.cell(r, 2).border = Border(bottom=Side(style='thin', color=PINK))
        r += 1
        for i, line in enumerate(lines):
            n = ws.cell(r, 1, str(i + 1) + '.'); n.font = font(10, True, PINK); n.alignment = Alignment(vertical='top')
            c = ws.cell(r, 2, line); c.font = font(10); c.alignment = Alignment(wrap_text=True, vertical='top')
            ws.row_dimensions[r].height = 15 * max(1, -(-len(line) // 105))
            r += 1
        r += 1

wb = Workbook()
how = wb.active; how.title = 'How to use'
text_sheet(how, [
    ('What it is for', [
        'Every Creamy unit has a preventive maintenance schedule before opening. It must cover refrigeration, the dishwasher, ventilation and the ice machine, and every other significant item the unit has.',
        'Each task has an interval based on the manufacturer\'s manual. This workbook holds the schedule, shows what is due and overdue, and records the monthly completion check.',
        'Keep one copy per unit, named with the unit. The Operations Manager owns it.']),
    ('How to complete it', [
        'Before opening: enter the unit and owner at the top of the Schedule sheet. The tasks are filled in from the manual\'s intervals (weekly calibration check, monthly filters and seals, annual professional service and electrical safety check).',
        'Check each task against the manufacturer\'s manual: change the interval if the manual sets a different one, delete a task it does not call for, and add any other item in the blank rows at the end.',
        'Enter the provider for every task done by a contractor. Electrical work is done only by a qualified, registered electrician.',
        'When a task is done, record it in the Equipment Maintenance Log the same day, then enter the date in Last done. Next due and Status calculate.',
        'Any task showing Overdue is booked within 7 days.',
        'Each month, complete one row on the Monthly check sheet. The target is 100% of scheduled tasks done. A missed schedule is escalated to Head Office.']),
    ('What is not here', [
        'Daily user cleaning and visual checks are on the daily opening checklist and the cleaning schedule. The weekly deeper clean of equipment is on the cleaning schedule (Chapter 5.6).',
        'Faults, breakdowns and repairs go in the Equipment Maintenance Log. What to do when equipment fails is in Chapter 5.8.']),
    ('Key', [
        'Pink cells are for entry. Next due, Status and the monthly percentages are calculated. The sheets are not locked: type only in the pink cells, so the formulas stay intact.',
        'Status: Overdue (red) means past its next due date. Due this week (amber) means due within 7 days, shown for monthly and longer intervals. On schedule (green). Not started means no Last done date yet.']),
])
page(how)

# ---------------------------------------------------------------- Schedule
s = wb.create_sheet('Schedule')
title(s, NAME, 'PREVENTIVE MAINTENANCE PER ITEM  |  CHAPTERS 2.2 AND 5.6', 9)
for col, w in zip('ABCDEFGHI', (30, 36, 13, 13, 24, 14, 14, 16, 30)): s.column_dimensions[col].width = w
for r, (k, v) in enumerate([('Unit', None), ('Operations Manager', None)], start=6):
    s.cell(r, 1, k).font = font(10, True); entry(s, f'B{r}')
s.cell(6, 5, 'Today').font = font(10, True); calc(s, 'F6', '=TODAY()', DATE, True)
s.cell(7, 5, 'Overdue').font = font(10, True); s.cell(8, 5, 'Due this week').font = font(10, True)
HEAD = 10
heads(s, HEAD, ['Item', 'Task', 'Interval', 'Done by', 'Provider', 'Last done', 'Next due', 'Status', 'Notes'])

CAL, FIL, PRO, ELE = 'Calibration check', 'Filters and seals', 'Professional service', 'Electrical safety check'
ROWS = []
for item in ['Bar refrigerators', 'Ice cream display unit', 'Freezer benches', 'Refrigerator benches', 'Ice cube machine']:
    ROWS += [(item, CAL, 'Weekly', 'In-house'), (item, FIL, 'Monthly', 'In-house'), (item, PRO + ' (refrigeration)', 'Annual', 'Contractor')]
ROWS += [('Commercial dishwasher', CAL, 'Weekly', 'In-house'), ('Commercial dishwasher', FIL, 'Monthly', 'In-house'),
         ('Food extraction system', 'Filters', 'Monthly', 'In-house'), ('Food extraction system', PRO + ' (extraction)', 'Annual', 'Contractor'),
         ('Coffee machine', CAL, 'Weekly', 'In-house'), ('Coffee machine', FIL, 'Monthly', 'In-house'),
         ('Waffle machines', CAL, 'Weekly', 'In-house'), ('Crepe machines', CAL, 'Weekly', 'In-house'),
         ('Chocolate warmers', CAL, 'Weekly', 'In-house'), ('Milkshake blenders', 'Seals', 'Monthly', 'In-house'),
         ('All electrical equipment', ELE, 'Annual', 'Contractor')]
BLANK = 12
first = HEAD + 1
last = first + len(ROWS) + BLANK - 1
for i in range(len(ROWS) + BLANK):
    r = first + i
    data = ROWS[i] if i < len(ROWS) else (None, None, None, None)
    for col, v in zip('ABCD', data): entry(s, f'{col}{r}', value=v)
    entry(s, f'E{r}'); entry(s, f'F{r}', DATE); entry(s, f'I{r}')
    calc(s, f'G{r}', f'=IF(OR(F{r}="",C{r}=""),"",IF(C{r}="Weekly",F{r}+7,EDATE(F{r},IF(C{r}="Monthly",1,IF(C{r}="Quarterly",3,IF(C{r}="Six-monthly",6,12))))))', DATE)
    calc(s, f'H{r}', f'=IF(A{r}="","",IF(G{r}="","Not started",IF(G{r}<TODAY(),"Overdue",IF(AND(C{r}<>"Weekly",G{r}-TODAY()<=7),"Due this week","On schedule"))))')
    s.row_dimensions[r].height = 18
calc(s, 'F7', f'=COUNTIF(H{first}:H{last},"Overdue")', '0', True)
calc(s, 'F8', f'=COUNTIF(H{first}:H{last},"Due this week")', '0', True)

lists = wb.create_sheet('Lists')
for i, v in enumerate(['Weekly', 'Monthly', 'Quarterly', 'Six-monthly', 'Annual']): lists.cell(i + 1, 1, v)
for i, v in enumerate(['In-house', 'Contractor']): lists.cell(i + 1, 2, v)
for i, v in enumerate(['Yes', 'No', 'Not needed']): lists.cell(i + 1, 3, v)
lists.sheet_state = 'hidden'
dv = DataValidation(type='list', formula1='=Lists!$A$1:$A$5', allow_blank=True); s.add_data_validation(dv); dv.add(f'C{first}:C{last}')
dv = DataValidation(type='list', formula1='=Lists!$B$1:$B$2', allow_blank=True); s.add_data_validation(dv); dv.add(f'D{first}:D{last}')
area = f'H{first}:H{last}'
for word, fill in (('Overdue', RED), ('Due this week', AMBER), ('On schedule', GREEN)):
    s.conditional_formatting.add(area, FormulaRule(formula=[f'H{first}="{word}"'], fill=fill))
s.conditional_formatting.add('F7', FormulaRule(formula=['F7>0'], fill=RED))
s.freeze_panes = f'C{first}'
s.print_title_rows = f'{HEAD}:{HEAD}'
page(s, landscape=True)

# ---------------------------------------------------------------- Monthly check
m = wb.create_sheet('Monthly check')
title(m, 'Monthly check', 'PREVENTIVE MAINTENANCE COMPLETION  |  TARGET 100%', 8)
for col, w in zip('ABCDEFGH', (16, 14, 16, 13, 20, 20, 22, 22)): m.column_dimensions[col].width = w
m['A6'] = 'Count the tasks that fell due in the month and how many were done by their due date. Any overdue task is booked within 7 days; a missed schedule is escalated to Head Office.'
m['A6'].font = font(9, color=MUTED, italic=True)
heads(m, 8, ['Month', 'Tasks due', 'Done by due date', 'Completion', 'Overdue tasks booked within 7 days', 'Escalated to Head Office', 'Checked by (Operations Manager)', 'Reviewed by (Franchise Owner / Operator)'], 42)
for i in range(12):
    r = 9 + i
    entry(m, f'A{r}', 'mmm yyyy'); entry(m, f'B{r}', '0'); entry(m, f'C{r}', '0')
    calc(m, f'D{r}', f'=IF(OR(B{r}="",B{r}=0),"",C{r}/B{r})', PCT, True)
    for col in 'EFGH': entry(m, f'{col}{r}')
    m.row_dimensions[r].height = 20
m.conditional_formatting.add('D9:D20', FormulaRule(formula=['AND(D9<>"",D9<1)'], fill=RED))
m.conditional_formatting.add('D9:D20', FormulaRule(formula=['AND(D9<>"",D9>=1)'], fill=GREEN))
dv = DataValidation(type='list', formula1='=Lists!$C$1:$C$3', allow_blank=True); m.add_data_validation(dv); dv.add('E9:F20')
page(m, landscape=True)

os.makedirs(OUT, exist_ok=True)
f = os.path.join(OUT, '2.2 Creamy ' + NAME + ' v1.0 ' + ('SIGNED OFF' if SIGNED else 'DRAFT') + '.xlsx')
wb.save(f)
print('written', f)
