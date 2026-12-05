from pathlib import Path
import shutil,sys
root=Path(sys.argv[1]).resolve(); src=Path(__file__).resolve().parent
registry=root/'apps/web/app/showrooms/showroomRegistry.ts'
assert registry.is_file(), 'Run against the Exchange repository root'
assets=src/'apps/web/public/showrooms/amsga'
assert all((assets/f'exhibit-{i:02}.webp').is_file() for i in range(1,9)), 'Missing exhibit-01.webp: restore original Exhibit 01 artwork before installing'
for rel in ['apps/web/app/showrooms/amsga','apps/web/public/showrooms/amsga']:
 shutil.copytree(src/rel,root/rel,dirs_exist_ok=True)
s=registry.read_text(); marker='export const showroomRooms=['
assert marker in s
if "'/showrooms/amsga'" not in s:
 s=s.replace(marker,marker+"\n['Admissible Machine-Speed Governance Architecture · AMSGA','/showrooms/amsga','GOVERNANCE & ARCHITECTURES','TA14-AMSGA-001 v2.1 · eight exhibits · narration · Zenodo DOI 10.5281/zenodo.24868441 · 20 proposed requirements · 52 unexamined protocols'],",1);registry.write_text(s)
