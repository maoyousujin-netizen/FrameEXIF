import json, os, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
(ROOT / "dist").mkdir(exist_ok=True)

arch = sys.argv[1]
pkg = json.loads((ROOT / "app" / "package.json").read_text(encoding="utf-8"))
version = pkg.get("version", "5.0.0")

# Locate makensis (supports D:\DevTools\nsis on Windows as well as PATH on Linux/Windows)
makensis = shutil.which("makensis")
if not makensis:
    for cand in [
        Path(r"D:\DevTools\nsis\makensis.exe"),
        Path(r"C:\Program Files (x86)\NSIS\makensis.exe"),
        Path(r"C:\Program Files\NSIS\makensis.exe"),
    ]:
        if cand.exists():
            makensis = str(cand)
            break
if not makensis:
    raise FileNotFoundError("makensis not found. Install NSIS to D:\\DevTools\\nsis or add to PATH.")

# Auto-stage Electron runtime on Windows if D:\DevTools\electron exists and target dir isn't prepared yet
root = ROOT / arch / "FrameEXIF"
if not (root / "FrameEXIF.exe").exists():
    electron_src_map = {
        "Win7-x86": Path(r"D:\DevTools\electron\v22.3.27-win32-ia32"),
        "Win10-11-x64": Path(r"D:\DevTools\electron\v45.8.2-win32-x64"),
    }
    src_el = electron_src_map.get(arch)
    if src_el and (src_el / "electron.exe").exists():
        if root.exists():
            shutil.rmtree(root)
        shutil.copytree(src_el, root)
        default_asar = root / "resources" / "default_app.asar"
        if default_asar.exists():
            default_asar.unlink()
        (root / "electron.exe").rename(root / "FrameEXIF.exe")
    else:
        raise FileNotFoundError(f"Electron runtime missing for {arch} at {root} or {src_el}")

for name in ["LICENSE-CN.txt", "LICENSE", "LENS-NOTICE.txt"]:
    shutil.copyfile(ROOT / name, root / "resources" / name)

app_dest = root / "resources" / "app"
if app_dest.exists():
    shutil.rmtree(app_dest)
shutil.copytree(ROOT / "app", app_dest)

# Generate uninstall manifest with UTF-8 BOM for Unicode NSIS on Windows
with open(ROOT / f"{arch}.nsh", "w", encoding="utf-8-sig", newline="\r\n") as f:
    for x in sorted(root.rglob("*"), key=lambda p: -len(p.parts)):
        rel = str(x.relative_to(root)).replace("/", "\\")
        cmd = "RMDir" if x.is_dir() else "Delete"
        f.write(f'{cmd} "$INSTDIR\\{rel}"\n')

nsis_flags = [makensis, "-V2", "-INPUTCHARSET", "UTF8", f"-DARCH={arch}", f"-DVERSION={version}"]
if "10" in arch:
    nsis_flags.append("-DMODERN")
nsis_flags.append("setup.nsi")

print("Running:", " ".join(nsis_flags))
subprocess.run(nsis_flags, cwd=str(ROOT), check=True)
print(f"[OK] Built dist/FrameEXIF-{version}-{arch}-Setup.exe")
