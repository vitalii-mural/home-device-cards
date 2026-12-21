## 1.1.38

- Arrange the socket list in two columns on screens up to 600 px wide. Show each outlet's state and power while on. Keep the full desktop readings and existing tap and hold controls.

## 1.1.37

- Simplify the mobile room list with text-only room names, 18 px temperatures and smaller, muted humidity readings. Desktop and leak sensor layouts are unchanged.

## 1.1.36

- Show rooms and leak sensors in compact columns on screens up to 600 px wide. Highlight the affected sensor when water is detected. Desktop layouts stay unchanged.
- Use explicit boiler sensor bindings and Home Assistant switch names for up to three modes. If you relied on automatic Midea detection, select your sensors and switches in the card editor after updating.

## 1.1.35

- Show sensor selectors directly in the boiler card editor. Detect Midea heating and keep-warm sensors automatically and restore the remaining heating time during active heating.

## 1.1.34

- A socket turns off as soon as the power button has been held for half a second. Releasing early or starting to scroll during the hold cancels the command.

## 1.1.33

- Keep the hold indicator inside the power button and remove the visible instruction from socket cards.

## 1.1.32

- Tap to turn on a socket, or hold for one second and release to turn it off. Dragging or scrolling cancels the gesture.
- Show hold progress on both individual socket cards and grouped outlets.

## 1.1.31

- Give the alarm card a distinct pulsing alert state and show the sensors that triggered it.
- Show an exit and entry countdown when the panel provides its delay.
- Add icons for Away, Night, disarming, and the sensors that triggered the alarm.

## 1.1.30

- Add an alarm card with Away and Night controls and an on-demand keypad.
- Submit the PIN after the fourth digit and wait for the panel to confirm disarming.

## 1.1.29

- Soften shared power controls with a pale green active fill and a solid muted unavailable state.
- Support small, medium and large controls with proportional icons and touch-friendly sizing.

## 1.1.28

- Use one centered round power button across boiler, AC, socket, socket list and TV cards.
- Clearly distinguish on, off and unavailable states in both themes, with separate pending feedback.

## 1.1.27

- Match the compact sockets card to the shared sensor list style and reduce spacing between names and readings.
- Align the door state on the right below its battery reading while preserving history actions.

## 1.1.26

- Add a compact socket list with per-device power controls, voltage, current, daily consumption and direct history links.
- Support repeatable visual configuration, unit conversion, unavailable readings and independent state-confirmed switching.

## 1.1.25

- Fix relay card clicks to open the History view directly instead of the default control view.

## 1.1.24

- Open relay history from the light card while keeping the power switch independent.
- Add optional illuminance readings to the motion and presence card, including zero lux and unavailable-state handling.

## 1.1.23

- Add a compact motion and occupancy card with activity status, optional battery level and last-activity timestamp.
- Open sensor history by pointer or keyboard and distinguish idle duration from last observed activity.

## 1.1.22

- Remove the weather card header, location and update time for a more compact layout.

## 1.1.21

- Add a compact weather card with current conditions, hourly and five-day forecasts, and a visual entity selector.
- Support UkrHMC weather locations through native forecast subscriptions; omit precipitation percentages from hourly slots.
- Handle missing data, unavailable sources, configuration changes, and disconnect cleanup.

## 1.1.20

- Remove calendar dates from the outage card and schedule comparison; keep Today/Tomorrow and the update time.
- Include the restored timeline with hour labels above it and removal of the status caption.

## 1.1.16

- Add a compact outage schedule card with group-specific schedule changes and source status.

## 1.1.0

- Add compact water leak and door sensor cards with visual editors.
- Show battery level and optional door vibration status.
- Move the Home Cards theme to its own HACS repository.

## 1.0.10

- Disable AC and boiler settings while powered off, leaving only the power button available.
- Display operating modes only from Home Assistant; do not cache modes in browser storage.

## 1.0.9

- Refresh the standalone AC card every ten seconds while the AC is on and its browser tab is visible; stop on hide, power-off, or disconnect.
- Remember the last observed AC operating mode in the browser and highlight it while the AC is off.

## 1.0.8

- Preserve the air conditioner's previous operating mode when turning it on from the power button.

## 1.0.7

- Let the TV remote card fill the width assigned by the Home Assistant dashboard.

## 1.0.6

- Add a compact standalone Android TV remote card with editable remote and optional media-player entities.

## 1.0.5

- Automatically resolve Midea Local Memo U, sterilization and heating-time entities from the selected water heater's entity-registry device identity.
- Keep manual entity bindings in a collapsed Advanced section of the boiler editor.
- Remove the standalone boiler's fixed desktop minimum height.
# Changelog

## 1.0.4

- Use each standalone card's rendered width for compact and desktop layouts.
- Render the boiler and air cards directly from their own templates while preserving their current markup and controls.
- Recognize EcoFlow online state from either a sensor (`online`) or binary sensor (`on`).
- Report closer card-size estimates for compact room and socket cards.
- Add Chromium layout regression checks to local tests and CI.

## 1.0.3

- Remove the unused `home-energy-details-card`, its editor configuration and registration.
- Preserve the appearance and behavior of all remaining cards.

## 1.0.2

- Move maintained source into `src/`, with a separate class file for each card.
- Share configuration/editor infrastructure, lifecycle, styling, and icon assets.
- Preserve the existing card types, configuration keys, markup, and controls,
  including the legacy energy and battery card types.
- Generate the two manual-installation resources and the single HACS bundle.
- Check source syntax, reproducible artifacts, and card compatibility in tests.

## 1.0.1

- Handle empty configuration safely and observe only configured entities.
- Clean up timers and ignore stale asynchronous results after configuration
  changes or disconnection.
- Add lifecycle tests and automated validation/release workflows.

## 1.0.0

- Publish the initial HACS bundle and configurable standalone cards.
