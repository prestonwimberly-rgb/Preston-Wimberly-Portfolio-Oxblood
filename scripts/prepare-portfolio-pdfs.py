"""Prepare the public portfolio résumé with ReportLab, outside the Netlify build."""

import argparse
from html import escape
from io import BytesIO
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def register_font(name, family, weight):
    from fontTools.ttLib import TTFont
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont as ReportLabFont

    # Unpack the site's licensed WOFF face in memory for ReportLab's TrueType reader.
    files = ROOT / "node_modules/@fontsource" / family / "files"
    stream = BytesIO()
    with TTFont(files / f"{family}-latin-{weight}-normal.woff", recalcTimestamp=False) as font:
        font.flavor = None
        font.save(stream)
    stream.seek(0)
    pdfmetrics.registerFont(ReportLabFont(name, stream))


def resume():
    from reportlab.lib import colors
    from reportlab.lib.enums import TA_RIGHT
    from reportlab.lib.pagesizes import letter
    from reportlab.lib.styles import ParagraphStyle
    from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Table

    register_font("Archivo", "archivo", 400)
    register_font("ArchivoBold", "archivo", 700)
    register_font("ArchivoBlack", "archivo", 900)
    register_font("Newsreader", "newsreader", 400)
    register_font("PlexMono", "ibm-plex-mono", 400)

    destination = ROOT / "public/downloads/preston-wimberly-resume.pdf"
    destination.parent.mkdir(exist_ok=True)
    blue = "#39566a"
    body = ParagraphStyle(
        "Body", fontName="Archivo", fontSize=10.75, leading=14,
        textColor=colors.HexColor("#252624"),
    )
    name = ParagraphStyle(
        "Name", parent=body, fontName="ArchivoBlack", fontSize=34, leading=38,
    )
    title = ParagraphStyle(
        "Title", parent=body, fontName="Newsreader", fontSize=19, leading=23,
        textColor=colors.HexColor(blue),
    )
    contact = ParagraphStyle("Contact", parent=body, alignment=TA_RIGHT, leading=16)
    section = ParagraphStyle(
        "Section", parent=title, leading=22, spaceBefore=9, spaceAfter=5,
    )
    company = ParagraphStyle(
        "Company", parent=body, fontName="ArchivoBold", fontSize=12, leading=16,
    )
    dates = ParagraphStyle(
        "Dates", parent=contact, fontName="PlexMono", fontSize=9, leading=11,
        textColor=colors.HexColor(blue),
    )
    bullet = ParagraphStyle(
        "Bullet", parent=body, leftIndent=12, bulletIndent=1, spaceBefore=2,
        bulletFontName="Archivo", bulletFontSize=11, bulletColor=colors.HexColor(blue),
    )
    story = []

    def pair(left, right, right_width, space_before=0):
        story.append(Table(
            [[left, right]], colWidths=["*", right_width], spaceBefore=space_before,
            style=[("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                   ("TOPPADDING", (0, 0), (-1, -1), 0),
                   ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                   ("LEFTPADDING", (0, 0), (-1, -1), 0),
                   ("RIGHTPADDING", (0, 0), (-1, -1), 0)],
        ))

    def heading(text):
        story.append(HRFlowable(width="100%", thickness=0.6, color=colors.HexColor(blue),
                                spaceBefore=14))
        story.append(Paragraph(text, section))

    def position(employer, role, period):
        label = f'{employer} <font name="Archivo" size="10.25">· {role}</font>'
        pair(Paragraph(label, company), Paragraph(period, dates), 102, space_before=8)

    def point(text):
        story.append(Paragraph(text, bullet, bulletText="•"))

    def link(text, url):
        return f'<link href="{url}" color="{blue}"><u>{text}</u></link>'

    portfolio = "https://work.prestonwimberly.com/"
    email = "preston.wimberly@gmail.com"
    headline = "Creative Director & Producer"
    pair(
        [Paragraph("Preston Wimberly", name), Paragraph(escape(headline), title)],
        [Paragraph(link(email, f"mailto:{email}"), contact),
         Paragraph(link("work.prestonwimberly.com", portfolio), contact)],
        164,
    )
    story.append(Paragraph("Salt Lake City, Utah", body))

    heading("Brand and communications")
    position("Texas Aviation Partners", "Marketing and Operations Coordinator", "2022–present")
    point("Led the " + link("website redesign", portfolio + "work/texas-aviation-partners/") +
          " and launch. Wrote the service pages and photographed the airfields. "
          "The City of San Marcos featured the site in its City Manager’s Weekly Report.")
    point("Created " + link("Field Notes", "https://texasaviationpartners.com/insights/") +
          " and wrote a " + link("profile of TAP’s president", "https://texasaviationpartners.com/about/jim-wimberly/") +
          " about his years at Southwest Airlines.")
    point("Wrote and designed San Marcos Regional Airport’s " +
          link("print ad", portfolio + "work/texas-aviation-partners/#case-print-title") +
          " for the Texas Capital Airshow program.")

    position("Wimberly Custom Guitars", "Founder, creative direction and instrument building", "2019–present")
    point("Named the models, photographed " + link("The Jack", "https://wimberlycustomguitars.com/the-jack") +
          " and wrote the product pages. Designed the workshop website so players can "
          "compare models and join the Jack’s build waitlist.")

    position("The Wild Feathers Archive", "Independent writer and editor", "2025–2026")
    point("Built a " + link("searchable archive", "https://thewildfeathersband.com/shows/") +
          " of 410 performance records. Wrote " +
          link("“Willie in Las Vegas”", "https://thewildfeathersband.com/field-notes/willie-in-las-vegas/") +
          " and other firsthand essays, linking them to tour dates, photographs and sources.")

    heading("Touring and recording")
    position("Jamestown Revival", "Touring Musician", "2016–2020")
    point("Played guitar and pedal steel and sang harmony on U.S. tours that included Red Rocks and Farm Aid.")
    point("Recorded pedal steel on " + link("“Golden Age”", "https://prestonwimberly.com/#golden-age") +
          " from the 2018 album " +
          link("Live from Largo at the Coronet Theatre",
               "https://music.apple.com/us/album/live-from-largo-at-the-coronet-theatre/1474633089") + ".")

    position("The Wild Feathers", "Lead Guitarist and Recording Artist", "2011–2015")
    point("Toured the U.S. and Europe as a founding member. Opened for Paul Simon, Bob Dylan and Willie Nelson.")
    point("Played on the band’s first two Warner Bros. albums and contributed to photography and album artwork.")
    point("Co-wrote “Don’t Ask Me to Change” and “On My Way” for " +
          link("Lonely Is a Lifetime", "https://music.apple.com/us/album/lonely-is-a-lifetime/1059072450") +
          ", released in 2016.")

    heading("Additional experience")
    position("Salt Lake City School District", "Elementary Orchestra Teacher (long-term substitute)",
             "Jan 2021–May 2022")
    point("Taught orchestra at six elementary schools and prepared students for their year-end concert.")

    position("Texas Monthly", "Account Manager, Prime Properties advertising", "2008–2011")
    point("Pitched multi-issue print campaigns to ranch and real estate advertisers. Worked with clients "
          "and the magazine’s art team to get copy and photographs to press.")

    heading("Education and tools")
    story.append(Paragraph("The University of Texas at Austin · B.S. in Communication Studies, 2007", body))
    story.append(Paragraph("Photoshop, Lightroom, Figma, Squarespace, on-page SEO, HTML and CSS fundamentals", body))

    pdf = BytesIO()
    document = SimpleDocTemplate(
        pdf, pagesize=letter, rightMargin=40, leftMargin=40,
        topMargin=29, bottomMargin=29, title=f"Preston Wimberly | {headline}",
        author="Preston Wimberly", lang="en-US",
        subject="Brand and communications, touring and recording",
    )
    document.build(story)
    if document.page != 1:
        raise ValueError("The portfolio links promise a one-page résumé.")
    destination.write_bytes(pdf.getvalue())
    print(destination)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("mode", choices=["resume"])
    parser.parse_args()
    resume()
