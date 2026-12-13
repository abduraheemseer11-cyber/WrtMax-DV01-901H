'use strict';
'require view';
'require rpc';
'require uci';

var callNetworkDump = rpc.declare({
	object: 'network.interface',
	method: 'dump'
});

var callIwDevices = rpc.declare({
	object: 'iwinfo',
	method: 'devices'
});

var callIwInfo = rpc.declare({
	object: 'iwinfo',
	method: 'info',
	params: ['device']
});

return view.extend({
	load: function() {
		return Promise.all([
			uci.load('network'),
			uci.load('dhcp'),
			uci.load('wireless'),
			uci.load('wrtmax'),
			callNetworkDump(),
			callIwDevices().then(function(res) {
				var devs = (res && res.devices) || [];
				return Promise.all(devs.map(function(d) { return callIwInfo(d).catch(function() { return {}; }); }));
			})
		]);
	},

	render: function(data) {
		var lanIp = uci.get('network', 'lan', 'ipaddr') || '192.168.1.20';
		var mode = uci.get('wrtmax', 'general', 'mode') || 'ap';
		var dhcpIgnore = uci.get('dhcp', 'lan', 'ignore') === '1';
		var dhcpv6 = uci.get('dhcp', 'lan', 'dhcpv6') || 'disabled';
		var ports = uci.get('network', '@device[0]', 'ports') || [];
		var wanConverted = Array.isArray(ports) ? (ports.indexOf('wan') !== -1) : (String(ports).indexOf('wan') !== -1);

		var ssid2g = uci.get('wireless', 'default_radio0', 'ssid') || 'AbduRaheem_2G';
		var enc2g = uci.get('wireless', 'default_radio0', 'encryption') || 'none';
		var ch2g = uci.get('wireless', 'radio0', 'channel') || '6';
		var ht2g = uci.get('wireless', 'radio0', 'htmode') || 'HT20';
		var tx2g = uci.get('wireless', 'radio0', 'txpower') || '30';
		var country = uci.get('wireless', 'radio0', 'country') || 'PA';
		var dis2g = uci.get('wireless', 'radio0', 'disabled') === '1';

		var ssid5g = uci.get('wireless', 'default_radio1', 'ssid') || 'AbduRaheem_5G';
		var enc5g = uci.get('wireless', 'default_radio1', 'encryption') || 'none';
		var ch5g = uci.get('wireless', 'radio1', 'channel') || '36';
		var ht5g = uci.get('wireless', 'radio1', 'htmode') || 'HT40';
		var tx5g = uci.get('wireless', 'radio1', 'txpower') || '30';
		var dis5g = uci.get('wireless', 'radio1', 'disabled') === '1';

		var modeLabels = {
			'ap': 'Access Point / Bridge',
			'ap_vlan': 'Access Point + VLAN',
			'mesh': '802.11s MESH',
			'mesh_vlan': '802.11s MESH + VLAN',
			'wds_ap': 'WDS Transmitter (AP)',
			'wds_ap_vlan': 'WDS Transmitter (AP) + VLAN',
			'wds_sta': 'WDS Receiver (Station)',
			'wds_sta_vlan': 'WDS Receiver (Station) + VLAN',
			'pppoe_ap': 'Broadband PPPoE + AP'
		};

		var fmtEnc = function(e) { return (!e || e === 'none') ? 'Open' : e.toUpperCase(); };
		var fmtWidth = function(w) { return w === 'HT20' ? '20 MHz' : (w === 'HT40' ? '40 MHz' : (w === 'VHT80' ? '80 MHz' : w)); };

		return E('div', { 'class': 'cbi-map' }, [
			E('h2', {}, _('WrtMax – Network Overview')),
			E('div', { 'class': 'cbi-section' }, [
				E('h3', {}, _('System & Bridge Status')),
				E('table', { 'class': 'table' }, [
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td', 'width': '35%' }, E('strong', {}, _('LAN IP Address'))),
						E('td', { 'class': 'td' }, lanIp)
					]),
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td' }, E('strong', {}, _('Network Mode'))),
						E('td', { 'class': 'td' }, modeLabels[mode] || mode)
					]),
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td' }, E('strong', {}, _('DHCP Server'))),
						E('td', { 'class': 'td' }, dhcpIgnore ? 'Disabled' : 'Enabled')
					]),
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td' }, E('strong', {}, _('DHCPv6'))),
						E('td', { 'class': 'td' }, dhcpv6 === 'disabled' ? 'Disabled' : 'Enabled')
					]),
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td' }, E('strong', {}, _('WAN Interface'))),
						E('td', { 'class': 'td' }, wanConverted ? 'Converted to LAN (LAN5)' : 'Routed WAN')
					]),
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td' }, E('strong', {}, _('Wireless'))),
						E('td', { 'class': 'td' }, (!dis2g || !dis5g) ? 'Enabled' : 'Disabled')
					])
				])
			]),
			E('div', { 'class': 'cbi-section' }, [
				E('h3', {}, _('Active Wi-Fi Configuration')),
				E('table', { 'class': 'table' }, [
					E('tr', { 'class': 'tr table-titles' }, [
						E('th', { 'class': 'th' }, _('Parameter')),
						E('th', { 'class': 'th' }, _('2.4 GHz Radio')),
						E('th', { 'class': 'th' }, _('5 GHz Radio'))
					]),
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td' }, E('strong', {}, _('SSID'))),
						E('td', { 'class': 'td' }, ssid2g),
						E('td', { 'class': 'td' }, ssid5g)
					]),
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td' }, E('strong', {}, _('Security'))),
						E('td', { 'class': 'td' }, fmtEnc(enc2g)),
						E('td', { 'class': 'td' }, fmtEnc(enc5g))
					]),
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td' }, E('strong', {}, _('Channel'))),
						E('td', { 'class': 'td' }, ch2g),
						E('td', { 'class': 'td' }, ch5g)
					]),
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td' }, E('strong', {}, _('Width'))),
						E('td', { 'class': 'td' }, fmtWidth(ht2g)),
						E('td', { 'class': 'td' }, fmtWidth(ht5g))
					]),
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td' }, E('strong', {}, _('Country'))),
						E('td', { 'class': 'td' }, country + ' - Panama'),
						E('td', { 'class': 'td' }, country + ' - Panama')
					]),
					E('tr', { 'class': 'tr' }, [
						E('td', { 'class': 'td' }, E('strong', {}, _('TX Power Target'))),
						E('td', { 'class': 'td' }, tx2g + ' dBm'),
						E('td', { 'class': 'td' }, tx5g + ' dBm')
					])
				])
			])
		]);
	},

	handleSaveApply: null,
	handleSave: null,
	handleReset: null
});
