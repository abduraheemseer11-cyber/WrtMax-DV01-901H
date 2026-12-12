# Hardware target integration is intentionally gated

Do not add guessed partitions or GPIO definitions. Follow `../../hardware/BOARD-VERIFICATION.md`.
When evidence is available, add the exact tested board DTS, image recipe, board.d support,
and sysupgrade validation here. The CI firmware job checks for these files and a verified
board-status manifest before building or publishing.
