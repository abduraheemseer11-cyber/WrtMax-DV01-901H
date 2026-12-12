# WrtMax — DAVOLINK DV01-901H (ImmortalWrt 24.10.x)

This repository contains the WrtMax LuCI theme, wizard application, first-boot defaults,
and GitHub Actions integration for an ImmortalWrt source build.

## Important hardware status

**The DV01-901H hardware port is intentionally marked UNVERIFIED. This repository does not
produce a flashable DV01-901H image yet.** The submitted specification names IPQ4018, 256 MiB
RAM and 128 MiB NAND, but does not provide a verified NAND map, switch topology, GPIO map,
ART/calibration offsets, or a bootloader image format. Those values cannot safely be inferred.
The model's Wi-Fi certification confirms dual-band 2.4/5 GHz operation, but does not establish
the board's internal wiring or flash layout.

The build workflow therefore performs source/UI validation by default and refuses to publish
router firmware until a maintainer supplies a verified board port and explicitly enables it.
Do not bypass this gate or flash images from another IPQ40xx device.

## Repository contents

- `package/luci-theme-wrtmax`: responsive WrtMax theme, login styling, English/Arabic direction.
- `package/luci-app-wrtmax-wizard`: three-tab quick setup/security/advanced LuCI app.
- `files/etc/uci-defaults/99-wrtmax-defaults`: first-boot defaults based on the submitted brief.
- `files/etc/config/uhttpd`: HTTP-only local web UI configuration.
- `files/etc/config/firewall`: default firewall configuration (not a claim that only port 80 is safe).
- `.github/workflows/build-firmware.yml`: pinned ImmortalWrt source build and artifact/release flow.
- `hardware/`: required board verification checklist and manifest schema.

## Build

1. Fork this repository.
2. Run **WrtMax CI** to validate the overlay.
3. To enable firmware publishing, first complete `hardware/BOARD-VERIFICATION.md`,
   add the tested DTS and image recipe under `target/linux/ipq40xx/`, add verified board
   network/LED/upgrade support, and set repository variable `ENABLE_DV01_901H_BUILD=true`.
4. Never set the variable based on a guess. Verify recovery/serial/TFTP and NAND backup first.

The firmware workflow uses ImmortalWrt `v24.10.6` if that tag is available; otherwise it
selects the latest stable `v24.10.x` tag. Build outputs are collected as workflow artifacts.
GitHub Release publishing occurs only for tagged builds and only after the hardware gate passes.

## Factory defaults

The submitted brief asks for LAN `192.168.1.20`, DHCP server off, no WAN/WAN6 UCI interfaces,
open SSIDs `AbduRaheem_2G` and `AbduRaheem_5G`, channels 6/36 and HT20/VHT40. Open Wi-Fi and
high TX-power requests are unsafe defaults for a production router. This repository uses
WPA2-PSK with a unique password placeholder generated on first boot? No: credentials are not
generated without a user-provided secret. Consequently, the defaults script keeps radios
disabled until a password is configured, and does not request TX power beyond regulatory limits.
Change these choices only in a controlled lab and comply with local radio regulations.

## Notes

- `uhttpd` listens on HTTP port 80 on the LAN by default. This does not mean that all other
  services are blocked; firewall policy and service bindings must be audited on the target.
- Dropbear is retained for LAN administration. Do not expose SSH or LuCI to WAN.
- Speedtest, OpenWISP, EoIP and spectrum analysis are not represented as complete merely by
  adding menu labels. They require separate compatible packages/drivers and are not fabricated
  here.
