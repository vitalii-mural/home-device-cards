const HOME_DEVICE_CARD_STYLE = ":host{display:block;color-scheme:light;--k-bg:#f4f3ef;--k-card:#fff;--k-text:#26322e;--k-muted:#64716b;--k-line:#e5e8e1;--k-soft:#edf0eb;--k-warm:#a46135;--k-warm-bg:#fbefe3;--k-cool:#386d7b;--k-cool-bg:#e9f2f3;--k-accent:#55765f;--k-accent-bg:#e8f0e7;--k-danger:#a53333}\n:host([dark]){color-scheme:dark;--k-bg:#171a1c;--k-card:#24282b;--k-text:#eef1ed;--k-muted:#abb6af;--k-line:#363d3b;--k-soft:#303735;--k-warm:#efb185;--k-warm-bg:#3b3028;--k-cool:#94cbd3;--k-cool-bg:#26373c;--k-accent:#a5cfaf;--k-accent-bg:#2d3e32;--k-danger:#ffb4ab}\n*{box-sizing:border-box}ha-card{display:block;background:transparent;box-shadow:none;border:0;border-radius:0;color:var(--k-text);font-family:var(--primary-font-family,system-ui,sans-serif)}\n.screen{max-width:440px;width:100%;margin:0 auto;background:var(--k-bg);border-radius:28px;padding:24px 17px 12px;min-height:360px}\nheader{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 6px 19px}.eyebrow{font-size:11px;letter-spacing:2px;color:var(--k-muted)}h1{font-size:31px;line-height:1.2;letter-spacing:-1px;font-weight:500;margin:4px 0 0}h2{font-size:15px;line-height:1.4;font-weight:500;letter-spacing:-.2px;margin:0}h3{font-size:14px;font-weight:500;margin:0 0 12px}.header-icon{color:var(--k-accent);--mdc-icon-size:23px}\nmain{display:grid;gap:13px}.panel{padding:17px;border-radius:23px;background:var(--k-card)}.panel-top{display:flex;align-items:center;justify-content:space-between;gap:9px}.heading{display:flex;align-items:center;gap:10px;min-width:0}.device-icon{height:39px;width:39px;flex-shrink:0;border-radius:14px;display:grid;place-items:center;--mdc-icon-size:21px}.warm{background:var(--k-warm-bg);color:var(--k-warm)}.cool{background:var(--k-cool-bg);color:var(--k-cool)}.neutral{background:var(--k-soft);color:var(--k-muted)}\n.secondary{display:block;color:var(--k-muted);font-size:11px;line-height:1.5;margin-top:2px}.heating{color:var(--k-warm)}button,select{font:inherit;font-size:12px;color:inherit}button{border:0;cursor:pointer}button:focus-visible,select:focus-visible,a:focus-visible{outline:2px solid var(--k-accent);outline-offset:3px}button:disabled,select:disabled{cursor:default;opacity:.42}button[disabled] ha-icon{opacity:.7}.icon-button,.round{display:grid;place-items:center;width:44px;height:44px;min-width:44px;border-radius:50%;background:var(--k-soft);--mdc-icon-size:19px}.icon-button.active-warm{background:var(--k-warm-bg);color:var(--k-warm)}.icon-button.active-cool{background:var(--k-cool-bg);color:var(--k-cool)}\n.water-large{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:25px 1px 20px}.current{font-size:54px;line-height:1;letter-spacing:-2px;font-weight:400;white-space:nowrap;font-variant-numeric:tabular-nums}.degree{font-size:18px;letter-spacing:0;vertical-align:top;display:inline-block;margin:4px 0 0 3px}.setpoint{text-align:center}.adjust{display:flex;align-items:center;gap:9px;margin-top:8px}.adjust .round{width:40px;height:40px;min-width:40px}.target{font-size:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.progress{height:6px;background:var(--k-soft);border-radius:5px;overflow:hidden}.progress>span{display:block;height:100%;background:var(--k-warm);border-radius:5px}.waiting.progress>span{background:var(--k-muted)}.time{display:flex;align-items:center;gap:6px;color:var(--k-muted);font-size:11px;margin-top:12px;--mdc-icon-size:14px}\n.features,.modes{display:grid;grid-template-columns:1fr 1fr 1.15fr;gap:4px;padding:4px;background:var(--k-soft);border-radius:14px;margin-top:14px}.feature,.mode{min-height:42px;border-radius:10px;font-size:11px;background:transparent;padding:6px 3px;white-space:nowrap}.feature[aria-pressed=true]{background:var(--k-card);color:var(--k-warm)}.mode{display:flex;align-items:center;justify-content:center;gap:4px;--mdc-icon-size:15px}.mode[aria-pressed=true]{background:var(--k-card);color:var(--k-cool)}\n.air-temperature{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:23px 11px;text-align:center}.air-value{font-size:43px;line-height:1;letter-spacing:-1.8px;font-variant-numeric:tabular-nums}.air-degree{font-size:17px;vertical-align:top}.fan{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;font-size:11px;color:var(--k-muted)}.fan-label{display:flex;align-items:center;gap:7px;--mdc-icon-size:16px}.fan select{max-width:145px;min-height:36px;background:transparent;border:0;border-radius:8px;padding:7px 6px;font-size:11px}.fan option{background:var(--k-card);color:var(--k-text)}\n.small-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.metric{position:relative;border-radius:21px;background:var(--k-card);padding:17px;min-width:0}.metric>ha-icon{position:absolute;right:14px;top:17px;color:var(--k-muted);--mdc-icon-size:17px}.metric-value{display:block;margin-top:10px;font-size:27px;font-variant-numeric:tabular-nums;letter-spacing:-.8px}.metric-value small{font-size:13px;letter-spacing:0;color:var(--k-muted)}.metric .secondary{padding-right:15px}.empty-caption{display:block;color:var(--k-muted);font-size:11px;margin-top:4px}\n.status-dot{width:7px;height:7px;border-radius:50%;background:var(--k-muted);margin-right:5px}.status-dot.online{background:var(--k-accent)}.river-values{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-top:18px}.river-value{font-size:29px;line-height:1.2;font-variant-numeric:tabular-nums}.river-value small{font-size:14px}.power-values{font-size:16px;margin-top:5px;font-variant-numeric:tabular-nums}.text-button{display:flex;align-items:center;justify-content:space-between;width:100%;padding:15px 0 0;color:var(--k-muted);background:transparent;font-size:11px;min-height:38px;--mdc-icon-size:16px}\n.links{display:grid;gap:8px}.link{display:flex;align-items:center;gap:12px;width:100%;padding:14px 17px;border-radius:18px;background:var(--k-card);text-align:left;color:var(--k-text);text-decoration:none;--mdc-icon-size:20px;min-height:67px}.link>ha-icon{flex-shrink:0;color:var(--k-muted)}.link .chevron{margin-left:auto;--mdc-icon-size:17px}.link strong{font-size:12px;font-weight:500}.link small{display:block;font-size:11px;font-weight:400;color:var(--k-muted);margin-top:3px}\nnav{display:flex;justify-content:space-around;gap:5px;border-top:1px solid var(--k-line);margin-top:17px;padding-top:12px}.nav-button{display:flex;flex-direction:column;align-items:center;gap:5px;background:transparent;color:var(--k-muted);border-radius:14px;padding:8px 17px;font-size:11px;min-width:75px;--mdc-icon-size:20px}.nav-button[aria-pressed=true]{background:var(--k-accent-bg);color:var(--k-accent)}\n.data-row{display:flex;justify-content:space-between;align-items:center;gap:15px;border-bottom:1px solid var(--k-line);padding:12px 0;font-size:12px;line-height:1.5}.data-row:last-child{border:0}.data-row>span:last-child{text-align:right;font-variant-numeric:tabular-nums}.subheading{font-size:11px;color:var(--k-muted);margin:6px 0 3px}.notice{font-size:12px;line-height:1.6;color:var(--k-muted);margin:0}.error{padding:12px 15px;border-radius:15px;background:var(--k-card);color:var(--k-danger);font-size:12px;line-height:1.5}.graph-slot{min-height:120px}.graph-slot>*{display:block}.button-row{display:flex;gap:8px;flex-wrap:wrap}.flat-button{background:var(--k-soft);border-radius:12px;min-height:44px;padding:10px 14px;font-size:12px}.wide-button{width:100%;text-align:left}.powered-note{font-size:11px;color:var(--k-muted);line-height:1.5}.screen [hidden]{display:none!important}\n\n@media(pointer:coarse){.feature,.mode,.fan select,.round,.adjust .round{min-height:44px}.adjust .round{min-width:40px;width:40px}}\n.screen[data-layout=desktop]{max-width:none;min-height:calc(100vh - 56px);padding:28px;display:grid;grid-template-columns:1fr auto;grid-template-rows:auto 1fr;gap:22px;border-radius:0}\n.screen[data-layout=desktop] header{padding:0}.screen[data-layout=desktop] .header-icon{display:none}.desktop-caption{font-size:12px;color:var(--k-muted);margin:8px 0 0}\n.screen[data-layout=desktop] nav{grid-column:2;grid-row:1;margin:0;padding:0;border:0;align-self:center}.screen[data-layout=desktop] main{grid-column:1/-1;min-width:0;align-content:start}\n.desktop-board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-areas:'water air overview' 'energy energy energy';gap:16px;align-items:start}\n.desktop-water{grid-area:water}.desktop-air{grid-area:air}.desktop-overview{grid-area:overview;display:grid;gap:14px;min-width:0}.desktop-energy{grid-area:energy;min-width:0}.desktop-media{grid-area:media;min-width:0}\n.desktop-water>.panel,.desktop-air>.panel{min-height:300px}.desktop-board .panel{padding:20px}.desktop-board .current{font-size:52px}.desktop-board .water-large{margin-top:30px;margin-bottom:25px}.desktop-board .heading{gap:8px}.desktop-board h2{font-size:14px}.desktop-board .target{font-size:19px}.desktop-board .adjust{gap:6px}.desktop-board .adjust .round{width:34px;min-width:34px;height:38px}.desktop-board .metric{padding:15px}.desktop-board .metric .secondary{padding-right:14px}.desktop-board .metric-value{font-size:26px}\n.energy-heading{display:flex;justify-content:space-between;align-items:center;gap:12px}.power-now{font-size:20px;white-space:nowrap;font-variant-numeric:tabular-nums}.power-now small{font-size:11px;color:var(--k-muted)}.energy-stats{display:flex;gap:34px;margin:16px 0 10px}.energy-stats strong{display:block;font-size:24px;font-weight:400;margin-top:4px;font-variant-numeric:tabular-nums}.energy-stats strong small{font-size:11px;color:var(--k-muted)}.desktop-energy .graph-slot{min-height:180px}.desktop-energy .text-button{border-top:1px solid var(--k-line)}.desktop-media>.device-icon{margin-bottom:16px}.desktop-media .link{background:var(--k-soft);margin-top:22px;padding:12px}.desktop-media .notice{margin-top:14px}\n.screen[data-columns=two] .desktop-board{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:'water air' 'overview overview' 'energy energy'}.screen[data-columns=two] .desktop-overview{grid-template-columns:1fr 1fr;align-items:stretch}.screen[data-columns=two] .desktop-overview>.small-grid{align-content:stretch}.screen[data-columns=two] .energy-heading{align-items:start;flex-direction:column}.screen[data-columns=two] .energy-stats{gap:16px;flex-wrap:wrap}.screen[data-columns=two]{padding:20px}";

const HOME_DEVICE_FEEDBACK_STYLE = `
.socket-power-button,.outlets-toggle{touch-action:manipulation;user-select:none;-webkit-touch-callout:none}
.home-power[data-holding]::after{content:"";position:absolute;inset:2px;border:2px solid currentColor;border-radius:50%;pointer-events:none;animation:socket-hold-sweep 500ms linear both}
@keyframes socket-hold-sweep{
  0%{clip-path:polygon(50% 50%,50% 0,50% 0,50% 0,50% 0,50% 0,50% 0)}
  12.5%{clip-path:polygon(50% 50%,50% 0,100% 0,100% 0,100% 0,100% 0,100% 0)}
  37.5%{clip-path:polygon(50% 50%,50% 0,100% 0,100% 100%,100% 100%,100% 100%,100% 100%)}
  62.5%{clip-path:polygon(50% 50%,50% 0,100% 0,100% 100%,0 100%,0 100%,0 100%)}
  87.5%{clip-path:polygon(50% 50%,50% 0,100% 0,100% 100%,0 100%,0 0,0 0)}
  100%{clip-path:polygon(50% 50%,50% 0,100% 0,100% 100%,0 100%,0 0,50% 0)}
}
.single-card .outage-card{padding:18px;border-radius:23px}
.single-card .outage-header{display:grid;align-items:start;justify-content:space-between;gap:10px;padding:0 0 13px;grid-template-columns:minmax(0,1fr) auto}
.single-card .outage-header h2{font-size:16px;font-weight:600}
.single-card .outage-group{padding:0;border-radius:12px;background:none;font-size:11px;font-variant-numeric:tabular-nums;display:block;margin-top:4px;color:var(--k-muted)}
.single-card .outage-status{padding:13px;border-radius:15px;background:var(--k-accent-bg);color:var(--k-accent);font-size:13px;font-weight:500;display:flex;align-items:center;gap:12px}
.single-card .outage-status[data-status=outage]{background:var(--k-warm-bg);color:var(--k-warm)}
.single-card .outage-status[data-status=unknown]{background:var(--k-soft);color:var(--k-muted)}
.single-card .outage-countdown{font-variant-numeric:tabular-nums;margin:3px 0 0;font-size:11px;line-height:1.5}
.single-card .outage-change{display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:11px;padding:12px 13px;border-left:0;border-radius:13px;background:var(--k-warm-bg);color:var(--k-warm);font-size:13px}
.single-card .outage-comparison{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px 24px;border-top:1px solid color-mix(in srgb,var(--k-warm) 24%,transparent);padding-top:8px;font-size:12px;overflow-wrap:anywhere;font-variant-numeric:tabular-nums;grid-column:1/-1;position:relative}
.single-card .outage-change-label{color:var(--k-muted)}
.single-card .outage-change-values{font-weight:600;margin-top:4px;font-size:13px}
.single-card .outage-source-warning{margin-top:10px;padding:10px 12px;border-radius:13px;background:var(--k-soft);color:var(--k-muted);font-size:11px;line-height:1.45}
.single-card .outage-tabs{display:flex;gap:12px;margin:0;padding:0;border-radius:0;background:none}
.single-card .outage-tabs button{flex:1;min-height:44px;border-radius:0;background:transparent;color:var(--k-muted);font-size:12px;padding:0;border-bottom:2px solid transparent}
.single-card .outage-tabs button[aria-selected=true]{background:none;color:var(--k-accent);border-bottom-color:var(--k-accent)}
.single-card .outage-ticks{display:flex;justify-content:space-between;margin-bottom:4px;color:var(--k-muted);font-size:11px;font-variant-numeric:tabular-nums}
.single-card .outage-track{display:grid;grid-template-columns:repeat(48,minmax(0,1fr));gap:2px;height:24px}
.single-card .outage-cell{min-width:0;border-radius:3px;background:var(--k-accent-bg)}
.single-card .outage-cell.is-off{background:var(--k-muted)}
.single-card .outage-cell.is-possible{background:repeating-linear-gradient(135deg,var(--k-warm-bg) 0 3px,var(--k-warm) 3px 4px)}
.single-card .outage-cell.is-changed{background:var(--k-warm)}
.single-card .outage-cell.is-possible.is-changed{background:repeating-linear-gradient(135deg,var(--k-warm) 0 3px,var(--k-warm-bg) 3px 5px)}
.single-card .outage-cell.is-unknown{background:var(--k-soft)}
.single-card .outage-legend{display:flex;flex-wrap:wrap;gap:6px 10px;margin-top:9px;color:var(--k-muted);font-size:10px}
.single-card .outage-key{display:inline-block;width:8px;height:8px;margin-right:4px;border-radius:2px;background:var(--k-muted)}
.single-card .outage-key-possible{background:var(--k-warm-bg);box-shadow:inset 0 0 0 1px var(--k-warm)}
.single-card .outage-key-changed{background:var(--k-warm)}
.single-card .outage-intervals{display:flex;flex-wrap:wrap;gap:5px;margin-top:9px}
.single-card .outage-interval{padding:5px 8px;border-radius:8px;background:var(--k-soft);font-size:11px;font-variant-numeric:tabular-nums}
.single-card .outage-interval.is-possible{background:var(--k-warm-bg);color:var(--k-warm)}
.single-card .outage-interval.is-changed{box-shadow:inset 0 0 0 1px var(--k-warm)}
.single-card .outage-header-tools{display:grid;justify-items:end;gap:5px;max-width:130px;text-align:right;font-size:10px;color:var(--k-muted)}
.single-card .outage-header-tools a{color:var(--k-accent);text-decoration:none;padding:3px 0}
.single-card .outage-status svg{width:30px;height:30px;flex-shrink:0}
.single-card .outage-status strong{display:block;font-size:17px;font-weight:600}
.single-card .outage-comparison:after{content:'→';position:absolute;left:50%;top:24px;transform:translateX(-50%)}
.single-card .outage-comparison>div:nth-child(even){text-align:right}
.single-card .outage-change-label,.single-card .outage-change-values{display:block}
.single-card .outage-day-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px}
.single-card .outage-duration{font-size:11px;text-align:right;font-variant-numeric:tabular-nums}
.single-card .outage-card [hidden]{display:none!important}
@media(max-width:360px){.single-card .outage-card{padding:15px}.single-card .outage-track{display:grid;grid-template-columns:repeat(48,minmax(0,1fr));gap:2px;height:24px}}
.single-card .socket-card,.single-card .room-sensor-card{width:100%;margin:0;padding:20px;border-radius:24px;background:var(--k-card);color:var(--k-text);font:14px/1.4 system-ui,sans-serif}
.single-card .socket-card *,.single-card .room-sensor-card *{box-sizing:border-box}
.single-card .socket-card svg,.single-card .room-sensor-card svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}
.single-card .socket-header,.single-card .room-header{display:flex;align-items:center;gap:10px;padding:0}
.single-card .socket-icon,.single-card .room-icon{width:40px;height:40px;display:grid;place-items:center;flex:0 0 40px;border-radius:14px;background:var(--k-soft);color:var(--k-accent)}
.single-card .socket-heading,.single-card .room-heading{flex:1;min-width:0}
.single-card .socket-card h2,.single-card .room-sensor-card h2{font-size:14px;font-weight:500;line-height:1.4;margin:0}
.single-card .socket-card .secondary,.single-card .room-sensor-card .secondary{display:flex;align-items:center;gap:5px;color:var(--k-muted);font-size:12px;line-height:1.4}
.single-card .socket-energy{display:grid;width:100%;grid-template-columns:1fr 1fr;align-items:end;gap:22px;margin-top:22px;padding:0;background:transparent;text-align:left;color:inherit}
.single-card .socket-energy-copy{display:flex;min-width:0;flex-direction:column}
.single-card .socket-energy-value{display:block;margin-top:6px;font-size:38px;font-weight:400;line-height:1.2;letter-spacing:-1px;white-space:nowrap;font-variant-numeric:tabular-nums}
.single-card .socket-energy-value small{font-size:14px;color:var(--k-muted);margin-left:5px;letter-spacing:0}
.single-card .socket-card svg.socket-energy-chart{display:block;width:100%;height:38px;margin-bottom:5px;color:var(--k-cool)}
.single-card .socket-energy-chart path{fill:currentColor;stroke:none}
.single-card .socket-metrics{display:grid;grid-template-columns:1.12fr 1fr 1fr;margin:21px 0 0;padding:13px 0;border-radius:14px;background:var(--k-soft)}
.single-card .socket-reading{display:block;width:100%;min-width:0;padding:0 14px;background:transparent;text-align:left;color:inherit}
.single-card .socket-reading+.socket-reading{border-left:1px solid var(--k-line)}
.single-card .socket-reading-label{display:flex;align-items:center;gap:5px;white-space:nowrap}
.single-card .socket-reading-label svg{width:15px;height:15px}
.single-card .socket-reading-value{display:block;margin-top:8px;font-size:21px;font-weight:400;line-height:1.2;letter-spacing:-.4px;white-space:nowrap;font-variant-numeric:tabular-nums}
.single-card .socket-reading-value small{font-size:13px;color:var(--k-muted);margin-left:4px;letter-spacing:0}
.single-card .room-reading .metric-value{font-size:36px;line-height:1.2;font-weight:400;letter-spacing:-1.5px;font-variant-numeric:tabular-nums}
.single-card .room-reading .metric-value small{font-size:17px;margin-left:5px;letter-spacing:0;color:var(--k-muted)}
.single-card .socket-card .socket-missing{color:var(--k-muted);font-size:17px!important;letter-spacing:0!important;font-weight:400!important}
.single-card .socket-reading .socket-missing{font-size:23px!important;letter-spacing:0!important}
.single-card .room-battery{display:flex;align-items:center;gap:5px;color:var(--k-muted);font-size:12px;white-space:nowrap}
.single-card .room-battery svg{width:16px;height:16px}
.single-card .room-readings{display:grid;grid-template-columns:1fr 1fr;margin:16px 0 0}
.single-card .room-reading{min-width:0}
.single-card .room-reading:first-child{padding-right:22px}
.single-card .room-reading+.room-reading{border-left:1px solid var(--k-line);padding-left:22px}
.single-card .room-reading .secondary{white-space:nowrap}
.single-card .room-reading .metric-value{margin-top:8px}
.single-card .room-more-info{display:block;padding:0;background:transparent;text-align:left;color:inherit;width:100%;min-width:0}
.single-card .room-history{display:block;width:100%;padding:0;margin-top:8px;background:transparent;color:var(--k-muted);text-align:left}
.single-card .room-sensor-card svg.room-history-chart{display:block;width:100%;height:21px;fill:none}
.single-card .room-history-chart path{fill:none;stroke:var(--k-cool);stroke-width:1.35;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;opacity:.78}
.single-card .river-card .river-missing{color:var(--k-muted);font-size:17px!important;letter-spacing:0!important;font-weight:400!important}
.single-card .river-card .river-large.river-missing{font-size:23px!important;margin-bottom:10px}
.single-card .river-card .river-percent.river-missing{font-size:17px!important;margin-top:13px;margin-bottom:14px}
.single-card .river-card .river-power strong.river-missing{font-size:15px!important;margin-top:9px}

.single-card .socket-card .socket-missing,.single-card .room-sensor-card .room-missing,.single-card .river-card .river-missing{font-size:16px!important;color:var(--k-muted);font-weight:400!important;letter-spacing:0!important}
.single-card .socket-missing small,.single-card .room-missing small,.single-card .river-missing small{display:none}
.single-card .room-reading .metric-value{min-height:43px;display:flex;align-items:baseline}

.single-card [data-live-panel="boiler"] .adjust .round{width:40px;height:40px;min-width:40px;min-height:40px;flex:0 0 40px;padding:0;aspect-ratio:1;border-radius:50%}
.single-card [data-live-panel="air"] .air-more{border-top:1px solid var(--k-line);margin-top:12px;padding-top:7px}
.single-card [data-live-panel="air"] .air-more summary{display:flex;align-items:center;min-height:44px;color:var(--k-muted);font-size:12px;cursor:pointer}
.single-card [data-live-panel="air"] .air-more summary::after{content:'⌄';margin-left:auto;font-size:18px}
.single-card [data-live-panel="air"] .air-more[open] summary::after{transform:rotate(180deg)}
.single-card [data-live-panel="air"] .modes{grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;padding:4px}
.single-card [data-live-panel="air"] .air-temperature{padding:14px 0;min-height:0}
.single-card [data-live-panel="air"] .modes{margin-top:0;margin-bottom:12px}
.single-card [data-live-panel="air"] .mode{width:100%;height:44px;min-height:44px;padding:0;border-radius:12px;background:transparent;--mdc-icon-size:20px}
.single-card [data-live-panel="air"] .mode[aria-pressed="true"]{background:var(--k-cool-bg);color:var(--k-cool)}
.single-card [data-live-panel="air"] .mode svg{width:23px;height:23px}
.single-card [data-live-panel="air"] .air-fan{border-top:1px solid var(--k-line);padding:10px 0 12px}
.single-card [data-live-panel="air"] .air-fan-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:5px;font-size:12px}
.single-card [data-live-panel="air"] .air-fan-speed{color:var(--k-muted);font-size:12px}
.single-card [data-live-panel="air"] .air-fan-speeds{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:2px}
.single-card [data-live-panel="air"] .air-fan-speeds button{display:grid;place-items:center;min-width:0;min-height:44px;padding:4px 0;border-radius:10px;background:transparent;color:var(--k-muted)}
.single-card [data-live-panel="air"] .air-fan-speeds button[aria-pressed="true"]{background:var(--k-cool-bg);color:var(--k-cool)}
.single-card [data-live-panel="air"] .air-fan-speeds svg{width:24px;height:24px;flex-shrink:0}
.single-card [data-live-panel="air"] .air-inline-icon{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="air"] .air-inline-icon text{fill:currentColor;stroke:none;font:10px system-ui,sans-serif}
.single-card [data-live-panel="air"] .air-fan-blades{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="air"] .air-swing-main{display:grid;grid-template-columns:1fr 1fr;gap:15px;border-top:1px solid var(--k-line);margin-top:2px;padding:10px 0 12px}
.single-card [data-live-panel="air"] .air-swing-main-button{display:flex;flex-direction:row;align-items:center;justify-content:center;gap:7px;min-width:0;min-height:44px;padding:2px;background:transparent;color:var(--k-text);font-size:11px}
.single-card [data-live-panel="air"] .air-swing-main-icon{display:grid;place-items:center;width:44px;height:44px;flex:0 0 44px;border:1px solid var(--k-line);border-radius:50%;color:var(--k-muted)}
.single-card [data-live-panel="air"] .air-swing-main-button[aria-pressed="true"] .air-swing-main-icon{border-color:var(--k-cool);background:var(--k-cool-bg);color:var(--k-cool)}
.single-card [data-live-panel="air"] .air-swing-main-icon svg{width:28px;height:28px}
.single-card [data-live-panel="air"] .air-fixed-palette{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;padding:4px 0 10px}
.single-card [data-live-panel="air"] .air-fixed-position{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;min-height:64px;padding:7px 2px;background:var(--k-soft);color:var(--k-muted);border-radius:14px;font-size:11px}
.single-card [data-live-panel="air"] .air-fixed-position[aria-pressed="true"]{background:var(--k-cool-bg);color:var(--k-cool)}
.single-card [data-live-panel="air"] .air-fixed-position-icon{display:grid;place-items:center;width:36px;height:36px;color:inherit}
.single-card [data-live-panel="air"] .air-fixed-position-icon svg{width:36px;height:36px}
.single-card [data-live-panel="air"] .air-control-label{font-size:11px;color:var(--k-muted);margin:8px 0 5px}
.single-card [data-live-panel="air"] .air-switches{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
.single-card [data-live-panel="air"] .air-switch{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;min-height:70px;padding:4px 2px;background:transparent;color:var(--k-muted);font-size:10px;text-align:center;white-space:normal}
.single-card [data-live-panel="air"] .air-control-icon{display:grid;place-items:center;width:48px;height:48px;border:1px solid var(--k-line);border-radius:50%;color:var(--k-muted)}
.single-card [data-live-panel="air"] .air-control-icon svg{width:28px;height:28px}
.single-card [data-live-panel="air"] .air-switch[aria-pressed="true"]{color:var(--k-cool)}
.single-card [data-live-panel="air"] .air-switch[aria-pressed="true"] .air-control-icon{border-color:var(--k-cool);background:transparent;color:var(--k-cool);border-width:1.6px}
.single-card [data-live-panel="air"] .air-switch[aria-pressed="true"]{font-weight:500}
.single-card [data-live-panel="air"] .air-switch[aria-pressed="true"] .air-control-icon svg{stroke-width:1.9}
.single-card [data-live-panel="air"] .air-line-icon{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="air"] .air-icon-text{fill:currentColor;stroke:none;font:700 10px system-ui,sans-serif}
.single-card [data-live-panel="air"] .air-rays path{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.single-card [data-live-panel="air"] .air-rays .ray{stroke-dasharray:1.5 2.5}
.single-card [data-live-panel="air"] .air-rays .ray.selected{stroke-dasharray:none}
.single-card [data-live-panel="air"] .round[data-pending="true"] .air-inline-icon{display:none}
.pending-spinner{box-sizing:border-box;width:16px;height:16px;border:2px solid var(--k-line);border-top-color:currentColor;border-radius:50%;color:var(--k-warm)}
.round .pending-spinner{display:none}

.single-card .device-icon>.air-inline-icon{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="air"] .air-unified{background:var(--k-soft);border-radius:12px;padding:4px;margin-top:12px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px}
.single-card [data-live-panel="air"] .air-unified-first,.single-card [data-live-panel="air"] .air-unified-second,.single-card [data-live-panel="air"] .air-unified .air-fixed-palette{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;height:54px;padding:0;margin:0}
.single-card [data-live-panel="air"] .air-unified button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;width:100%;height:54px;min-height:54px;padding:7px 2px;border:0;border-radius:8px;background:transparent;color:var(--k-muted);font-size:11px;white-space:nowrap}
.single-card [data-live-panel="air"] .air-unified button[aria-pressed="true"]{background:transparent;color:var(--k-cool);font-weight:500}
.single-card [data-live-panel="air"] .air-unified .air-control-icon,.single-card [data-live-panel="air"] .air-unified .air-swing-main-icon,.single-card [data-live-panel="air"] .air-unified .air-fixed-position-icon{width:18px;height:18px;flex:0 0 18px;border:0;background:transparent;color:inherit;border-radius:0}
.single-card [data-live-panel="air"] .air-unified svg{width:18px;height:18px}
.single-card [data-live-panel="air"] .air-fan-speeds{background:var(--k-soft);border-radius:12px;padding:3px}
.single-card [data-live-panel="air"] .air-fan-speeds button[aria-pressed="true"]{background:var(--k-card)}

.single-card [data-live-panel="boiler"] .features{grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:3px}
.single-card [data-live-panel="boiler"] .feature{display:flex;align-items:center;justify-content:center;gap:4px;min-width:0;padding:6px 3px;font-size:11px;white-space:normal}
.single-card [data-live-panel="boiler"] .mode-name{min-width:0;overflow-wrap:anywhere}
.single-card [data-live-panel="boiler"] .boiler-feature-icon{display:inline-grid;place-items:center;flex:0 0 16px;width:16px;height:16px;color:inherit}
.single-card [data-live-panel="boiler"] .boiler-feature-icon svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.single-card .secondary{font-size:12px}
.single-card [data-live-panel="boiler"] .feature{font-size:12px}
.single-card [data-live-panel="boiler"] .feature[aria-pressed="true"]{font-weight:600}
.single-card .features:not(:has(>button:not([hidden]))),.single-card .air-unified:not(:has(button:not([hidden]))),.single-card .air-fan:has(.air-fan-speeds[hidden]){display:none}
.single-card .socket-missing small,.single-card .room-missing small,.single-card .river-missing small,.temperature-missing small{display:none}
.single-card .temperature-missing{font-size:16px!important;color:var(--k-muted)!important;letter-spacing:0!important;font-weight:400!important}
.single-card [data-live-panel="air"] .mode[aria-pressed="true"],.single-card [data-live-panel="air"] .air-fan-speeds button[aria-pressed="true"],.single-card [data-live-panel="air"] .air-fixed-position[aria-pressed="true"],.single-card [data-live-panel="air"] .air-unified button[aria-pressed="true"]{background:var(--k-card);color:var(--k-cool);font-weight:600}
.single-card [data-live-panel="air"] .air-swing-main-button[aria-pressed="true"]{background:var(--k-card);color:var(--k-cool);font-weight:600}
.single-card [data-live-panel="air"] .air-swing-main-button[aria-pressed="true"] .air-swing-main-icon{border-color:transparent;background:transparent;color:var(--k-cool)}
.single-card [data-live-panel="air"] .air-unified-first,.single-card [data-live-panel="air"] .air-unified-second{display:contents}
.single-card [data-live-panel="air"] .air-unified-first[hidden],.single-card [data-live-panel="air"] .air-unified-second[hidden]{display:none}.single-card [data-live-panel="air"] .air-unified .air-fixed-palette{grid-column:1/-1}
.single-card [data-live-panel="air"] .air-unified button{font-size:12px;line-height:1.1;white-space:normal;text-align:center;border-radius:10px}
.single-card [data-live-panel="air"] .air-switch[aria-pressed="true"]{font-weight:600}
.single-card .river-card[data-offline="true"]>:not(.river-header):not(.river-offline-note){display:none!important}
.single-card .river-card .river-offline-note{margin:12px 0 0;color:var(--k-muted);font-size:12px}
.round[data-pending="true"] ha-icon,.round[data-pending="true"] .air-inline-icon{display:none}
.single-card .round>.air-inline-icon,.single-card .icon-button>.air-inline-icon{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
[data-live-panel="air"] .pending-spinner{color:var(--k-cool)}
.round[data-pending="true"] .pending-spinner{display:block;animation:home-pending-spin .75s linear infinite}
/* Shared typography for every standalone device card, including mobile >= 360px. */
:host{--card-value-size:40px;--card-secondary-size:20px;--card-title-size:14px;--card-caption-size:12px}
.single-card{font-family:var(--primary-font-family,system-ui,sans-serif)}
.single-card .socket-card,.single-card .room-sensor-card,.single-card .river-card{font-family:inherit}
.single-card h2,.single-card .desktop-board h2,.single-card .socket-card h2,.single-card .room-sensor-card h2,.single-card .river-heading h2{font-size:var(--card-title-size);font-weight:500;line-height:1.4;letter-spacing:0}
.single-card .desktop-board .current,.single-card .air-value,.single-card .room-reading .metric-value,.single-card .river-large{font-size:var(--card-value-size);font-weight:400;line-height:1.2;letter-spacing:-1px;font-variant-numeric:tabular-nums}
.single-card .desktop-board .target,.single-card .river-power strong,.single-card .river-percent,.single-card .river-runtime strong{font-size:var(--card-secondary-size);font-weight:400;line-height:1.3;letter-spacing:-.3px;font-variant-numeric:tabular-nums}
.single-card .secondary,.single-card .socket-card .secondary,.single-card .room-sensor-card .secondary,.single-card .river-card .secondary,.single-card .river-reading,.single-card .river-detail-row{font-size:var(--card-caption-size);line-height:1.4}
.single-card .degree,.single-card .air-degree,.single-card .metric-value small,.single-card .target small,.single-card .river-large small,.single-card .river-percent small,.single-card .river-power strong small{font-size:var(--card-caption-size);font-weight:400;line-height:1.4;letter-spacing:0;vertical-align:baseline;margin:0 0 0 4px;color:var(--k-muted)}
.single-card .desktop-board .water-large{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto 48px;align-items:center;column-gap:12px;row-gap:7px;margin:24px 0 20px}
.single-card .water-large .setpoint{display:contents}
.single-card .water-large .setpoint>.secondary{grid-column:2;grid-row:1;text-align:center;margin:0}
.single-card .water-large>.current{grid-column:1;grid-row:2}
.single-card .desktop-board .water-large .adjust{grid-column:2;grid-row:2;margin:0;align-self:center}
.single-card .water-large>.boiler-current-label{grid-column:1;grid-row:1;margin:0}
.single-card .desktop-board .water-large .adjust{height:48px;gap:8px}
.single-card .water-large .target{min-width:45px;text-align:center}

.single-card .desktop-water>.panel{min-height:0}
@keyframes home-pending-spin{to{transform:rotate(360deg)}}
@media(pointer:coarse){.single-card [data-live-panel="boiler"] .adjust .round{width:44px;height:44px;min-width:44px;min-height:44px;flex-basis:44px}}
@media(prefers-reduced-motion:reduce){.round[data-pending="true"] .pending-spinner{animation:none}}
.single-card .sensor-status-card{display:flex;flex-direction:column;width:100%;height:100%;margin:0;padding:16px;border-radius:24px;background:var(--k-card);color:var(--k-text);font:14px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
.single-card .sensor-status-card[data-kind=door]{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;align-content:start}
.single-card .sensor-status-card[data-kind=door] .sensor-header{grid-column:1/-1}
.single-card .sensor-status-card[data-kind=door] .sensor-heading{margin:6px 0 0;align-self:center}
.single-card .sensor-status-card[data-kind=door] .sensor-main{margin:6px 0 0;justify-content:flex-end;align-self:center;text-align:right}
.single-card .sensor-status-card[data-kind=door] .sensor-extra{grid-column:1/-1}
.single-card .door-history{position:absolute;inset:0;width:100%;height:100%;padding:0;border-radius:inherit;background:transparent}
.single-card .door-history:disabled{opacity:1}
.single-card .sensor-header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0}
.single-card .sensor-icon{display:grid;place-items:center;flex:0 0 40px;width:40px;height:40px;border-radius:14px;background:var(--k-accent-bg);color:var(--k-accent)}
.single-card .sensor-icon svg,.single-card .sensor-caption svg,.single-card .sensor-inline-icon svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card .sensor-heading{min-width:0;margin:6px 0 8px}
.single-card .sensor-status-card h2{margin:0;color:var(--k-text);font-size:16px;font-weight:600;line-height:1.3}
.single-card .sensor-heading p{margin:2px 0 0;color:var(--k-muted);font-size:12px}
.single-card .sensor-meta{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:3px 8px;min-width:0}
.single-card .sensor-reading{display:inline-flex;align-items:center;gap:3px;color:var(--k-muted);font-size:12px;white-space:nowrap}
.single-card .sensor-reading[hidden]{display:none}
.single-card .sensor-reading-label{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.single-card .sensor-inline-icon{display:flex}
.single-card .sensor-inline-icon svg{width:13px;height:13px}
.single-card .sensor-main{display:flex;align-items:center;gap:6px;min-height:24px;margin-top:auto}
.single-card .sensor-status{color:var(--k-accent);font-size:15px;font-weight:500;line-height:1.3}
.single-card .sensor-dot{width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:var(--k-accent)}
.single-card .sensor-status-card[data-kind=leak][data-state=active] .sensor-icon{background:color-mix(in srgb,var(--k-danger) 12%,var(--k-card));color:var(--k-danger)}
.single-card .sensor-status-card[data-kind=leak][data-state=active] .sensor-dot{background:var(--k-danger)}
.single-card .sensor-status-card[data-kind=leak][data-state=active] .sensor-status{color:var(--k-danger)}
.single-card .sensor-status-card[data-kind=door][data-state=active] .sensor-icon{background:var(--k-warm-bg);color:var(--k-warm)}
.single-card .sensor-status-card[data-kind=door][data-state=active] .sensor-dot{background:var(--k-warm)}
.single-card .sensor-status-card[data-kind=door][data-state=active] .sensor-status{color:var(--k-warm)}
.single-card .sensor-status-card[data-state=offline] .sensor-icon{background:var(--k-soft);color:var(--k-muted)}
.single-card .sensor-status-card[data-state=offline] .sensor-dot{background:var(--k-muted)}
.single-card .sensor-status-card[data-state=offline] .sensor-status{color:var(--k-muted)}
.single-card .sensor-extra{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid var(--k-line);font-size:12px}
.single-card .sensor-caption{display:flex;align-items:center;gap:5px;color:var(--k-muted)}
.single-card .sensor-caption svg{width:15px;height:15px}
.single-card .sensor-extra-value{color:var(--k-text)}
.single-card .sensor-extra-missing{color:var(--k-muted)}
@container device-card (max-width:380px){.single-card .sensor-status-card{padding:14px}.single-card .sensor-icon{width:36px;height:36px;flex-basis:36px}}
@container device-card (max-width:220px){
  .single-card .sensor-status-card{padding:12px;border-radius:18px}
  .single-card .sensor-icon{width:26px;height:26px;flex-basis:26px;border-radius:9px}
  .single-card .sensor-icon svg{width:15px;height:15px}
  .single-card .sensor-status{font-size:13px}
  .single-card .sensor-extra{flex-wrap:wrap;gap:4px}
}
.single-card .sensor-list {
  --sensor-list-columns: minmax(0, 1fr) minmax(73px, 19%) minmax(61px, 16%);
  padding:12px;
  border-radius:17px;
  background:var(--k-card);
  color:var(--k-text);
}
.single-card .sensor-list-title {display:flex;align-items:center;gap:7px;min-width:0}
.single-card .sensor-list-title h2 {min-width:0;margin:0;font-size:16px;overflow-wrap:anywhere}
.single-card .sensor-list-icon {
  display:grid;
  place-items:center;
  flex:0 0 30px;
  height:30px;
  border-radius:10px;
  background:var(--k-accent-bg);
  color:var(--k-accent);
}
.single-card .sensor-list-icon ha-icon {--mdc-icon-size:16px}
.single-card .sensor-list-icon svg {width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card .sensor-list-row {
  display:grid;
  grid-template-columns:var(--sensor-list-columns);
  align-items:center;
  gap:4px;
  min-height:47px;
  border-bottom:1px solid var(--k-line);
}
.single-card .sensor-list [role=list] .sensor-list-row:last-child {border-bottom:0}
.single-card .sensor-list-heading {min-height:47px;padding-bottom:6px}
.single-card .sensor-list-heading .sensor-list-title {grid-column:1 / -1}
@container device-card (max-width:340px){
  .single-card .sensor-list-title h2 {font-size:14px}
  .single-card .sensor-list-icon {flex-basis:25px;height:25px;border-radius:8px}
}
.single-card .sensor-list-name {display:flex;align-items:center;gap:7px;min-width:0;overflow-wrap:anywhere}
.single-card .sensor-list-name :is(ha-icon,ha-state-icon) {
  display:grid;
  place-items:center;
  flex:0 0 25px;
  height:25px;
  border-radius:8px;
  background:var(--k-accent-bg);
  color:var(--k-accent);
  --mdc-icon-size:14px;
}
.single-card .sensor-list-reading {
  min-width:0;
  min-height:44px;
  padding:0 2px;
  background:transparent;
  text-align:end;
  color:inherit;
  font-size:14px;
  font-variant-numeric:tabular-nums;
  overflow-wrap:anywhere;
}
.single-card .rooms-temperature {font-weight:600}
.single-card .rooms-humidity {color:var(--k-cool)}
.single-card .sensor-list-reading:focus-visible {outline-offset:-2px;border-radius:5px}
.single-card .leak-list {
  --sensor-list-columns: minmax(0, 1fr) minmax(106px, 34%);
}
.single-card .leak-list-status[data-state=active] {color:var(--k-danger);font-weight:600}
.single-card .leak-list-status[data-state=offline] {color:var(--k-muted)}
.single-card .rooms-humidity svg,
.single-card .sensor-list-icon svg + svg {display:none}
@media (max-width:600px) {
  .single-card .sensor-list {padding:0 7px 10px}
  .single-card .sensor-list-heading {min-height:42px;padding:0 7px;border:0}
  .single-card .sensor-list-title h2 {font-size:16px}
  .single-card .sensor-list-icon {flex-basis:19px;height:19px;background:none}
  .single-card .sensor-list-icon :is(svg,ha-icon) {width:19px;height:19px;--mdc-icon-size:19px}
  .single-card .sensor-list-icon svg:has(+ svg) {display:none}
  .single-card .sensor-list-icon svg + svg {display:block}
  .single-card .sensor-list [role=list] {
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(min(100%,max(30%,84px)),1fr));
    row-gap:10px;
    overflow:hidden;
  }
  .single-card .sensor-list [role=listitem] {
    position:relative;
    grid-template-columns:minmax(0,1fr);
    grid-template-rows:1fr auto auto;
    gap:0;
    padding:0 3px;
    border:0;
  }
  .single-card .sensor-list [role=listitem]::before {
    content:"";
    position:absolute;
    inset:0 auto 0 -1px;
    border-left:1px solid var(--k-line);
  }
  .single-card .sensor-list-name {justify-content:center;gap:5px;font-size:14px;font-weight:500;line-height:20px}
  .single-card .sensor-list-name :is(ha-icon,ha-state-icon) {
    flex-basis:17px;height:17px;background:none;color:var(--k-muted);--mdc-icon-size:17px;
  }
  .single-card .sensor-list-reading {text-align:center;line-height:1.2}
  .single-card .rooms-list .sensor-list-name {font-size:13px;color:color-mix(in srgb,var(--k-text),var(--k-muted))}
  .single-card .rooms-list .sensor-list-name :is(ha-icon,ha-state-icon) {display:none}
  .single-card .rooms-temperature {min-height:28px;font-size:18px;letter-spacing:-.35px}
  .single-card .rooms-humidity {
    display:flex;align-items:center;justify-content:center;gap:3px;min-height:24px;
    font-size:13px;font-weight:400;color:color-mix(in srgb,var(--k-muted) 80%,var(--k-cool));
  }
  .single-card .rooms-humidity svg {display:block;width:13px;height:13px;fill:none;stroke:var(--k-cool);stroke-width:1.8}
  .single-card .leak-list [role=listitem] {
    grid-template-columns:20px minmax(0,max-content);
    grid-template-rows:auto auto;
    justify-content:center;
    align-content:center;
    column-gap:7px;
    min-height:44px;
    padding:3px;
  }
  .single-card .leak-list .sensor-list-name {display:contents}
  .single-card .leak-list .sensor-list-name :is(ha-icon,ha-state-icon) {grid-row:1 / 3;height:20px;--mdc-icon-size:20px}
  .single-card .leak-list-status {min-height:0;padding:0;text-align:left;font-size:12px}
  .single-card .leak-list-status::after {content:"";position:absolute;inset:0}
  .single-card .leak-list-status[data-state=normal] {color:var(--k-accent)}
  .single-card .leak-list [role=listitem]:has([data-state=active]) {
    background:color-mix(in srgb,var(--k-danger) 10%,transparent);
    color:var(--k-danger);
    border-radius:10px;
  }
  .single-card .leak-list [role=listitem]:has([data-state=active]) :is(ha-icon,ha-state-icon) {color:inherit}
  @container device-card (max-width:340px) {
    .single-card .sensor-list-name {gap:3px;font-size:13px}
    .single-card .leak-list [role=listitem] {column-gap:4px}
  }
}
@container device-card (max-width:230px){
  .single-card .room-sensor-card{--room-side-width:43px;padding:9px 10px;border-radius:16px}
  .single-card .room-header{gap:5px}
  .single-card .room-icon{width:24px;height:24px;flex-basis:24px;border-radius:9px;background:var(--k-accent-bg)}
  .single-card .room-icon svg{width:15px;height:15px}
  .single-card .room-sensor-card h2{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .single-card .room-heading .secondary,.single-card .room-reading .secondary,.single-card .room-history{display:none}
  .single-card .room-battery{flex:0 0 var(--room-side-width);justify-content:space-between;gap:3px;font-size:11px;font-variant-numeric:tabular-nums}
  .single-card .room-battery svg,.single-card .room-reading+.room-reading .secondary svg{width:12px;height:12px}
  .single-card .room-readings{grid-template-columns:minmax(0,1fr) var(--room-side-width);gap:4px;margin-top:2px}
  .single-card .room-reading:first-child,.single-card .room-reading+.room-reading{border:0;padding:0}
  .single-card .room-reading+.room-reading{position:relative}
  .single-card .room-reading+.room-reading .secondary{position:absolute;top:50%;left:0;display:block;width:12px;height:12px;margin:0;transform:translateY(-50%);font-size:0;pointer-events:none}
  .single-card .room-reading .metric-value{align-items:center;min-height:44px;margin:0;font-size:clamp(17px,12cqi,23px);font-weight:500;letter-spacing:-.5px;white-space:nowrap}
  .single-card .room-reading .metric-value small{font-size:11px;margin-left:2px}
  .single-card .room-reading+.room-reading .metric-value{justify-content:flex-end;padding-left:12px;color:var(--k-muted);font-size:12px;letter-spacing:0}
  .single-card .room-reading+.room-reading .metric-value small{font-size:inherit;margin:0}
}
@container device-card (max-width:148px){
  .single-card .room-sensor-card{padding-inline:7px}
  .single-card .room-header{gap:4px}
  .single-card .room-icon{width:22px;height:22px;flex-basis:22px}
}
`;

const HOME_DEVICE_CONTAINER_STYLE = `
:host{container-type:inline-size;container-name:device-card}
@container device-card (max-width:380px){.single-card .panel{padding:14px}.single-card .desktop-water>.panel,.single-card .desktop-air>.panel{min-height:0}.single-card .heading{gap:8px}.single-card .device-icon{width:34px;height:34px}.single-card .current{font-size:47px}.single-card .adjust{gap:6px}.single-card .adjust .round{min-width:36px;width:36px;height:42px}.single-card .target{font-size:19px}.single-card .desktop-board h2{font-size:14px}.single-card .air-temperature{padding:22px 3px;gap:8px}.single-card .metric{padding:14px}.single-card .metric-value{font-size:25px}.single-card .feature,.single-card .mode{font-size:11px}.single-card .desktop-board .water-large{gap:8px}.single-card .data-row{gap:8px}.single-card .socket-card,.single-card .room-sensor-card{padding:16px}.single-card .socket-energy{gap:14px}.single-card .socket-energy-value{font-size:34px}.single-card .socket-energy-value small{font-size:12px}.single-card .socket-reading{padding:0 9px}.single-card .socket-reading-label{font-size:11px;gap:3px}.single-card .socket-reading-label svg{width:13px;height:13px}.single-card .socket-reading-value{font-size:19px}.single-card .socket-reading-value small{font-size:11px;margin-left:3px}.single-card .room-reading .metric-value{font-size:34px}.single-card .room-reading+.room-reading{padding-left:16px}}
@container device-card (min-width:680px){.single-card .desktop-board .panel{padding:20px}.single-card .desktop-air>.panel{min-height:300px}.single-card .desktop-board .current{font-size:52px}.single-card .desktop-board .water-large{margin-top:30px;margin-bottom:25px}.single-card .desktop-board .heading{gap:8px}.single-card .desktop-board h2{font-size:14px}.single-card .desktop-board .target{font-size:19px}.single-card .desktop-board .adjust{gap:6px}.single-card .desktop-board .adjust .round{width:34px;min-width:34px;height:38px}.single-card .desktop-board .metric{padding:15px}.single-card .desktop-board .metric .secondary{padding-right:14px}.single-card .desktop-board .metric-value{font-size:26px}}
@container device-card (max-width:400px){.single-card .desktop-board .water-large{column-gap:8px}.single-card .desktop-board .water-large .adjust{gap:5px}}
`;

const HOME_TV_CARD_STYLE = `
.single-card [data-live-panel="tv"]{--tv-bg:var(--k-card);--tv-soft:var(--k-soft);--tv-active:var(--k-accent-bg);--tv-text:var(--k-text);--tv-muted:var(--k-muted);width:100%;margin:0;padding:18px;background:var(--tv-bg);color:var(--tv-text);border-radius:24px}
.single-card [data-live-panel="tv"] .tv-header{display:flex;align-items:center;gap:10px;margin:0 0 14px;padding:0}
.single-card [data-live-panel="tv"] .tv-symbol{display:grid;place-items:center;flex:0 0 36px;width:36px;height:36px;border-radius:12px;background:var(--tv-soft);color:var(--tv-muted)}
.single-card [data-live-panel="tv"] .tv-symbol svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="tv"] .tv-heading{display:flex;flex:1;min-width:0;flex-direction:column;gap:2px}
.single-card [data-live-panel="tv"] .tv-heading h2{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:500}
.single-card [data-live-panel="tv"] .tv-status{overflow:hidden;color:var(--tv-muted);font-size:12px;line-height:1.4;text-overflow:ellipsis;white-space:nowrap}
.single-card [data-live-panel="tv"] button{display:grid;place-items:center;position:relative;flex:0 0 44px;width:44px;min-width:44px;height:44px;min-height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;font:500 13px/1 system-ui,sans-serif;touch-action:manipulation}
.single-card [data-live-panel="tv"] button:hover:not(:disabled){background:var(--tv-active)}
.single-card [data-live-panel="tv"] button:active:not(:disabled){transform:scale(.95)}
.single-card [data-live-panel="tv"] button:focus-visible{outline:2px solid var(--k-accent);outline-offset:2px}
.single-card [data-live-panel="tv"] button:disabled{cursor:default;opacity:.36}
.single-card [data-live-panel="tv"] button[aria-pressed="true"]{background:var(--tv-active)}
.single-card [data-live-panel="tv"] button svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="tv"] .tv-power{margin-left:auto}
.single-card [data-live-panel="tv"] .tv-main{display:grid;grid-template-columns:44px 140px 44px;align-items:center;justify-content:space-evenly;gap:8px;margin-bottom:24px}
.single-card [data-live-panel="tv"] .tv-assist{color:var(--tv-muted)}
.single-card [data-live-panel="tv"] .tv-dpad{display:grid;grid-template:repeat(3,44px)/repeat(3,44px);padding:4px;border-radius:50%;background:var(--tv-soft)}
.single-card [data-live-panel="tv"] .tv-up{grid-area:1/2}.single-card [data-live-panel="tv"] .tv-left{grid-area:2/1}.single-card [data-live-panel="tv"] .tv-ok{grid-area:2/2;background:var(--tv-bg);box-shadow:0 1px 4px color-mix(in srgb,var(--tv-text) 8%,transparent)}.single-card [data-live-panel="tv"] .tv-right{grid-area:2/3}.single-card [data-live-panel="tv"] .tv-down{grid-area:3/2}
.single-card [data-live-panel="tv"] .tv-volume{display:flex;flex-direction:column;border-radius:22px;background:var(--tv-soft)}
.single-card [data-live-panel="tv"] .tv-system{display:grid;grid-template-columns:repeat(2,1fr);width:min(100%,232px);margin-inline:auto;padding:2px;border-radius:14px;background:var(--tv-soft)}
.single-card [data-live-panel="tv"] .tv-system button{border-radius:12px}
.single-card [data-live-panel="tv"] .tv-media{display:grid;grid-template-columns:repeat(3,1fr);width:min(100%,232px);margin:6px auto 0}
.single-card [data-live-panel="tv"] .tv-system button,.single-card [data-live-panel="tv"] .tv-media button{display:flex;justify-content:center;gap:2px;width:100%}
.single-card [data-live-panel="tv"] .tv-media button:nth-child(2) svg{width:16px;height:16px}
.single-card [data-live-panel="tv"] .tv-pending{display:none;position:absolute;width:18px;height:18px;border:2px solid currentColor;border-top-color:transparent;border-radius:50%;animation:home-pending-spin .75s linear infinite}
.single-card [data-live-panel="tv"] button[data-pending="true"] svg{visibility:hidden}
.single-card [data-live-panel="tv"] button[data-pending="true"] .tv-pending{display:block}
@media(prefers-reduced-motion:reduce){.single-card [data-live-panel="tv"] button[data-pending="true"] .tv-pending{animation:none}}
@container device-card (max-width:380px){.single-card [data-live-panel="tv"]{padding:16px}.single-card [data-live-panel="tv"] .tv-main{grid-template-columns:44px 140px 44px;gap:2px}}
`;

// One power-control skin for every standalone device card. Card-specific rules
// must not change its geometry, icon placement, or state colors.
const HOME_POWER_BUTTON_STYLE = `
:host{--power-on:#e4eee1;--power-on-ink:#3d704a;--power-on-border:#a2b99b;--power-border:#c7cec7;--power-unavailable-bg:#f3f4f1;--power-unavailable-border:#e6e9e3;--power-unavailable-ink:#b6bdb5}
:host([dark]){--power-on:#304438;--power-on-ink:#aed3b4;--power-on-border:#647f69;--power-border:#65716a;--power-unavailable-bg:#2b302e;--power-unavailable-border:#39423c;--power-unavailable-ink:#626f66}
.single-card button.home-power.home-power{box-sizing:border-box;appearance:none;display:grid;place-items:center;position:relative;flex:0 0 var(--power-size,44px);width:var(--power-size,44px);min-width:var(--power-size,44px);height:var(--power-size,44px);min-height:var(--power-size,44px);padding:0;margin:0;border:1px solid var(--power-border);border-radius:50%;background:var(--k-card);color:var(--k-muted);line-height:0;box-shadow:none;opacity:1;touch-action:manipulation}
.single-card button.home-power.home-power[data-power-size=sm]{--power-size:36px;--power-icon-size:18px}
.single-card button.home-power.home-power[data-power-size=lg]{--power-size:52px;--power-icon-size:24px}
@media(pointer:coarse){.single-card button.home-power.home-power[data-power-size=sm]{--power-size:44px}}
.single-card button.home-power.home-power[data-power-state=on]{background:var(--power-on);border-color:var(--power-on-border);color:var(--power-on-ink)}
.single-card button.home-power.home-power[data-power-state=unavailable]{background:var(--power-unavailable-bg);border:1px solid var(--power-unavailable-border);color:var(--power-unavailable-ink);cursor:not-allowed}
.single-card button.home-power.home-power>svg{display:block;grid-area:1/1;width:var(--power-icon-size,20px);height:var(--power-icon-size,20px);margin:0;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.single-card button.home-power.home-power .home-power-spinner{display:none;position:absolute;inset:0;margin:auto;width:var(--power-icon-size,20px);height:var(--power-icon-size,20px);border:2px solid currentColor;border-top-color:transparent;border-radius:50%;animation:home-pending-spin .75s linear infinite}
.single-card button.home-power.home-power[data-power-busy=true]>svg{visibility:hidden}
.single-card button.home-power.home-power[data-power-busy=true] .home-power-spinner{display:block}
.single-card button.home-power.home-power:focus-visible{outline:2px solid var(--k-accent);outline-offset:3px}
@media(prefers-reduced-motion:reduce){.single-card button.home-power.home-power .home-power-spinner{animation:none}}
`;

