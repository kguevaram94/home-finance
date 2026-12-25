#!/usr/bin/env bash
# Daily backup: PostgreSQL (pg_dump custom) + DOCUMENTS_DIR archive (Q-18).
set -euo pipefail

DRY_RUN=0
RETENTION_DAYS="${BACKUP_RETENTION_DAYS:-30}"
BACKUP_ROOT="${BACKUP_ROOT:-/data/backups}"
DOCUMENTS_DIR="${DOCUMENTS_DIR:-/data/documents}"
TIMESTAMP="$(date -u +%Y%m%dT%H%M%SZ)"
STAMP_DIR="${BACKUP_ROOT}/${TIMESTAMP}"

usage() {
  echo "Usage: $0 [--dry-run]"
  echo "  BACKUP_ROOT (default /data/backups)"
  echo "  DOCUMENTS_DIR (default /data/documents)"
  echo "  BACKUP_RETENTION_DAYS (default 30)"
  echo "  DATABASE_URL required for live backup (not dry-run)"
}

for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown argument: $arg" >&2; usage; exit 1 ;;
  esac
done

manifest_path() {
  echo "${STAMP_DIR}/manifest.sha256"
}

write_manifest() {
  local manifest
  manifest="$(manifest_path)"
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "[dry-run] would write manifest: $manifest"
    return 0
  fi
  (
    cd "$STAMP_DIR"
    if command -v sha256sum >/dev/null 2>&1; then
      sha256sum ./* 2>/dev/null | grep -v manifest.sha256 > manifest.sha256 || true
    else
      shasum -a 256 ./* 2>/dev/null | grep -v manifest.sha256 > manifest.sha256 || true
    fi
  )
}

prune_old() {
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "[dry-run] would prune backups older than ${RETENTION_DAYS} days in ${BACKUP_ROOT}"
    return 0
  fi
  find "$BACKUP_ROOT" -mindepth 1 -maxdepth 1 -type d -mtime +"$RETENTION_DAYS" -exec rm -rf {} +
}

if [[ "$DRY_RUN" -eq 1 ]]; then
  echo "[dry-run] BACKUP_ROOT=$BACKUP_ROOT DOCUMENTS_DIR=$DOCUMENTS_DIR"
  echo "[dry-run] would mkdir -p $STAMP_DIR"
  if [[ -n "${DATABASE_URL:-}" ]]; then
    echo "[dry-run] would pg_dump to ${STAMP_DIR}/postgres.dump.gz"
  else
    echo "[dry-run] DATABASE_URL not set; skipping pg_dump check"
  fi
  if [[ -d "$DOCUMENTS_DIR" ]]; then
    echo "[dry-run] would tar documents to ${STAMP_DIR}/documents.tar.gz"
  else
    echo "[dry-run] documents dir missing; would skip archive"
  fi
  write_manifest
  prune_old
  exit 0
fi

if [[ -z "${DATABASE_URL:-}" ]]; then
  echo "DATABASE_URL is required for backup" >&2
  exit 1
fi

mkdir -p "$STAMP_DIR"

echo "Backing up PostgreSQL…"
pg_dump "$DATABASE_URL" --format=custom --no-owner --no-acl | gzip -9 > "${STAMP_DIR}/postgres.dump.gz"

if [[ -d "$DOCUMENTS_DIR" ]]; then
  echo "Archiving documents from ${DOCUMENTS_DIR}…"
  tar -czf "${STAMP_DIR}/documents.tar.gz" -C "$(dirname "$DOCUMENTS_DIR")" "$(basename "$DOCUMENTS_DIR")"
else
  echo "WARN: DOCUMENTS_DIR not found ($DOCUMENTS_DIR); skipping documents archive" >&2
fi

write_manifest
prune_old
echo "Backup completed: ${STAMP_DIR}"