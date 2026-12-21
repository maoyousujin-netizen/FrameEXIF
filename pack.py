import shutil,os,subprocess,zipfile,sys
from pathlib import Path
a=sys.argv[1]
root=Path(a)/'FrameEXIF'
shutil.copytree('app',root/'resources/app',dirs_exist_ok=True)
with open(a+'.nsh','w') as f:
 for x in sorted(root.rglob('*'),key=lambda x:-len(x.parts)):
  print(('RMDir' if x.is_dir() else 'Delete')+' "$INSTDIR\\'+str(x.relative_to(root)).replace('/','\\')+'"',file=f)
subprocess.run(['makensis','-V2','-DARCH='+a]+(['-DMODERN'] if '10' in a else [])+['setup.nsi'],check=True)
