import os
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

def generate():
    pdf_path = r"C:\Users\akash\.gemini\antigravity\scratch\portfolio-react\public\assets\Akash_Singh_Resume.pdf"
    
    # Ensure directory exists
    os.makedirs(os.path.dirname(pdf_path), exist_ok=True)
    
    doc = SimpleDocTemplate(pdf_path, pagesize=letter,
                            rightMargin=40, leftMargin=40,
                            topMargin=40, bottomMargin=40)
    
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'NameTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=colors.HexColor("#1e1b4b"),
        alignment=1 # Center
    )
    
    subtitle_style = ParagraphStyle(
        'ContactSub',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor("#4b5563"),
        alignment=1 # Center
    )
    
    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor("#1e1b4b"),
        spaceBefore=12,
        spaceAfter=4,
        keepWithNext=True
    )
    
    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=13,
        textColor=colors.HexColor("#1f2937")
    )
    
    bullet_style = ParagraphStyle(
        'Bullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=12.5,
        textColor=colors.HexColor("#374151"),
        leftIndent=15,
        firstLineIndent=-10,
        spaceAfter=3
    )

    story = []
    
    # Header
    story.append(Paragraph("AKASH", title_style))
    story.append(Spacer(1, 4))
    story.append(Paragraph("Ghazipur, Uttar Pradesh | +91 8573686669 | akash_cs20@gla.ac.in", subtitle_style))
    story.append(Paragraph("LinkedIn: linkedin.com/in/akash-singh-6928203051 | GitHub: github.com/Akashsgh", subtitle_style))
    story.append(Spacer(1, 8))
    
    # Divider line
    story.append(Table([[""]], colWidths=[532], rowHeights=[1], style=TableStyle([
        ('LINEBELOW', (0,0), (-1,-1), 1.5, colors.HexColor("#1e1b4b")),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
    ])))
    story.append(Spacer(1, 10))
    
    # Education Section
    story.append(Paragraph("EDUCATION", section_heading))
    edu_data = [
        [Paragraph("<b>B.Tech – Computer Science Engineering</b>, GLA University, Mathura", body_style), Paragraph("June 2027", body_style), Paragraph("CGPA: 65%", body_style)],
        [Paragraph("<b>Intermediate (12th)</b> – Raj Public English School, Varanasi", body_style), Paragraph("May 2023", body_style), Paragraph("65%", body_style)],
        [Paragraph("<b>High School (10th)</b> – Blossom Academic School, Ghazipur", body_style), Paragraph("May 2020", body_style), Paragraph("73.8%", body_style)]
    ]
    t = Table(edu_data, colWidths=[360, 90, 82])
    t.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t)
    story.append(Spacer(1, 10))
    
    # Technical Skills
    story.append(Paragraph("TECHNICAL SKILLS", section_heading))
    skills = [
        ("Programming:", "Java (Data Structures & Algorithms)"),
        ("Frontend:", "HTML5, CSS3, JavaScript, Responsive Web Design"),
        ("Backend:", "Node.js, Express.js, REST APIs"),
        ("Database:", "SQL (MySQL)"),
        ("Tools:", "Git & GitHub, VS Code"),
        ("Deployment / Others:", "Docker (basic), Linux (basic)"),
        ("Soft Skills:", "Communication, Teamwork, Leadership")
    ]
    skills_data = []
    for category, detail in skills:
        skills_data.append([Paragraph(f"<b>{category}</b>", body_style), Paragraph(detail, body_style)])
    t_skills = Table(skills_data, colWidths=[130, 402])
    t_skills.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t_skills)
    story.append(Spacer(1, 10))
    
    # Projects
    story.append(Paragraph("PROJECTS", section_heading))
    
    # Project 1
    story.append(Paragraph("<b>PG Search Web Application</b> (Feb 2025 – Mar 2025)", body_style))
    story.append(Paragraph("• Built a full stack web application to search and filter PG/hostel listings.", bullet_style))
    story.append(Paragraph("• Developed backend using Node.js + Express.js and implemented REST APIs.", bullet_style))
    story.append(Paragraph("• Implemented search & filtering system (location, rent, facilities).", bullet_style))
    story.append(Paragraph("• Stored and fetched listings using SQL database.", bullet_style))
    story.append(Paragraph("• Designed responsive UI for better user experience.", bullet_style))
    story.append(Paragraph("<i>Tech Stack: HTML, CSS, JavaScript, Node.js, Express.js, SQL</i>", bullet_style))
    story.append(Spacer(1, 6))
    
    # Project 2
    story.append(Paragraph("<b>Vulnerability Scanner Web App (Demo Project)</b> (Jun 2025 – Jul 2025)", body_style))
    story.append(Paragraph("• Built a web project to understand web application security and secure coding.", bullet_style))
    story.append(Paragraph("• Created demo modules for input validation and basic SQL injection learning.", bullet_style))
    story.append(Paragraph("• Implemented safer coding practices like validation and sanitization.", bullet_style))
    story.append(Paragraph("<i>Tech Stack: JavaScript, Node.js, Express.js</i>", bullet_style))
    story.append(Spacer(1, 10))
    
    # Training Experience
    story.append(Paragraph("TRAINING EXPERIENCE", section_heading))
    story.append(Paragraph("<b>Job Oriented Value-Added Course</b> – GLA University (Jun 2025 – Jul 2025)", body_style))
    story.append(Paragraph("• Learned Linux basics, Docker fundamentals and web security basics.", bullet_style))
    story.append(Paragraph("• Built practical web-based project using JavaScript and backend tools.", bullet_style))
    story.append(Spacer(1, 10))
    
    # Certifications
    story.append(Paragraph("CERTIFICATIONS", section_heading))
    story.append(Paragraph("• Java Programming & Java DSA – Infosys Springboard", bullet_style))
    story.append(Paragraph("• Advanced Cybersecurity & Bug Bounty Bootcamp with Real-World Projects", bullet_style))
    story.append(Spacer(1, 10))
    
    # Co-Curricular Activities
    story.append(Paragraph("CO-CURRICULAR ACTIVITIES", section_heading))
    story.append(Paragraph("• Coordinated SRIJAN (Cultural Fest, GLA University) – Sept 2024", bullet_style))
    story.append(Spacer(1, 10))
    
    # Declaration
    story.append(Paragraph("DECLARATION", section_heading))
    story.append(Paragraph("I hereby declare that all the above information is true and correct to the best of my knowledge.", body_style))
    
    doc.build(story)
    print("PDF generated successfully.")

if __name__ == '__main__':
    generate()
