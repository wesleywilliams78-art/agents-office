# Live manual: mark the 2.2 maintenance schedule template and 5.6 preventive schedule rows as built (one file) (reads old.docx, writes new.docx).
import re,zipfile
import xml.etree.ElementTree as ET
z=zipfile.ZipFile('old.docx'); x=z.read('word/document.xml').decode('utf8')
ROW=r'<w:tr[ >].*?</w:tr>'; CELL=r'(<w:tc>)(<w:tcPr/>|<w:tcPr>.*?</w:tcPr>)(.*?)(</w:tc>)'
def txt(s): return ''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>',s))
STAT={'Equipment maintenance schedule template':'Equipment Maintenance Schedule',
 'Preventive maintenance schedule (per item)':'Equipment Maintenance Schedule'}
count={}
def status(m):
    r=m.group(0); c=list(re.finditer(CELL,r,flags=re.S))
    if len(c)!=5: return r
    for ni,si in ((0,2),(1,3)):   # section table, Appendix A register
        name=txt(c[ni].group(0))
        key=next((k for k in STAT if name.startswith(k)),None)
        if key and txt(c[si].group(0))=='To be produced':
            cell=c[si].group(0); assert cell.count('>To be produced<')==1,cell[-300:]
            new=cell.replace('>To be produced<','>Built: %s v1.0, signed off<'%STAT[key])
            count[key]=count.get(key,0)+1
            print('row:',[txt(k.group(0)) for k in c][:4],'->',STAT[key])
            return r[:c[si].start()]+new+r[c[si].end():]
    return r
x=re.sub(ROW,status,x,flags=re.S)
assert sorted(count)==sorted(STAT) and set(count.values())=={2},count
ET.fromstring(x.encode('utf8'))
o=zipfile.ZipFile('new.docx','w',zipfile.ZIP_DEFLATED)
for info in z.infolist():
    o.writestr(info, x.encode('utf8') if info.filename=='word/document.xml' else z.read(info.filename))
o.close()
