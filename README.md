# WrtMax — DAVOLINK DV01-901H (ImmortalWrt 24.10.8)

This repository contains the WrtMax LuCI theme, wizard application, first-boot defaults,
and GitHub Actions integration for an ImmortalWrt source build.

## Important hardware status

**The supplied sysupgrade firmware contains a board-specific DTB.** It identifies Qualcomm IPQ4019 (not IPQ4018), 256 MiB RAM, QCA8337N switch, SPI NOR/SPI NAND layouts, Ethernet port labels and ART calibration-cell offsets. The extracted DTB and analysis are stored in `hardware/reference/`. Physical PCB revision, raw NAND backup, recovery and new-image sysupgrade testing remain unverified; no safe-to-flash image is claimed.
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

1. Fork this repository. 2. Review `hardware/reference/ANALYSIS.md` and the extracted DTB.
3. Run **WrtMax CI** to validate the overlay. 4. Complete `hardware/BOARD-VERIFICATION.md`,
convert and review the DTB against the matching ImmortalWrt source, add the tested DTS/image
recipe and verify raw NAND backup and recovery. 5. Only then set `ENABLE_DV01_901H_BUILD=true`.

The firmware workflow uses ImmortalWrt `v24.10.6` if that tag is available; otherwise it
selects the latest stable `v24.10.x` tag. Build outputs are collected as workflow artifacts.
GitHub Release publishing occurs only for tagged builds and only after the hardware gate passes.

## Factory defaults

The first-boot script applies the requested AP profile: LAN `192.168.1.20`, DHCPv4/DHCPv6
disabled, WAN/WAN6 UCI interfaces removed, open SSIDs `AbduRaheem_2G` and `AbduRaheem_5G`,
country `PA`, channel 6/HT20 and channel 36/HT40. Open Wi-Fi provides no encryption or client
privacy; use it only where this is intentional. TX power is left to the radio driver and
regulatory database rather than forcing unsupported 36/30 dBm values.

The script deliberately does not rewrite the physical switch bridge: the live SSH evidence
does not include the live FDT binary or a complete port-to-switch map. The WAN jack cannot
safely be converted into LAN until that topology is verified.

## Notes

- `uhttpd` listens on HTTP port 80 on the LAN by default. This does not mean that all other
  services are blocked; firewall policy and service bindings must be audited on the target.
- Dropbear is retained for LAN administration. Do not expose SSH or LuCI to WAN.
- Speedtest, OpenWISP, EoIP and spectrum analysis are not represented as complete merely by
  adding menu labels. They require separate compatible packages/drivers and are not fabricated
  here.
