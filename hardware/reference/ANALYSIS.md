# Analysis of supplied DV01-901H firmware

- File: `witwrt-24.10.8-ipq40xx-generic-davolink_dv01-901h-squashfs-sysupgrade.bin`
- Size: 12,637,252 bytes
- SHA-256: `0dd86afcf610b74fc0e96a4631114649722121eea2227b11b1f48f28a8b34d60`
- Format: sysupgrade tar archive; board ID `davolink_dv01-901h`
- Kernel: ARM OpenWrt Linux 6.6.144 (FIT)
- Root filesystem: SquashFS (7,532,544 bytes)
- Embedded DTB: kernel offset `0x4d6028`, size `18,931` bytes
- Model/compatible: `DAVOLINK DV01-901H` / `davolink,dv01-901h`
- SoC: Qualcomm IPQ4019 (not IPQ4018)
- RAM: 256 MiB (DTB memory reg `['0x80000000', '0x10000000']`)
- Ethernet switch: `qca,ipq4019-qca8337n`

## Switch port mapping
| Switch port | Label |
|---:|---|
| 1 | LAN4 |
| 2 | LAN3 |
| 3 | LAN2 |
| 4 | LAN1 |
| 5 | WAN |

## SPI NAND partitions
| Label | Offset | Size | Type |
|---|---:|---:|---|
| rootfs | `0x0` | `0x5200000` (83968 KiB) | linux,ubi |\n| RESV2 | `0x5200000` | `0x1200000` (18432 KiB) | reserved |\n| qcacfg | `0x6400000` | `0xc00000` (12288 KiB) | linux,ubi |\n| qcalog | `0x7000000` | `0x1000000` (16384 KiB) | linux,ubi |\n\n## SPI NOR partitions
| Label | Offset | Size |
|---|---:|---:|
| 0:SBL1 | `0x0` | `0x40000` (256 KiB) |\n| 0:MIBIB | `0x40000` | `0x20000` (128 KiB) |\n| 0:QSEE | `0x60000` | `0x60000` (384 KiB) |\n| 0:CDT | `0xc0000` | `0x10000` (64 KiB) |\n| 0:DDRPARAMS | `0xd0000` | `0x10000` (64 KiB) |\n| 0:APPSBLENV | `0xe0000` | `0x10000` (64 KiB) |\n| 0:APPSBL | `0xf0000` | `0x80000` (512 KiB) |\n| 0:ART | `0x170000` | `0x10000` (64 KiB) |\n| 0:BOOTCONFIG | `0x180000` | `0x20000` (128 KiB) |\n| 0:BOOTCONFIG1 | `0x1a0000` | `0x20000` (128 KiB) |\n| RESV0 | `0x1c0000` | `0x30000` (192 KiB) |\n| RESV1 | `0x1f0000` | `0x10000` (64 KiB) |\n\nART is at `0x170000`, size `0x10000`. DTB calibration cells are at ART-relative
offsets `0x1000` and `0x5000`, each size `0x2f20`. Preserve factory calibration and
boot-related partitions. This is firmware-derived evidence, not proof of physical PCB
revision or a tested recovery path; new-image publishing remains disabled.
