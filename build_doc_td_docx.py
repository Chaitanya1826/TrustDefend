"""
Converts doc_TD.md into an enterprise-grade Word document (doc_TD.docx)
with 1-inch margins, navy headers, styled tables, code blocks, and callouts.
"""

import os
import re
import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

MD_FILE = r"C:\Users\chait\.gemini\antigravity-ide\scratch\TrustDefend\doc_TD.md"
DOCX_FILE = r"C:\Users\chait\.gemini\antigravity-ide\scratch\TrustDefend\doc_TD.docx"

# Color Palette
COLOR_PRIMARY_NAVY = RGBColor(27, 54, 93)     # #1B365D
COLOR_SECONDARY_BLUE = RGBColor(46, 91, 136)   # #2E5B88
COLOR_DARK_NEUTRAL = RGBColor(51, 51, 51)     # #333333
COLOR_MUTED_GRAY = RGBColor(102, 102, 102)    # #666666
HEX_PRIMARY_NAVY = "1B365D"
HEX_ALT_ROW = "F2F4F8"
HEX_CODE_BG = "F8F9FA"
HEX_BORDER = "CCCCCC"

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcMar = OxmlElement('w:tcMar')
    for m, val in [('top', top), ('bottom', bottom), ('left', left), ('right', right)]:
        node = OxmlElement(f'w:{m}')
        node.set(qn('w:w'), str(val))
        node.set(qn('w:type'), 'dxa')
        tcMar.append(node)
    tcPr.append(tcMar)

def set_cell_background(cell, hex_color):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    tcPr.append(shd)

def set_cell_borders(cell, color=HEX_BORDER, sz="4", val="single"):
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        f'  <w:top w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'  <w:left w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'  <w:bottom w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'  <w:right w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'</w:tcBorders>'
    )
    tcPr.append(borders)

def add_styled_paragraph(doc, text, style_type='body'):
    p = doc.add_paragraph()
    p.paragraph_format.line_spacing = 1.15
    p.paragraph_format.space_after = Pt(6)

    if style_type == 'h1':
        p.paragraph_format.space_before = Pt(16)
        p.paragraph_format.space_after = Pt(8)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.bold = True
        run.font.name = 'Calibri'
        run.font.size = Pt(18)
        run.font.color.rgb = COLOR_PRIMARY_NAVY
    elif style_type == 'h2':
        p.paragraph_format.space_before = Pt(12)
        p.paragraph_format.space_after = Pt(6)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.bold = True
        run.font.name = 'Calibri'
        run.font.size = Pt(14)
        run.font.color.rgb = COLOR_SECONDARY_BLUE
    elif style_type == 'h3':
        p.paragraph_format.space_before = Pt(8)
        p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.bold = True
        run.font.name = 'Calibri'
        run.font.size = Pt(12)
        run.font.color.rgb = COLOR_DARK_NEUTRAL
    elif style_type == 'code':
        p.paragraph_format.space_before = Pt(4)
        p.paragraph_format.space_after = Pt(4)
        run = p.add_run(text)
        run.font.name = 'Consolas'
        run.font.size = Pt(9.5)
        run.font.color.rgb = COLOR_DARK_NEUTRAL
    elif style_type == 'bullet':
        p.paragraph_format.left_indent = Inches(0.25)
        p.paragraph_format.space_after = Pt(3)
        # Handle bold formatting in bullet text
        parts = re.split(r'(\*\*.*?\*\*)', text)
        for part in parts:
            if part.startswith('**') and part.endswith('**'):
                r = p.add_run(part[2:-2])
                r.bold = True
            else:
                r = p.add_run(part)
            r.font.name = 'Calibri'
            r.font.size = Pt(11)
            r.font.color.rgb = COLOR_DARK_NEUTRAL
    else: # normal body
        parts = re.split(r'(\*\*.*?\*\*|\`.*?\`|\$.*?\$)', text)
        for part in parts:
            if part.startswith('**') and part.endswith('**'):
                r = p.add_run(part[2:-2])
                r.bold = True
            elif part.startswith('`') and part.endswith('`'):
                r = p.add_run(part[1:-1])
                r.font.name = 'Consolas'
                r.font.size = Pt(10)
            elif part.startswith('$') and part.endswith('$'):
                r = p.add_run(part[1:-1])
                r.font.name = 'Cambria Math'
                r.italic = True
            else:
                r = p.add_run(part)
            r.font.name = 'Calibri'
            r.font.size = Pt(11)
            r.font.color.rgb = COLOR_DARK_NEUTRAL
    return p

def convert_md_to_docx():
    print(f"Reading {MD_FILE}...")
    with open(MD_FILE, 'r', encoding='utf-8') as f:
        md_text = f.read()

    doc = Document()

    # Configure Margins: 1 inch (72pt)
    for section in doc.sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)
        section.page_width = Inches(8.5)
        section.page_height = Inches(11.0)

    lines = md_text.split('\n')
    i = 0
    total_lines = len(lines)

    in_code_block = False
    code_buffer = []

    in_table = False
    table_lines = []

    while i < total_lines:
        line = lines[i]

        # Handle Code Blocks
        if line.strip().startswith('```'):
            if in_code_block:
                # End of code block
                in_code_block = False
                code_text = '\n'.join(code_buffer)
                for c_line in code_buffer:
                    add_styled_paragraph(doc, c_line, 'code')
                code_buffer = []
            else:
                # Start of code block
                in_code_block = True
                code_buffer = []
            i += 1
            continue

        if in_code_block:
            code_buffer.append(line)
            i += 1
            continue

        # Handle Tables
        if line.strip().startswith('|') and line.strip().endswith('|'):
            table_lines.append(line.strip())
            i += 1
            # Check if next line continues table
            while i < total_lines and lines[i].strip().startswith('|') and lines[i].strip().endswith('|'):
                table_lines.append(lines[i].strip())
                i += 1
            
            # Process table_lines
            if len(table_lines) >= 2:
                # Filter out separator line | :--- | :--- |
                header_line = table_lines[0]
                content_lines = [l for l in table_lines[1:] if not re.match(r'^\|[\s\:\-]+(?:\|[\s\:\-]+)*\|$', l)]
                
                header_cells = [c.strip() for c in header_line.split('|')[1:-1]]
                num_cols = len(header_cells)
                
                table = doc.add_table(rows=len(content_lines) + 1, cols=num_cols)
                table.alignment = WD_TABLE_ALIGNMENT.CENTER
                table.autofit = True

                # Format Header Row
                hdr_row = table.rows[0]
                for col_idx, cell_text in enumerate(header_cells):
                    cell = hdr_row.cells[col_idx]
                    set_cell_background(cell, HEX_PRIMARY_NAVY)
                    set_cell_borders(cell)
                    set_cell_margins(cell, top=120, bottom=120, left=150, right=150)
                    cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
                    p = cell.paragraphs[0]
                    p.paragraph_format.space_before = Pt(2)
                    p.paragraph_format.space_after = Pt(2)
                    clean_header = cell_text.replace('**', '')
                    run = p.add_run(clean_header)
                    run.bold = True
                    run.font.name = 'Calibri'
                    run.font.size = Pt(10)
                    run.font.color.rgb = RGBColor(255, 255, 255)

                # Format Content Rows
                for row_idx, r_line in enumerate(content_lines):
                    r_cells = [c.strip() for c in r_line.split('|')[1:-1]]
                    row = table.rows[row_idx + 1]
                    bg_color = HEX_ALT_ROW if row_idx % 2 == 1 else "FFFFFF"
                    for col_idx in range(num_cols):
                        cell_text = r_cells[col_idx] if col_idx < len(r_cells) else ""
                        cell = row.cells[col_idx]
                        set_cell_background(cell, bg_color)
                        set_cell_borders(cell)
                        set_cell_margins(cell, top=80, bottom=80, left=120, right=120)
                        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
                        p = cell.paragraphs[0]
                        p.paragraph_format.space_before = Pt(2)
                        p.paragraph_format.space_after = Pt(2)
                        p.paragraph_format.line_spacing = 1.05
                        
                        # Handle bold in table cells
                        parts = re.split(r'(\*\*.*?\*\*)', cell_text)
                        for part in parts:
                            if part.startswith('**') and part.endswith('**'):
                                r = p.add_run(part[2:-2])
                                r.bold = True
                            else:
                                r = p.add_run(part)
                            r.font.name = 'Calibri'
                            r.font.size = Pt(9.5)
                            r.font.color.rgb = COLOR_DARK_NEUTRAL

                # Space after table
                p_spacer = doc.add_paragraph()
                p_spacer.paragraph_format.space_after = Pt(6)

            table_lines = []
            continue

        # Skip horizontal dividers
        if line.strip() in ['---', '***', '___']:
            i += 1
            continue

        # Skip empty lines
        if not line.strip():
            i += 1
            continue

        # Headings
        if line.startswith('# '):
            add_styled_paragraph(doc, line[2:].strip(), 'h1')
        elif line.startswith('## '):
            add_styled_paragraph(doc, line[3:].strip(), 'h2')
        elif line.startswith('### '):
            add_styled_paragraph(doc, line[4:].strip(), 'h3')
        elif line.startswith('#### '):
            add_styled_paragraph(doc, line[5:].strip(), 'h3')
        elif line.strip().startswith('- ') or line.strip().startswith('* '):
            bullet_text = line.strip()[2:].strip()
            add_styled_paragraph(doc, bullet_text, 'bullet')
        elif re.match(r'^\d+\.\s+', line.strip()):
            num_text = line.strip()
            add_styled_paragraph(doc, num_text, 'bullet')
        else:
            add_styled_paragraph(doc, line.strip(), 'body')

        i += 1

    print(f"Saving compiled Word document to {DOCX_FILE}...")
    doc.save(DOCX_FILE)
    print("Done! Document successfully generated.")

if __name__ == "__main__":
    convert_md_to_docx()

