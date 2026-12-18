/* PICU Companion — drug dataset.
 *
 * Written for this app from standard paediatric references. It is NOT copied from any
 * published handbook. Every line is UNVERIFIED until a PICU consultant signs it off in
 * Review mode; `rev` on a drug records that sign-off (empty = not yet reviewed).
 *
 * Child doses (> 1 month) unless the line says otherwise. Neonatal doses differ: use a
 * neonatal formulary.
 *
 * Dose line fields
 *   i   indication            r   route             f   interval / timing
 *   d   dose: number or [lo, hi]
 *   u   unit: 'mg/kg', 'mcg/kg', 'g/kg', 'mL/kg', 'units/kg', 'mmol/kg', 'mg PE/kg',
 *       'mg/m2' (uses BSA), or a fixed unit ('mg', 'mcg', ...) for doses not per kg
 *   mx  maximum single dose, in the base unit (u without /kg)
 *   c   concentration in base unit per mL, used to show the volume; cl labels it
 *   by + rows   age- ('age', years) or weight- ('wt', kg) banded doses: [lo, hi, text, label?],
 *               lo inclusive, hi exclusive
 *   t   free-text dose (not calculated)
 *   n   note
 * Infusion fields
 *   d [lo, hi], u e.g. 'mcg/kg/min' | 'mg/kg/h' | 'units/kg/h' | 'ng/kg/min' | 'milliunits/kg/min'
 *   s   rate-table steps
 *   prep {kg: amount per kg, u, vol}  ("rule of" dilution)  or  {conc: per mL, u, vol} (fixed);
 *        optional cmax = highest concentration (prep unit/mL) that can be made up
 *   dil diluent
 */
window.CATS = {
  resus: 'Resuscitation',
  vaso:  'Vasoactive',
  card:  'Cardiac & BP',
  sed:   'Sedation & analgesia',
  nmb:   'Neuromuscular',
  neuro: 'Anticonvulsant & ICP',
  resp:  'Respiratory',
  fluid: 'Fluids & electrolytes',
  abx:   'Anti-infective',
  haem:  'Blood & anticoagulation',
  gi:    'Gastrointestinal',
  endo:  'Endocrine & steroids',
  tox:   'Antidotes & toxicology'
};

window.DRUGS = [

/* ───────── Resuscitation ───────── */
{ id:'adrenaline', n:'Adrenaline', aka:'epinephrine', cat:['resus','vaso','resp'],
  form:'1 mg/mL (1:1000) ampoule; 0.1 mg/mL (1:10 000) prefilled syringe',
  doses:[
    {i:'Cardiac arrest', r:'IV / IO', d:0.01, u:'mg/kg', mx:1, f:'every 3–5 min (alternate cycles)', c:0.1, cl:'0.1 mg/mL (1:10 000)', n:'0.1 mL/kg of 1:10 000. Flush with 0.9% saline.'},
    {i:'Cardiac arrest, no IV/IO access', r:'ETT', d:0.1, u:'mg/kg', mx:2.5, f:'every 3–5 min', c:1, cl:'1 mg/mL (1:1000)', n:'Absorption unreliable: get IV/IO access. Follow with 5 mL saline flush.'},
    {i:'Anaphylaxis', r:'IM (anterolateral thigh)', d:0.01, u:'mg/kg', mx:0.5, f:'repeat after 5 min if no improvement', c:1, cl:'1 mg/mL (1:1000)', n:'After 2 IM doses with ongoing shock, start an infusion.'},
    {i:'Croup / upper-airway obstruction', r:'Nebulised', d:0.5, u:'mL/kg', mx:5, f:'may repeat after 30 min', cl:'1 mg/mL (1:1000), undiluted', n:'Effect lasts about 2 h: observe for rebound.'}
  ],
  inf:[
    {i:'Shock / inotrope / refractory anaphylaxis', d:[0.05,1], u:'mcg/kg/min', s:[0.05,0.1,0.2,0.3,0.5,1], prep:{kg:0.3,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'Central line preferred; a dilute solution may run peripherally short term while access is obtained.'}
  ]},

{ id:'amiodarone', n:'Amiodarone', cat:['resus','card'],
  form:'50 mg/mL ampoule',
  doses:[
    {i:'VF / pulseless VT (after 3rd and 5th shock)', r:'IV / IO bolus', d:5, u:'mg/kg', mx:300, f:'repeat once after 5th shock', c:50, cl:'50 mg/mL', n:'Flush line with glucose 5% if possible; incompatible with saline in some lines.'},
    {i:'SVT / VT with a pulse', r:'IV over 20–60 min', d:5, u:'mg/kg', mx:300, f:'loading dose', n:'Dilute in glucose 5%. Hypotension and bradycardia: monitor ECG and BP.'}
  ],
  inf:[
    {i:'Maintenance after loading', d:[5,15], u:'mcg/kg/min', s:[5,10,15], prep:{kg:15,u:'mg',vol:50}, dil:'glucose 5%', n:'Max 1.2 g per 24 h. Central line preferred (phlebitis).'}
  ]},

{ id:'adenosine', n:'Adenosine', cat:['resus','card'],
  form:'3 mg/mL vial',
  doses:[
    {i:'SVT, 1st dose', r:'Rapid IV push + flush', d:0.1, u:'mg/kg', mx:6, f:'stat', c:3, cl:'3 mg/mL', n:'Two-syringe technique (three-way tap), give into a large proximal vein, record ECG.'},
    {i:'SVT, 2nd dose', r:'Rapid IV push + flush', d:0.2, u:'mg/kg', mx:12, f:'after 2 min if no conversion', c:3, cl:'3 mg/mL'},
    {i:'SVT, 3rd dose', r:'Rapid IV push + flush', d:0.3, u:'mg/kg', mx:12, f:'after 2 min if no conversion', c:3, cl:'3 mg/mL', n:'Lower doses if given via central line or on carbamazepine/dipyridamole; higher dose may be needed with theophylline.'}
  ]},

{ id:'atropine', n:'Atropine', cat:['resus','card','tox'],
  form:'0.6 mg/mL and 1 mg/mL ampoules (check strength)',
  doses:[
    {i:'Bradycardia (vagal) / pre-intubation', r:'IV / IO', d:0.02, u:'mg/kg', mx:0.5, f:'may repeat once after 5 min', n:'Treat hypoxia first. ETT: 0.04–0.06 mg/kg.'},
    {i:'Organophosphate / carbamate poisoning', r:'IV', d:[0.02,0.05], u:'mg/kg', f:'double the dose every 5 min until atropinised', n:'No maximum. Target: clear chest, HR > 80 (age-appropriate), SBP adequate, dry axillae, no miosis. Then infusion of 10–20% of the total loading dose per hour.'}
  ]},

{ id:'calcium-gluconate', n:'Calcium gluconate 10%', cat:['resus','fluid'],
  form:'10% = 100 mg/mL (0.22 mmol Ca²⁺/mL)',
  doses:[
    {i:'Hypocalcaemia, hyperkalaemia, Ca-channel-blocker toxicity', r:'Slow IV over 5–10 min', d:50, u:'mg/kg', mx:2000, f:'repeat if needed', c:100, cl:'100 mg/mL (10%)', n:'= 0.5 mL/kg of 10%. In arrest give over 1–2 min. ECG monitoring. Do not mix with bicarbonate. Extravasation causes necrosis.'}
  ]},

{ id:'calcium-chloride', n:'Calcium chloride 10%', cat:['resus','fluid'],
  form:'10% = 100 mg/mL (0.68 mmol Ca²⁺/mL)',
  doses:[
    {i:'Hypocalcaemia, hyperkalaemia, arrest with these', r:'Slow IV (central preferred)', d:20, u:'mg/kg', mx:1000, f:'repeat if needed', c:100, cl:'100 mg/mL (10%)', n:'= 0.2 mL/kg of 10%. About 3× the calcium of gluconate per mL. Highly irritant to veins.'}
  ]},

{ id:'bicarbonate', n:'Sodium bicarbonate 8.4%', cat:['resus','fluid'],
  form:'8.4% = 1 mmol/mL',
  doses:[
    {i:'Prolonged arrest with severe acidosis, hyperkalaemia, TCA toxicity', r:'Slow IV / IO', d:1, u:'mmol/kg', mx:50, f:'repeat per blood gas', c:1, cl:'1 mmol/mL (8.4%)', n:'Not routine in arrest. Use 4.2% (dilute 1:1) in infants. Flush before/after calcium or adrenaline. TCA: target pH 7.45–7.55.'}
  ]},

{ id:'glucose', n:'Glucose (dextrose) 10%', aka:'dextrose', cat:['resus','fluid','endo'],
  form:'10% = 0.1 g/mL',
  doses:[
    {i:'Hypoglycaemia', r:'IV / IO bolus', d:0.2, u:'g/kg', mx:25, f:'then infusion; recheck in 10–15 min', c:0.1, cl:'0.1 g/mL (10%)', n:'= 2 mL/kg of 10%. Avoid 25–50% in children (vein injury, rebound).'},
    {i:'Hyperkalaemia (with insulin)', r:'IV over 15–30 min', d:0.5, u:'g/kg', mx:25, f:'with insulin 0.1 units/kg', c:0.1, cl:'0.1 g/mL (10%)', n:'= 5 mL/kg of 10%. Monitor glucose hourly.'}
  ]},

{ id:'lidocaine', n:'Lidocaine', aka:'lignocaine', cat:['resus','card','sed'],
  form:'1% = 10 mg/mL; 2% = 20 mg/mL',
  doses:[
    {i:'VF / pulseless VT (alternative to amiodarone)', r:'IV / IO', d:1, u:'mg/kg', mx:100, f:'stat', c:10, cl:'10 mg/mL (1%)'},
    {i:'Local anaesthetic, plain (maximum)', r:'Infiltration', d:3, u:'mg/kg', mx:200, f:'max total dose', c:10, cl:'10 mg/mL (1%)'},
    {i:'Local anaesthetic, with adrenaline (maximum)', r:'Infiltration', d:7, u:'mg/kg', mx:500, f:'max total dose', c:10, cl:'10 mg/mL (1%)'}
  ],
  inf:[
    {i:'Ventricular arrhythmia', d:[20,50], u:'mcg/kg/min', s:[20,30,40,50], prep:{kg:30,u:'mg',vol:50,cmax:20}, dil:'glucose 5% or sodium chloride 0.9%', n:'Watch for seizures and myocardial depression (toxicity).'}
  ]},

{ id:'magnesium', n:'Magnesium sulfate', cat:['resus','resp','fluid','card'],
  form:'50% = 500 mg/mL (2 mmol Mg²⁺/mL); dilute to ≤ 20% (200 mg/mL) for IV',
  doses:[
    {i:'Acute severe asthma', r:'IV over 20 min', d:40, u:'mg/kg', mx:2000, f:'once', c:200, cl:'200 mg/mL (diluted to 20%)', n:'Monitor BP and reflexes.'},
    {i:'Torsades de pointes / hypomagnesaemic arrhythmia', r:'IV over 2–5 min (bolus in arrest)', d:[25,50], u:'mg/kg', mx:2000, f:'may repeat', c:200, cl:'200 mg/mL (diluted to 20%)'},
    {i:'Hypomagnesaemia', r:'IV over 30–60 min', d:[25,50], u:'mg/kg', mx:2000, f:'12-hourly, per level', c:200, cl:'200 mg/mL (diluted to 20%)', n:'50 mg/kg ≈ 0.2 mmol/kg.'}
  ]},

/* ───────── Vasoactive ───────── */
{ id:'noradrenaline', n:'Noradrenaline', aka:'norepinephrine', cat:['vaso'],
  form:'1 mg/mL ampoule (as base)',
  doses:[],
  inf:[
    {i:'Vasopressor (warm shock)', d:[0.05,1], u:'mcg/kg/min', s:[0.05,0.1,0.2,0.3,0.5,1], prep:{kg:0.3,u:'mg',vol:50}, dil:'glucose 5% (or sodium chloride 0.9%)', n:'Central line preferred. Doses up to 2 mcg/kg/min reported.'}
  ]},

{ id:'dopamine', n:'Dopamine', cat:['vaso'],
  form:'40 mg/mL ampoule',
  doses:[],
  inf:[
    {i:'Inotrope / vasopressor', d:[5,20], u:'mcg/kg/min', s:[5,10,15,20], prep:{kg:15,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'Adrenaline or noradrenaline usually preferred in septic shock. Extravasation: tissue necrosis.'}
  ]},

{ id:'dobutamine', n:'Dobutamine', cat:['vaso'],
  form:'12.5 mg/mL ampoule',
  doses:[],
  inf:[
    {i:'Inotrope (low output, normal BP)', d:[5,20], u:'mcg/kg/min', s:[5,10,15,20], prep:{kg:15,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'May cause hypotension (vasodilation) and tachycardia. Can run peripherally.'}
  ]},

{ id:'milrinone', n:'Milrinone', cat:['vaso','card'],
  form:'1 mg/mL ampoule',
  doses:[
    {i:'Loading (often omitted: hypotension)', r:'IV over 30–60 min', d:50, u:'mcg/kg', f:'once', c:1000, cl:'1 mg/mL'}
  ],
  inf:[
    {i:'Inodilator (low output, high SVR)', d:[0.25,0.75], u:'mcg/kg/min', s:[0.25,0.5,0.75], prep:{kg:0.75,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'Reduce dose in renal impairment (renally cleared, long half-life). Give volume before starting.'}
  ]},

{ id:'vasopressin', n:'Vasopressin', aka:'argipressin', cat:['vaso','endo'],
  form:'20 units/mL ampoule',
  doses:[],
  inf:[
    {i:'Catecholamine-refractory vasodilatory shock', d:[0.3,2], u:'milliunits/kg/min', s:[0.3,0.5,1,2], prep:{kg:1,u:'units',vol:50}, dil:'sodium chloride 0.9% or glucose 5%', n:'Central line. For diabetes insipidus much lower doses are used (about 0.5–10 milliunits/kg/h): titrate to urine output and sodium.'}
  ]},

{ id:'isoprenaline', n:'Isoprenaline', aka:'isoproterenol', cat:['vaso','card'],
  form:'1 mg/mL or 0.2 mg/mL ampoule (check strength)',
  doses:[],
  inf:[
    {i:'Bradycardia / heart block (bridge to pacing)', d:[0.02,0.5], u:'mcg/kg/min', s:[0.02,0.05,0.1,0.2,0.5], prep:{kg:0.3,u:'mg',vol:50}, dil:'glucose 5%', n:'Tachyarrhythmia and hypotension; increases myocardial O₂ demand.'}
  ]},

/* ───────── Cardiac & BP ───────── */
{ id:'gtn', n:'Glyceryl trinitrate', aka:'GTN, nitroglycerin', cat:['card'],
  form:'1 mg/mL or 5 mg/mL ampoule',
  doses:[],
  inf:[
    {i:'Hypertension / afterload reduction', d:[0.5,5], u:'mcg/kg/min', s:[0.5,1,2,3,5], prep:{kg:3,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'Use non-PVC (polyethylene) giving sets. Up to 10 mcg/kg/min reported. Tolerance develops.'}
  ]},

{ id:'nitroprusside', n:'Sodium nitroprusside', cat:['card'],
  form:'50 mg vial (powder)',
  doses:[],
  inf:[
    {i:'Hypertensive emergency', d:[0.3,8], u:'mcg/kg/min', s:[0.3,0.5,1,2,4,8], prep:{kg:3,u:'mg',vol:50}, dil:'glucose 5%', n:'Protect from light. Cyanide/thiocyanate toxicity with prolonged use or > 2 mcg/kg/min: monitor lactate and acid–base. Arterial line. Lower BP gradually (no more than 25% in first 8 h).'}
  ]},

{ id:'labetalol', n:'Labetalol', cat:['card'],
  form:'5 mg/mL ampoule',
  doses:[
    {i:'Hypertensive emergency', r:'IV over 2 min', d:[0.25,0.5], u:'mg/kg', mx:20, f:'repeat after 15 min if needed', c:5, cl:'5 mg/mL'}
  ],
  inf:[
    {i:'Hypertensive emergency', d:[0.25,3], u:'mg/kg/h', s:[0.25,0.5,1,2,3], prep:{conc:5,u:'mg',vol:50}, dil:'undiluted (5 mg/mL) or diluted in glucose 5%', n:'Avoid in asthma, heart failure, heart block.'}
  ]},

{ id:'hydralazine', n:'Hydralazine', cat:['card'],
  form:'20 mg vial (powder)',
  doses:[
    {i:'Hypertension', r:'Slow IV', d:[0.1,0.5], u:'mg/kg', mx:20, f:'4–6-hourly as needed', n:'Reflex tachycardia, fluid retention.'}
  ]},

{ id:'esmolol', n:'Esmolol', cat:['card'],
  form:'10 mg/mL vial',
  doses:[
    {i:'SVT rate control / hypertension, loading', r:'IV over 1 min', d:0.5, u:'mg/kg', mx:40, f:'may repeat', c:10, cl:'10 mg/mL'}
  ],
  inf:[
    {i:'Rate control / hypertension', d:[50,300], u:'mcg/kg/min', s:[50,100,150,200,300], prep:{conc:10,u:'mg',vol:50}, dil:'undiluted 10 mg/mL', n:'Short half-life (about 9 min). Hypotension, bradycardia.'}
  ]},

{ id:'amlodipine', n:'Amlodipine', cat:['card'],
  form:'5 mg, 10 mg tablet; oral liquid (pharmacy)',
  doses:[
    {i:'Hypertension', r:'Oral', d:[0.05,0.1], u:'mg/kg', mx:5, f:'once daily, increase to max 0.3 mg/kg/day (max 10 mg/day)'}
  ]},

{ id:'alprostadil', n:'Alprostadil', aka:'prostaglandin E1, PGE1', cat:['card'],
  form:'500 mcg/mL ampoule',
  doses:[],
  inf:[
    {i:'Duct-dependent congenital heart disease', d:[5,100], u:'ng/kg/min', s:[5,10,20,50,100], prep:{kg:15,u:'mcg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'Start 5–10 ng/kg/min if duct open; 50–100 ng/kg/min if closed/closing, then reduce. Apnoea (be ready to ventilate), fever, hypotension.'}
  ]},

{ id:'sildenafil', n:'Sildenafil', cat:['card','resp'],
  form:'20 mg tablet; 10 mg/mL oral suspension; 0.8 mg/mL injection',
  doses:[
    {i:'Pulmonary hypertension (≥ 1 y)', r:'Oral', by:'wt', rows:[[0,20,'10 mg 8-hourly'],[20,999,'20 mg 8-hourly']], f:'8-hourly'},
    {i:'Pulmonary hypertension, infant', r:'Oral', d:[0.5,1], u:'mg/kg', f:'6–8-hourly', n:'Watch systemic hypotension, especially with other vasodilators.'}
  ]},

/* ───────── Sedation & analgesia ───────── */
{ id:'morphine', n:'Morphine', cat:['sed'],
  form:'10 mg/mL ampoule; oral solution 1 mg/mL and 10 mg/5 mL',
  doses:[
    {i:'Acute pain', r:'IV / SC', d:[0.05,0.1], u:'mg/kg', mx:10, f:'2–4-hourly as needed', n:'Titrate in small increments. Neonates: lower doses, ventilated or monitored.'},
    {i:'Pain', r:'Oral', d:[0.2,0.4], u:'mg/kg', mx:20, f:'4-hourly as needed'}
  ],
  inf:[
    {i:'Analgesia / sedation', d:[10,40], u:'mcg/kg/h', s:[10,20,30,40], prep:{kg:1,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'Ventilated patients may need up to 60 mcg/kg/h. Neonates 5–20 mcg/kg/h. Wean slowly after > 5 days (withdrawal).'}
  ]},

{ id:'fentanyl', n:'Fentanyl', cat:['sed'],
  form:'50 mcg/mL ampoule',
  doses:[
    {i:'Analgesia / intubation', r:'Slow IV', d:[1,2], u:'mcg/kg', mx:100, f:'repeat as needed', c:50, cl:'50 mcg/mL', n:'Rapid large boluses can cause chest-wall rigidity. For intubation 1–3 mcg/kg.'},
    {i:'Acute pain (atomiser)', r:'Intranasal', d:1.5, u:'mcg/kg', mx:100, f:'may repeat once after 10 min', c:50, cl:'50 mcg/mL undiluted', n:'Split between nostrils; max 1 mL per nostril.'}
  ],
  inf:[
    {i:'Analgesia / sedation (ventilated)', d:[1,4], u:'mcg/kg/h', s:[1,2,3,4], prep:{kg:50,u:'mcg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'Higher rates (up to 10 mcg/kg/h) in tolerant patients. Tolerance and withdrawal are common.'}
  ]},

{ id:'ketamine', n:'Ketamine', cat:['sed'],
  form:'10 mg/mL and 50 mg/mL vials (check strength)',
  doses:[
    {i:'Induction of anaesthesia / RSI', r:'IV', d:[1,2], u:'mg/kg', f:'stat', n:'Preserves BP and airway reflexes. Reduce dose in shock (0.5–1 mg/kg).'},
    {i:'Procedural sedation', r:'IV', d:[1,1.5], u:'mg/kg', f:'then 0.5 mg/kg as needed'},
    {i:'Procedural sedation', r:'IM', d:[4,5], u:'mg/kg', f:'stat'},
    {i:'Analgesia (sub-dissociative)', r:'IV', d:[0.1,0.3], u:'mg/kg', f:'as needed'}
  ],
  inf:[
    {i:'Sedation / analgesia / bronchospasm', d:[0.5,2], u:'mg/kg/h', s:[0.5,1,1.5,2], prep:{kg:50,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'Analgesic infusions use 0.05–0.2 mg/kg/h. Emergence phenomena, hypersalivation.'}
  ]},

{ id:'midazolam', n:'Midazolam', cat:['sed','neuro'],
  form:'1 mg/mL and 5 mg/mL ampoules (check strength); buccal 5 mg/mL',
  doses:[
    {i:'Seizure (no IV access)', r:'Buccal', d:0.3, u:'mg/kg', mx:10, f:'once; may repeat once after 10 min', c:5, cl:'5 mg/mL', n:'Count pre-hospital benzodiazepines: max 2 doses in total before 2nd-line drug.'},
    {i:'Seizure (no IV access)', r:'Intranasal / IM', d:0.2, u:'mg/kg', mx:10, f:'once', c:5, cl:'5 mg/mL'},
    {i:'Seizure', r:'IV / IO', d:0.15, u:'mg/kg', mx:10, f:'once; may repeat once', c:1, cl:'1 mg/mL'},
    {i:'Sedation / intubation', r:'IV', d:[0.05,0.2], u:'mg/kg', mx:5, f:'titrate', c:1, cl:'1 mg/mL', n:'Hypotension in shock.'}
  ],
  inf:[
    {i:'Sedation (ventilated)', d:[1,4], u:'mcg/kg/min', s:[1,2,3,4], prep:{kg:3,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'= 0.06–0.24 mg/kg/h. Accumulates in renal/hepatic failure; delirium and withdrawal.'},
    {i:'Refractory status epilepticus', d:[1,24], u:'mcg/kg/min', s:[1,2,4,8,12,18,24], prep:{kg:3,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'After a bolus of 0.15–0.2 mg/kg. Titrate to seizure control/EEG per local protocol; ventilated, with BP support.'}
  ]},

{ id:'propofol', n:'Propofol', cat:['sed'],
  form:'1% = 10 mg/mL emulsion; 2% = 20 mg/mL',
  doses:[
    {i:'Induction of anaesthesia', r:'IV', d:[2.5,3.5], u:'mg/kg', f:'titrate', c:10, cl:'10 mg/mL (1%)', n:'Hypotension, apnoea. Lower dose in shock.'},
    {i:'Procedural sedation', r:'IV', d:[0.5,1], u:'mg/kg', f:'then 0.5 mg/kg as needed', c:10, cl:'10 mg/mL (1%)'}
  ],
  inf:[
    {i:'Short-term sedation', d:[1,4], u:'mg/kg/h', s:[1,2,3,4], prep:{conc:10,u:'mg',vol:50}, dil:'undiluted 1%', n:'Propofol infusion syndrome: avoid > 4 mg/kg/h or > 48 h in children. Monitor lactate, CK, triglycerides.'}
  ]},

{ id:'dexmedetomidine', n:'Dexmedetomidine', cat:['sed'],
  form:'100 mcg/mL vial (dilute)',
  doses:[
    {i:'Loading (often omitted)', r:'IV over 10 min', d:[0.5,1], u:'mcg/kg', f:'once', n:'Bradycardia and hypotension, or transient hypertension with fast loading.'}
  ],
  inf:[
    {i:'Sedation', d:[0.2,1.4], u:'mcg/kg/h', s:[0.2,0.4,0.7,1,1.4], prep:{kg:10,u:'mcg',vol:50}, dil:'sodium chloride 0.9%', n:'Bradycardia, hypotension. Withdrawal after prolonged use.'}
  ]},

{ id:'clonidine', n:'Clonidine', cat:['sed'],
  form:'150 mcg/mL ampoule; 25 mcg, 100 mcg tablets',
  doses:[
    {i:'Sedation / opioid withdrawal', r:'Oral', d:[1,5], u:'mcg/kg', mx:150, f:'6–8-hourly', n:'Wean slowly: rebound hypertension.'}
  ],
  inf:[
    {i:'Sedation', d:[0.5,2], u:'mcg/kg/h', s:[0.5,1,1.5,2], prep:{kg:25,u:'mcg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'Bradycardia, hypotension.'}
  ]},

{ id:'paracetamol', n:'Paracetamol', aka:'acetaminophen', cat:['sed'],
  form:'IV 10 mg/mL; oral suspension 120 mg/5 mL, 250 mg/5 mL; tablets',
  doses:[
    {i:'Pain / fever', r:'Oral', d:15, u:'mg/kg', mx:1000, f:'4–6-hourly; max 4 doses/24 h', n:'Max 60 mg/kg/day (75 mg/kg/day for ≤ 48 h in some guidelines), not more than 4 g/day.'},
    {i:'Pain / fever, > 10 kg', r:'IV over 15 min', d:15, u:'mg/kg', mx:1000, f:'6-hourly', c:10, cl:'10 mg/mL', n:'Max 60 mg/kg/day, not more than 4 g/day.'},
    {i:'Pain / fever, ≤ 10 kg (term infant)', r:'IV over 15 min', d:10, u:'mg/kg', f:'6-hourly', c:10, cl:'10 mg/mL', n:'Max 30 mg/kg/day. Prescribe in mg AND mL: tenfold errors have occurred.'}
  ]},

{ id:'ibuprofen', n:'Ibuprofen', cat:['sed'],
  form:'Oral suspension 100 mg/5 mL; tablets',
  doses:[
    {i:'Pain / fever (> 3 months, > 5 kg)', r:'Oral', d:[5,10], u:'mg/kg', mx:400, f:'6–8-hourly', n:'Max 30 mg/kg/day (max 1.2 g/day OTC). Avoid in AKI, dehydration, bleeding, varicella.'}
  ]},

{ id:'ketorolac', n:'Ketorolac', cat:['sed'],
  form:'30 mg/mL ampoule',
  doses:[
    {i:'Moderate–severe pain (> 6 months)', r:'IV / IM', d:0.5, u:'mg/kg', mx:15, f:'6–8-hourly, max 48–72 h', n:'Avoid in renal impairment, bleeding risk, hypovolaemia.'}
  ]},

{ id:'thiopental', n:'Thiopental', aka:'thiopentone', cat:['sed','neuro'],
  form:'500 mg vial; reconstitute to 25 mg/mL',
  doses:[
    {i:'Induction / refractory seizures / ICP crisis', r:'IV', d:[2,5], u:'mg/kg', f:'stat', c:25, cl:'25 mg/mL', n:'Marked hypotension. Highly alkaline: extravasation and intra-arterial injection cause necrosis.'}
  ],
  inf:[
    {i:'Refractory status epilepticus / raised ICP', d:[1,5], u:'mg/kg/h', s:[1,2,3,4,5], prep:{conc:25,u:'mg',vol:50}, dil:'undiluted 25 mg/mL', n:'EEG burst suppression. Accumulates; prolonged recovery. Needs inotropes often.'}
  ]},

{ id:'etomidate', n:'Etomidate', cat:['sed'],
  form:'2 mg/mL ampoule',
  doses:[
    {i:'Induction (haemodynamic instability)', r:'IV', d:0.3, u:'mg/kg', mx:20, f:'stat', c:2, cl:'2 mg/mL', n:'Adrenal suppression: avoid in septic shock.'}
  ]},

{ id:'chloral', n:'Chloral hydrate', cat:['sed'],
  form:'Oral solution 100 mg/mL or 200 mg/5 mL (check)',
  doses:[
    {i:'Sedation', r:'Oral / rectal', d:[25,50], u:'mg/kg', mx:1000, f:'6–8-hourly', n:'For a procedure up to 75 mg/kg (max 1 g) once. Accumulates with repeated doses.'}
  ]},

/* ───────── Neuromuscular blockers & reversal ───────── */
{ id:'rocuronium', n:'Rocuronium', cat:['nmb'],
  form:'10 mg/mL vial',
  doses:[
    {i:'Rapid sequence intubation', r:'IV', d:1, u:'mg/kg', f:'stat', c:10, cl:'10 mg/mL', n:'0.6 mg/kg for non-RSI intubation. Duration about 30–60 min. Reversal: sugammadex.'},
    {i:'Maintenance', r:'IV', d:[0.1,0.2], u:'mg/kg', f:'as needed', c:10, cl:'10 mg/mL'}
  ],
  inf:[
    {i:'Continuous paralysis', d:[0.3,0.6], u:'mg/kg/h', s:[0.3,0.4,0.5,0.6], prep:{conc:10,u:'mg',vol:50}, dil:'undiluted 10 mg/mL', n:'Ensure adequate sedation. Use train-of-four monitoring.'}
  ]},

{ id:'vecuronium', n:'Vecuronium', cat:['nmb'],
  form:'10 mg vial (powder); reconstitute to 1 or 2 mg/mL',
  doses:[
    {i:'Intubation', r:'IV', d:0.1, u:'mg/kg', f:'stat', c:1, cl:'1 mg/mL'}
  ],
  inf:[
    {i:'Continuous paralysis', d:[1,2], u:'mcg/kg/min', s:[0.8,1,1.5,2], prep:{kg:3,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'Accumulates in hepatic/renal failure. Train-of-four monitoring.'}
  ]},

{ id:'atracurium', n:'Atracurium', cat:['nmb'],
  form:'10 mg/mL ampoule',
  doses:[
    {i:'Intubation', r:'IV', d:0.5, u:'mg/kg', f:'stat', c:10, cl:'10 mg/mL', n:'Histamine release. Hofmann elimination: useful in renal/hepatic failure.'}
  ],
  inf:[
    {i:'Continuous paralysis', d:[5,10], u:'mcg/kg/min', s:[5,7.5,10], prep:{kg:15,u:'mg',vol:50}, dil:'sodium chloride 0.9%', n:'= 0.3–0.6 mg/kg/h.'}
  ]},

{ id:'cisatracurium', n:'Cisatracurium', cat:['nmb'],
  form:'2 mg/mL ampoule',
  doses:[
    {i:'Intubation', r:'IV', d:0.15, u:'mg/kg', f:'stat', c:2, cl:'2 mg/mL'}
  ],
  inf:[
    {i:'Continuous paralysis', d:[1,4], u:'mcg/kg/min', s:[1,2,3,4], prep:{kg:6,u:'mg',vol:50}, dil:'sodium chloride 0.9% or glucose 5%', n:'Organ-independent elimination. Train-of-four monitoring.'}
  ]},

{ id:'suxamethonium', n:'Suxamethonium', aka:'succinylcholine', cat:['nmb'],
  form:'50 mg/mL ampoule (refrigerate)',
  doses:[
    {i:'Rapid sequence intubation, infant < 1 y', r:'IV', d:2, u:'mg/kg', f:'stat', c:50, cl:'50 mg/mL'},
    {i:'Rapid sequence intubation, ≥ 1 y', r:'IV', d:[1,1.5], u:'mg/kg', mx:150, f:'stat', c:50, cl:'50 mg/mL'},
    {i:'No IV access', r:'IM', d:4, u:'mg/kg', mx:150, f:'stat', c:50, cl:'50 mg/mL'}
  ],
  note:'Contraindicated: hyperkalaemia, burns/crush > 48 h, denervation, myopathies (e.g. Duchenne), malignant hyperthermia history. Bradycardia (consider atropine, especially repeat doses or infants).'},

{ id:'sugammadex', n:'Sugammadex', cat:['nmb'],
  form:'100 mg/mL vial',
  doses:[
    {i:'Reversal of rocuronium / vecuronium (routine, ≥ 2 twitches)', r:'IV', d:2, u:'mg/kg', f:'stat', c:100, cl:'100 mg/mL'},
    {i:'Reversal of deep block', r:'IV', d:4, u:'mg/kg', f:'stat', c:100, cl:'100 mg/mL'},
    {i:'Immediate reversal ("can\'t intubate") after rocuronium', r:'IV', d:16, u:'mg/kg', f:'stat', c:100, cl:'100 mg/mL'}
  ]},

{ id:'neostigmine', n:'Neostigmine + glycopyrronium', aka:'glycopyrrolate', cat:['nmb'],
  form:'Neostigmine 2.5 mg/mL; glycopyrronium 200 mcg/mL; combination ampoules exist',
  doses:[
    {i:'Reversal of non-depolarising block: neostigmine', r:'IV', d:50, u:'mcg/kg', mx:2500, f:'stat', n:'Give with glycopyrronium (or atropine) to prevent bradycardia.'},
    {i:'Reversal: glycopyrronium', r:'IV', d:10, u:'mcg/kg', mx:500, f:'with neostigmine'},
    {i:'Glycopyrronium for secretions / bradycardia', r:'IV / IM', d:[4,10], u:'mcg/kg', mx:200, f:'6–8-hourly as needed'}
  ]},

/* ───────── Anticonvulsant & ICP ───────── */
{ id:'lorazepam', n:'Lorazepam', cat:['neuro','sed'],
  form:'4 mg/mL ampoule (refrigerate)',
  doses:[
    {i:'Status epilepticus, 1st line', r:'IV / IO', d:0.1, u:'mg/kg', mx:4, f:'may repeat once after 5–10 min', n:'Respiratory depression: max 2 benzodiazepine doses in total.'}
  ]},

{ id:'diazepam', n:'Diazepam', cat:['neuro','sed'],
  form:'5 mg/mL ampoule (emulsion); rectal tubes 5 mg and 10 mg',
  doses:[
    {i:'Status epilepticus', r:'IV', d:[0.2,0.3], u:'mg/kg', mx:10, f:'may repeat once', c:5, cl:'5 mg/mL'},
    {i:'Status epilepticus (no IV access)', r:'Rectal', d:0.5, u:'mg/kg', mx:10, f:'once', n:'≥ 12 y: 10–20 mg. Midazolam buccal often preferred.'}
  ]},

{ id:'levetiracetam', n:'Levetiracetam', cat:['neuro'],
  form:'100 mg/mL concentrate (dilute); oral 100 mg/mL',
  doses:[
    {i:'Status epilepticus, 2nd line', r:'IV over 5–15 min', d:[40,60], u:'mg/kg', mx:3000, f:'once', c:100, cl:'100 mg/mL (dilute before use)', n:'Some protocols use 60 mg/kg (max 4.5 g). Few cardiovascular effects.'},
    {i:'Maintenance', r:'IV / oral', d:[10,30], u:'mg/kg', mx:1500, f:'12-hourly', n:'Reduce in renal impairment. Behavioural effects.'}
  ]},

{ id:'phenytoin', n:'Phenytoin', cat:['neuro','card'],
  form:'50 mg/mL ampoule',
  doses:[
    {i:'Status epilepticus, 2nd line (loading)', r:'IV over 20 min', d:20, u:'mg/kg', mx:2000, f:'once', c:50, cl:'50 mg/mL', n:'Max rate 1 mg/kg/min (max 50 mg/min). ECG and BP monitoring: bradycardia, arrhythmia, hypotension. Dilute in sodium chloride 0.9% only; in-line filter. Extravasation: purple glove syndrome.'},
    {i:'Maintenance', r:'IV / oral', d:[2.5,5], u:'mg/kg', mx:150, f:'12-hourly', n:'Non-linear kinetics: adjust by levels.'}
  ]},

{ id:'fosphenytoin', n:'Fosphenytoin', cat:['neuro'],
  form:'75 mg/mL = 50 mg phenytoin equivalent (PE)/mL',
  doses:[
    {i:'Status epilepticus, 2nd line (loading)', r:'IV', d:20, u:'mg PE/kg', mx:1500, f:'once', c:50, cl:'50 mg PE/mL', n:'Rate 2–3 mg PE/kg/min (max 150 mg PE/min). ALWAYS prescribe in mg PE: dosing errors are common.'}
  ]},

{ id:'phenobarbital', n:'Phenobarbital', aka:'phenobarbitone', cat:['neuro'],
  form:'200 mg/mL ampoule (dilute ≥ 1 in 10)',
  doses:[
    {i:'Status epilepticus (loading)', r:'IV over 20 min', d:20, u:'mg/kg', mx:1000, f:'once; further 10 mg/kg if needed', n:'Max rate 1 mg/kg/min. Respiratory depression and hypotension, especially after benzodiazepines.'},
    {i:'Maintenance', r:'IV / oral', d:[2.5,5], u:'mg/kg', mx:300, f:'once daily (or divided 12-hourly)'}
  ]},

{ id:'valproate', n:'Sodium valproate', cat:['neuro'],
  form:'400 mg vial; 100 mg/mL',
  doses:[
    {i:'Status epilepticus, 2nd line', r:'IV over 5–10 min', d:40, u:'mg/kg', mx:3000, f:'once', n:'Avoid in < 2 y, suspected metabolic or mitochondrial disease (e.g. POLG), liver disease, and in girls/women who could become pregnant unless no alternative. Check ammonia if drowsy.'}
  ]},

{ id:'pyridoxine', n:'Pyridoxine', aka:'vitamin B6', cat:['neuro','tox'],
  form:'50 mg/mL ampoule',
  doses:[
    {i:'Pyridoxine-dependent seizures (trial), infant', r:'IV', d:100, u:'mg', f:'once (with EEG, ready to ventilate)', n:'May cause apnoea.'},
    {i:'Isoniazid toxicity with seizures', r:'IV', d:70, u:'mg/kg', mx:5000, f:'once', n:'Or 1 g per g of isoniazid ingested.'}
  ]},

{ id:'saline3', n:'Sodium chloride 3%', aka:'hypertonic saline', cat:['neuro','fluid'],
  form:'3% = 0.51 mmol Na⁺/mL',
  doses:[
    {i:'Raised ICP / herniation', r:'IV over 10–20 min', d:[3,5], u:'mL/kg', mx:250, f:'repeat to target Na', n:'Keep serum Na ≤ 155–160 mmol/L and osmolality < 360 mOsm/kg.'},
    {i:'Symptomatic hyponatraemia (seizures, coma)', r:'IV over 10–15 min', d:2, u:'mL/kg', mx:100, f:'repeat up to 2× until symptoms resolve', n:'Raise Na by no more than 8–10 mmol/L in 24 h (osmotic demyelination).'}
  ],
  inf:[
    {i:'Raised ICP (maintenance)', d:[0.1,1], u:'mL/kg/h', s:[0.1,0.25,0.5,0.75,1], prep:{conc:1,u:'mL',vol:500}, dil:'undiluted 3%', n:'Titrate to serum sodium 2–4-hourly. Central line preferred.'}
  ]},

{ id:'mannitol', n:'Mannitol', cat:['neuro','fluid'],
  form:'20% = 0.2 g/mL (10% also available)',
  doses:[
    {i:'Raised ICP', r:'IV over 20–30 min', d:[0.25,1], u:'g/kg', f:'repeat 4–8-hourly as needed', c:0.2, cl:'0.2 g/mL (20%)', n:'= 1.25–5 mL/kg of 20%. Keep osmolality < 320 mOsm/kg; osmotic diuresis causes hypovolaemia. Warm crystals to dissolve; in-line filter.'}
  ]},

/* ───────── Respiratory ───────── */
{ id:'salbutamol', n:'Salbutamol', aka:'albuterol', cat:['resp','fluid'],
  form:'Nebules 2.5 mg, 5 mg; MDI 100 mcg/puff; IV 1 mg/mL',
  doses:[
    {i:'Acute asthma', r:'Nebulised (O₂-driven)', by:'age', rows:[[0,5,'2.5 mg'],[5,999,'5 mg']], f:'every 20 min, or continuous in severe asthma'},
    {i:'Acute asthma', r:'MDI + spacer', by:'age', rows:[[0,6,'6 puffs (100 mcg)'],[6,999,'12 puffs (100 mcg)']], f:'every 20 min for 1 h, then reassess', n:'Up to 10 puffs (< 6 y) / 20 puffs, 1 puff at a time.'},
    {i:'Severe asthma, IV bolus (> 2 y)', r:'IV over 5–10 min', d:15, u:'mcg/kg', mx:250, f:'once', n:'1 month–2 y: 5 mcg/kg.'},
    {i:'Hyperkalaemia', r:'Nebulised', by:'age', rows:[[0,5,'2.5 mg'],[5,999,'5 mg']], f:'repeat as needed', n:'Shifts K⁺ into cells within 30 min.'}
  ],
  inf:[
    {i:'Severe asthma', d:[1,5], u:'mcg/kg/min', s:[0.5,1,2,3,4,5], prep:{kg:3,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'Monitor K⁺, lactate, glucose, HR. Lactic acidosis at higher rates. Check local max concentration.'}
  ]},

{ id:'ipratropium', n:'Ipratropium bromide', cat:['resp'],
  form:'Nebules 250 mcg/mL (1 mL and 2 mL)',
  doses:[
    {i:'Acute severe asthma', r:'Nebulised', by:'age', rows:[[0,12,'250 mcg'],[12,999,'500 mcg']], f:'every 20 min for first hour, then 4–6-hourly'}
  ]},

{ id:'aminophylline', n:'Aminophylline', cat:['resp'],
  form:'25 mg/mL ampoule',
  doses:[
    {i:'Severe asthma (loading)', r:'IV over 20 min', d:5, u:'mg/kg', mx:500, f:'once', c:25, cl:'25 mg/mL', n:'Omit loading if already on theophylline.'}
  ],
  inf:[
    {i:'Severe asthma (maintenance)', d:[0.5,1], u:'mg/kg/h', s:[0.5,0.7,0.8,1], prep:{kg:25,u:'mg',vol:50}, dil:'glucose 5% or sodium chloride 0.9%', n:'1 month–12 y: 1 mg/kg/h; ≥ 12 y: 0.5–0.7 mg/kg/h. Target level 10–20 mg/L. Arrhythmia, seizures, vomiting.'}
  ]},

{ id:'budesonide', n:'Budesonide (nebulised)', cat:['resp'],
  form:'Nebules 0.5 mg/2 mL',
  doses:[
    {i:'Croup (alternative to oral dexamethasone)', r:'Nebulised', d:2, u:'mg', f:'once'}
  ]},

{ id:'nitric-oxide', n:'Nitric oxide (inhaled)', aka:'iNO', cat:['resp','card'],
  form:'Gas cylinder (ppm)',
  doses:[
    {i:'Pulmonary hypertension / hypoxic respiratory failure', r:'Inhaled via circuit', t:'5–20 ppm', f:'continuous', n:'Wean slowly (rebound PH). Monitor methaemoglobin and NO₂.'}
  ]},

/* ───────── Fluids & electrolytes ───────── */
{ id:'potassium-chloride', n:'Potassium chloride', cat:['fluid'],
  form:'Concentrated ampoules (e.g. 2 mmol/mL): ALWAYS dilute; premixed bags preferred',
  doses:[
    {i:'Hypokalaemia (IV correction)', r:'IV over 1–2 h', d:[0.2,0.5], u:'mmol/kg', mx:20, f:'recheck K⁺ after each dose', n:'Max rate 0.5 mmol/kg/h (max 20 mmol/h) with ECG monitoring via central line. Peripheral max 40 mmol/L.'},
    {i:'Maintenance', r:'IV in fluids / oral', t:'1–2 mmol/kg/day', f:'divided / continuous'}
  ]},

{ id:'phosphate', n:'Phosphate (potassium or sodium)', cat:['fluid'],
  form:'Several strengths: check mmol of PO₄ AND of K⁺/Na⁺ per mL',
  doses:[
    {i:'Hypophosphataemia', r:'IV over 6–12 h', d:[0.2,0.5], u:'mmol/kg', mx:30, f:'recheck level', n:'Potassium phosphate also gives K⁺: count it. Hypocalcaemia with rapid infusion.'}
  ]},

{ id:'insulin', n:'Insulin (soluble)', aka:'Actrapid, regular insulin', cat:['fluid','endo'],
  form:'100 units/mL vial',
  doses:[
    {i:'Hyperkalaemia (with glucose 0.5 g/kg)', r:'IV over 15–30 min', d:0.1, u:'units/kg', mx:10, f:'repeat per K⁺', n:'Check glucose every 30–60 min for 4–6 h.'}
  ],
  inf:[
    {i:'Diabetic ketoacidosis', d:[0.05,0.1], u:'units/kg/h', s:[0.05,0.1], prep:{conc:1,u:'units',vol:50}, dil:'50 units in 50 mL sodium chloride 0.9%', n:'No bolus. Start 1–2 h after fluids begin. Add glucose when BG < 14 mmol/L; do not stop insulin.'},
    {i:'Hyperglycaemia (PICU)', d:[0.01,0.1], u:'units/kg/h', s:[0.01,0.02,0.05,0.1], prep:{conc:1,u:'units',vol:50}, dil:'50 units in 50 mL sodium chloride 0.9%', n:'Avoid hypoglycaemia: frequent BG.'}
  ]},

{ id:'albumin', n:'Albumin', cat:['fluid','haem'],
  form:'4–5% (isotonic); 20% (concentrated)',
  doses:[
    {i:'Volume expansion (4–5%)', r:'IV', d:10, u:'mL/kg', f:'repeat as needed'},
    {i:'Hypoalbuminaemia / nephrotic oedema (20%)', r:'IV over 2–4 h', d:[2.5,5], u:'mL/kg', mx:100, f:'often with furosemide mid/end infusion', n:'= 0.5–1 g/kg. Fluid overload, pulmonary oedema.'}
  ]},

{ id:'furosemide', n:'Furosemide', aka:'frusemide', cat:['fluid','card'],
  form:'10 mg/mL ampoule; oral 1 mg/mL, 4 mg/mL; 20 mg, 40 mg tablets',
  doses:[
    {i:'Fluid overload / oedema', r:'IV over 5–10 min', d:[0.5,1], u:'mg/kg', mx:40, f:'6–12-hourly', c:10, cl:'10 mg/mL', n:'Up to 2 mg/kg (max 6 mg/kg/day) if resistant. Rate ≤ 0.5 mg/kg/min (ototoxicity).'},
    {i:'Oedema', r:'Oral', d:[1,2], u:'mg/kg', mx:80, f:'12–24-hourly'}
  ],
  inf:[
    {i:'Continuous diuresis', d:[0.1,0.4], u:'mg/kg/h', s:[0.1,0.2,0.3,0.4], prep:{kg:5,u:'mg',vol:50}, dil:'sodium chloride 0.9%', n:'Up to 1 mg/kg/h reported. Monitor K⁺, Na⁺, Cl⁻ and alkalosis.'}
  ]},

{ id:'spironolactone', n:'Spironolactone', cat:['fluid','card'],
  form:'25 mg tablet; oral suspension',
  doses:[
    {i:'Oedema / heart failure', r:'Oral', d:[1,3], u:'mg/kg', mx:100, f:'daily (single dose or 2 divided doses)', n:'Hyperkalaemia, especially with ACE inhibitors.'}
  ]},

{ id:'acetazolamide', n:'Acetazolamide', cat:['fluid','neuro'],
  form:'500 mg vial; 250 mg tablet',
  doses:[
    {i:'Metabolic alkalosis / raised ICP adjunct', r:'IV / oral', d:5, u:'mg/kg', mx:250, f:'8–12-hourly', n:'Hypokalaemia, metabolic acidosis.'}
  ]},

{ id:'resin', n:'Polystyrene sulfonate resin', aka:'calcium resonium, Kayexalate', cat:['fluid'],
  form:'Powder',
  doses:[
    {i:'Hyperkalaemia (slow-acting, removes K⁺)', r:'Oral / rectal', d:[0.5,1], u:'g/kg', mx:30, f:'6-hourly', n:'Avoid in neonates and ileus (bowel necrosis). Oral max 15 g per dose in some guidelines.'}
  ]},

/* ───────── Anti-infective ───────── */
{ id:'ampicillin', n:'Ampicillin / amoxicillin (IV)', aka:'amoxycillin', cat:['abx'],
  form:'500 mg, 1 g vials',
  doses:[
    {i:'Serious infection', r:'IV', d:50, u:'mg/kg', mx:2000, f:'6-hourly'},
    {i:'Meningitis / Listeria / endocarditis', r:'IV', d:50, u:'mg/kg', mx:2000, f:'4-hourly'}
  ]},

{ id:'amoxicillin', n:'Amoxicillin (oral)', aka:'amoxycillin', cat:['abx'],
  form:'125 mg/5 mL, 250 mg/5 mL suspension; capsules',
  doses:[
    {i:'Infection (high dose, e.g. pneumonia)', r:'Oral', d:[25,30], u:'mg/kg', mx:1000, f:'8-hourly'}
  ]},

{ id:'benzylpenicillin', n:'Benzylpenicillin', aka:'penicillin G', cat:['abx'],
  form:'600 mg (1 million units) vial',
  doses:[
    {i:'Infection', r:'IV', d:[25,50], u:'mg/kg', mx:2400, f:'4–6-hourly'},
    {i:'Meningitis / meningococcal sepsis', r:'IV', d:50, u:'mg/kg', mx:2400, f:'4-hourly'}
  ]},

{ id:'flucloxacillin', n:'Flucloxacillin', aka:'cloxacillin', cat:['abx'],
  form:'500 mg, 1 g vials; oral suspension',
  doses:[
    {i:'Staphylococcal infection (severe, bone/joint)', r:'IV', d:50, u:'mg/kg', mx:2000, f:'6-hourly'},
    {i:'Skin / soft tissue', r:'Oral', d:[12.5,25], u:'mg/kg', mx:1000, f:'6-hourly'}
  ]},

{ id:'coamoxiclav', n:'Co-amoxiclav (IV)', aka:'amoxicillin-clavulanate', cat:['abx'],
  form:'600 mg, 1.2 g vials (combined amoxicillin + clavulanate)',
  doses:[
    {i:'Infection', r:'IV', d:30, u:'mg/kg', mx:1200, f:'8-hourly', n:'Dose expressed as combined product (UK convention). Check the convention of your product.'}
  ]},

{ id:'ceftriaxone', n:'Ceftriaxone', cat:['abx'],
  form:'250 mg, 1 g, 2 g vials',
  doses:[
    {i:'Serious infection', r:'IV / IM', d:[50,80], u:'mg/kg', mx:4000, f:'once daily'},
    {i:'Meningitis', r:'IV', d:100, u:'mg/kg', mx:4000, f:'once daily (or 50 mg/kg, max 2 g, 12-hourly)', n:'Not with calcium-containing IV fluids in neonates. Avoid in neonatal jaundice: use cefotaxime.'}
  ]},

{ id:'cefotaxime', n:'Cefotaxime', cat:['abx'],
  form:'500 mg, 1 g vials',
  doses:[
    {i:'Serious infection', r:'IV', d:50, u:'mg/kg', mx:2000, f:'8-hourly'},
    {i:'Meningitis', r:'IV', d:50, u:'mg/kg', mx:2000, f:'6-hourly'}
  ]},

{ id:'cefazolin', n:'Cefazolin', cat:['abx'],
  form:'1 g vial',
  doses:[
    {i:'Infection', r:'IV', d:[25,50], u:'mg/kg', mx:2000, f:'8-hourly'},
    {i:'Surgical prophylaxis', r:'IV', d:30, u:'mg/kg', mx:2000, f:'within 60 min before incision', n:'3 g if ≥ 120 kg.'}
  ]},

{ id:'ceftazidime', n:'Ceftazidime', cat:['abx'],
  form:'1 g, 2 g vials',
  doses:[
    {i:'Pseudomonas / febrile neutropenia', r:'IV', d:50, u:'mg/kg', mx:2000, f:'8-hourly'}
  ]},

{ id:'cefepime', n:'Cefepime', cat:['abx'],
  form:'1 g, 2 g vials',
  doses:[
    {i:'Febrile neutropenia / Pseudomonas', r:'IV', d:50, u:'mg/kg', mx:2000, f:'8-hourly (12-hourly for less severe)'}
  ]},

{ id:'piptaz', n:'Piperacillin–tazobactam', cat:['abx'],
  form:'4.5 g vial (4 g piperacillin + 0.5 g tazobactam)',
  doses:[
    {i:'Serious infection / febrile neutropenia', r:'IV', d:90, u:'mg/kg', mx:4500, f:'6–8-hourly', n:'Dose as combined product. Extended (3–4 h) infusions are used in some units.'}
  ]},

{ id:'meropenem', n:'Meropenem', cat:['abx'],
  form:'500 mg, 1 g vials',
  doses:[
    {i:'Serious infection', r:'IV', d:20, u:'mg/kg', mx:1000, f:'8-hourly'},
    {i:'Meningitis / severe sepsis / Pseudomonas', r:'IV', d:40, u:'mg/kg', mx:2000, f:'8-hourly', n:'Lowers valproate levels sharply.'}
  ]},

{ id:'vancomycin', n:'Vancomycin', cat:['abx'],
  form:'500 mg, 1 g vials',
  doses:[
    {i:'Serious Gram-positive infection / MRSA', r:'IV over ≥ 60 min', d:15, u:'mg/kg', mx:1000, f:'6-hourly', n:'Loading 20–25 mg/kg in critical illness. Adjust by trough (10–15, or 15–20 mg/L for severe) or AUC. Infuse ≤ 10 mg/min (red man). Nephrotoxic.'}
  ]},

{ id:'gentamicin', n:'Gentamicin', cat:['abx'],
  form:'10 mg/mL and 40 mg/mL ampoules (check strength)',
  doses:[
    {i:'Serious infection (> 1 month)', r:'IV over 3–5 min', d:7, u:'mg/kg', f:'once daily', n:'Trough < 1 mg/L before 2nd/3rd dose. Use adjusted weight in obesity. Neonates: neonatal regimen. Nephro- and ototoxic.'}
  ]},

{ id:'amikacin', n:'Amikacin', cat:['abx'],
  form:'250 mg/mL; 50 mg/mL',
  doses:[
    {i:'Serious Gram-negative infection', r:'IV', d:[15,20], u:'mg/kg', mx:1500, f:'once daily', n:'Trough < 5 mg/L. Nephro- and ototoxic.'}
  ]},

{ id:'clindamycin', n:'Clindamycin', cat:['abx'],
  form:'150 mg/mL ampoule; oral',
  doses:[
    {i:'Serious infection / toxin suppression (TSS, nec. fasciitis)', r:'IV over ≥ 20 min', d:[10,13], u:'mg/kg', mx:900, f:'8-hourly (6-hourly if severe, max 600 mg/dose)'}
  ]},

{ id:'metronidazole', n:'Metronidazole', cat:['abx'],
  form:'5 mg/mL infusion; oral',
  doses:[
    {i:'Anaerobic infection', r:'IV / oral', d:7.5, u:'mg/kg', mx:500, f:'8-hourly'}
  ]},

{ id:'azithromycin', n:'Azithromycin', cat:['abx'],
  form:'500 mg vial; 200 mg/5 mL suspension',
  doses:[
    {i:'Atypical pneumonia / scrub typhus', r:'Oral / IV', d:10, u:'mg/kg', mx:500, f:'once daily'}
  ]},

{ id:'doxycycline', n:'Doxycycline', cat:['abx'],
  form:'100 mg tablet/capsule; 100 mg vial',
  doses:[
    {i:'Rickettsial infection / scrub typhus / leptospirosis', r:'Oral / IV', d:2.2, u:'mg/kg', mx:100, f:'12-hourly', n:'Short courses are acceptable at any age for rickettsial disease.'}
  ]},

{ id:'ciprofloxacin', n:'Ciprofloxacin', cat:['abx'],
  form:'2 mg/mL infusion; 250 mg/5 mL suspension',
  doses:[
    {i:'Serious Gram-negative infection', r:'IV over 60 min', d:10, u:'mg/kg', mx:400, f:'8–12-hourly'},
    {i:'Serious Gram-negative infection', r:'Oral', d:20, u:'mg/kg', mx:750, f:'12-hourly'}
  ]},

{ id:'linezolid', n:'Linezolid', cat:['abx'],
  form:'2 mg/mL infusion; 600 mg tablet; 100 mg/5 mL suspension',
  doses:[
    {i:'Resistant Gram-positive infection, < 12 y', r:'IV / oral', d:10, u:'mg/kg', mx:600, f:'8-hourly'},
    {i:'Resistant Gram-positive infection, ≥ 12 y', r:'IV / oral', d:600, u:'mg', f:'12-hourly', n:'Thrombocytopenia with > 14 days. Serotonin syndrome with SSRIs.'}
  ]},

{ id:'cotrimoxazole', n:'Co-trimoxazole', aka:'trimethoprim-sulfamethoxazole, TMP-SMX', cat:['abx'],
  form:'80 mg TMP + 400 mg SMX per 5 mL (IV); oral 40/200 per 5 mL',
  doses:[
    {i:'Pneumocystis pneumonia (dose as trimethoprim)', r:'IV / oral', d:5, u:'mg/kg', f:'8-hourly (= 15 mg/kg/day TMP)', n:'Some regimens use up to 20 mg/kg/day TMP in 4 divided doses. Check product convention (TMP vs combined).'},
    {i:'PJP prophylaxis (dose as trimethoprim)', r:'Oral', d:150, u:'mg/m2', mx:160, f:'once daily on 3 days/week (or divided 12-hourly)'}
  ]},

{ id:'aciclovir', n:'Aciclovir', aka:'acyclovir', cat:['abx'],
  form:'250 mg, 500 mg vials; 25 mg/mL',
  doses:[
    {i:'HSV encephalitis / severe HSV, VZV (3 mo–12 y)', r:'IV over 1 h', d:500, u:'mg/m2', f:'8-hourly', n:'Hydrate well (crystal nephropathy). Neonates: 20 mg/kg 8-hourly.'},
    {i:'HSV encephalitis / severe HSV, VZV (≥ 12 y)', r:'IV over 1 h', d:10, u:'mg/kg', f:'8-hourly', n:'Use ideal body weight in obesity. Reduce in renal impairment.'}
  ]},

{ id:'fluconazole', n:'Fluconazole', cat:['abx'],
  form:'2 mg/mL infusion; oral suspension',
  doses:[
    {i:'Invasive candidiasis', r:'IV / oral', d:12, u:'mg/kg', mx:800, f:'once daily (consider 25 mg/kg loading in neonates)'}
  ]},

{ id:'amphotericin', n:'Amphotericin B (liposomal)', cat:['abx'],
  form:'50 mg vial',
  doses:[
    {i:'Invasive fungal infection', r:'IV over 1–2 h', d:[3,5], u:'mg/kg', f:'once daily', n:'Liposomal and conventional amphotericin are NOT interchangeable (conventional 0.5–1 mg/kg). Monitor K⁺, Mg²⁺, creatinine.'}
  ]},

{ id:'oseltamivir', n:'Oseltamivir', cat:['abx'],
  form:'6 mg/mL suspension; 30, 45, 75 mg capsules',
  doses:[
    {i:'Influenza treatment, ≥ 1 y', r:'Oral', by:'wt', rows:[[0,15.0001,'30 mg','≤ 15 kg'],[15.0001,23.0001,'45 mg','> 15–23 kg'],[23.0001,40.0001,'60 mg','> 23–40 kg'],[40.0001,999,'75 mg','> 40 kg']], f:'12-hourly for 5 days'},
    {i:'Influenza treatment, < 1 y', r:'Oral', d:3, u:'mg/kg', f:'12-hourly for 5 days'}
  ]},

{ id:'artesunate', n:'Artesunate', cat:['abx'],
  form:'60 mg vial (reconstitute with bicarbonate, then dilute)',
  doses:[
    {i:'Severe malaria, < 20 kg', r:'IV / IM', d:3, u:'mg/kg', f:'at 0, 12 and 24 h, then daily until oral treatment possible'},
    {i:'Severe malaria, ≥ 20 kg', r:'IV / IM', d:2.4, u:'mg/kg', f:'at 0, 12 and 24 h, then daily until oral treatment possible', n:'Complete with a full oral ACT course. Watch for delayed haemolysis.'}
  ]},

/* ───────── Blood & anticoagulation ───────── */
{ id:'heparin', n:'Heparin (unfractionated)', cat:['haem'],
  form:'1000, 5000 units/mL (check strength)',
  doses:[
    {i:'Thrombosis treatment, loading', r:'IV over 10 min', d:75, u:'units/kg', mx:5000, f:'once', n:'Omit loading if bleeding risk.'}
  ],
  inf:[
    {i:'Thrombosis treatment (< 1 y: start 28 units/kg/h)', d:[10,28], u:'units/kg/h', s:[10,15,20,25,28], prep:{kg:1000,u:'units',vol:50}, dil:'sodium chloride 0.9%', n:'≥ 1 y start 20 units/kg/h. Adjust to anti-Xa 0.35–0.7 units/mL (or APTT per local protocol). Line patency uses 0.5–1 unit/mL in fluid.'}
  ]},

{ id:'enoxaparin', n:'Enoxaparin', cat:['haem'],
  form:'100 mg/mL (prefilled syringes); 1 mg = 100 units',
  doses:[
    {i:'Treatment, < 2 months', r:'SC', d:1.5, u:'mg/kg', f:'12-hourly'},
    {i:'Treatment, ≥ 2 months', r:'SC', d:1, u:'mg/kg', mx:100, f:'12-hourly', n:'Anti-Xa 0.5–1 units/mL 4 h after dose.'},
    {i:'Prophylaxis, ≥ 2 months', r:'SC', d:0.5, u:'mg/kg', mx:40, f:'12-hourly (or once daily per local protocol)'}
  ]},

{ id:'protamine', n:'Protamine sulfate', cat:['haem','tox'],
  form:'10 mg/mL ampoule',
  doses:[
    {i:'Heparin reversal', r:'Slow IV (≤ 5 mg/min)', t:'1 mg per 100 units of heparin given in the last 2 h (less if more time has passed)', f:'max 50 mg per dose', n:'Partial reversal of enoxaparin: 1 mg per 1 mg (100 units) enoxaparin in last 8 h. Anaphylaxis, hypotension.'}
  ]},

{ id:'vitamin-k', n:'Vitamin K (phytomenadione)', cat:['haem','tox'],
  form:'2 mg/0.2 mL paediatric ampoule; 10 mg/mL',
  doses:[
    {i:'Newborn prophylaxis', r:'IM', t:'1 mg (0.4 mg/kg if < 1.5 kg, per local protocol)', f:'once at birth'},
    {i:'Bleeding / coagulopathy / warfarin reversal with bleeding', r:'Slow IV', d:[0.25,0.3], u:'mg/kg', mx:10, f:'once, repeat per INR', n:'Non-bleeding high INR: much lower doses. Prothrombin complex concentrate for life-threatening bleeds.'}
  ]},

{ id:'txa', n:'Tranexamic acid', cat:['haem'],
  form:'100 mg/mL ampoule',
  doses:[
    {i:'Major trauma / haemorrhage (within 3 h)', r:'IV over 10 min', d:15, u:'mg/kg', mx:1000, f:'loading dose, then infusion', c:100, cl:'100 mg/mL'},
    {i:'Bleeding / surgery', r:'IV / oral', d:[10,15], u:'mg/kg', mx:1000, f:'8-hourly'}
  ],
  inf:[
    {i:'After trauma loading dose', d:[2,2], u:'mg/kg/h', s:[2], prep:{kg:20,u:'mg',vol:50}, dil:'sodium chloride 0.9%', n:'For 8 h (max 1 g in total over 8 h).'}
  ]},

{ id:'ivig', n:'Immunoglobulin (IVIG)', cat:['haem'],
  form:'Various (5%, 10%): rate per product',
  doses:[
    {i:'Kawasaki disease', r:'IV over 10–12 h', d:2, u:'g/kg', f:'once (with aspirin)'},
    {i:'ITP (severe bleeding)', r:'IV', d:[0.8,1], u:'g/kg', f:'once, repeat if needed'},
    {i:'Guillain–Barré / myasthenia / encephalitis', r:'IV', d:2, u:'g/kg', f:'total, over 2–5 days', n:'Aseptic meningitis, thrombosis, haemolysis, renal failure (sucrose products). Start slowly.'}
  ]},

{ id:'prbc', n:'Red cells (packed)', aka:'PRBC, blood transfusion', cat:['haem','resus'],
  form:'Packed red cells',
  doses:[
    {i:'Anaemia / haemorrhage', r:'IV over 3–4 h (stat in haemorrhage)', d:[10,15], u:'mL/kg', f:'as needed', n:'≈ 4–5 mL/kg raises Hb about 1 g/dL. Volume (mL) ≈ weight × Hb rise (g/dL) × 4–5. Massive haemorrhage: 1:1:1 red cells:plasma:platelets.'}
  ]},

{ id:'platelets', n:'Platelets', cat:['haem'],
  form:'Platelet concentrate',
  doses:[
    {i:'Thrombocytopenia with bleeding / procedure', r:'IV over 30 min', d:[10,15], u:'mL/kg', mx:300, f:'as needed', n:'Adult-sized dose ≈ one pool / apheresis unit.'}
  ]},

{ id:'ffp', n:'Fresh frozen plasma', aka:'FFP', cat:['haem'],
  form:'Plasma',
  doses:[
    {i:'Coagulopathy with bleeding', r:'IV', d:[10,15], u:'mL/kg', f:'as needed'}
  ]},

{ id:'cryo', n:'Cryoprecipitate', cat:['haem'],
  form:'Single units or pools',
  doses:[
    {i:'Low fibrinogen (< 1.5 g/L) with bleeding', r:'IV', d:5, u:'mL/kg', mx:300, f:'as needed', n:'Adult dose ≈ 2 pools (10 units).'}
  ]},

/* ───────── Gastrointestinal ───────── */
{ id:'ondansetron', n:'Ondansetron', cat:['gi'],
  form:'2 mg/mL ampoule; 4 mg, 8 mg tablets/ODT; 4 mg/5 mL syrup',
  doses:[
    {i:'Nausea / vomiting', r:'IV / oral', d:[0.1,0.15], u:'mg/kg', mx:4, f:'8-hourly', n:'> 40 kg up to 8 mg. QT prolongation.'}
  ]},

{ id:'omeprazole', n:'Omeprazole', cat:['gi'],
  form:'40 mg vial; 10, 20 mg capsules/dispersible tablets',
  doses:[
    {i:'Stress ulcer prophylaxis / reflux / GI bleed', r:'IV / oral', d:1, u:'mg/kg', mx:40, f:'once daily (up to 2 mg/kg, max 40 mg, if needed)'}
  ]},

{ id:'pantoprazole', n:'Pantoprazole', cat:['gi'],
  form:'40 mg vial',
  doses:[
    {i:'Stress ulcer prophylaxis / GI bleed', r:'IV', d:1, u:'mg/kg', mx:40, f:'once daily (12-hourly in active bleeding)'}
  ]},

{ id:'metoclopramide', n:'Metoclopramide', cat:['gi'],
  form:'5 mg/mL ampoule',
  doses:[
    {i:'Nausea / feed intolerance (≥ 1 y)', r:'IV / oral', d:[0.1,0.15], u:'mg/kg', mx:10, f:'8-hourly', n:'Max 0.5 mg/kg/day, ≤ 5 days. Dystonia (treat with an antihistamine/benztropine).'}
  ]},

{ id:'octreotide', n:'Octreotide', cat:['gi','endo'],
  form:'50, 100 mcg/mL ampoules',
  doses:[
    {i:'Variceal bleeding (bolus)', r:'IV', d:1, u:'mcg/kg', mx:50, f:'once, then infusion'}
  ],
  inf:[
    {i:'Variceal bleeding', d:[1,2], u:'mcg/kg/h', s:[0.5,1,1.5,2], prep:{kg:25,u:'mcg',vol:50}, dil:'sodium chloride 0.9%', n:'Max 50 mcg/h. Hypo- or hyperglycaemia.'}
  ]},

{ id:'lactulose', n:'Lactulose', cat:['gi'],
  form:'3.35 g/5 mL solution',
  doses:[
    {i:'Hepatic encephalopathy', r:'Oral / NG', d:[0.5,1], u:'mL/kg', mx:30, f:'6–8-hourly, titrate to 2–3 soft stools/day'}
  ]},

/* ───────── Endocrine & steroids ───────── */
{ id:'hydrocortisone', n:'Hydrocortisone', cat:['endo','resp','resus'],
  form:'100 mg vial',
  doses:[
    {i:'Adrenal crisis (stat dose)', r:'IV / IM', by:'age', rows:[[0,1,'25 mg'],[1,6,'50 mg'],[6,999,'100 mg']], f:'stat, then 2 mg/kg (max 50 mg) 6-hourly or an infusion', n:'Give glucose for hypoglycaemia. Do not delay for tests.'},
    {i:'Catecholamine-resistant septic shock', r:'IV', d:[1,2], u:'mg/kg', mx:50, f:'6-hourly', n:'Some guidelines use 50–100 mg/m²/day.'},
    {i:'Acute asthma (alternative to oral prednisolone)', r:'IV', d:4, u:'mg/kg', mx:100, f:'6-hourly'}
  ]},

{ id:'methylprednisolone', n:'Methylprednisolone', cat:['endo','resp'],
  form:'40, 125, 500 mg, 1 g vials',
  doses:[
    {i:'Severe asthma / inflammation', r:'IV', d:[1,2], u:'mg/kg', mx:60, f:'6–12-hourly'},
    {i:'Pulse therapy (ADEM, vasculitis, transverse myelitis)', r:'IV over 1–4 h', d:30, u:'mg/kg', mx:1000, f:'once daily for 3–5 days', n:'Hypertension, hyperglycaemia, arrhythmia with rapid infusion.'}
  ]},

{ id:'dexamethasone', n:'Dexamethasone', cat:['endo','resp','neuro'],
  form:'4 mg/mL (as base 3.3 mg/mL in some products); oral 2 mg/5 mL; tablets',
  doses:[
    {i:'Croup', r:'Oral / IV / IM', d:[0.15,0.6], u:'mg/kg', mx:12, f:'once; may repeat after 12–24 h', n:'0.15 mg/kg is effective for most; 0.6 mg/kg for severe.'},
    {i:'Post-extubation stridor (prevention / treatment)', r:'IV', d:0.5, u:'mg/kg', mx:10, f:'6-hourly, 4–6 doses (start 6–12 h before extubation)'},
    {i:'Bacterial meningitis', r:'IV', d:0.15, u:'mg/kg', mx:10, f:'6-hourly for 4 days', n:'Start with or before 1st antibiotic dose (not in neonates).'},
    {i:'Cerebral oedema (tumour)', r:'IV', d:[0.1,0.25], u:'mg/kg', mx:4, f:'6-hourly (after loading per oncology)'}
  ]},

{ id:'prednisolone', n:'Prednisolone', cat:['endo','resp'],
  form:'5 mg tablet; oral solution 5 mg/5 mL, 15 mg/5 mL',
  doses:[
    {i:'Acute asthma', r:'Oral', d:[1,2], u:'mg/kg', mx:40, f:'once daily for 3–5 days', n:'Max 40 mg (some use 60 mg in adolescents on maintenance steroids).'}
  ]},

{ id:'desmopressin', n:'Desmopressin', aka:'DDAVP', cat:['endo','haem'],
  form:'4 mcg/mL ampoule',
  doses:[
    {i:'Mild haemophilia A / von Willebrand (responsive types)', r:'IV over 20–30 min', d:0.3, u:'mcg/kg', mx:20, f:'once; repeat no sooner than 12–24 h', n:'Fluid restrict for 24 h: hyponatraemia and seizures. For diabetes insipidus doses are far smaller: use an endocrine protocol.'}
  ]},

{ id:'glucagon', n:'Glucagon', cat:['endo','tox'],
  form:'1 mg vial',
  doses:[
    {i:'Hypoglycaemia (no IV access)', r:'IM / SC / IV', by:'wt', rows:[[0,25,'0.5 mg'],[25,999,'1 mg']], f:'once', n:'Ineffective if glycogen depleted (starvation, liver disease).'},
    {i:'β-blocker / Ca-channel-blocker toxicity', r:'IV over 1–2 min', d:[50,150], u:'mcg/kg', mx:10000, f:'then infusion of the effective dose per hour', n:'Vomiting: protect the airway.'}
  ]},

/* ───────── Antidotes & toxicology ───────── */
{ id:'naloxone', n:'Naloxone', cat:['tox','resus'],
  form:'0.4 mg/mL ampoule',
  doses:[
    {i:'Opioid overdose (full reversal)', r:'IV / IO / IM / IN', d:0.1, u:'mg/kg', mx:2, f:'repeat every 2–3 min as needed', c:0.4, cl:'0.4 mg/mL', n:'Short-acting: re-sedation likely; may need infusion (often ⅔ of the reversal dose per hour).'},
    {i:'Iatrogenic respiratory depression (keep analgesia)', r:'IV', d:[1,5], u:'mcg/kg', mx:100, f:'titrate every 2–3 min', c:400, cl:'0.4 mg/mL = 400 mcg/mL'}
  ]},

{ id:'flumazenil', n:'Flumazenil', cat:['tox'],
  form:'0.1 mg/mL ampoule',
  doses:[
    {i:'Benzodiazepine reversal (iatrogenic)', r:'IV over 15 s', d:10, u:'mcg/kg', mx:200, f:'repeat every 1 min to max 50 mcg/kg (max 1 mg) total', n:'Avoid in mixed overdose or chronic benzodiazepine use: seizures.'}
  ]},

{ id:'charcoal', n:'Activated charcoal', cat:['tox'],
  form:'Powder / slurry 50 g',
  doses:[
    {i:'Poisoning (within 1 h, protected airway)', r:'Oral / NG', d:1, u:'g/kg', mx:50, f:'once (multiple-dose for some poisons)', n:'Does not bind iron, lithium, alcohols, hydrocarbons, acids/alkalis.'}
  ]},

{ id:'nac', n:'Acetylcysteine', aka:'N-acetylcysteine, NAC', cat:['tox'],
  form:'200 mg/mL ampoule',
  doses:[
    {i:'Paracetamol poisoning, bag 1', r:'IV over 1 h', d:150, u:'mg/kg', mx:16500, f:'then bag 2', c:200, cl:'200 mg/mL', n:'Max weight 110 kg (caps reflect this).'},
    {i:'Paracetamol poisoning, bag 2', r:'IV over 4 h', d:50, u:'mg/kg', mx:5500, f:'then bag 3', c:200, cl:'200 mg/mL'},
    {i:'Paracetamol poisoning, bag 3', r:'IV over 16 h', d:100, u:'mg/kg', mx:11000, f:'continue per bloods', c:200, cl:'200 mg/mL', n:'Many centres now use a 2-bag (SNAP) regimen: 100 mg/kg over 2 h then 200 mg/kg over 10 h. Follow your local protocol and nomogram.'}
  ]},

{ id:'intralipid', n:'Lipid emulsion 20%', aka:'Intralipid', cat:['tox'],
  form:'20% emulsion',
  doses:[
    {i:'Local anaesthetic toxicity (LAST), bolus', r:'IV over 1 min', d:1.5, u:'mL/kg', f:'repeat up to 2× at 5-min intervals if unstable', n:'Start CPR/ALS. Max cumulative 12 mL/kg.'}
  ],
  inf:[
    {i:'LAST, infusion after bolus', d:[15,30], u:'mL/kg/h', s:[15,30], prep:{conc:1,u:'mL',vol:500}, dil:'undiluted', n:'Double to 30 mL/kg/h if still unstable after 5 min.'}
  ]},

{ id:'methylene-blue', n:'Methylthioninium chloride', aka:'methylene blue', cat:['tox'],
  form:'5 mg/mL (0.5%) or 10 mg/mL (1%) ampoule (check strength)',
  doses:[
    {i:'Methaemoglobinaemia (symptomatic / MetHb > 20–30%)', r:'IV over 5 min', d:[1,2], u:'mg/kg', f:'repeat after 1 h if needed', n:'Avoid in G6PD deficiency (haemolysis) and with serotonergic drugs. Max total 7 mg/kg.'}
  ]},

{ id:'pralidoxime', n:'Pralidoxime', aka:'PAM', cat:['tox'],
  form:'1 g vial',
  doses:[
    {i:'Organophosphate poisoning (with atropine)', r:'IV over 15–30 min', d:[25,50], u:'mg/kg', mx:2000, f:'loading, then infusion', n:'Benefit is debated. Atropine is the priority.'}
  ],
  inf:[
    {i:'After loading dose', d:[10,20], u:'mg/kg/h', s:[10,15,20], prep:{conc:20,u:'mg',vol:50}, dil:'1 g in 50 mL sodium chloride 0.9%', n:'Max 650 mg/h.'}
  ]},

{ id:'chlorphenamine', n:'Chlorphenamine', aka:'chlorpheniramine', cat:['tox'],
  form:'10 mg/mL ampoule; 2 mg/5 mL syrup',
  doses:[
    {i:'Allergic reaction (after adrenaline in anaphylaxis)', r:'IV / IM', by:'age', rows:[[0,0.5,'250 mcg/kg'],[0.5,6,'2.5 mg'],[6,12,'5 mg'],[12,999,'10 mg']], f:'may repeat 4–6-hourly', n:'Not a treatment for anaphylaxis itself. Sedation.'}
  ]},

{ id:'caffeine', n:'Caffeine citrate', cat:['resp'],
  form:'20 mg/mL (= 10 mg caffeine base/mL)',
  doses:[
    {i:'Apnoea of prematurity / post-op apnoea, loading (neonate)', r:'IV over 30 min / oral', d:20, u:'mg/kg', f:'once', c:20, cl:'20 mg/mL caffeine citrate', n:'Doses as caffeine CITRATE (2 mg citrate = 1 mg base).'},
    {i:'Maintenance (neonate)', r:'IV / oral', d:[5,10], u:'mg/kg', f:'once daily, from 24 h after loading', c:20, cl:'20 mg/mL caffeine citrate'}
  ]}

];
