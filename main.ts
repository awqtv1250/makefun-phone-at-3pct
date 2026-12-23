import { mkdirSync, writeFileSync } from 'fs';
// A phone at three percent stops being polite about it.
// The setup: battery warnings have been ignored all day.
// The threat: maps, messages and dignity all go dark soon.
// The twist: it rebrands itself as a countdown timer.
// Tone check: dramatic, specific, and slightly betrayed.
// Draft note: keep it one line and under 140 characters.
// Final revision: the countdown joke stays, maps are the stakes.
const opening = 'At 3% I stop being your phone';
const middle = ' and become a countdown timer with trust issues:';
const ending = ' plug me in or say goodbye to your maps.';
const parts = [opening, middle, ending];
const line = parts.join('');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
