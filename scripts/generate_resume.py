"""Pass the original data science PDF as argument, then optionally a portfolio URL."""
from pathlib import Path
import sys, io, fitz
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._c_m_a_p import CmapSubtable
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as RLFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit

source=fitz.open(sys.argv[1])
url=sys.argv[2] if len(sys.argv)>2 else 'https://virendra-kshirsagar.sunlitcrow32768.chatgpt.site'
# Reuse the original document's Times New Roman glyphs and Unicode mapping.
chars={}
for ref,_,_,base,*_ in source[0].get_fonts():
    if 'TimesNewRoman' not in base: continue
    style='B' if 'Bold' in base else 'R'
    font=TTFont(io.BytesIO(source.extract_font(ref)[3]))
    mapping={c[0]:font.getGlyphName(c[1]) for s in source[0].get_texttrace() if s['font'] in base for c in s['chars']}
    chars[style]=set(map(chr,mapping))
    table=CmapSubtable.newSubtable(4)
    table.platformID,table.platEncID,table.language,table.cmap=3,1,0,mapping
    font['cmap'].tables=[table]
    buf=io.BytesIO()
    font.save(buf)
    buf.seek(0)
    pdfmetrics.registerFont(RLFont(style,buf))

target=Path(__file__).resolve().parents[1]/'public'/'Virendra_Kshirsagar_Resume.pdf'
w,h=A4
c=Canvas(str(target),pagesize=A4,initialFontName='R')
c.setTitle('Virendra Kshirsagar - AI and Data Science')
c.setAuthor('Virendra Kshirsagar')
m=37
y=h-44
def width(t,f='R',size=10.8):return pdfmetrics.stringWidth(t,f,size)
def write(t,x=m,f='R',size=10.8,color='#141414'):
    assert not set(t)-chars[f],(t,set(t)-chars[f])
    assert x+width(t,f,size)<=w-m+1,t
    c.setFillColor(color)
    c.setFont(f,size)
    c.drawString(x,y,t)
def body(t):
    global y
    for line in simpleSplit(t,'R',10.8,w-2*m):
        write(line)
        y-=14
def heading(t):
    global y
    y-=10
    write(t,m,'B',13)
    c.setLineWidth(.55)
    c.line(m,y-3,w-m,y-3)
    y-=19
def title(t,right=''):
    global y
    y-=4
    write(t,m,'B',11.4)
    write(right,w-m-width(right))
    y-=14.5
def links(pairs):
    global y
    gap=17
    x=(w-sum(width(t) for t,_ in pairs)-gap*(len(pairs)-1))/2
    for t,link in pairs:
        write(t,x,color='#183f60' if link else '#141414')
        if link:
            c.linkURL(link,(x,y-2,x+width(t),y+10),relative=0)
            c.setLineWidth(.35)
            c.line(x,y-2,x+width(t),y-2)
        x+=width(t)+gap
    y-=14
name='Virendra Kshirsagar'
write(name,(w-width(name,'B',22))/2,'B',22)
y-=19
links([('Pune, India',''),('virendra04032004@gmail.com','mailto:virendra04032004@gmail.com'),('99752 48468','tel:+919975248468')])
links([('Portfolio',url),('github.com/virendra04032004','https://github.com/virendra04032004'),('linkedin.com/in/virendra-kshirsagar','https://www.linkedin.com/in/virendra-kshirsagar')])
heading('Summary')
body('AI and Data Science graduate with experience in Python, SQL and full-stack development. Built an AutoML platform, a clustering experiment and a launcher for Android televisions.')
heading('Education')
title('Maharashtra Institute of Technology, Chhatrapati Sambhajinagar','2022 - 2026')
body('B.Tech in Artificial Intelligence and Data Science, CGPA 8.38/10')
body('Bright Star High School, Udgir, Maharashtra, Class 10, 96.4% (2020)')
heading('Technical Skills')
body('Languages and libraries: Python, SQL, JavaScript, Kotlin, Pandas, NumPy, Scikit-learn, PyCaret, H2O.ai, Auto-sklearn')
body('Machine learning: Data cleaning, exploratory analysis, model evaluation, hyperparameter tuning, LLMs, RAG')
body('Software and tools: React, Node.js, Express, PostgreSQL, MongoDB, SQLite, Git, GitHub, Docker, Postman')
heading('Experience')
title('Pinnacle Technologies - Intern','2026, 6 months')
body('Built full-stack applications with React, Node.js, Express and MongoDB. Optimized API calls and database access to improve how data reached the user interface.')
title('Naviotech Technologies - Intern','February - April 2026')
body('Built responsive React interfaces for a task manager and an expense tracker, organizing user inputs into structured records for tracking and analysis.')
title('IIT Delhi - Python Intern','March - May 2023')
body('Developed a banking application with Python, Tkinter and SQLite under the guidance of Dr. Lalan Kumar. Tested transaction handling with more than 100 simulated transactions.')
heading('Projects')
title('Dynamic AutoML Platform','2025 - 2026')
body('Built a Python workflow for exploratory analysis, preprocessing, model comparison and hyperparameter tuning with Scikit-learn and PyCaret. Connected the training workflow to a web interface for generating predictions.')
title('AURA TV and AURA Discover','2026')
body('Built a custom launcher for Android televisions in Kotlin with remote navigation and app-specific backgrounds. Designed a knockout tournament that narrows eight titles to one choice in seven decisions, backed by a curated catalogue of 120 titles.')
title('K-Means Clustering Experiment','2026')
body('Implemented K-means in JavaScript for 240 points in three dimensions. Users can choose two to six clusters, step through centroid updates and track the SSE metric as the algorithm converges.')
title('Teacher Resource Management System','2024 - 2025')
body('Built a React and Node.js application for schedules, assignments and announcements. Used MongoDB and Socket.IO for real-time communication between more than 50 users.')
heading('Courses and Certifications')
for item in ['Intermediate Machine Learning, Kaggle (2026)','Data Analytics Essentials, Cisco Networking Academy (2026)','Web Development Training Program, Naviotech Solution Pvt Ltd (2026)','Deep Learning, IIT Ropar, NPTEL (2025)','Mini-Tab Data Analytics, Infosys Springboard (2024)','Prompt Engineering, Infosys Springboard (2023)']:
    body(item)
print('Bottom margin',y+13)
assert y>12
c.save()
