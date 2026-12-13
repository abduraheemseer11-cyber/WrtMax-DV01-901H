'use strict';
'require view';
'require form';
'require rpc';
'require ui';

var callExec = rpc.declare({
	object: 'file',
	method: 'exec',
	params: ['command', 'params', 'env']
});

return view.extend({
	render: function() {
		var m = new form.Map('wrtmax-advanced', _('WrtMax Advanced Settings'),
			_('Fine-tune radio transmission power, NAT routing, DHCP server, firewall, and Watchcat auto-reboot.'));

		var s = m.section(form.NamedSection, 'general', 'advanced', _('Radio & Network Services'));
		s.anonymous = true;
		s.addremove = false;

		var tx = s.option(form.ListValue, 'txpower', _('Wireless TX Power Target'));
		tx.value('15', _('Short Range (15 dBm)'));
		tx.value('20', _('Medium Range (20 dBm)'));
		tx.value('25', _('High Range (25 dBm)'));
		tx.value('30', _('Maximum Range (30 dBm)'));
		tx.default = '30';

		s.option(form.Flag, 'nat', _('Enable NAT Masquerading'));
		s.option(form.Flag, 'dhcp_server', _('Enable LAN DHCPv4 Server'));
		var fw = s.option(form.Flag, 'firewall', _('Enable Firewall'));
		fw.default = '1';

		var wc = s.option(form.Flag, 'watchcat', _('Enable Watchcat Auto-Reboot'));
		var wcHost = s.option(form.Value, 'watchcat_host', _('Watchcat Ping Target'));
		wcHost.datatype = 'host';
		wcHost.default = '8.8.8.8';
		wcHost.depends('watchcat', '1');

		return m.render();
	},

	handleSaveApply: function(ev, mode) {
		return this.handleSave(ev).then(function() {
			return ui.changes.apply(mode === '0');
		}).then(function() {
			return callExec('/usr/libexec/wrtmax-wizard', ['advanced'], {});
		}).then(function() {
			ui.addNotification(null, E('p', _('Advanced settings applied successfully.')), 'info');
		});
	}
});
