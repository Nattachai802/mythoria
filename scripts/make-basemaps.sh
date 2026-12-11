#!/usr/bin/env bash
# ตัดแผนที่ฐาน (OpenStreetMap ผ่าน Protomaps) เป็นไฟล์ PMTiles ต่อภูมิภาค แล้วอัปขึ้น R2 ที่ basemaps/<region>.pmtiles
#
# ต้องมี: เครื่องมือ pmtiles (https://github.com/protomaps/go-pmtiles/releases) — ใส่ path ใน PMTILES หรือไว้ใน PATH
#         env R2_* ใน .env (เหมือนที่ Vercel ใช้)
# ใช้:    scripts/make-basemaps.sh [--dry]      (--dry = แค่บอกขนาด ไม่ดาวน์โหลด)
#
# ข้อมูล © OpenStreetMap contributors (ODbL) — หน้าแผนที่แสดงเครดิตแล้ว
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PMTILES="${PMTILES:-pmtiles}"
# planet build รายวันของ Protomaps — https://maps.protomaps.com/builds/ (ไฟล์เก่าถูกลบ ต้องเลือกวันที่ยังมี)
SOURCE="${SOURCE:?ตั้ง SOURCE=https://build.protomaps.com/YYYYMMDD.pmtiles}"
OUT="$ROOT/scratch/basemaps"
mkdir -p "$OUT"

# region bbox(lonW,latS,lonE,latN) maxzoom — ตรงกับ REAL_REGIONS ใน lib/real-map.ts
# ponytail: ซูมลึกสุดคุมขนาดไฟล์ (โควตาฟรี R2 10GB) — ไทย z14 เห็นซอย จีน z11 เห็นอำเภอ/ถนนหลัก
REGIONS=(
  "thailand 97.3,5.6,105.7,20.5 14"
  "china 73.5,18,135,53.6 11"
)

for r in "${REGIONS[@]}"; do
  read -r name bbox maxzoom <<<"$r"
  if [[ "${1:-}" == "--dry" ]]; then
    echo "== $name (z$maxzoom)"; "$PMTILES" extract "$SOURCE" "$OUT/$name.pmtiles" --bbox="$bbox" --maxzoom="$maxzoom" --dry-run
  else
    "$PMTILES" extract "$SOURCE" "$OUT/$name.pmtiles" --bbox="$bbox" --maxzoom="$maxzoom"
    node --env-file="$ROOT/.env" "$ROOT/scripts/upload-r2.mjs" "$OUT/$name.pmtiles" "basemaps/$name.pmtiles"
  fi
done
