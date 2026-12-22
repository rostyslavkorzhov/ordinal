<!--
How each component is meant to be used. `npm run docs` puts this together with the props it reads from the code.

  - Do: when to use it and how
  - Avoid: what it is not for, and what to take instead
  - Keys: a list from the top of this file
  - Key `Enter`: what one key does
  - Access: what it does for people who use a screen reader or the keyboard, and what you have to add

Component names in backticks become links.
-->

## keys/press

- Key `Enter` `Space`: Runs it.

## keys/toggle

- Key `Space` `Enter`: Turns it on or off.

## keys/radio

- Key `←` `→` `↑` `↓`: Picks the next choice.
- Key `Tab`: Enters and leaves the group as one.

## keys/menu

- Key `Enter` `Space` `↓`: Opens the menu.
- Key `↑` `↓`: Moves between the entries.
- Key `→` `←`: Opens and closes a submenu.
- Key `Home` `End`: First and last entry.
- Key `A` to `Z`: Jumps to the entry that starts with the letters.
- Key `Enter`: Runs the entry.
- Key `Esc`: Closes the menu and returns to the button.

## keys/list

- Key `Enter` `Space` `↓` `↑`: Opens the list.
- Key `↑` `↓`: Moves between the options.
- Key `A` to `Z`: Jumps to the option that starts with the letters.
- Key `Enter`: Picks the option.
- Key `Esc`: Closes the list without a change.

## keys/dialog

- Key `Tab`: Moves through the window and stays inside.
- Key `Esc`: Closes it and returns to where you were.

## keys/panel

- Key `Enter` `Space`: Opens it.
- Key `Tab`: Moves through the panel.
- Key `Esc`: Closes it and returns to the button.

## keys/number

- Key `↑` `↓`: One step.
- Key `Shift ↑` `Shift ↓`: Ten steps.

## keys/slider

- Key `←` `→` `↑` `↓`: One step.
- Key `Shift ←` `Shift →` `Page Up` `Page Down`: Ten steps.
- Key `Home` `End`: The two ends.

## accordion

- Do: Use it for answers and settings when most people need only one or two of them.
- Avoid: Hiding what everybody needs. Show it.
- Avoid: A single part that folds. That is a `collapsible`.
- Key `Enter` `Space`: Opens or closes the part.
- Access: Every title is a button inside a heading, so people can jump from title to title.

## action-bar

- Do: Show it while something is selected, with the number of selected things first.
- Do: Use `ActionBarFold` when there are more than four actions. What has no room moves into a menu.
- Avoid: Actions for one record. They belong in its header or its menu.
- Key `←` `→` `Home` `End`: Moves between the actions.
- Key `Esc`: Clears the selection, when `onEscape` does that.
- Access: It is a toolbar with a name; set `label`. Icons alone need an `aria-label`.

## activity

- Do: Write one sentence per event, with the person first and the time last.
- Avoid: One line per changed field. "Priya changed 4 fields" says the same.
- Access: It is a list. The pictures are decoration, the sentence carries the name.

## alert

- Do: Say what is wrong first, then what to do about it. Put the way out into `AlertAction`.
- Avoid: Good news that needs no answer. That is a toast, see `sonner`.
- Avoid: A mistake in one field. `FieldError` stands closer to it.
- Access: `destructive` interrupts a screen reader, the other kinds wait for a pause.

## alert-dialog

- Do: Ask before something that cannot be undone, and name it: "Delete WO-1042?"
- Do: Say on the button what happens: "Delete order", not "OK".
- Avoid: Asking before something that can be undone. Do it, and offer undo in a toast.
- Keys: dialog
- Access: A click outside does not close it. The first focus is on the safe button.

## animated-number

- Do: Use it for a number that changes while people look at it.
- Avoid: Numbers in tables. Moving digits make a column hard to read.
- Access: Screen readers get the final number once. With reduced motion it changes at once.

## app-shell

- Do: Build every screen from it: the sidebar, one `Page`, and an `AppShellAside` for the record that is open.
- Do: Let it fill the window. It is that high by itself.
- Do: Set `framed` when it stands in a frame on a page, like the samples here. The sidebar, menus and dialogs then open in the frame, and the page around it can still scroll.
- Do: Begin every `PageHeader` with a `SidebarTrigger`. On a phone it is the only way to the sidebar.
- Do: Keep the panel for everything people work in. `layout="page"` is for screens they mostly read, such as a report or the settings.
- Avoid: A third panel next to the aside. Open the record on its own page.
- Key `Cmd B` `Ctrl B`: Folds the sidebar.
- Key `Esc`: Closes the aside.
- Access: The focus moves into the aside when it covers the page, and back when it closes.

## aspect-ratio

- Do: Put it around pictures, videos and maps, so that nothing jumps while they load.

## attachment

- Do: Keep the file visible while it uploads, with the reason next to it when it fails.
- Do: Show the names of files with `FileName`, in tables too. The ending stays readable.
- Avoid: A file somebody else sent. That is a `thumbnail`.
- Access: `AttachmentAction` needs an `aria-label` with the name of the file.

## avatar

- Do: Always pass a fallback. Pictures fail, initials do not.
- Do: Round is for people. Give a company, a team or a place `shape="square"`.
- Do: Keep one colour per person everywhere.
- Do: Let a group rise under the pointer with `interactive`, and give every face a tooltip with the name.
- Do: Use `edge="clip"` on a picture or a colour. The gaps then show what is behind the group.
- Avoid: An avatar without the name nearby, unless a tooltip has it.
- Access: Next to a name, the picture and the initials are skipped. Where an avatar stands alone, put the name in `aria-label`.

## badge

- Do: Use one word, two at most: "Draft", "Due today".
- Do: Use it for what cannot be changed here. Its corners say so: a value people can change is round.
- Avoid: A value people can open, change or remove. That is a `chip`.
- Avoid: Colour without meaning. Most badges are grey. `solid` is for the one that must not be missed.

## bar-columns

- Do: Use it for two to four amounts on a card.
- Avoid: More than that, or anything over time. That is one of the `charts`.
- Access: It is one picture for screen readers. Say in `label` what is compared.

## block

- Do: Put the handle and the tools in the margin, so that the text never moves.
- Access: The buttons appear with the pointer and with the focus.

## breadcrumb

- Do: Start with the list the record came from. The last entry is the page itself and not a link.
- Avoid: More than four entries. Fold the middle into a menu behind three dots.
- Access: It is a landmark with the name "breadcrumb"; the last entry is marked as the current page.

## bubble

- Do: Between people, your own side is at the end and blue, everybody else is at the start and grey.
- Do: With an assistant, your own side is grey and the answer has no bubble. Nothing then competes with the text.
- Avoid: Long answers in a bubble. `ghost` gives them the full width.

## button

- Do: One `default` button per view, the blue one. The other actions are `outline` or `ghost`.
- Do: Start the label with a verb and say what happens: "Send invoice".
- Avoid: Going somewhere. Use a `link`, or pass `render={<a href="…" />}` when it has to look like a button.
- Avoid: Showing a value that changes with a click. That is a `chip`, or a `select` with `variant="pill"`.
- Avoid: Switching it off without a reason people can see.
- Keys: press
- Access: An icon alone needs an `aria-label`, and a `tooltip` with the same words.
- Access: While `loading`, the button keeps its focus and its label and ignores clicks.

## button-group

- Do: Join actions that work on the same thing, such as "Save" and its menu.
- Avoid: A choice between options. That is a `segment` or a `toggle-group`.
- Access: Give the group an `aria-label`.

## calendar

- Do: Let people type the date as well when they know it. Put the calendar into a popover next to the field.
- Avoid: Dates far away, such as a birthday. Use `captionLayout="dropdown"` or a plain field.
- Key `←` `→`: The day before and after.
- Key `↑` `↓`: The week before and after.
- Key `Page Up` `Page Down`: The month before and after. With Shift, the year.
- Key `Home` `End`: Start and end of the week.
- Key `Enter` `Space`: Picks the day.

## capacity

- Do: Set `limit` where a bar can run over, and say by how much in the text on the right.
- Access: Every bar has its numbers as text next to it.

## card

- Do: One thing per card. If it can be opened, make the whole card the link and set `interactive`.
- Do: Choose the size by the place: `xs` and `sm` on boards and in lists, `lg` on a page. The corners follow.
- Avoid: Cards inside cards. Use a thin line or `CardSection`.
- Avoid: A card around a whole page. The panel of the `app-shell` is one already.
- Avoid: A shadow on a page. `floating` is for cards above a canvas or a picture.

## card-kpi

- Do: One number per card, with the time it belongs to in the description.
- Do: Say what a change is compared with: "+12% since August".
- Do: Choose the tone of a change by what is good. Fewer open invoices is `positive`.
- Do: Colour a whole card with `tone` only when somebody has to act.
- Avoid: More than four in a row.
- Access: `CardKpiToggle` says whether it is pressed. The card then filters the page.
- Access: An icon with a `hint` is a button, so the explanation also opens with the keyboard.

## carousel

- Do: Let the next card peek in from the edge, so people see that there is more.
- Avoid: Anything people must not miss. Few go past the second card.
- Key `←` `→`: The card before and after.
- Access: The carousel needs an `aria-label`. Every slide says its place.

## chain-of-thought

- Do: Keep it open while the assistant works, and fold it when the answer starts.
- Do: Show steps that are still to come as `pending`, so people see how far it is.
- Avoid: The internal names of tools. Say what was done: "Looked at the open orders".
- Access: The title is read out when the work starts and when it ends.

## chart

- Do: Try the `charts` first. Use these parts for a chart they do not cover.
- Do: Give every series a label in `config`. The tooltip and the legend read it there.
- Do: Take the colours `chart-1` to `chart-5` in this order, and `chart-neutral` for what the series is compared with.

## chart-ticks

- Do: Use it for one share on a card, such as 62 of 80 hours.
- Avoid: Comparing several shares. Bars on one scale are easier to compare.
- Access: Say in `label` what is measured.

## charts

- Do: Pick the form by the question. Change over time is a line, amounts are bars, parts of a whole are stacked bars or a donut.
- Do: Say in `label` what the chart shows, with the finding: "Invoices grew every month."
- Do: Leave one series blue. Several take their colours by themselves. Set `color` only for a stage or a result, which keeps the colour it has everywhere else.
- Avoid: Two scales in one chart. Draw two charts.
- Avoid: More than five colours. Put the rest into "Other".
- Access: Every chart carries a table with its numbers that only screen readers see.

## checkbox

- Do: Use it for several choices, or for one that counts only after saving.
- Avoid: Something that takes effect at once. That is a `switch`.
- Avoid: One answer out of a few. That is a `radio-group`.
- Key `Space`: Ticks or clears the box.
- Access: Put it into a `Field` with a `FieldLabel`. In a table, name it with `aria-label`.

## checklist

- Do: Say under a blocked tile what it waits for.
- Avoid: Things people tick off here. That is a `checkbox` with `strike`.
- Access: The sum on top is a progress bar with the same words.

## chip

- Do: Use it for every value people can open, change or remove: a customer, a stage, a date, a file.
- Do: Put a face, a `stage-ring` or an icon in front, so that people find the value before they read it.
- Do: To change the value, take a `select` or a `combobox` with `variant="pill"`. It looks the same and opens the list.
- Do: Use `compact` where a card or a cell gets narrow. People still get the words in a tooltip.
- Avoid: A word nobody can change. That is a `badge`, or plain text in a table.
- Avoid: `compact` for things people cannot tell apart by their picture.
- Keys: press
- Access: `ChipRemove` needs an `aria-label` that names the value: "Remove Jonas Lind".

## choice-card

- Do: Use it when the choices need a sentence each, such as ways to pay.
- Avoid: More than four. A `radio-group` or a `select` is quicker to read.
- Access: The whole card is the label of its radio button or checkbox.

## code-block

- Do: Give it a title, such as the name of the file.
- Avoid: One word of code in a sentence. Use `<code>` there.
- Access: The block scrolls with the arrow keys once it has the focus. Line numbers are not read out or copied.

## collapsible

- Do: Say in the title what is inside: "3 earlier orders".
- Avoid: Several in a row. That is an `accordion`.
- Keys: toggle

## color-picker

- Do: Offer the eighteen hues first (`HuePicker`). They work in both themes.
- Avoid: Free colours for meaning. Nobody can tell which of two reds is the important one.
- Key `←` `→` `↑` `↓`: Moves the colour by 1 percent. With Shift, by 10.
- Key `Home` `End`: The two ends.
- Access: Every field says its value in words, and the code can be typed.

## combobox

- Do: Use it from about ten options on, or when people know the name.
- Avoid: Two to five options. Show them in a `segment` or a `radio-group`.
- Avoid: Actions. That is a `dropdown-menu` or the `command` menu.
- Key `A` to `Z`: Narrows the list.
- Key `↑` `↓`: Moves between the options.
- Key `Enter`: Picks the option.
- Key `Backspace`: Takes back the last chip.
- Key `Tab`: Goes to the small button of the highlighted option, if it has one.
- Key `Esc`: Closes the list. Once it is closed, empties the field.
- Do: Set `variant="pill"` for a value in a row, on a card or in a record.
- Do: Give a list that opens from a small button `width="content"`, so that its rows are not cut.
- Do: Offer "All" and "None" from about five boxes on, in a `ComboboxActions` above the list.
- Access: A list may hold nothing but options. With an `action` in a row it becomes a grid by itself, so that screen readers find the button.

## command

- Do: Open it with Cmd K from everywhere, and show the shortcut of every action that has one.
- Do: List what was used last before anybody types.
- Avoid: Making it the only way to an action.
- Key `↑` `↓` `Home` `End`: Moves between the entries.
- Key `Enter`: Runs the entry.
- Key `Tab`: Goes to the small button of the highlighted entry, if it has one.
- Key `Backspace`: Goes back one level when the field is empty.
- Key `Esc`: Closes it.
- Access: After an `action` has taken its row away, put the focus back into the search.

## comment

- Do: Mark the passage a thread belongs to, and link both ways with `useCommentHighlight`.
- Avoid: Deleting a thread that is done. Resolve it, so it can be opened again.
- Key `Enter`: Sends the comment.
- Key `Shift Enter`: Starts a new line.

## context-menu

- Do: Repeat actions that can be reached another way. Many people never right-click.
- Avoid: Actions that exist only here.
- Key `Shift F10`: Opens the menu on Windows and Linux.
- Keys: menu

## copyable

- Do: Use it for numbers and addresses people type into other programs.
- Access: The buttons name the value they copy, and say when it is done.

## count

- Do: Show it only while there is something to count. Nobody needs a zero.
- Do: Keep the filled looks for what waits for this person. Everything else is `secondary`.
- Access: Say in words what is counted, for example in the `aria-label` of the button around it.

## data-list

- Do: Take it instead of the `data-table` below 640px, with the same `rowId` and groups.
- Do: Put it into something that scrolls, such as `PageBody`. It does not scroll by itself.
- Do: Use `density="compact"` next to an open record, with `rowHeight={36}` on the list.
- Do: Mark the record that is open with `current`, and the ones that are ticked with `selected`.
- Keys: press

## data-table

- Do: Use it for records people sort, select, edit or compare.
- Do: Set the numbers to `align="end"` and give every column a width that fits its values.
- Do: Show values people can change as pills. Enter opens them, like every other editor.
- Do: Pass the record that is open beside it as `current`, so that people see which one it is.
- Do: A click stands on a cell, a double click or Enter opens the record. Where one click should open it, put a `Button` with `variant="link"` into the first column, or take a `data-list`.
- Do: Where the page itself does not scroll, set `className="min-h-0"`. The rows then scroll under their titles.
- Avoid: A short list to read. That is a `table`.
- Key `↑` `↓` `←` `→`: Moves between the cells.
- Key `Space`: Selects the row. With Shift, all rows up to it.
- Key `Enter` `F2`: Edits the cell, or opens the record.
- Key `Esc`: Leaves the editor without saving, then clears the selection.
- Key `Page Up` `Page Down`: One screen up or down.
- Key `Home` `End`: Start and end of the row. With Cmd or Ctrl, of the table.
- Key `Cmd A` `Ctrl A`: Selects everything.
- Key `Cmd C` `Ctrl C`: Copies the cell, or the selected rows.
- Key `Alt ←` `Alt →`: Changes the width of the column, from its title.
- Key `Alt ↑` `Alt ↓`: Moves the row, when rows can be moved.
- Access: The table is one tab stop. Set `label`; it is read out when the focus enters.
- Access: Cells that show only an icon or a picture need `text`, so they can be read and copied.

## dialog

- Do: One short task, with the main action at the end: "Add customer".
- Do: Put one `form` around the header, the fields and the footer. Enter then sends it, and the distances stay the same.
- Do: `presentation="responsive"` turns it into a drawer on phones.
- Avoid: A question that only needs yes or no. That is an `alert-dialog`.
- Avoid: A long form or a record people compare with the page. Use a `sheet`, or a page of its own.
- Avoid: A dialog that opens a second one.
- Keys: dialog
- Access: `DialogTitle` is its name. Use `sr-only` when it should not be seen.

## document

- Do: Let the sheet follow the theme while people work on it. The class `light` shows it as it will be printed.
- Access: The small pages are buttons with their number as the name.

## dot

- Do: Put the word next to it: "Ready".
- Do: Keep `ping` and `pulse` for what happens right now.
- Avoid: A dot as the only sign of a state.

## drawer

- Do: Use it for short choices on a phone.
- Avoid: Large screens. A `popover` or a `dialog` is closer to where people look.
- Keys: dialog

## drop-area

- Do: Say what may come in and how large it may be, before people try.
- Do: Show what came in right away, with a way to take it out again.
- Avoid: A button inside. The whole area is one already.
- Key `Enter` `Space`: Opens the list of files on the computer.
- Access: The text inside is the name of the button. Dragging is a shortcut, never the only way.

## dropdown-menu

- Do: Group the entries, and put the destructive one last.
- Do: Show the shortcuts. People learn them here.
- Do: Mark the place people are in with `current`, when the menu leads to places.
- Avoid: Choosing a value for a form. That is a `select`.
- Avoid: One or two actions. Show them as buttons.
- Keys: menu
- Access: A button that shows only three dots needs an `aria-label`: "More actions".

## effort

- Do: Describe every level in one sentence. People choose by what they get, not by the name.
- Keys: slider
- Access: The picture is decoration. The slider next to it says the level.

## empty

- Do: Say what will appear here, and offer the first step.
- Do: After a search or a filter, offer the way back: "Clear the filter".
- Avoid: "No data".

## event-calendar

- Do: Let people click an empty slot or draw over several to add something there (`onCreate`).
- Do: Use colours for kinds of appointments, and name them in a `legend`.
- Do: Give it a height. On a page from a server the entries come in the browser, which alone knows the time zone.
- Do: Open with the agenda on a phone, because it needs no sideways scrolling.
- Do: Mark entries from another calendar as `locked`, with a text that says where they come from.
- Avoid: Plans that run over weeks. That is a `gantt`.
- Key `Enter`: Opens the entry.
- Key `Alt ←` `Alt →`: Moves it by a day.
- Key `Alt ↑` `Alt ↓`: Moves it by a quarter of an hour, or by a week.
- Key `Alt Shift` and an arrow: Moves only its end.
- Key `Esc`: Gives up a drag.
- Key `Y` `M` `W` `D` `A`: Shows the year, month, week, day or agenda. Works with the focus in the calendar, with `letters="page"` everywhere.
- Access: Every entry is a button with its date and time in full words. Moves are read out.

## excerpt

- Do: Put it into a `hover-card` on a link to the record.
- Do: Show `Unavailable` when a record is gone. A dead link says nothing.

## field

- Do: One column. Put two fields next to each other only when they belong together, such as first and last name.
- Do: Write the error as a way out: "Add the part after the @ sign".
- Avoid: A placeholder instead of a label. It is gone as soon as somebody types.
- Access: Tie the label to the control with `htmlFor` and `id`. The help and the error tie themselves, and errors are read out when they appear.
- Access: Set `aria-invalid` on the control together with `invalid` on the field.

## file-preview

- Do: Ask `fileKind(name)` for the kind, so that a file looks the same everywhere.
- Access: The name stands under the tile. Keep `alt` empty then.

## filter

- Do: Keep every condition visible as a pill, and the button to add one at the end.
- Do: Apply a change at once.
- Avoid: A filter people cannot see. Mark it with `modified` or `locked`.
- Access: Each part of a condition is a button of its own. Name the group with `aria-label`, and the value when it shows only an icon.

## gantt

- Do: Use it when the order and the length of work matter.
- Do: Give it a height. On a page from a server the bars come in the browser, which alone knows the time zone.
- Avoid: Appointments with a time of day. That is an `event-calendar`.
- Key `Enter`: Opens the task.
- Key `Alt ←` `Alt →`: Moves the task by a day.
- Key `Alt Shift ←` `Alt Shift →`: Changes its end.
- Key `+` `-`: Zooms in and out.
- Access: Every task is a button with its dates. Moves are read out.

## ghost

- Do: Show the shape of what will be there, with one sentence and one button on top.
- Avoid: Using it while something loads. That is a `skeleton`.
- Access: The shapes are hidden from screen readers.

## grip

- Do: Store the size in `onValueCommit`, not on every move.
- Key `←` `→` `↑` `↓`: Moves the edge by 16 pixels.
- Key `Home` `End`: Smallest and largest size.
- Access: `ResizeGrip` is a separator with a value. It needs an `aria-label`.

## group-band

- Do: Show the number of records, also when the group is folded.
- Do: Take the default above rows, so that the title lines up with them, and `plain` above cards and fields.
- Keys: toggle
- Access: The title is the button that folds the group, and says whether it is open.
- Access: It is a heading. Set `level` to the one that fits the page.

## handover

- Do: Use it as a record that something changed hands, with the time.
- Avoid: More than two people. That is a `relay`.

## heatmap

- Do: Use it for a pattern over weeks and months.
- Avoid: Exact values. Nobody reads a number from a shade.
- Access: It is one picture. Put the finding into `label`.

## hover-card

- Do: Repeat what the link leads to. Nothing may live only here, because touch screens do not hover.
- Do: Change `--hovercard-padding` instead of the padding, so that `HoverCardSeparator` still reaches both edges.
- Avoid: Buttons inside. That is a `popover`.
- Access: It opens with the focus as well.

## icon

- Do: Let the container set the size (`icons-14`, `icons-16`). The stroke follows.
- Do: Set `flip` on arrows that point forward or back.
- Avoid: An icon people have to guess. Add the word.
- Access: Icons are hidden from screen readers. The name belongs to the button around it.

## icon-picker

- Do: Give every icon a few `keywords`, so that "bike" finds "cargo".
- Key `↓`: From the search into the icons.
- Key `←` `→` `↑` `↓`: Moves between the icons.
- Key `Enter`: Picks the icon.

## input

- Do: Make the field about as wide as what people type.
- Do: Set `type`, `inputMode` and `autoComplete`. Phones show the right keyboard then.
- Do: Use `type="file"` for one file. For several, or for dragging, there is the `drop-area`.
- Avoid: Numbers with steps or units. That is a `number-field` or a `unit-input`.
- Access: It needs a label: `FieldLabel`, or `aria-label` in a toolbar.

## input-group

- Do: Put units at the end and icons at the start.
- Avoid: More than two buttons inside one field.
- Access: Only the input needs a label. Buttons inside need their own.

## input-otp

- Do: Send the code as soon as the last digit is there.
- Do: Set `autoComplete="one-time-code"`, so that phones offer the code from the message.
- Key `0` to `9`: Fills the box and goes on.
- Key `Backspace`: Goes back.

## inspector

- Do: Use it for the facts of one record, in the order people look for them.
- Do: Let people change a value where it stands. `InspectorReadOnly` is for what comes from elsewhere.
- Do: Take `density="record"` for the facts of a record, and the default for a panel full of settings.
- Do: Put settings that belong together behind an `InspectorDrillRow`, and say in the row what is set.
- Do: When a label needs more room, make the column wider for the whole panel, such as `className="[--inspector-label:--spacing(28)]"`. The values then still stand in one line.
- Avoid: A long form. That is `field` with `density="form"`.
- Key `Esc`: Leads back from a panel to its row.
- Access: The focus goes into the panel that opens, and back to its row afterwards.

## item

- Do: Use it for a handful of things that each have an action.
- Avoid: Many records. That is a `data-list` or a `data-table`.
- Access: Inside `ItemGroup`, with `role="list"`, each one is counted.

## kanban

- Do: Use it when people move work through stages.
- Do: Set `onMove` and give every card a `value`. The keyboard works then, too.
- Do: Put the pills in the same order on every card, so that people compare them without reading.
- Avoid: More than three fields on a card. The rest is in the record.
- Key `Space`: Lifts the card.
- Key `←` `→` `↑` `↓`: Moves it.
- Key `Space` `Enter`: Puts it down.
- Key `Esc`: Puts it back.
- Key `Enter`: Opens the card when it is not lifted.
- Access: A card needs an `aria-label`. Every move is read out with the column and the place.

## kbd

- Do: Show the key of the system people are on: Cmd on a Mac, Ctrl elsewhere.

## label

- Do: Use `FieldLabel` inside a `Field`. This one is for a control on its own.

## legend

- Do: Keep the order of the chart.
- Avoid: A legend for a single series. The title names it already.

## level

- Do: Always write the word next to it.
- Avoid: More than three steps. That is a `progress` bar or a number.

## link

- Do: Make the link say where it goes: "See the price list", not "here".
- Do: `interactive` is for links outside of a sentence. Inside one, the underline is enough.
- Avoid: Running an action. That is a `button`.

## list

- Do: Use it inside a card for a few things with a number at the end.
- Avoid: Rows with several actions. That is `item`.

## marker

- Do: Use it between messages, for a new day or for what happened in between.

## mention

- Do: Make it a link when there is a page behind it.
- Avoid: A value in a field. That is a `chip`.

## menu-parts

- Do: Show `MenuStatus` while a list loads, when it fails and when nothing matches.
- Do: Put a colour in front of a name with `MenuItemMark`. The names line up with rows that have an icon.
- Avoid: A menu that opens empty.
- Access: The state is read out when it changes.

## menubar

- Do: Use it in editors with many commands.
- Avoid: Websites and simple tools. A `dropdown-menu` or the `navigation-menu` is enough.
- Key `←` `→`: The menu before and after.
- Keys: menu

## message

- Do: Show the name once for several messages in a row.
- Do: Keep it to four small buttons. Whatever is left belongs into a menu.
- Access: `MessageActions` appear with the pointer and with the focus. The `label` of a `MessageAction` is its name and its tooltip.

## message-scroller

- Do: Put the whole conversation into it, and mark your own messages with `scrollAnchor`.
- Access: The button that leads back to the end has a name; change it in `children`.

## meter

- Do: Use it for parts of one whole, two to five of them.
- Avoid: A process that moves on. That is `progress`.
- Access: The legend lists every part with its amount.

## native-select

- Do: Use it on phones and in long forms, where the list of the system is quicker.
- Avoid: Options with icons or descriptions. That is a `select`.

## navigation-menu

- Do: Use it on a website for what does not fit on one line.
- Avoid: An app. That is the `sidebar`.
- Key `Enter` `Space` `↓`: Opens the panel.
- Key `←` `→`: The entry before and after.
- Key `Esc`: Closes the panel.

## number-field

- Do: Pass `format` for money, percent and units. People type only the number.
- Do: Set `min` and `max` where there are limits.
- Do: Use `controls="stacked"` or `"none"` in a side panel, where the number should stand in line with the other values.
- Avoid: Numbers nobody counts with, such as a postcode. That is an `input`.
- Keys: number
- Key `Alt ↑` `Alt ↓`: A tenth of a step.
- Key `Home` `End`: Smallest and largest value, where they are set.

## page

- Do: On a panel, the header holds everything: the name on the left, the views next to it, the actions on the right.
- Do: On a page that is read, the header holds the breadcrumb, and a large `PageTitle` starts the text.
- Do: Choose the body by what is in it: `list` for rows, `centered` for text, `bounded` for tables and boards that scroll by themselves.
- Do: Put a list and the record beside it into `PageColumns`, under one header.
- Access: `PageTitle` is the `h1`. `PageSaveStatus` is read out when it changes.

## pagination

- Do: Use it where people come back to a certain page.
- Avoid: Long lists of records. `onMore` of the `data-table` loads them while people scroll.
- Access: The page that is shown is marked as the current one.

## popover

- Do: Use it for a few settings that belong to the button they open from.
- Do: Go deeper with `PopoverSubview` instead of opening a second one.
- Avoid: Something people have to finish. That is a `dialog`.
- Keys: panel
- Access: `PopoverTitle` is its name. Without one, set `aria-label` on the content.

## progress

- Do: Use it when you know how far it is. Otherwise take a `spinner`.
- Do: Say the number, too: "60%".
- Access: `ProgressLabel` is its name.

## prompt-input

- Do: Set `status` and `onStop`, so that people can always stop an answer.
- Do: Offer a few ways to start with `suggestion`.
- Do: Take files with `onFiles` and show them as `chip` in `attachments`.
- Key `Enter`: Sends the message.
- Key `Shift Enter`: Starts a new line.

## qr-code

- Do: Write the address or the number under it. Some people cannot scan.
- Do: Choose a higher `correction` for stickers that get dirty.
- Access: It is a picture with a name.

## questionnaire

- Do: Keep it to a handful of questions, and say how many are left.
- Avoid: Questions people want to compare. Put them into one form.
- Keys: radio

## radio-group

- Do: Use it for two to six choices that need more than a word.
- Do: Preselect the usual one.
- Avoid: Short words next to each other. That is a `segment`.
- Keys: radio
- Access: Name the group with a `FieldLegend` or an `aria-label`.

## range-scale

- Do: Always show the range the value should be in.
- Access: It is one picture that says the value and the range.

## relay

- Do: Use it for a job that passes through several hands.

## resizable

- Do: Use it for two or three panels that share a screen.
- Do: Give every panel a `minSize`, so that none can vanish.
- Key `←` `→` `↑` `↓`: Moves the line.
- Key `Home` `End`: As far as it goes.
- Access: The handle needs an `aria-label`.

## run

- Do: Say for a failed step what happened and what was done anyway.
- Access: The state of a step is read out with its title.

## schedule

- Do: Use it on a card. The full page is the `event-calendar` or the `gantt`.

## scroll-area

- Do: Use it for a list inside a page. The page itself scrolls without it.
- Access: People can scroll it with the arrow keys once it has the focus.

## segment

- Do: Use it for one thing shown in two to five ways, such as list and board, or for a short setting.
- Avoid: Going to other content. Those are `tabs`.
- Avoid: Several at a time. That is a `toggle-group`.
- Keys: radio
- Access: Name it with `aria-label`. Icons alone need one each.

## select

- Do: Use it for five to fifteen options people know.
- Do: Set `variant="pill"` for a value in a row, on a card or in a record. In a form it stays a field.
- Avoid: Long lists. A `combobox` can be searched.
- Avoid: Two to four options. A `segment` or a `radio-group` shows them all.
- Do: Pass `onClear` where no choice is a valid answer. The arrows turn into a cross once something is picked.
- Keys: list
- Key `Backspace` `Delete`: Empties the field, where that is allowed.
- Access: It needs a label: `FieldLabel`, or `aria-label` in a toolbar.

## separator

- Do: Try space first. A line is for things that would run into each other.
- Avoid: Lines between rows. Their distance keeps them apart, and the one under the pointer gets a ground.

## settings

- Do: One control per row, and save at once.
- Avoid: Answers that only count together, after "Save". Those are a form made of `field`.
- Do: Say in the description what changes for other people.
- Access: Tie the title to its control with `htmlFor`. The description ties itself.

## sheet

- Do: Use it for a record or a form people look at next to the page.
- Avoid: A short question. That is a `dialog`.
- Keys: dialog
- Access: `SheetTitle` is its name.

## sidebar

- Do: A row that leads to a page is a link: `render={<a href="/orders" />}` on the `SidebarMenuButton`, or the `Link` of your router.
- Do: Keep the first level to seven entries or so. The rest belongs to a `SidebarSection`.
- Do: Show counts only for what waits for this person.
- Do: Give a page that has pages below it a `SidebarMenuToggle`. A row that only folds needs none.
- Do: Give every row of a group an icon, or none of them, so that all names start on one line.
- Avoid: Actions between the pages. Put them on the page.
- Key `Cmd B` `Ctrl B`: Folds it.
- Access: It is a landmark; set `label`. `active` marks the open page for screen readers, too.

## signature

- Do: Offer a second way for people who cannot draw, such as typing the name.
- Access: The field says whether something is in it.

## skeleton

- Do: Draw the shape of what will come, and only when it takes longer than half a second.
- Avoid: A skeleton for a button or a menu. Those can be there at once.
- Access: `SkeletonReveal` says that the part is busy. The shapes are hidden.

## slider

- Do: Use it when the rough place matters more than the number.
- Avoid: Exact values. That is a `number-field`.
- Keys: slider
- Access: Set `label`. `valueText` turns the number into words: "Firm".

## sonner

- Do: Say what was done, with undo when it can be undone: "Order deleted. Undo".
- Avoid: Errors people have to read. They need an `alert` that stays.
- Key `Alt T`: Moves into the messages.
- Access: Messages are read out and wait while the pointer or the focus is on them.

## sortable

- Do: Use it for short lists with an order of their own.
- Key `Space`: Lifts the row and puts it down.
- Key `↑` `↓`: Moves it.
- Key `Esc`: Puts it back.
- Access: Every row needs a `label`. Moves are read out.

## sources

- Do: Link to the record or the page itself, with the place: "Page 4".
- Do: Put the button below the answer, next to the other small ones.
- Avoid: `inline` in a chat. It pushes the conversation down when it opens.
- Keys: panel
- Access: The marks are decoration. The text of the button says how many sources there are.

## spinner

- Do: Use it inside a button or a line of text.
- Avoid: A whole page. Use a `skeleton` there.
- Access: It says `label`. Leave that out when the words stand next to it.

## stage-ring

- Do: Put it in front of the word of a stage: in a pill, above a column, in a legend.
- Do: Give a stage the same place and the same colour everywhere.
- Avoid: The share of one task. That is `progress`.
- Access: It is skipped next to its word. Where it stands alone, it needs a `label`.

## statement

- Do: Use it for a few lines with a total.
- Avoid: Records. That is a `table`.

## status-roll

- Do: Use it for a value that is read again and again.
- Avoid: Anything people have to act on. It moves on.
- Access: It rests under the pointer, with the focus and with reduced motion.

## steps

- Do: Use it when the order is fixed, with three to six steps.
- Avoid: The history of a record. That is a `timeline`.
- Access: The current step is marked, and finished ones say so.

## suggestion

- Do: Write whole questions people would ask: "Which parts run out this week?"
- Do: Three or four are enough. Small buttons belong to a prompt, a list to an answer, cards to an empty page.
- Keys: press

## switch

- Do: Use it for something that takes effect at once.
- Avoid: A choice that counts after "Save". That is a `checkbox`.
- Avoid: A label that changes with the state. "Book online" is right for on and off.
- Keys: toggle
- Access: It needs a label: `FieldLabel`, or `aria-label` in a table.

## table

- Do: Use it for short lists people read.
- Do: Choose `density` by what is in it: `compact` for numbers, `roomy` for two lines or a picture.
- Do: Frame a table that stands alone with `variant="outline"`. On a page or a card it needs no frame.
- Do: `numeric` sets numbers to the end in figures of equal width.
- Do: `fold` hides a column that is not needed on small screens.
- Do: Start a row that adds a record with `TableNewEntryBadge`.
- Avoid: Records people sort or edit. That is the `data-table`.

## table-of-contents

- Do: Use it from three headings on.
- Do: Put the `plain` one at the start of a document, and the other beside a text that scrolls.
- Access: It is a landmark. The heading that is being read is marked as the current one, and at the end of the page the last one.

## tabs

- Do: Use them for parts of the same thing, such as the fields, files and history of a record, and for the views of a page.
- Do: The default is a row of quiet buttons, and the open one has a grey ground. `segmented` is for two to four ways to show one thing.
- Do: Five are enough. The rest folds into a menu.
- Avoid: Steps in an order. Those are `steps`.
- Avoid: A setting. That is a `segment`.
- Avoid: A line under the open tab. The ground says it already.
- Key `←` `→` `Home` `End`: Moves between the tabs.
- Key `Enter` `Space`: Opens the tab.
- Access: Name the row with `aria-label`.

## textarea

- Do: Set `maxRows`, so that it grows with the text and then scrolls.
- Access: It needs a label, like an `input`.

## thumbnail

- Do: Use it for a file in a conversation.
- Avoid: A file people are adding. That is an `attachment`.

## time-picker

- Do: Let people type. "8:30", "8.30" and "8" all work.
- Do: Use `min`, `max` and `step` for opening hours. The list offers nothing else, and a typed time outside of `min` and `max` is marked like one that cannot be read.
- Do: Set `invalid` on the field and show a `FieldError` while `onInvalidChange` says `true`. The value is still the one from before, so do not save it.
- Key `Enter`: Takes over what was typed.
- Key `↓`: Opens the list.
- Key `↑` `↓` `Home` `End`: Moves in the list.
- Key `Tab`: Goes from the hours to the minutes, in columns.

## time-track

- Do: Write the remaining time at the mark: "9 days left".
- Access: It is a progress bar. Say in `label` what runs out.

## timeline

- Do: Use it for steps that can be read like a story, with the current one larger.
- Avoid: Every small change. That is the `activity`.

## toggle

- Do: Use it for a tool that stays on, such as "Bold" or "Inspect".
- Avoid: A setting. That is a `switch`.
- Keys: toggle
- Access: The name stays the same when it is on. Icons alone need an `aria-label`.

## toggle-group

- Do: Use it for tools that work together, such as bold, italic and underlined.
- Avoid: One choice out of a few. That is a `segment`.
- Key `←` `→`: Moves between the toggles.
- Keys: toggle

## tooltip

- Do: Name a control that has no words, and add its shortcut.
- Avoid: Anything people need. Touch screens show no tooltips.
- Avoid: Repeating a word that can be read already.
- Do: Put text that may run out of space in a `TruncatedText`. Use `TruncationTooltip` when a whole button should react.
- Key `Esc`: Closes it.
- Access: It opens with the focus as well. The control still needs an `aria-label`.

## trace

- Do: Say what happened in words, with the result at the end: "Searched orders, 8 found".

## tree

- Do: Use it for folders and other things that lie inside each other.
- Avoid: More than four levels.
- Key `↑` `↓`: Moves between the rows.
- Key `→`: Opens the row, or goes to the first one inside.
- Key `←`: Closes the row, or goes to the one around it.
- Key `Home` `End`: First and last row.
- Key `A` to `Z`: Jumps to the row that starts with the letter.
- Key `Enter` `Space`: Picks the row.
- Access: Set `label`.

## typography

- Do: `Display` is for websites, `Heading` for apps, `Longform` for text from an editor.
- Do: Three sizes on a screen are enough. Use weight and grey for the rest.
- Avoid: Choosing a heading by its size. `as` sets the level, `size` the look.

## unit-input

- Do: Give every unit its `factor`. Changing the unit then keeps the length and not the number.
- Do: Set `locale` when the app has a language of its own. "1,250" is 1250 in English and 1.25 in German.
- Do: Set `invalid` on the field and show a `FieldError` while `onInvalidChange` says `true`. The value is still the one from before, so do not save it.
- Keys: number
- Key `Enter`: Takes over what was typed, also with the unit: "2 m".

## view-menu

- Do: Put the views people use every day first. The rest folds into a menu.
- Do: Show with `scope` when only some people can see a view.
- Do: Set `changed` on `DisplayTrigger` while the table differs from what was saved, and offer to save it.
- Avoid: Saving a view without being asked.
- Key `←` `→`: Moves between the views.
- Key `Enter` `Space`: Opens the view. On the open one, its menu.
- Access: The dot on `DisplayTrigger` is also read out, as "changed".

## view-toolbar

- Do: The views are on the left, the search and the tools on the right.
- Key `←` `→` `Home` `End`: Moves between the tools.
- Access: It is a toolbar; set `aria-label`.

## widget

- Do: One fact per card, with the time it belongs to.
- Avoid: More than one action in the footer.

## workflow

- Do: One thing per step, named with a verb.
- Do: Keep the lines straight. Two paths are easier to follow than three.
- Keys: press

## site/button

- Do: One filled button on a screen, with one quiet one next to it.
- Avoid: Apps. They use `button`.

## site/cards

- Do: Use pictures with a calm lower half. The words stand there.
- Access: The words lie on a shade, so they stay readable on every picture.

## site/changelog

- Do: Write what people can do now, not what was built.

## site/compare

- Do: Use two pictures with the same frame and the same light.
- Key `←` `→` `↑` `↓`: Moves the line.
- Key `Home` `End`: Shows one side alone.
- Access: Say in `beforeLabel` and `afterLabel` what the two sides are.

## site/faq

- Do: Ask in the words of the customers, and answer in the first sentence.
- Keys: toggle

## site/features

- Do: Show the real product in every field, cut off at the edge.
- Avoid: More than six fields.

## site/footer

- Do: Group the links under four headings at most.
- Access: It is a landmark. Every column is a list with its heading.

## site/gallery

- Do: Use it for places and people, not for anything that has to be read.
- Access: A button stops the pictures. They stand still with reduced motion.

## site/header

- Do: Five links at most, and one button.
- Access: On phones the menu is a sheet with the same links.

## site/hero

- Do: One sentence, one button. The picture says the rest.
- Avoid: Two heroes on a page.
- Access: The headline is the `h1` of the page.

## site/logos

- Do: Show five to seven in one grey.
- Access: Every logo needs its name.

## site/people

- Do: Use portraits with the same crop and light.

## site/section

- Do: Build a page as a stack of these. Space sets them apart, so no section needs a line or a ground of its own.
- Do: One headline per section. The second half of it can be grey.

## site/switcher

- Do: Use it for three to five sides of one topic.
- Key `↑` `↓` `Home` `End`: Shows another topic.

## site/topics

- Do: Use it for a story with an order. Three to five chapters.
- Avoid: Two of them on one page.
- Access: With reduced motion the chapters stand under each other.
