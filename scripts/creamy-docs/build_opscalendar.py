# Creamy Operations Calendar: every recurring task in the manual, by frequency, with a link to where it is logged.
# The TASKS list is the register: add rows (and LINKS ids) as each resource is signed off, then rebuild.
# usage: python build_opscalendar.py outDir DRAFT|"SIGNED OFF"   (sheets are never locked)
import sys, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

OUT = sys.argv[1]
SIGNED = len(sys.argv) > 2 and sys.argv[2] == 'SIGNED OFF'
STATUS = 'SIGNED OFF v1.0' if SIGNED else 'DRAFT v1.0'
STATUS_LINE = STATUS + ('. Signed off by Wesley Williams, 27 November 2026.' if SIGNED else '. Awaiting review. Not yet signed off.')
PINK, TEXT, MUTED, STRIPE, HAIR = 'ED1589', '1A1A1A', '5F565C', 'F6F2F4', 'A89FA5'
F = 'Calibri'
NAME = 'Operations Calendar'

# Signed-off resources: name -> Drive file id.
LINKS = {
    'Weekly Operating Checklists': '1eJhXCZl3lVBNaiodFPZEJq7wo3hEjP8N',
    'Remake Log': '1p_wJSj2ePxEOaiLIWKhNQ_IKNa07C2VI',
    'Escalation Log': '1lLVIq31YrKxA0f1bN1frM0ydZzWCiFj3',
    'Equipment Maintenance Schedule': '1lqKNXpJBFcvX3p8DMMUR5vfnnTN4ETDy',
    'Equipment Maintenance & Failure Log': '1w1vxSFMcOXtVQG-rSOeh42oCCLOu-_Bm',
    'Contractor Approval Form': '1NAtLIFqeBBQY-9P31SzAOt6uianG0WUz',
    'Signage Order Form': '1Boutc-9qcgYT3G9LzrNE1g1alxWwbLMi',
    'Tur-nor Impex Quote Template': '1Jx-SQVUdAEdBLCBp_-V7_wbwaQWGQp9A',
    'Pre-opening Regulatory Checklist': '1-tM06Z072cd8C6A3TUUC-ZgjXTpyQp0P',
    'Licence Register': '1vixrii5eirMHtRyCmRXXiOJNGC3fydT4',
    'Planday Setup Guide': '13i06nt-xnPula7rzXB5NM1DDNjilpN1c',
    'Annual Strategic Plan Template': '1s-Qh2LO_oaHWI1U5SQZLX83BTx6Q_fI2',
    'Non-negotiables Card': '1AwDc1r8Qvm9Vr8zvUp6TNbe8dvj8P-8G',
    'Unit Food Safety Lead sheet': '1hIU3YJBRFavbATlAtQ7ucTlT6iEGUgES',
    'IK-mat Folder & HACCP Plan Template': '1foEPKnLAvqjf4MD7g4Yxec2Py8Zcv7CT',
    'Fire Risk Assessment Template': '1nDUQSTAyEt2QuKoiJCBZeOgQh4t5U7qF',
    'Serveringsbevilling Application Guide': '1JF_MJcbIh8FzwRPdyTtZbsCORpw8kacO',
}
OM, FOO, SL, HO, FSL = 'Operations Manager', 'Franchise Owner / Operator', 'Shift Leader', 'Creamy Head Office', 'Food safety lead'

# (frequency, when, task, who, log it in, chapter). "Log it in" is a LINKS key (linked) or plain text.
TASKS = [
    # ---- Every trading day
    ('Daily', 'At opening', 'Opening checklist: equipment and systems working, opening prep done', 'Opening ' + SL, 'Weekly Operating Checklists', '5.1'),
    ('Daily', 'At opening', 'Count the cash float, record it and sign; report any difference before opening', 'Opening ' + SL, 'Daily cash sheet', '5.1'),
    ('Daily', 'At opening and mid-afternoon', 'Fridge and freezer temperatures (fridges 0–4°C, freezers −18°C or below); act on any reading out of limit and record the action', SL, 'Weekly Operating Checklists', '3.6, 5.1'),
    ('Daily', 'At opening and at close', 'Date check of all cold and dry storage; expired items removed and recorded on the waste log', 'Named team member', 'Weekly Operating Checklists', '5.3'),
    ('Daily', 'Through the day', 'Cleaning tasks for the day, including weekly and deep-clean tasks falling due; each signed by the person who did it', 'Team, verified by the closing ' + SL, 'Weekly Operating Checklists', '5.6'),
    ('Daily', 'Through the day', 'Customer WC checked and cleaned on every round', 'Team', 'Weekly Operating Checklists', '5.6'),
    ('Daily', 'Through the day', 'Every discarded item recorded at the point of disposal', 'Team', 'Waste log', '5.3'),
    ('Daily', 'Through the day', 'Remakes and order errors recorded', 'Team and ' + SL, 'Remake Log', '3.2, 5.5'),
    ('Daily', 'Through the day', 'Complaints logged the same day', SL, 'Complaint register', '5.7'),
    ('Daily', 'Through the day', 'Anything escalated is recorded', SL + ' and ' + OM, 'Escalation Log', '3.2'),
    ('Daily', 'Through the day', 'Equipment faults reported at once and logged, the Operations Manager told within 1 hour during trading; every service and repair entered the same day', SL + ' and ' + OM, 'Equipment Maintenance & Failure Log', '5.6, 5.8'),
    ('Daily', 'Each shift', 'Portion spot-checks; uniform, log-in, labelling and product standard checked', SL, '', '1.2, 1.4'),
    ('Daily', 'Through the day', 'Online reviews monitored (Google Business Profile first, then Facebook, Instagram, TikTok, Foodora, Wolt); every review answered within 48 hours', OM + ' (' + SL + ' when the OM is off)', '', '4.3'),
    ('Daily', 'Through the day', 'Front of house kept to standard: QR codes working, furniture undamaged, no unapproved décor', OM, '', '2.2'),
    ('Daily', 'At close', 'Closing checklist: cash reconciliation, end-of-day (Z) report for every till, temperatures, waste out, final walk-through and sign-off', 'Closing ' + SL, 'Weekly Operating Checklists', '5.1'),
    ('Daily', 'At close', 'Daily report: revenue excl. MVA (cash and card), transactions, average transaction value, labour hours and any variance; submitted before the next trading day', 'Closing ' + SL, 'EPOS daily report', '6.1'),
    ('Daily', 'Next morning, by 10:00', 'Review the daily report and fix flagged issues before trading starts; chase a missing report the same day', OM, 'EPOS daily report', '6.1'),
    # ---- Weekly
    ('Weekly', 'Monday', 'Print the week\'s five operating checklist sheets; write the unit and week commencing date on each', OM, 'Weekly Operating Checklists', '5.1'),
    ('Weekly', 'Monday, by 12:00', 'Weekly report to the Franchise Owner / Operator: revenue against budget and forecast, labour %, food cost %, waste %, complaints and other KPIs', OM, 'Weekly report', '6.1'),
    ('Weekly', 'Monday afternoon', 'Weekly ops review, 30 minutes at most: last week\'s actions, KPIs, people, customers, operations; written record kept', FOO + ' (chair) and ' + OM, 'Weekly ops review agenda template; action tracker', '6.3'),
    ('Weekly', 'Thursday', 'Sales forecast for the following week, from the EPOS sales reports', OM, 'EPOS sales reports', '3.4'),
    ('Weekly', 'Thursday', 'Payment run: invoices paid on their due date, never earlier or later', FOO, '', '6.6'),
    ('Weekly', 'Before the rota is built', 'Run the labour-to-sales model, then build the rota', OM, 'Planday Setup Guide', '3.4'),
    ('Weekly', 'Day set by the Operations Manager', 'Weekly cleaning tasks, each on a named day with a named owner', 'Team, verified by ' + OM, 'Cleaning schedules', '5.6'),
    ('Weekly', 'Day set by the Operations Manager', 'Weekly equipment tasks (calibration checks)', OM, 'Equipment Maintenance Schedule', '5.6'),
    ('Weekly', 'Weekly review', 'Equipment failures that did not need a call to Head Office reported in the weekly review', OM, 'Equipment Maintenance & Failure Log', '5.8'),
    ('Weekly', 'Day set by the Operations Manager', 'Review the week\'s signed checklists and sign the review; weekly routine check of cleaning schedules, stock rotation, opening and closing', OM, 'Weekly Operating Checklists', '3.2, 5.1'),
    ('Weekly', 'Before payroll', 'Approve hours worked', OM, 'Planday Setup Guide', '5.4'),
    ('Weekly', 'Day set by the Operations Manager', 'Compare actual labour % with the model; record the variance and its cause', OM, 'Labour-to-sales model', '3.4'),
    ('Weekly', 'Day set by the Operations Manager', 'Portion drift check: weigh or measure a sample of builds against the specification and record the result', OM, '', '5.2'),
    ('Weekly', 'Day set by the Operations Manager', 'Prep quantities reviewed against waste and sell-outs', OM, 'Prep schedule', '5.2'),
    ('Weekly', 'Day set by the Operations Manager', 'FIFO spot audit of at least one fridge and one dry store', OM, '', '5.3'),
    ('Weekly', 'Day set by the Operations Manager', 'Waste cost as % of food purchases (below 3% green, 3–5% amber, above 5% red); log reviewed for patterns; reported to the Franchise Owner / Operator', OM, 'Waste log', '5.3'),
    ('Weekly', 'Day set by the Operations Manager', 'Complaint register reviewed; remake and complaint data read as quality data', OM, 'Remake Log', '1.2, 5.7'),
    ('Weekly', 'Day set by the Operations Manager', 'Order accuracy causes and fixes reviewed; if EPOS cannot report ticket times, a sample of 10 peak orders is timed', OM + '; ' + SL + ' times the sample', 'Remake Log', '5.5'),
    ('Weekly', 'Day set by the Operations Manager', 'IK-mat folder reviewed; deviations corrected within 24 hours; open food safety actions reviewed until closed', FSL, 'IK-mat Folder & HACCP Plan Template', '2.3, 3.6'),
    ('Weekly', 'Day set by the Operations Manager', 'Signage condition checked (lighting, damage), a fault sent to Head Office as a repair request within 2 working days; expired promotional material removed', OM, 'Signage Order Form', '2.2, 4.2'),
    ('Weekly', 'Day set by the Operations Manager', 'Content calendar and local content reviewed', OM, 'Content calendar', '4.1, 4.3'),
    ('Weekly', 'Day set by the Operations Manager', '"How did you hear of Creamy?" answers tallied', OM, 'Acquisition tracker', '4.2'),
    ('Weekly', 'Day set by the Operations Manager', 'Loyalty registrations and promotion results reviewed; the offer is made at all times of day', OM, '', '4.4'),
    ('Weekly', 'Day set by the Operations Manager', 'Stored copies of the end-of-day (Z) reports confirmed in EPOS', OM, 'EPOS', '5.4'),
    ('Weekly', 'Day set by the Franchise Owner / Operator', '13-week cash forecast updated and reconciled to the bank balance; a variance above NOK 10,000 or 10% is investigated', FOO, 'Cash flow forecast template', '6.6'),
    # ---- Monthly
    ('Monthly', 'By the 5th', 'Rolling 3-month local marketing plan reviewed, signed off and sent to Head Office', OM + ', signed off by ' + FOO, 'Local marketing plan', '4.2'),
    ('Monthly', 'By the 5th working day', 'Monthly report to Head Office: P&L summary, KPI dashboard, year to date against budget, marketing, training and compliance', OM + ' with ' + FOO, 'Monthly report and KPI dashboard', '6.1'),
    ('Monthly', 'Within 10 working days of month end', 'Monthly business review: the month\'s financials, unit economics, cash flow summary, stock value, payables and MVA; summary to all within 3 working days', FOO + ' (chair), ' + OM + ' and Head Office', 'MBR agenda template; action tracker', '6.3, 6.6'),
    ('Monthly', 'Date set by the Operations Manager', 'Monthly equipment tasks (filters and seals); preventive maintenance completion checked against the 100% target, a missed schedule escalated to Head Office', OM, 'Equipment Maintenance Schedule', '2.2, 5.6'),
    ('Monthly', 'Month end', 'Equipment month review: breakdowns, repair cost and downtime hours; the same item failing twice in 90 days gets a replace-or-repair decision', OM + ' with ' + FOO, 'Equipment Maintenance & Failure Log', '5.6, 5.8'),
    ('Monthly', 'Date set by the Operations Manager', 'Deep clean: limescale removal and high-level items', 'Team, verified by ' + OM, 'Cleaning schedules', '5.6'),
    ('Monthly', 'Date set by the Operations Manager', 'Allergen matrix checked; the monthly check signed off', OM + '; signed off by ' + FOO, 'Allergen matrix', '3.6'),
    ('Monthly', 'Date set by the Operations Manager', 'First aid kits checked and the check logged; manual outage supplies (order pads, sign-in sheets, calculator) checked', OM, '', '3.6, 5.8'),
    ('Monthly', 'Date set by the Operations Manager', 'Incident data reviewed for patterns', OM, 'Incident report forms', '3.6'),
    ('Monthly', 'Date set by the Operations Manager', 'Brand walk-round: signage, menus, uniforms, proofs and in-store materials checked against the brand standards', OM, 'Non-negotiables Card', '1.4, 4.1'),
    ('Monthly', 'Date set by the Operations Manager', 'Content calendar planned for the next 4 weeks; review trends and themes reported', OM + '; ' + FOO + ' reviews', 'Content calendar', '4.3'),
    ('Monthly', 'Date set by the Operations Manager', 'Comps and refunds reviewed for patterns by person and shift', OM + '; ' + FOO + ' reviews the total', '', '5.7'),
    ('Monthly', 'Date set by the Franchise Owner / Operator', 'Quality feedback from HARLYY reviewed; waste % reviewed', FOO, 'Waste log', '1.2, 5.3'),
    ('Monthly', 'Last trading day', 'Stock count, same method in every unit; then actual against theoretical food cost', OM + '; ' + FOO + ' reviews the variance', 'Stock count template; recipe costing model', '5.2, 6.2'),
    # ---- Quarterly
    ('Quarterly', 'Date set by the Operations Manager', 'Floor deep clean', 'Team, verified by ' + OM, 'Cleaning schedules', '5.6'),
    ('Quarterly', 'Provider\'s visit', 'Pest control inspection; the provider\'s written report filed', OM, 'Pest control file', '5.6'),
    ('Quarterly', 'And before seasonal campaigns', 'Par levels reviewed', OM, '', '5.3'),
    ('Quarterly', 'Each quarter', 'Footfall patterns, peak times and customer mix reported against the site criteria', FOO, '', '2.1'),
    ('Quarterly', 'Head Office call', 'Cross-unit benchmark reviewed with Head Office', FOO + ' with Head Office', '', '6.1'),
    ('Quarterly', 'Head Office visit', 'Head Office audit: full announced audit (new units: a visit every month for the first 6 months); food safety audit at least quarterly', HO + '; ' + FOO + ' and ' + OM + ' prepare', '', '3.6, 6.5'),
    ('Quarterly', 'Each quarter', 'Licence renewals checked in the register and the check recorded: no expired item', HO, 'Licence Register', '2.3'),
    # ---- Annual
    ('Annual', 'January', 'Head Office issues the annual training calendar by 31 January; add the unit\'s local sessions', OM, 'Training calendar', '3.3'),
    ('Annual', 'By the end of November', 'Annual plan for the following year to Head Office: budget, goals, people, marketing and capex; KPI targets recalibrated', FOO, 'Annual Strategic Plan Template', '6.3'),
    ('Annual', 'At insurance renewal', 'Proof of insurance sent to Head Office; sums insured, business description and headcount checked and changes notified to Tryg', FOO, 'Proof of insurance tracker', '2.3'),
    ('Annual', 'Date set by the Operations Manager', 'Professional services: refrigeration and extraction; electrical safety check', OM + ' books them', 'Equipment Maintenance Schedule', '5.6'),
    ('Annual', 'Date set by the Operations Manager', 'Service contracts and warranties reviewed', OM + ' and ' + FOO, 'Warranty and service contract file; Contractor Approval Form', '2.2, 5.6'),
    ('Annual', 'Date set by the food safety lead', 'IK-mat system reviewed and updated', FSL, 'IK-mat Folder & HACCP Plan Template', '2.3, 3.6'),
    ('Annual', 'Every 12 months per person', 'Allergen refresher for every team member; training sign-offs reviewed', OM, 'Training records', '3.3, 3.6'),
    ('Annual', 'Date set by the Franchise Owner / Operator', 'Card processor settlement terms checked and documented', FOO, '', '6.6'),
    ('Annual', 'Each year', 'Supplier performance reviewed (delivery, quality, price); poor performance: re-tender', HO, 'Tur-nor Impex Quote Template', '2.2'),
    ('Annual', 'Date set by the Franchise Owner / Operator', 'Fire risk assessment reviewed (also after any change to layout, equipment or use, and after any fire or near miss)', FOO, 'Fire Risk Assessment Template', '2.3'),
]

def font(size=10, bold=False, color=TEXT, italic=False, underline=None):
    return Font(name=F, size=size, bold=bold, color=color, italic=italic, underline=underline)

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

def heads(ws, row, names):
    for i, h in enumerate(names):
        c = ws.cell(row, i + 1, h.upper()); c.font = font(8, True, 'FFFFFF'); c.fill = PatternFill('solid', fgColor=PINK)
        c.alignment = Alignment(wrap_text=True, vertical='center')
    ws.row_dimensions[row].height = 22

def log_cell(c, log):
    """Write 'Log it in': linked names become hyperlinks; several names separated by '; ' keep the first linked one as the link."""
    c.value = log or ''
    c.alignment = Alignment(wrap_text=True, vertical='top')
    linked = next((p for p in (log or '').split('; ') if p in LINKS), None)
    if linked:
        c.hyperlink = 'https://drive.google.com/file/d/' + LINKS[linked] + '/view'
        c.font = font(10, True, PINK, underline='single')
    else:
        c.font = font(10)

def lines(text, width):
    return max(1, -(-len(text) // width))

COLS = ['When', 'Task', 'Who', 'Log it in', 'Ch.']
WIDTHS = (24, 62, 30, 30, 9)

def frequency_sheet(wb, sheet, freq, kicker, intro):
    ws = wb.create_sheet(sheet)
    title(ws, sheet, kicker, len(COLS))
    for col, w in zip('ABCDE', WIDTHS): ws.column_dimensions[col].width = w
    ws['A6'] = intro; ws['A6'].font = font(9, color=MUTED, italic=True)
    heads(ws, 8, COLS)
    r = 9
    for i, (f, when, task, who, log, ch) in enumerate(t for t in TASKS if t[0] == freq):
        fill = PatternFill('solid', fgColor=STRIPE) if i % 2 == 0 else None
        for j, v in enumerate((when, task, who, None, ch)):
            c = ws.cell(r, j + 1)
            if j == 3: log_cell(c, log)
            else:
                c.value = v; c.font = font(10, j == 0); c.alignment = Alignment(wrap_text=True, vertical='top')
            if fill: c.fill = fill
            c.border = Border(bottom=Side(style='thin', color=HAIR))
        ws.row_dimensions[r].height = 14 * max(lines(task, 62), lines(who, 30), lines(log, 30), lines(when, 24)) + 4
        r += 1
    ws.freeze_panes = 'A9'; ws.print_title_rows = '8:8'
    page(ws)

wb = Workbook()
how = wb.active; how.title = 'How to use'
title(how, NAME, 'EVERY RECURRING TASK IN THE MANUAL, AND WHERE IT IS LOGGED', 2)
how.column_dimensions['A'].width = 4; how.column_dimensions['B'].width = 110
counts = {f: sum(1 for t in TASKS if t[0] == f) for f in ('Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annual')}
blocks = [
    ('What it is for', [
        'One place for everything the unit must do on a cycle: every trading day, every week, every month, every quarter and every year. Each task names who does it and where it is recorded.',
        'Click a pink name in "Log it in" to open that form or guide. A name without a link is the record named in the manual chapter shown.',
        'The tasks come from the Creamy Operations Manual. The chapter number (Ch.) points to the full standard.']),
    ('How to use it', [
        'Daily sheet: what every trading day needs, from opening to close and the next morning\'s review.',
        'Weekly sheet: Monday and Thursday tasks are fixed by the manual. Give every other weekly task a named day and a named owner, and keep to it.',
        'Monthly sheet: tasks with a fixed date (the 5th, 10 working days after month end, the last trading day) and tasks on a date the unit sets.',
        'Quarterly and Annual sheets: put each date in the unit\'s diary at the start of the year.',
        'The Register sheet lists every task on one page.']),
    ('In this version', [
        f'{len(TASKS)} tasks: {counts["Daily"]} daily, {counts["Weekly"]} weekly, {counts["Monthly"]} monthly, {counts["Quarterly"]} quarterly and {counts["Annual"]} annual.',
        'Head Office updates this calendar whenever a new form or guide is issued, and the new version replaces this one.']),
]
r = 6
for head, items in blocks:
    how.cell(r, 1, head.upper()).font = font(10, True, PINK)
    for c in (1, 2): how.cell(r, c).border = Border(bottom=Side(style='thin', color=PINK))
    r += 1
    for i, line in enumerate(items):
        n = how.cell(r, 1, str(i + 1) + '.'); n.font = font(10, True, PINK); n.alignment = Alignment(vertical='top')
        c = how.cell(r, 2, line); c.font = font(10); c.alignment = Alignment(wrap_text=True, vertical='top')
        how.row_dimensions[r].height = 15 * lines(line, 105)
        r += 1
    r += 1
page(how, landscape=False)

frequency_sheet(wb, 'Daily', 'Daily', 'EVERY TRADING DAY', 'In time order through the day. The checklists are printed each Monday as one weekly set.')
frequency_sheet(wb, 'Weekly', 'Weekly', 'EVERY WEEK', 'Monday and Thursday are fixed by the manual. Every other task gets a named day and owner from the Operations Manager or Franchise Owner / Operator.')
frequency_sheet(wb, 'Monthly', 'Monthly', 'EVERY MONTH', 'Fixed dates first, then tasks on a date the unit sets, then the month-end stock count.')
frequency_sheet(wb, 'Quarterly', 'Quarterly', 'EVERY QUARTER', 'Put each date in the diary at the start of the year.')
frequency_sheet(wb, 'Annual', 'Annual', 'EVERY YEAR', 'Put each date in the diary at the start of the year.')

reg = wb.create_sheet('Register')
title(reg, 'Register', 'ALL TASKS ON ONE PAGE', 6)
for col, w in zip('ABCDEF', (12, 24, 58, 28, 28, 9)): reg.column_dimensions[col].width = w
heads(reg, 6, ['Frequency'] + COLS)
for i, (f, when, task, who, log, ch) in enumerate(TASKS):
    rr = 7 + i
    for j, v in enumerate((f, when, task, who, None, ch)):
        c = reg.cell(rr, j + 1)
        if j == 4: log_cell(c, log)
        else:
            c.value = v; c.font = font(10, j == 0); c.alignment = Alignment(wrap_text=True, vertical='top')
        c.border = Border(bottom=Side(style='thin', color=HAIR))
    reg.row_dimensions[rr].height = 14 * max(lines(task, 58), lines(who, 28), lines(log, 28), lines(when, 24)) + 4
reg.freeze_panes = 'A7'; reg.print_title_rows = '6:6'; reg.auto_filter.ref = f'A6:F{6 + len(TASKS)}'
page(reg)

os.makedirs(OUT, exist_ok=True)
f = os.path.join(OUT, 'Creamy ' + NAME + ' v1.0 ' + ('SIGNED OFF' if SIGNED else 'DRAFT') + '.xlsx')
wb.save(f)
print('written', f, len(TASKS), 'tasks', counts)
