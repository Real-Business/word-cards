# Add form erases typed text when the word is not added

Status: needs-triage
Severity: low. Existed before the Node 26 test fix (src/ is unchanged by it).
Found by: reading `onAdd` in `src/App.tsx` (not tried in a browser).

## Steps
1. Open the app.
2. Type a word, leave the translation empty, press "Добавить". (Or type a word that is already in the list, with any translation.)

## Expected
The word is not added, the typed text stays so it can be corrected, and ideally the reason is shown.

## Actual
The word is not added, both fields are cleared and no message is shown. `onAdd` calls `setWord('')` and `setTranslation('')` even when `addCard` rejects the input.
