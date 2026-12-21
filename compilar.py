"""Empaqueta apuntes/*.md en apuntes.js para poder abrir index.html con doble clic.
Ejecuta este archivo cada vez que edites un .md (solo hace falta para uso local)."""
import json, pathlib
base = pathlib.Path(__file__).parent
d = {f"Markdown/Inicial_I/{p.name}": p.read_text(encoding="utf8")
     for p in sorted((base / "Markdown" / "Inicial_I").glob("*.md")) if not p.name.startswith("_")}
(base / "apuntes.js").write_text("window.HANYU_MD=" + json.dumps(d, ensure_ascii=False) + ";\n", encoding="utf8")
print("apuntes.js generado con", len(d), "archivos")
