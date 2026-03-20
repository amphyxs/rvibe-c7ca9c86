#!/bin/bash
# Проверяет, использует ли проект базу данных.
# Ищет src/lib/db.ts (адаптер SQLite/PostgreSQL).
# API-роуты БЕЗ db.ts НЕ считаются — они могут использовать файловое хранилище.
# Если нет — возвращает exit code 2 (блокировка вызова инструмента).

DB_ADAPTER="src/lib/db.ts"

# Проверка наличия адаптера БД
if [ -f "$DB_ADAPTER" ]; then
  echo "OK: src/lib/db.ts exists — database creation allowed"
  exit 0
fi

echo "BLOCKED: No database adapter (src/lib/db.ts) found — create_database is not needed. This saves money."
exit 2
