# DV01-901H board verification checklist

Status: **UNVERIFIED — firmware image generation is blocked**.

Before adding a DTS/image recipe, record evidence from the exact hardware revision:

1. Photograph both PCB sides and record PCB revision and component markings.
2. Capture complete boot log from UART (bootloader and Linux); record baud rate and console.
3. Back up the entire raw NAND using a verified read-only method; calculate SHA256.
4. Record `/proc/mtd`, `dmesg`, `cat /proc/cpuinfo`, `ubus call system board`,
   `ip -d link`, `swconfig list`/DSA state, and wireless calibration device paths.
5. Determine NAND geometry (page, erase block, OOB), bad-block handling, UBI volumes,
   bootloader environment, dual-image/failsafe scheme, and exact partition offsets/sizes.
6. Map every switch port using cable tests and packet captures; do not assume eth0/eth1 layout.
7. Map reset and LED GPIOs by observation and safe sysfs/gpiochip inspection.
8. Identify ath10k calibration source and offsets for both radios; preserve factory data.
9. Confirm USB PHY wiring, PCIe/AHB topology, clocks, regulators, pinctrl and resets.
10. Validate recovery using the vendor bootloader before any sysupgrade test.

Required artifacts:
- `board-revision.txt`
- `bootlog.txt`
- `proc-mtd.txt`
- `nand-layout.csv`
- `network-map.txt`
- `gpio-led-map.txt`
- `wifi-calibration-map.txt`
- `recovery-procedure.md`
- `sha256sums.txt`

A maintainer must review the evidence and mark `hardware/board-status.json` as verified.
The workflow additionally requires a board DTS, image recipe, board.d network/LED setup and
upgrade platform support. The verification flag alone is not enough.
