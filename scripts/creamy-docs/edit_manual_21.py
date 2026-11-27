import re,sys,zipfile
import xml.etree.ElementTree as ET
z=zipfile.ZipFile('old.docx'); x=z.read('word/document.xml').decode('utf8')
ROW=r'<w:tr[ >].*?</w:tr>'; CELL=r'(<w:tc>)(<w:tcPr/>|<w:tcPr>.*?</w:tcPr>)(.*?)(</w:tc>)'
def txt(s): return ''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>',s))
def cells(r): return list(re.finditer(CELL,r,flags=re.S))
STAT={'Catchment area analysis template':'Catchment Area Analysis',
 'Site visit checklist (Friday':'Site Visit Checklist',
 'Site proposal form':'Site Proposal Form',
 'Lease legal review confirmation':'Lease Legal Review Confirmation',
 'Site evaluation checklist':'Site Evaluation Checklist',
 'Site visit report template':'Site Visit Report',
 'Lease summary template':'Lease Summary',
 'Site approval pack template':'Site Approval Pack',
 'Approval / rejection letter templates':'Site Decision Letters'}
count={}
def status(m):
    r=m.group(0); c=cells(r)
    if len(c)!=5: return r
    for ni,si in ((0,2),(1,3)):   # section table, Appendix A register
        name=txt(c[ni].group(0))
        key=next((k for k in STAT if name.startswith(k)),None)
        if key and txt(c[si].group(0))=='To be produced':
            cell=c[si].group(0); assert cell.count('>To be produced<')==1,cell[-300:]
            new=cell.replace('>To be produced<','>Built: %s v1.0, signed off<'%STAT[key])
            count[key]=count.get(key,0)+1
            return r[:c[si].start()]+new+r[c[si].end():]
    return r
x=re.sub(ROW,status,x,flags=re.S)
assert sorted(count)==sorted(STAT) and set(count.values())=={2},count
def tables(): return list(re.finditer(r'<w:tbl>.*?</w:tbl>',x,flags=re.S))
def rows_of(t): return list(re.finditer(ROW,t,flags=re.S))
def fill(shell,src):
    """Row shell (keeps shading and row settings) with the source row's cell contents."""
    s,d=cells(shell),cells(src); assert len(s)==len(d)==5
    out=shell
    for a,b in reversed(list(zip(s,d))):
        out=out[:a.start(3)]+b.group(3)+out[a.end(3):]
    return out
def rebuild(ti,new_src,shells):
    global x
    m=tables()[ti]; t=m.group(0); r=rows_of(t)
    body=''.join(fill(sh,s) for sh,s in zip(shells,new_src))
    t=t[:r[1].start()]+body+t[r[-1].end():]
    x=x[:m.start()]+t+x[m.end():]
name=lambda r,i=0: txt(cells(r)[i].group(0))
T=tables()
a=[m.group(0) for m in rows_of(T[25].group(0))]
b=[m.group(0) for m in rows_of(T[31].group(0))]
c=[m.group(0) for m in rows_of(T[263].group(0))]
assert name(a[1]).startswith('Site evaluation scorecard') and name(b[1])=='Site approval pack template'
pack=b[1]
# 31 first: rebuilding a later table leaves earlier table numbers unchanged
src=c[1:]
i=next(k for k,r in enumerate(src) if name(r,1)=='Site approval pack template')
j=next(k for k,r in enumerate(src) if name(r,0).startswith('2.1 '))
assert j<i
moved=src[:j]+[src[i]]+src[j:i]+src[i+1:]
rebuild(263,moved,c[1:])
rebuild(31,b[2:],b[1:len(b)-1])
extra=re.sub(r' w14:(paraId|textId)="[^"]*"','',a[2].split('<w:tc>')[0])+'<w:tc>'+a[2].split('<w:tc>',1)[1]
rebuild(25,[pack]+a[1:],a[1:]+[extra])
ET.fromstring(x.encode('utf8'))
ids=re.findall(r'w14:paraId="([^"]+)"',x)
old=re.findall(r'w14:paraId="([^"]+)"',z.read('word/document.xml').decode('utf8'))
dup=lambda l: len(l)-len(set(l))
print('duplicate paragraph ids old/new',dup(old),dup(ids))
for ti in (25,31,263):
    r=[m.group(0) for m in rows_of(tables()[ti].group(0))]
    pick=r if ti!=263 else r[28:43]
    print('TABLE',ti,len(r))
    for q in pick: print('  ',[txt(k.group(0)) for k in cells(q)][:4], 'shade' if 'fbf4ea' in q else '')
o=zipfile.ZipFile('new.docx','w',zipfile.ZIP_DEFLATED)
for info in z.infolist():
    o.writestr(info, x.encode('utf8') if info.filename=='word/document.xml' else z.read(info.filename))
o.close()
