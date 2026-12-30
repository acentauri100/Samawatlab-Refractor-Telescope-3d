import cadquery as cq, json
from pathlib import Path
out=Path('build/STEP');out.mkdir(exist_ok=True)
def build(o):
 op,*data=o
 if op=='c':
  r,h,(a,b,c),_=data
  return cq.Solid.makeCylinder(r,h,(a,b,c-h/2))
 if op=='b':
  (x,y,z),(a,b,c)=data
  return cq.Solid.makeBox(x,y,z,(a-x/2,b-y/2,c-z/2))
 if op=='t':
  xyz,rot,node=data
  obj=build(node)
  for axis,angle in zip([(1,0,0),(0,1,0),(0,0,1)],rot):
   if angle: obj=obj.rotate((0,0,0),axis,angle)
  return obj.translate(xyz)
 a,*others=map(build,data)
 return (a.cut(*others) if op=='d' else a.fuse(*others)).clean()
tree=json.load(open('build/tree.json'));vals={}
for p in tree['parts']:
 shape=build(p['shape'])
 fn=str(out/(p['id']+'.step'));cq.exporters.export(shape,fn)
 s=cq.importers.importStep(fn).val()
 print(p['id'],len(s.Solids()),s.isValid(),s.Volume(),flush=True)
 assert s.isValid() and len(s.Solids())==1
 vals[p['id']]=s.Volume()
json.dump(vals,open('build/step_vol.json','w'))
