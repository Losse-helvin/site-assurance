#!/usr/bin/env python3
"""Refresh data/pages.js from the approved Excel source-of-truth workbook.

Optional authoring utility; it is not needed to build or deploy the site.
"""
import json
from pathlib import Path
from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[1]
WORKBOOK = ROOT / 'Arborescence mini site assurance.xlsx'
OUTPUT = ROOT / 'data' / 'pages.js'
COLUMNS = {
    'level1': 'Niveau 1', 'level2': 'Niveau 2', 'level3': 'Niveau 3', 'level4': 'Niveau 4',
    'path': 'URL proposée', 'type': 'Type de page', 'priority': 'Priorité',
    'objective': 'Objectif / contenu', 'cta': 'CTA principal', 'sea': 'URL LP SEA existante',
    'integration': 'Intégration recommandée', 'status': 'Statut de rapprochement',
    'seo': 'Point de contrôle SEA / SEO',
}
workbook = load_workbook(WORKBOOK, data_only=True, read_only=True)
sheet = workbook['Feuille 1']
headers = [cell.value for cell in sheet[1]]
records = []
for row in sheet.iter_rows(min_row=2, values_only=True):
    raw = dict(zip(headers, row))
    route = raw.get(COLUMNS['path'])
    if not route:
        continue
    trail = [raw.get(COLUMNS[k]) for k in ('level1','level2','level3','level4') if raw.get(COLUMNS[k])]
    title = trail[-1] if trail else 'Accueil'
    records.append({
        'id': route.strip('/') or 'home', 'path': route, 'trail': trail,
        'title': title, 'section': raw.get(COLUMNS['level1']) or '',
        'priority': raw.get(COLUMNS['priority']), 'type': raw.get(COLUMNS['type']),
        'objective': raw.get(COLUMNS['objective']) or '', 'cta': raw.get(COLUMNS['cta']) or 'Découvrir',
        'seaUrl': raw.get(COLUMNS['sea']) or None,
        'integration': raw.get(COLUMNS['integration']) or '',
        'matchStatus': raw.get(COLUMNS['status']) or '',
        'seoNote': raw.get(COLUMNS['seo']) or '', 'indexApproved': False,
    })
assert len(records) == 111, f'Expected exactly 111 routes, found {len(records)}'
assert len({page['path'] for page in records}) == len(records), 'Duplicate proposed route detected'
OUTPUT.write_text(
    '// Source structurée : feuille 1 du classeur Arborescence mini site assurance.xlsx.\n'
    '// indexApproved reste false après synchronisation; toute activation SEO nécessite validation par route.\n'
    'export const pages = ' + json.dumps(records, ensure_ascii=False, indent=2) + ';\n',
    encoding='utf-8',
)
print(f'Synchronisé : {len(records)} pages → {OUTPUT.relative_to(ROOT)}')
