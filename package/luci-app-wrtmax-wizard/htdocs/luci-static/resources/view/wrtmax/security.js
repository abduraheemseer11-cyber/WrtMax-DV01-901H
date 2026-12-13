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
		var m = new form.Map('wrtmax-security', _('WrtMax Security Settings'),
			_('Configure physical reset button behavior and hardware protection.'));

		var s = m.section(form.NamedSection, 'general', 'security', _('Hardware Reset Button'));
		s.anonymous = true;
		s.addremove = false;

		s.option(form.Flag, 'disable_reset', _('Disable Physical Reset Button'));

		var hold = s.option(form.Value, 'hold_seconds', _('Hold Duration (Seconds)'));
		hold.datatype = 'range(2,30)';
		hold.default = '10';

		var action = s.option(form.ListValue, 'reset_action', _('Reset Button Action'));
		action.value('factory', _('Factory Reset'));
		action.value('reboot', _('Reboot Only'));
		action.value('ignore', _('Ignore Press'));
		action.default = 'factory';

		return m.render();
	},

	handleSaveApply: function(ev, mode) {
		return this.handleSave(ev).then(function() {
			return ui.changes.apply(mode === '0');
		}).then(function() {
			return callExec('/usr/libexec/wrtmax-wizard', ['security'], {});
		}).then(function() {
			ui.addNotification(null, E('p', _('Security settings applied successfully.')), 'info');
		});
	}
});
