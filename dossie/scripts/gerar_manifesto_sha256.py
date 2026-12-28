#!/usr/bin/env python3
"""
gerar_manifesto_sha256.py — Ingestao local de evidencias com SHA-256 real.
Zero dependencias externas (apenas biblioteca padrao do Python 3).

Uso:
  python3 scripts/gerar_manifesto_sha256.py ./pasta_com_prints_e_exports \
      --base public/data/evidencias.json \
      --out-json public/data/evidencias.json \
      --out-sha public/data/manifest.sha256

Aceita:
  - Qualquer arquivo binario/texto (PNG, JPG, PDF, HTML, TXT, CSV, JSON, JSONL)
  - Opcionalmente, um arquivo .meta.json ao lado (ex.: print01.png.meta.json) com:
    {
      "entidade": "Google / Gemini",
      "categoria": "Print de conversa / politica",
      "titulo": "Descricao objetiva",
      "resumo_factual": "Fato observado com data/hora",
      "texto_verbatim": "Trecho literal",
      "url_origem": "https://..."
    }
"""

import argparse
import datetime
import hashlib
import json
import os
from pathlib import Path


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    parser = argparse.ArgumentParser(description="Gera evidencias.json e manifest.sha256 localmente.")
    parser.add_argument("input_dir", help="Diretorio com prints, exports JSONL, PDFs ou HTMLs")
    parser.add_argument("--base", default="public/data/evidencias.json", help="JSON base existente")
    parser.add_argument("--out-json", default="public/data/evidencias.json", help="Saida evidencias.json")
    parser.add_argument("--out-sha", default="public/data/manifest.sha256", help="Saida manifest.sha256")
    parser.add_argument("--entidade-padrao", default="Acervo Experimento X", help="Entidade padrao sem .meta.json")
    args = parser.parse_args()

    in_dir = Path(args.input_dir).resolve()
    if not in_dir.is_dir():
        raise SystemExit(f"Erro: diretorio nao encontrado: {in_dir}")

    base_path = Path(args.base)
    if base_path.exists():
        data = json.loads(base_path.read_text(encoding="utf-8"))
    else:
        data = {"schema_version": "1.0.0", "evidencias": []}

    # Mantem registros publicos base (EV-001..EV-004) e substitui registros locais (LOC-*)
    evidencias_base = [e for e in data.get("evidencias", []) if not str(e.get("id", "")).startswith("LOC-")]
    novos = []
    sha_lines = [
        "# Manifesto SHA-256 — Iniciativa VIA",
        f"# Gerado em UTC: {datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')}",
    ]

    arquivos = sorted(
        p for p in in_dir.rglob("*")
        if p.is_file() and not p.name.endswith(".meta.json") and not p.name.startswith(".")
    )

    for idx, fpath in enumerate(arquivos, start=1):
        rel = fpath.relative_to(in_dir).as_posix()
        digest = sha256_file(fpath)
        mtime = datetime.datetime.fromtimestamp(fpath.stat().st_mtime, tz=datetime.timezone.utc)

        meta_path = Path(str(fpath) + ".meta.json")
        meta = {}
        if meta_path.exists():
            meta = json.loads(meta_path.read_text(encoding="utf-8"))

        entry = {
            "id": f"LOC-{idx:04d}",
            "data_utc": meta.get("data_utc", mtime.strftime("%Y-%m-%dT%H:%M:%SZ")),
            "entidade": meta.get("entidade", args.entidade_padrao),
            "categoria": meta.get("categoria", f"Anexo {fpath.suffix.lstrip('.').upper() or 'ARQUIVO'}"),
            "camada_origem": meta.get("camada_origem", "acervo-local"),
            "titulo": meta.get("titulo", rel),
            "resumo_factual": meta.get(
                "resumo_factual",
                f"Arquivo preservado localmente ({fpath.stat().st_size} bytes) com integridade SHA-256."
            ),
            "texto_verbatim": meta.get("texto_verbatim", ""),
            "url_origem": meta.get("url_origem", ""),
            "arquivo_local": rel,
            "sha256": digest,
            "status_proveniencia": "HASH_LOCAL_GERADO"
        }
        novos.append(entry)
        sha_lines.append(f"{digest}  anexos/{rel}")

    data["gerado_em_utc"] = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    data["evidencias"] = evidencias_base + novos

    out_json = Path(args.out_json)
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")

    json_hash = sha256_file(out_json)
    sha_lines.append(f"{json_hash}  data/evidencias.json")

    out_sha = Path(args.out_sha)
    out_sha.write_text("\n".join(sha_lines) + "\n", encoding="utf-8")

    print(f"OK: {len(novos)} arquivos processados.")
    print(f"JSON atualizado: {out_json} (SHA-256: {json_hash})")
    print(f"Manifesto salvo: {out_sha}")


if __name__ == "__main__":
    main()
