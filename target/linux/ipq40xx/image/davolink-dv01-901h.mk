define Device/davolink_dv01-901h
	$(call Device/FitImage)
	$(call Device/UbiFit)
	DEVICE_VENDOR := DAVOLINK
	DEVICE_MODEL := DV01-901H
	SOC := qcom-ipq4019
	BLOCKSIZE := 128k
	PAGESIZE := 2048
	DEVICE_DTS_CONFIG := config@ap.dk04.1-c1
	DEVICE_PACKAGES := ipq-wifi-davolink_dv01-901h kmod-usb-dwc3 qcom-usb-phy-ipq4019
endef
TARGET_DEVICES += davolink_dv01-901h
