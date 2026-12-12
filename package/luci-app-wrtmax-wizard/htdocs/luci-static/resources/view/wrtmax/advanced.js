'use strict';
'require view';
'require form';
return view.extend({
 render: function() {
  var m=new form.Map('wrtmax-advanced',_('إعدادات متقدمة'));
  var s=m.section(form.TypedSection,'advanced'); s.anonymous=true; s.addremove=false;
  var range=s.option(form.ListValue,'range',_('مدى البث'));
  range.value('auto','مدى تلقائي'); range.value('short','مدى قصير'); range.value('medium','مدى متوسط'); range.value('long','مدى طويل');
  s.option(form.Flag,'nat',_('NAT البات'));
  s.option(form.Flag,'dhcp',_('dhcp Server'));
  s.option(form.Flag,'firewall',_('جدار الحماية')).default='1';
  s.option(form.Flag,'watchcat',_('إعادة التشغيل التلقائي'));
  s.option(form.Flag,'broadband',_('البرودباند'));
  s.option(form.Flag,'fake_mesh',_('FAKE MESH'));
  return m.render();
 }
});
