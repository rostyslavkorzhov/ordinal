# Writing

Words are part of the interface. Short, plain, and the same thing always called the same.

## Buttons

Start with a verb and say what happens: “Add part”, “Send invoice”. The message afterwards uses the same word: “Invoice
sent”. “Cancel” closes something without a change. “Close” closes something that only showed.

| Instead of    | Write            |
| ------------- | ---------------- |
| OK            | Save             |
| Submit        | Send order       |
| Are you sure? | Delete 3 orders? |
| Yes / No      | Delete / Keep    |

## Capitals and full stops

Only the first word and names get a capital: “Work orders”, not “Work Orders”. Labels, buttons, titles and menu items
have no full stop. A sentence that explains something has one.

## Errors

Say what is wrong and what to do about it, in that order: “This number is already taken. Choose another one.” Do not
blame and do not apologise. Numbers for the support go to the end.

## Nothing there

Say what will be here, not that there is nothing: “Orders appear here as soon as the first one is taken in.” Offer the
first step as a button. After a search, offer the way back: “Clear the filter”.

## No room

- A line that does not fit ends in “…”, and the pointer brings up all of it. `TruncatedText` does both.
- A file name gives way in the middle, so the kind of file can always be read: `FileName`.
- Never shorten a number, an amount or a date. Give them the room first and let the words next to them give way.
- Where only the icon of a button is left, its label becomes the tooltip. The parts of this system do that by
  themselves.

## Numbers and times

- Use figures for numbers, also for small ones: “3 orders”.
- Put the unit after the number with a space: “12 km”. In a column, the unit stands in the head.
- Say “today” and “yesterday”, then the weekday, then the date. Show the full date in a tooltip.
- In tables numbers line up at the end and have `tabular-nums`.

## Other languages

Every text inside a component can be changed: single words with props such as `closeLabel`, several with `labels`. Leave
room. German is a third longer than English.
