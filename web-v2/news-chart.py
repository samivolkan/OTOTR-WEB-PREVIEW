#!/usr/bin/env python3
"""Render the OtoTR TÜİK October–November 2026 registrations chart."""
from pathlib import Path
from io import BytesIO
import json

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch
from PIL import Image


PROJECT = Path(__file__).resolve().parent.parent
OUTPUT = PROJECT / ('dist' if (PROJECT / 'dist/ui.js').exists() else 'v2') / 'assets/news'
VALUES = [130697, 128723]
PERIODS = ['Ekim 2026', 'Kasım 2026']
MONTHLY_CHANGE = (VALUES[1] / VALUES[0] - 1) * 100
BG = '#FAFAF8'
INK = '#27313A'
MUTED = '#606A73'
RED = '#CC2033'


def make_chart():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    plt.rcParams.update({
        'font.family': 'DejaVu Sans',
        'text.color': INK,
        'axes.labelcolor': INK,
        'xtick.color': INK,
        'ytick.color': MUTED,
    })
    fig = plt.figure(figsize=(16, 9), dpi=100, facecolor=BG)
    fig.text(.07, .923, 'Trafiğe kaydı yapılan taşıtlar', fontsize=32,
             weight='bold', va='center')
    fig.text(.07, .864, 'Türkiye geneli · Ekim–Kasım 2026 · Adet',
             fontsize=22, color=MUTED, va='center')
    fig.add_artist(plt.Line2D([.07, .13], [.817, .817],
                              transform=fig.transFigure, color=RED,
                              linewidth=5, solid_capstyle='round'))

    ax = fig.add_axes([.14, .254, .78, .505], facecolor=BG)
    positions = [.30, 1.28]
    bars = ax.bar(positions, VALUES, width=.49,
                  color=[INK, RED], zorder=3)
    ax.set_xlim(-.40, 1.98)
    ax.set_ylim(0, 160000)
    ax.set_yticks([0, 50000, 100000, 150000])
    ax.set_yticklabels(['0', '50 bin', '100 bin', '150 bin'], fontsize=22)
    ax.set_xticks(positions)
    ax.set_xticklabels(PERIODS, fontsize=24, weight='bold')
    ax.tick_params(axis='both', length=0)
    ax.tick_params(axis='x', pad=16)
    ax.tick_params(axis='y', pad=16)
    ax.grid(axis='y', color='#DADDE0', linewidth=1.0, zorder=0)
    for spine in ax.spines.values():
        spine.set_visible(False)
    ax.axhline(0, color='#98A0A7', linewidth=1.4, zorder=2)
    for bar, value in zip(bars, VALUES):
        label = format(value, ',').replace(',', '.')
        ax.text(bar.get_x() + bar.get_width()/2, value + 4300,
                label, ha='center', va='bottom', fontsize=30,
                weight='bold', color=INK)

    panel = FancyBboxPatch((.14, .110), .78, .073,
                          boxstyle='round,pad=0.012,rounding_size=0.012',
                          transform=fig.transFigure, linewidth=0,
                          facecolor='#F4E7E8')
    fig.add_artist(panel)
    fig.text(.53, .146, 'Kasımda aylık değişim: −%1,5',
             ha='center', va='center', fontsize=23,
             weight='bold', color=RED)
    fig.text(.14, .047, 'Kaynak: TÜİK · Motorlu Kara Taşıtları',
             fontsize=18, color=MUTED, va='center')

    png = BytesIO()
    fig.savefig(png, format='png', dpi=100, facecolor=BG)
    plt.close(fig)
    png.seek(0)
    image = Image.open(png).convert('RGB')
    files = []
    for width, height, suffix in [(1600, 900, ''), (640, 360, '-640')]:
        out = image if image.size == (width, height) else image.resize(
            (width, height), Image.Resampling.LANCZOS)
        filename = f'tuik-kasim-2026-kayitlar{suffix}.webp'
        path = OUTPUT / filename
        out.save(path, format='WEBP', quality=94, method=6)
        files.append({'file': filename, 'width': width, 'height': height,
                      'bytes': path.stat().st_size})

    data = {
        'title': 'Trafiğe kaydı yapılan taşıtlar',
        'subtitle': 'Türkiye geneli · Ekim–Kasım 2026 · Adet',
        'geography': 'Türkiye',
        'unit': 'adet',
        'metric': 'Ay içinde trafiğe kaydı yapılan motorlu kara taşıtları',
        'series': [
            {'period': '2026-10', 'label': 'Ekim 2026', 'value': VALUES[0]},
            {'period': '2026-11', 'label': 'Kasım 2026', 'value': VALUES[1]},
        ],
        'sources': [
            {
                'publisher': 'Türkiye İstatistik Kurumu (TÜİK)',
                'title': 'Motorlu Kara Taşıtları, Ekim 2026',
                'bulletin_number': 58049,
                'published_at': '2026-11-16',
                'url': 'https://veriportali.tuik.gov.tr/Bulten/Index?dil=1&p=Motorlu-Kara-Ta%C5%9F%C4%B1tlar%C4%B1-Ekim-2026-58049',
            },
            {
                'publisher': 'Türkiye İstatistik Kurumu (TÜİK)',
                'title': 'Motorlu Kara Taşıtları, Kasım 2026',
                'bulletin_number': 58047,
                'published_at': '2026-12-15',
                'url': 'https://veriportali.tuik.gov.tr/tr/press/58047',
            },
        ],
        'verified_at': '2026-12-22',
        'methodology': {
            'coverage': 'Bültenlerde yer alan Türkiye geneli tüm motorlu kara taşıtı türleri toplamı; yalnız otomobil değildir.',
            'measure': 'Her ay içindeki trafik kayıt sayısıdır. Ay sonundaki toplam kayıtlı taşıt stoku veya taşıt devir sayısı değildir.',
            'transformation': 'Kaynak bültenlerin adet değerleri aynen kullanıldı. İlave mevsimsel düzeltme, tahmin veya ağırlıklandırma yapılmadı.',
            'monthly_change_formula': '(Kasım 2026 / Ekim 2026 − 1) × 100',
            'monthly_change_percent': MONTHLY_CHANGE,
            'displayed_monthly_change_percent': -1.5,
            'rounding': 'Yüzde değişim bir ondalığa yuvarlandı; grafik gösterimi −%1,5.',
            'y_axis_minimum': 0,
            'y_axis_maximum': 160000,
            'y_axis_ticks': [0, 50000, 100000, 150000],
        },
        'graphic_type': 'source_based_data_chart',
        'created_with': 'matplotlib',
        'alt': 'Türkiye’de trafiğe kaydı yapılan taşıtlar: Ekim 2026’da 130.697, Kasım 2026’da 128.723; Kasımda aylık azalış yüzde 1,5.',
        'caption': 'TÜİK bültenlerinden hazırlanan grafik. Aylık trafik kayıtlarını gösterir; taşıt stoku veya devir sayısını göstermez.',
        'files': files,
    }
    (OUTPUT / 'tuik-kasim-2026-data.json').write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return files


if __name__ == '__main__':
    print(json.dumps({'files': make_chart(), 'data': 'tuik-kasim-2026-data.json'},
                     ensure_ascii=False, indent=2))
