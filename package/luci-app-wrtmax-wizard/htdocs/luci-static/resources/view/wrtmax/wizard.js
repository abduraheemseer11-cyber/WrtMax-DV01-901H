'use strict';
'require view';
'require form';
'require uci';
'require rpc';
'require ui';

var callExec = rpc.declare({
	object: 'file',
	method: 'exec',
	params: ['command', 'params', 'env']
});

var modes = [
	['ap', 'Access Point (AP Bridge)'],
	['ap_vlan', 'Access Point + VLAN'],
	['mesh', '802.11s MESH Node'],
	['mesh_vlan', '802.11s MESH + VLAN'],
	['wds_ap', 'WDS Transmitter (AP)'],
	['wds_ap_vlan', 'WDS Transmitter (AP) + VLAN'],
	['wds_sta', 'WDS Receiver (Station)'],
	['wds_sta_vlan', 'WDS Receiver (Station) + VLAN'],
	['pppoe_ap', 'Broadband PPPoE Router + AP']
];

var channels24 = ['auto', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'];
var channels5 = ['auto', '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165'];

return view.extend({
	render: function() {
		var m = new form.Map('wrtmax', _('WrtMax Quick Setup'),
			_('Configure device operation mode, IP addressing, VLAN tagging, and dual-band wireless settings.'));

		var s = m.section(form.NamedSection, 'general', 'setup', _('Operation Mode & Network'));
		s.anonymous = true;
		s.addremove = false;

		var mode = s.option(form.ListValue, 'mode', _('Operation Mode'));
		modes.forEach(function(x) { mode.value(x[0], x[1]); });
		mode.default = 'ap';

		var ip = s.option(form.Value, 'ipaddr', _('Device LAN IP Address'));
		ip.datatype = 'ip4addr';
		ip.default = '192.168.1.20';
		ip.rmempty = false;

		var mask = s.option(form.Value, 'netmask', _('Subnet Mask'));
		mask.datatype = 'ip4addr';
		mask.default = '255.255.255.0';

		var gw = s.option(form.Value, 'gateway', _('Gateway IP (Optional)'));
		gw.datatype = 'ip4addr';
		gw.placeholder = '192.168.1.1';

		var dns = s.option(form.Value, 'dns', _('DNS Server (Optional)'));
		dns.datatype = 'ip4addr';
		dns.placeholder = '8.8.8.8';

		var vlan = s.option(form.Value, 'vlan_id', _('VLAN ID'));
		vlan.datatype = 'range(2,4094)';
		vlan.default = '10';
		vlan.depends('mode', 'ap_vlan');
		vlan.depends('mode', 'mesh_vlan');
		vlan.depends('mode', 'wds_ap_vlan');
		vlan.depends('mode', 'wds_sta_vlan');

		var pppUser = s.option(form.Value, 'pppoe_user', _('PPPoE Username'));
		pppUser.depends('mode', 'pppoe_ap');

		var pppPass = s.option(form.Value, 'pppoe_pass', _('PPPoE Password'));
		pppPass.password = true;
		pppPass.depends('mode', 'pppoe_ap');

		var w = m.section(form.NamedSection, 'general', 'setup', _('Wireless Configuration (2.4 GHz & 5 GHz)'));
		w.anonymous = true;
		w.addremove = false;

		var ssid2 = w.option(form.Value, 'ssid_2g', _('2.4 GHz SSID'));
		ssid2.default = 'AbduRaheem_2G';
		ssid2.rmempty = false;

		var key2 = w.option(form.Value, 'key_2g', _('2.4 GHz Password (Leave empty for Open)'));
		key2.password = true;
		key2.datatype = 'wpakey';

		var c24 = w.option(form.ListValue, 'channel_2g', _('2.4 GHz Channel'));
		channels24.forEach(function(x) { c24.value(x, x === 'auto' ? _('Auto') : x); });
		c24.default = '6';

		var w24 = w.option(form.ListValue, 'width_2g', _('2.4 GHz Channel Width'));
		w24.value('HT20', '20 MHz');
		w24.value('HT40', '40 MHz');
		w24.default = 'HT20';

		var ssid5 = w.option(form.Value, 'ssid_5g', _('5 GHz SSID'));
		ssid5.default = 'AbduRaheem_5G';
		ssid5.rmempty = false;

		var key5 = w.option(form.Value, 'key_5g', _('5 GHz Password (Leave empty for Open)'));
		key5.password = true;
		key5.datatype = 'wpakey';

		var c5 = w.option(form.ListValue, 'channel_5g', _('5 GHz Channel'));
		channels5.forEach(function(x) { c5.value(x, x === 'auto' ? _('Auto') : x); });
		c5.default = '36';

		var w5 = w.option(form.ListValue, 'width_5g', _('5 GHz Channel Width'));
		w5.value('HT20', '20 MHz');
		w5.value('HT40', '40 MHz');
		w5.value('VHT80', '80 MHz');
		w5.default = 'HT40';

		var meshId = w.option(form.Value, 'mesh_id', _('Mesh Network ID'));
		meshId.default = 'WrtMax_Mesh';
		meshId.depends('mode', 'mesh');
		meshId.depends('mode', 'mesh_vlan');

		var meshKey = w.option(form.Value, 'mesh_key', _('Mesh Encryption Key (SAE)'));
		meshKey.password = true;
		meshKey.datatype = 'wpakey';
		meshKey.depends('mode', 'mesh');
		meshKey.depends('mode', 'mesh_vlan');

		var sys = m.section(form.NamedSection, 'general', 'setup', _('System Credentials & Reset'));
		sys.anonymous = true;
		sys.addremove = false;

		var pass = sys.option(form.Value, 'root_password', _('New Admin Password (Optional)'));
		pass.password = true;
		pass.rmempty = true;

		var clean = sys.option(form.Flag, 'clean', _('Reset Previous Custom Interfaces'));
		clean.default = '0';

		return m.render();
	},

	handleSaveApply: function(ev, mode) {
		return this.handleSave(ev).then(function() {
			return ui.changes.apply(mode === '0');
		}).then(function() {
			ui.showModal(_('Applying WrtMax Configuration'), [
				E('p', { 'class': 'spinning' }, _('Reconfiguring network interfaces, switch ports, and wireless radios...'))
			]);
			return callExec('/usr/libexec/wrtmax-wizard', ['apply'], {});
		}).then(function(res) {
			ui.hideModal();
			if (res && res.code === 0) {
				ui.addNotification(null, E('p', _('WrtMax configuration applied successfully. If you changed the LAN IP, reconnect to the new IP address.')), 'info');
			} else {
				ui.addNotification(null, E('p', _('Error applying configuration: ') + (res ? res.stderr : 'Unknown error')), 'danger');
			}
		}).catch(function(err) {
			ui.hideModal();
			ui.addNotification(null, E('p', _('Execution failed: ') + err.message), 'danger');
		});
	}
});
