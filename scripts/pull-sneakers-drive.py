#!/usr/bin/env python3
"""Lista carpetas EUR con gdown y descarga cada foto con curl (más estable que gdown)."""
from __future__ import annotations

import os
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

from gdown import download_folder as gdown_list_folder

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data/import/sneakers-stock"

FOLDERS: list[tuple[str, str]] = [
    ("1N_7DyTUGyF3wx9MMd8zLLTzjY1BpuII2", "(36eur - 5.5us - 22.5cm)"),
    ("1-4updAbuMnushUvTOSiwNors5wpJDv8S", "(37eur - 6.5us - 23.5cm)"),
    ("1-L7PKsFyCak8c1caRkhdYPZCBh6a1nbn", "(38eur - 7us - 24cm)"),
    ("1-M5Clt4njQ-0Y9ZiO8lIs4v8N-i4MjVm", "(39eur - 8us - 25cm)"),
    ("1-ONOX1PJoHAOOURlQvGSSoTRa0DBtMlX", "(40eur - 7us - 25cm)"),
    ("1-PSOuEDwBmQBaVdLyrtsFGTqauj0p25F", "(41eur - 8us - 26cm)"),
    ("1-SSN8qIYT2tyvRX6yl88p7aNR2lPGRSQ", "(42eur - 8.5us - 26.5cm)"),
    ("1-UtQWS3IFTkF35EIsgSsiipN0UrM0ixO", "(43eur - 9.5us - 27.5cm)"),
    ("1-ZPMg9DvDZomgfh_YOtoou2VmjKMMTAN", "(44eur - 10us - 28cm)"),
    ("1-cbSuVq4HFpm19_Ix7ldlmmwaEn_8S7M", "(45eur - 11us - 29cm)"),
]

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"
DELAY_SEC = 0.35
MAX_RETRIES = 4


def _looks_like_image(data: bytes) -> bool:
    return (
        data[:2] == b"\xff\xd8"
        or data[:4] == b"\x89PNG"
        or (len(data) > 12 and data[8:12] == b"WEBP")
        or (len(data) > 12 and data[4:8] == b"ftyp")
    )


def curl_download(file_id: str, dest: Path) -> bool:
    import re

    dest.parent.mkdir(parents=True, exist_ok=True)
    url = f"https://drive.google.com/uc?export=download&id={file_id}"
    for attempt in range(MAX_RETRIES):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=120) as resp:
                data = resp.read()
            if _looks_like_image(data):
                dest.write_bytes(data)
                return True
            text = data.decode("utf-8", "replace")
            if "quota" in text.lower():
                raise urllib.error.HTTPError(url, 429, "quota", {}, None)
            m = re.search(r"confirm=([0-9A-Za-z_]+)", text)
            if m:
                url2 = f"{url}&confirm={m.group(1)}"
                req2 = urllib.request.Request(url2, headers={"User-Agent": UA})
                with urllib.request.urlopen(req2, timeout=180) as resp2:
                    data2 = resp2.read()
                if _looks_like_image(data2) or len(data2) > 2048:
                    dest.write_bytes(data2)
                    return True
            raise ValueError("respuesta no parece imagen")
        except Exception as exc:
            wait = DELAY_SEC * (2**attempt) + 1
            print(f"    reintento {attempt + 1}/{MAX_RETRIES}: {exc}", file=sys.stderr)
            time.sleep(wait)
    return False


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    failed = 0
    skipped = 0
    ok = 0

    for folder_id, folder_name in FOLDERS:
        print(f"→ {folder_name}", flush=True)
        try:
            listing = gdown_list_folder(
                id=folder_id,
                quiet=True,
                skip_download=True,
                remaining_ok=True,
            )
        except Exception as exc:
            print(f"  listado falló: {exc}", file=sys.stderr)
            failed += 1
            time.sleep(2)
            continue
        if not listing:
            print("  (sin listado)", file=sys.stderr)
            failed += 1
            continue

        for item in listing:
            file_id = item.id
            # local_path es solo el nombre del archivo en la carpeta
            name = Path(item.local_path).name
            dest = OUT / folder_name / name
            if dest.is_file() and dest.stat().st_size > 1024:
                skipped += 1
                continue
            if curl_download(file_id, dest):
                ok += 1
            else:
                failed += 1
                print(f"  ✗ {name}", file=sys.stderr)
            time.sleep(DELAY_SEC)

    print(f"Listo: {ok} nuevos, {skipped} omitidos, {failed} fallos.")
    print("Corré: npm run catalog:import-sneakers")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())