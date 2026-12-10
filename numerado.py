
import re
from pathlib import Path

arquivo = Path("simulado.js")
conteudo = arquivo.read_text(encoding="utf-8")

contador = 0

def renumerar(match):
    global contador
    contador += 1
    return f'id: "q{contador:03d}"'

novo = re.sub(r'id:\s*"q\d+"', renumerar, conteudo)

arquivo.write_text(novo, encoding="utf-8")

print(f"{contador} questões renumeradas.")
