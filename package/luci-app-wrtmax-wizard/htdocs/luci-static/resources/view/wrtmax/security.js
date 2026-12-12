'use strict';
'require view';
'require form';
return view.extend({
 render: function() {
  var m = new form.Map('wrtmax-security', _('إعدادات الحماية'));
  var s=m.section(form.TypedSection,'security'); s.anonymous=true; s.addremove=false;
  s.option(form.Flag,'disable_reset',_('إيقاف زر الفورمات'));
  var hold=s.option(form.Value,'hold_seconds',_('مدة الضغط بالثواني')); hold.datatype='range(2,30)'; hold.default='10';
  var action=s.option(form.ListValue,'reset_action',_('طريقة الفورمات'));
  action.value('factory','Factory reset'); action.value('reboot','Reboot only'); action.value('ignore','Ignore');
  return m.render();
 }
});
