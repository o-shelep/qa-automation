#!/usr/bin/env bash
# ЛР10, крок 2: ручні мутації src/discount.ts. Кожна мутація застосовується по черзі,
# запускається вказаний набір тестів, код повертається назад.
# Використання: bash experiments/mutate.sh experiments/oracle/c.test.ts
set -u
TESTS="${1:-experiments/oracle/c.test.ts}"
CONFIG=vitest.config.mts
[[ "$TESTS" == experiments/* ]] && CONFIG=vitest.experiments.config.mts
FILE=src/discount.ts
cp "$FILE" /tmp/discount.backup.ts
trap 'cp /tmp/discount.backup.ts "$FILE"' EXIT

MUTANTS=(
  "M1|s/subtotal >= 2000/subtotal > 2000/"
  "M2|s/Math.min(rate + promo, 0.25)/Math.min(rate + promo, 0.3)/"
  "M3|s/gold: 0.1 /gold: 0.01 /"
  "M4|/if (promo < 0) throw/d"
  "M5|s/Math.min(rate + promo,/Math.min(rate,/"
  "M6|s/subtotal >= 2000/subtotal > 1999/"
  "M7|s/promo < 0)/promo < -0.005)/"
)
for m in "${MUTANTS[@]}"; do
  id="${m%%|*}"; expr="${m#*|}"
  cp /tmp/discount.backup.ts "$FILE"
  sed -i.bak "$expr" "$FILE" && rm -f "$FILE.bak"
  if cmp -s /tmp/discount.backup.ts "$FILE"; then echo "$id: мутацію не застосовано"; continue; fi
  result=$(npx vitest run --config "$CONFIG" "$TESTS" 2>&1 | grep -E "^ *Tests " | sed 's/^ *Tests *//')
  echo "$id: $result"
done
