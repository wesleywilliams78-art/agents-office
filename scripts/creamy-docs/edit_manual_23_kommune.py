# Live manual: mark the 2.3 kommune serveringsbevilling application guide rows as built (reads old.docx, writes new.docx).
import re,zipfile
import xml.etree.ElementTree as ET
z=zipfile.ZipFile('old.docx'); x=z.read('word/document.xml').decode('utf8')
ROW=r'<w:tr[ >].*?</w:tr>'; CELL=r'(<w:tc>)(<w:tcPr/>|<w:tcPr>.*?</w:tcPr>)(.*?)(</w:tc>)'
def txt(s): return ''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>',s))
BUILT='Built: Serveringsbevilling Application Guide v1.0, signed off'
KEY='Kommune serveringsbevilling application guide'
count=[0]
def status(m):
    r=m.group(0); c=list(re.finditer(CELL,r,flags=re.S))
    if len(c)!=5: return r
    for ni,si in ((0,2),(1,3)):   # section table, Appendix A register
        if txt(c[ni].group(0)).startswith(KEY) and txt(c[si].group(0))=='To be produced':
            cell=c[si].group(0); assert cell.count('>To be produced<')==1,cell[-300:]
            new=cell.replace('>To be produced<','>%s<'%BUILT)
            count[0]+=1
            print('row:',[txt(k.group(0)) for k in c][:4],'-> built')
            return r[:c[si].start()]+new+r[c[si].end():]
    return r
x=re.sub(ROW,status,x,flags=re.S)
assert count[0]==2,count
ET.fromstring(x.encode('utf8'))
o=zipfile.ZipFile('new.docx','w',zipfile.ZIP_DEFLATED)
for info in z.infolist():
    o.writestr(info, x.encode('utf8') if info.filename=='word/document.xml' else z.read(info.filename))
o.close()
