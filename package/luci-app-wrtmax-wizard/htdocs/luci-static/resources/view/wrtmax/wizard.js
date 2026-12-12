'use strict';
'require view';
'require form';
'require uci';

var modes = [
 ['ap_vlan','برمجة أكسس + فيلان AP'],['mesh_vlan','برمجة مش + فيلان MESH'],
 ['wds_ap_vlan','برمجة مرسل + فيلان WDS'],['wds_sta_vlan','برمجة مستقبل + فيلان WDS'],
 ['ap','برمجة أكسس AP'],['mesh','برمجة مش MESH'],['wds_ap','برمجة مرسل WDS'],
 ['wds_sta','برمجة مستقبل WDS'],['pppoe_ap','اكسس بوينت برودباند']
];
var channels24 = ['auto','1','2','3','4','5','6','7','8','9','10','11','12','13'];
var channels5 = ['auto','36','40','44','48','52','56','60','64','100','104','108','112','116','120','124','128','132','136','140','144','149','153','157','161','165'];

return view.extend({
 render: function() {
  var m = new form.Map('wrtmax', _('WrtMax Quick Setup'));
  var s = m.section(form.TypedSection, 'setup', _('إعدادات الجهاز'));
  s.anonymous = true; s.addremove = false;
  var mode = s.option(form.ListValue, 'mode', _('وضع البرمجة'));
  modes.forEach(function(x){ mode.value(x[0], x[1]); });
  var ip = s.option(form.Value, 'ipaddr', _('عنوان الأيبي'));
  ip.datatype = 'ip4addr'; ip.default = '192.168.1.20';
  var ssid = s.option(form.Value, 'ssid', _('إسم شبكة البث'));
  ssid.default = 'WrtMax_AP'; ssid.rmempty = false;
  var c24 = s.option(form.ListValue, 'channel24', _('2.4G إختر قناة'));
  channels24.forEach(function(x){ c24.value(x, x === 'auto' ? 'تلقائي' : x); }); c24.default='6';
  var c5 = s.option(form.ListValue, 'channel5', _('5G إختر قناة'));
  channels5.forEach(function(x){ c5.value(x, x === 'auto' ? 'تلقائي' : x); }); c5.default='36';
  var pass = s.option(form.Value, 'root_password', _('تغيير كلمة مرور الجهاز'));
  pass.password = true; pass.rmempty = true;
  var clean = s.option(form.Flag, 'clean', _('حذف الإعدادات السابقة'));
  clean.default = '0';
  return m.render();
 }
});
