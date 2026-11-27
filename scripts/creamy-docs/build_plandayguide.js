// Planday Setup Guide (covers every "Planday configuration" resource row), dark. usage: node build_plandayguide.js out.docx bg_first.png bg_inner.png [SIGNED OFF]
const run = require('./rollout_common.js');
const HO = 'set by Head Office';
run({ title: ['PLANDAY', 'SETUP GUIDE'], shortTitle: 'Planday Setup Guide', docTitle: 'Creamy Planday Setup Guide', kicker: 'TOOL GUIDE  |  CHAPTERS 3.4, 3.5, 5.4' }, (L, { SIGNED, STATUS }) => {
  const { C, W } = L;
  // sec(title, intro, rows) rows: [what the manual requires, how Planday must be set, where in the manual]
  const CW = [3300, 4000, W - 7300];
  const sec = (t, intro, rows) => [L.section(t), ...(intro ? [L.note(intro)] : []), L.dataTable(['The manual requires', 'Set up in Planday', 'Manual'], CW, rows, 80), L.gap(60)];
  return [
    L.callout('PURPOSE', 'One guide for everything that has to be set up in Planday, the workflow and rota system. Every Planday resource in the manual points here instead of having its own document. It states what the manual already requires and what each setting must achieve. It does not give menu paths, which depend on Planday’s current screens.', C.PINK), L.gap(360),
    L.metaTable([
      ['Manual chapters', '1.4 (non-negotiable (i)), 2.3, 3.1, 3.2, 3.4, 3.5, 5.1, 5.4, 5.6, 5.8, 6.1, 6.7'],
      ['Who uses it', 'Head Office (account set-up and standard settings) and each unit’s Operations Manager (day-to-day use)'],
      ['Planday administrator', 'Head Office (Chapter 5.4: Head Office names the data owner and who holds administrator access)'],
      ['Status', STATUS],
      ['Reviewed and signed off', SIGNED ? 'Wesley Williams, 24 November 2026' : 'Pending review'],
    ]),
    L.h1('How to read this guide'),
    L.bullet('“The manual requires” is taken from the manual. Nothing here adds a rule.'),
    L.bullet('“Set up in Planday” says what the setting must achieve. It does not give menu paths, because they depend on the Creamy account and Planday’s current screens.'),
    L.bullet('Settings that Head Office controls read “' + HO + '”. Units do not change them.'),
        L.gap(80),
    L.callout('THE NON-NEGOTIABLE', 'Everyone working is logged in in Planday and has a signed contract. No contract, no work. No working off-system (Chapter 1.4 (i)). Every setting below exists to make that true.', C.SOFT),

    L.h1('Part 1  What to set up', true),
    ...sec('1. Account and roles', 'Head Office owns the account. Units get access to their own unit only.', [
      ['Head Office names a data owner for Planday and records who has administrator access', 'One account for the Creamy brand. Administrator access held by named Head Office people only. List kept in the systems register.', '5.4'],
      ['Planday holds staff personal data, so access is controlled', 'Each person sees only what their role needs. Operations Manager and Shift Leader see their unit’s rota and hours. Team Members see their own shifts and details.', '5.4'],
      ['Roles match the manual', 'Role names as in Chapter 3.2: Franchise Owner / Operator, Operations Manager, Shift Leader, Team Member. Access matrix per role: ' + HO + '.', '3.2, 5.4'],
      ['A unit can see its own data only', 'One department or location per unit, so one unit never sees another’s staff or hours.', '5.4, 6.7'],
    ]),
    ...sec('2. Staff profile and clock-in', 'A person cannot be rostered or clock in until their profile is complete.', [
      ['Every person working is logged in and has a written contract', 'Each starter gets a profile before their first shift. The signed contract is recorded against it (the contract itself stays in the personnel file).', '1.4 (i), 3.1, 3.5'],
      ['Clock in and out for every shift, with breaks', 'Clocking switched on for every location. Break start and end recorded. Mobile or tablet clocking: ' + HO + '.', '5.1, 5.8'],
      ['Planday is the working-time record', 'Hours worked come from clock-in data. Corrections are made by the Operations Manager and kept in the history.', '5.8'],
      ['Day 1 onboarding includes the Planday log-in', 'Profile created and log-in tested before Day 1. Covered by the Day 1 and Week 1 Onboarding Checklist.', '3.1'],
    ]),
    ...sec('3. Shift templates and rota', 'Templates are set once by Head Office. Units build rotas from them.', [
      ['Rotas published at least 14 days ahead', 'Rota period and a publish reminder set so the Operations Manager publishes by the deadline. Staff are notified on publish.', '5.4, 3.4'],
      ['Minimum staffing floors per branch', 'Minimum headcount per daypart set per unit. Alert when a published rota falls below the floor. Floors come from the Minimum staffing table (3.4).', '3.4'],
      ['Shift types for trading and prep', 'Shift templates and roles per unit: ' + HO + '.', '2.3, 5.4'],
      ['Rota built from the labour-to-sales model', 'Weekly forecast shown beside the rota if the account supports it. Otherwise the forecast is kept on the weekly report.', '3.4'],
    ]),
    ...sec('4. Availability, swaps and leave', '', [
      ['Team Members enter availability by the deadline the Operations Manager sets (default 3 weeks before the rota period)', 'Availability enabled for staff to enter themselves. The deadline reminder is set to the default.', '3.4'],
      ['Operational need comes first', 'Availability is a request. The Operations Manager can still rota outside it, with notice.', '3.4'],
      ['Shift swaps', 'Swap rules and who approves: ' + HO + '. A swap never lets someone breach rest or overtime limits.', '3.4'],
      ['Leave requests through Planday: 4 weeks ahead for a week or more, 2 weeks for single days. Answer within 5 working days', 'Leave module on. Leave types, entitlement and holiday year: ' + HO + '.', '3.5'],
    ]),
    ...sec('5. Overtime, breaks and rest periods', 'Alerts exist so a breach is seen before it happens, not after.', [
      ['Overtime must be authorised', 'Overtime shown on the rota and alerted to the Operations Manager. Authorised overtime goes on the Overtime authorisation log (3.4).', '3.4'],
      ['Break and overtime rules follow arbeidsmiljøloven and any collective agreement', 'Overtime thresholds, break deductions and rest-period limits: ' + HO + ', in line with arbeidsmiljøloven and any collective agreement. Units do not change them.', '5.4'],
      ['Rest-period alerts', 'Alert when a rota would give less than the minimum rest between shifts. Limit: ' + HO + '.', '3.4'],
    ]),
    ...sec('6. Cleaning task checklists', '', [
      ['Cleaning is signed off', 'Task or checklist feature used for the cleaning schedule, with a named person signing each task. Used only if the account includes it. Otherwise the cleaning sheets in Chapter 5.6 stay on paper.', '5.6'],
    ]),
    ...sec('7. Messaging and closures', '', [
      ['Staff are told of a closure through Planday', 'Use the Planday staff message template for closures (Chapter 5.8).', '5.8'],
    ]),
    ...sec('8. Reports and labour cost', '', [
      ['Labour cost % of revenue reported weekly. Target 26%. Above 28% in any week, or above 26% for 3 weeks running, review staffing', 'Labour cost report by unit, by week. Labour cost is counted as defined in Chapter 6.1.', '3.4, 6.1'],
      ['Head Office sees labour by unit', 'Reports across all units for Head Office. Pay rates stay hidden from unit staff.', '6.1, 6.7'],
      ['Early-warning dashboard uses Planday data', 'Hours and labour % exported to the dashboard (separate resource).', '6.7'],
    ]),

    L.h1('Part 2  When Planday is not available'),
    L.note('From Chapter 5.8.'),
    L.numbered('n1', 'The Shift Leader records every clock-in and clock-out on the paper sign-in sheet: name, date, time in, time out, breaks.'),
    L.numbered('n1', 'The Operations Manager enters the hours in Planday within 24 hours of the system returning.'),
    L.numbered('n1', 'Any difference is resolved before payroll is run.'),
    L.numbered('n1', 'The paper sheet is kept as the working-time record for the outage.'),

    L.h1('Manual resources this guide covers', true),
    L.note('These Planday rows in the manual all point to this guide. Resources that stay separate are listed last.'),
    L.dataTable(['Resource row', 'Where in this guide'], [W - 2600, 2600], [
      ['Planday configuration (log-in, rota, contract link) (1.4)', 'Parts 1.2, 1.3'],
      ['Planday configuration (account, roles, shift templates), (shift templates, roles) (2.3)', 'Parts 1.1, 1.3'],
      ['Planday configuration (staff profile, clock-in); clock-in configuration (3.1, 5.1)', 'Part 1.2'],
      ['Planday roster view (3.2)', 'Part 1.3'],
      ['Planday configuration (rota, availability, swaps, overtime and rest-period alerts); rota and minimum-staffing alerts (3.4)', 'Parts 1.3 to 1.5'],
      ['Planday labour cost report; labour reports; labour reports by unit (3.4, 6.1, 6.7)', 'Part 1.8'],
      ['Planday leave and absence module (3.5)', 'Part 1.4'],
      ['Planday account and configuration; role and access matrix (5.4)', 'Part 1.1'],
      ['Planday task/checklist configuration for cleaning sign-off (5.6)', 'Part 1.6'],
      ['Planday configuration (clocking, rota, messaging) (5.8)', 'Parts 1.2, 1.7, 2'],
      ['Availability form (inside Planday) (3.4)', 'Part 1.4'],
      ['Separate: Planday staff message template for closures (5.8)', 'Not in this guide'],
    ], 100),
  ];
});
