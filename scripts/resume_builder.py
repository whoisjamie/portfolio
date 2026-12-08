"""Generate all résumé translations from the portfolio's actual content.

Content, dates, project status, technologies and public URLs come from the TS
exporter. Only layout/selection lives here. Run via create-resume.py --all.
Requires Node + the project's npm dependencies, reportlab, pypdf, and Arial.
"""
import json
import subprocess
from argparse import ArgumentParser
from html import escape
from pathlib import Path
from shutil import copyfile
from urllib.parse import urlsplit

from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph

ROOT = Path(__file__).resolve().parents[1]


def load_portfolio():
    return json.loads(subprocess.check_output(
        ['node', str(ROOT / 'scripts/export-resume-data.mjs')], cwd=ROOT, text=True))


def plain(value):
    # Use PDF-safe punctuation; escape copied website text before ReportLab markup.
    return escape(str(value).replace('—', '-').replace('–', '-'))


def link(url, label):
    # Keep short platform names together at line endings.
    label = label.replace('Google Play', 'Google\u00a0Play')
    return f'<link href="{escape(url, quote=True)}" color="#17603b">{plain(label)}</link>'


def validate(output, data, lang):
    reader = PdfReader(output)
    assert len(reader.pages) == 1, f'{lang}: expected one page, got {len(reader.pages)}'
    text = reader.pages[0].extract_text()
    t, career, profile = data['content'][lang], data['career'], data['profile']
    required = [profile['name'], profile['email'], profile['phone'], urlsplit(profile['website']).netloc, t['location'], t['title'], t['intro'],
                career['tarmoqda']['company'], t['softwareEngineer'], t['freelance'],
                f"{career['tarmoqda']['start']} - {t['present']}",
                f"{career['freelance']['start']} - {career['freelance']['end']}",
                f"{career['education']['start']} - {career['education']['end']}",
                t['degree'], t['university'], *t['languageLevels'], t['availability'],
                *(t['tarmoqdaWork'][i] for i in [0, 1, 4]),
                *(t['freelanceWork'][i] for i in [0, 2])]
    for project in data['projects']:
        p = project['content'][lang]
        required.extend([p['role'], p['description'], t['status'][project['status']]])
        if project['id'] != 'tarmoqda':
            required.append(p['contribution'])
        if project['id'] != 'pic2pdf':
            required.extend(project['stack'])
    # Normalize line wrapping when comparing long translations.
    normalized = ' '.join(text.split())
    for value in required:
        expected = ' '.join(str(value).replace('—', '-').replace('–', '-').split())
        assert expected in normalized, f'{lang}: missing {value}'
    urls = {annotation.get_object().get('/A', {}).get('/URI')
            for page in reader.pages for annotation in page.get('/Annots', [])}
    for project in data['projects']:
        assert project['name'] in text
        for key in ['demo', 'play', 'telegram']:
            if project.get(key):
                assert project[key] in urls, f'{lang}: missing {key} for {project["id"]}'
    assert 'mailto:' + profile['email'] in urls
    assert profile['website'] in urls, f'{lang}: missing clickable portfolio URL'
    for item in data['social']:
        if item['label'] in ['GitHub', 'LinkedIn', 'Telegram', 'LeetCode']:
            assert item['href'] in urls, f'{lang}: missing {item["label"]} link'
    assert '\ufffd' not in text and '\u25a0' not in text
    return text


def build(data, lang, font_dir):
    for suffix in ['', '-Bold']:
        filename = 'Arial Bold.ttf' if suffix else 'Arial.ttf'
        pdfmetrics.registerFont(TTFont('ResumeArial' + suffix, str(font_dir / filename)))
    pdfmetrics.registerFontFamily('ResumeArial', normal='ResumeArial', bold='ResumeArial-Bold')
    output = ROOT / f'output/pdf/jamshidbek-boynazarov-resume-{lang}.pdf'
    output.parent.mkdir(parents=True, exist_ok=True)
    profile, career, t = data['profile'], data['career'], data['content'][lang]
    styles = {
        'name': ParagraphStyle('name', fontName='ResumeArial-Bold', fontSize=22, leading=26, spaceAfter=4, textColor=colors.HexColor('#10251b')),
        'role': ParagraphStyle('role', fontName='ResumeArial-Bold', fontSize=11, leading=15, spaceAfter=5),
        'contact': ParagraphStyle('contact', fontName='ResumeArial', fontSize=8.8, leading=12, spaceAfter=3),
        'section': ParagraphStyle('section', fontName='ResumeArial-Bold', fontSize=10, leading=13, spaceBefore=9, spaceAfter=5, textColor=colors.HexColor('#17603b'), keepWithNext=True),
        'heading': ParagraphStyle('heading', fontName='ResumeArial-Bold', fontSize=9.3, leading=12, spaceAfter=3, keepWithNext=True),
        'body': ParagraphStyle('body', fontName='ResumeArial', fontSize=9.1, leading=12.3, spaceAfter=4),
        'bullet': ParagraphStyle('bullet', fontName='ResumeArial', fontSize=9.1, leading=12.3, leftIndent=9, firstLineIndent=-8, spaceAfter=3),
    }
    story = []

    def add(value, style='body', markup=False):
        story.append(Paragraph(value if markup else plain(value), styles[style]))

    add(profile['name'], 'name')
    add(t['title'], 'role')
    add(f"{plain(t['location'])} | {plain(profile['phone'])} | {link('mailto:' + profile['email'], profile['email'])}", 'contact', True)
    social = {item['label']: item['href'] for item in data['social']}
    add(' | '.join([link(profile['website'], urlsplit(profile['website']).netloc), link(social['GitHub'], 'github.com/whoisjamie'), link(social['LinkedIn'], 'LinkedIn'), link(social['Telegram'], 'Telegram'), link(social['LeetCode'], 'LeetCode')]), 'contact', True)
    add(t['intro'])

    add(t['experience'].upper(), 'section')
    add(f"{t['softwareEngineer']} | {career['tarmoqda']['company']} | {career['tarmoqda']['start']} - {t['present']}", 'heading')
    # A résumé is a concise selection, not a second independent biography.
    # Include mobile/API collaboration and AI oversight verbatim from the site.
    for index in [0, 1, 4]:
        add('- ' + t['tarmoqdaWork'][index], 'bullet')
    add(f"{t['freelance']} | {career['freelance']['start']} - {career['freelance']['end']}", 'heading')
    for index in [0, 2]:
        add('- ' + t['freelanceWork'][index], 'bullet')

    add(t['projects'].upper(), 'section')
    for project in data['projects']:
        p = project['content'][lang]
        year = f" | {project['year']}" if project.get('year') else ''
        add(f"{project['name']} | {t['status'][project['status']]}{year}", 'heading')
        website = {'en': 'Website', 'uz': 'Veb-sayt', 'ru': 'Сайт'}[lang]
        links = [link(project[key], label) for key, label in [('demo', website), ('play', 'Google Play'), ('telegram', 'Telegram')]
                 if project.get(key)]
        # Role is meaningful attribution; no invented metrics or ownership claims.
        contribution = ' ' + p['contribution'] if project['id'] != 'tarmoqda' else ''
        add(f"<b>{plain(p['role'])}.</b> {plain(p['description'] + contribution)} {' · '.join(links)}", markup=True)
        if project['id'] != 'pic2pdf':
            add(' · '.join(project['stack']), 'contact')

    add(t['skills'].upper(), 'section')
    android = ['Kotlin', 'Java', 'Android SDK', 'Jetpack Compose', 'Coroutines', 'Flow', 'Room', 'Retrofit', 'Hilt', 'Koin', 'Clean Architecture', 'MVVM', 'MVI']
    # Check selected skills against the website so accidental new claims fail.
    known = {skill for group in t['expertise'] for skill in group['items']}
    assert set(android) <= known
    add(' · '.join(android))
    beyond = ['Flutter', 'React', 'Next.js', 'TypeScript', 'Node.js', 'Go', 'Python', 'PostgreSQL', 'Docker', 'Linux', 'GitHub Actions']
    assert set(beyond) <= {skill for group in data['beyond'] for skill in group}
    add(f"<b>{plain(t['beyond'])}:</b> {plain(' · '.join(beyond))}", markup=True)

    add(t['educationHeading'].upper(), 'section')
    add(f"{t['degree']} | {career['education']['start']} - {career['education']['end']}", 'heading')
    add(t['university'])
    add(t['languages'].upper(), 'section')
    add(' | '.join(t['languageLevels']))
    add(t['availability'])

    doc = SimpleDocTemplate(str(output), pagesize=A4, rightMargin=40, leftMargin=40,
                            topMargin=29, bottomMargin=27, title=f"{profile['name']} - {t['title']}", author=profile['name'], lang=lang)
    doc.build(story)
    validate(output, data, lang)
    copyfile(output, ROOT / 'public' / output.name)
    # Preserve the older shared filename as an alias to the current Uzbek PDF.
    # The unmodified user-supplied source is archived outside the served files.
    if lang == 'uz':
        copyfile(output, ROOT / 'public/jamshidbek-boynazarov-resume.pdf')
    print(f'Updated {output.name}: one page, matching portfolio facts and public links.')


def main(default_lang='en'):
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--all', action='store_true', help='Rebuild English, Uzbek and Russian together')
    parser.add_argument('--font-dir', type=Path, default=Path('/System/Library/Fonts/Supplemental'))
    parser.add_argument('--check', action='store_true', help='Validate existing PDFs against the current portfolio')
    args = parser.parse_args()
    data = load_portfolio()
    for lang in ['en', 'uz', 'ru'] if args.all else [default_lang]:
        if args.check:
            validate(ROOT / f'public/jamshidbek-boynazarov-resume-{lang}.pdf', data, lang)
            print(f'PASS: {lang} résumé agrees with the portfolio.')
        else:
            build(data, lang, args.font_dir)
