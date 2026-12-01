"""Prepare the public portfolio résumé with ReportLab, outside the Netlify build."""

import argparse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def resume():
    from reportlab.lib import colors
    from reportlab.lib.pagesizes import letter
    from reportlab.lib.styles import ParagraphStyle
    from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate

    destination = ROOT / "public/downloads/preston-wimberly-resume.pdf"
    destination.parent.mkdir(exist_ok=True)
    blue = "#39566a"
    body = ParagraphStyle(
        "Body", fontName="Helvetica", fontSize=10.5, leading=14,
        textColor=colors.HexColor("#252624"), spaceAfter=3,
    )
    name = ParagraphStyle(
        "Name", parent=body, fontName="Times-Roman", fontSize=36, leading=39,
    )
    title = ParagraphStyle(
        "Title", parent=body, fontName="Helvetica-Bold", fontSize=12, leading=17,
        textColor=colors.HexColor(blue),
    )
    intro = ParagraphStyle(
        "Intro", parent=body, fontName="Times-Roman", fontSize=14, leading=18,
        spaceBefore=7, spaceAfter=3,
    )
    section = ParagraphStyle(
        "Section", parent=body, fontName="Times-Roman", fontSize=18, leading=21,
        textColor=colors.HexColor(blue), spaceBefore=11, spaceAfter=5,
        keepWithNext=True,
    )
    company = ParagraphStyle(
        "Company", parent=body, fontName="Helvetica-Bold", fontSize=11.5,
        leading=15, spaceBefore=6, spaceAfter=0, keepWithNext=True,
    )
    role = ParagraphStyle(
        "Role", parent=body, fontSize=10, leading=13, spaceAfter=3,
        keepWithNext=True,
    )
    bullet = ParagraphStyle(
        "Bullet", parent=body, leftIndent=12, bulletIndent=1,
        bulletFontName="Helvetica", bulletFontSize=10,
    )
    story = []

    def add(text, style=body):
        story.append(Paragraph(text, style))

    def point(text):
        story.append(Paragraph(text, bullet, bulletText="•"))

    def link(text, url):
        return f'<link href="{url}" color="{blue}"><u>{text}</u></link>'

    portfolio = "https://work.prestonwimberly.com/"
    email = "preston.wimberly@gmail.com"
    add("Preston Wimberly", name)
    add("Creative Director", title)
    add(f'{link(email, f"mailto:{email}")}  ·  {link("work.prestonwimberly.com", portfolio)}')
    add("San Marcos, Texas · Planning to relocate to Salt Lake City, Utah")
    story.append(HRFlowable(width="100%", thickness=0.6, color=colors.HexColor(blue),
                            spaceBefore=6, spaceAfter=3))
    add("I lead projects from the first interviews through launch. My writing, photography "
        "and design span airport communications, guitar building and music history.", intro)

    add("Experience", section)
    add("Texas Aviation Partners", company)
    add("Marketing and Operations Coordinator · 2022–present", role)
    point("Led the website redesign and launch. Wrote " +
          link("service pages", "https://texasaviationpartners.com/capabilities/") +
          " and organized navigation "
          "around airport management, development and advisory work.")
    point("Created " + link("Field Notes", "https://texasaviationpartners.com/insights/") +
          " for company and airport news. Coordinated content and technical "
          "reviews with leadership, airport staff and project partners.")
    point("Wrote executive briefings and a " +
          link("leadership profile", "https://texasaviationpartners.com/about/jim-wimberly/") +
          ". Created the airport’s "
          "print advertisement for the Texas Capital Airshow souvenir program.")
    add("Wimberly Custom Guitars", company)
    add("Founder, creative direction and instrument building · 2019–present", role)
    point("Named the models, wrote the product copy and photographed the Jack. Designed the "
          "workshop website so players can compare models and join the Jack’s build waitlist.")
    add("Salt Lake City School District", company)
    add("Elementary Orchestra Teacher (long-term substitute) · January 2021–May 2022", role)
    point("Taught elementary orchestra across six schools and coordinated concerts with school staff.")
    add("Texas Monthly", company)
    add("Account Manager, Prime Properties advertising · 2008–2011", role)
    point("Wrote print advertising proposals and coordinated clients, art and marketing teams "
          "through production deadlines.")

    add("Selected work", section)
    add(link("Texas Aviation Partners", portfolio + "work/texas-aviation-partners/") +
        "  ·  Website redesign, leadership profile and published print ad")
    add(link("The Jack", "https://wimberlycustomguitars.com/the-jack") +
        "  ·  Product copy and photography for Wimberly Custom Guitars")
    add(link("Willie in Las Vegas", "https://thewildfeathersband.com/field-notes/willie-in-las-vegas/") +
        "  ·  A firsthand essay from my years as a founding guitarist with The Wild Feathers")

    add("Education and tools", section)
    add("The University of Texas at Austin · B.S. in Communication Studies, 2007")
    add("Web publishing, on-page SEO, accessibility checks, Squarespace, HTML and CSS fundamentals")

    document = SimpleDocTemplate(
        str(destination), pagesize=letter, rightMargin=43, leftMargin=43,
        topMargin=30, bottomMargin=30, title="Preston Wimberly | Creative Director",
        author="Preston Wimberly", lang="en-US",
    )
    document.build(story)
    print(destination)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("mode", choices=["resume"])
    parser.parse_args()
    resume()
