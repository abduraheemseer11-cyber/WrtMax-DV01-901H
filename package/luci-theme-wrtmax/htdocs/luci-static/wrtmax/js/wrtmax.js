document.addEventListener('DOMContentLoaded', function() {
  var toggle = document.getElementById('wrt-mobile-toggle');
  var sidebar = document.getElementById('wrt-sidebar');
  var backdrop = document.getElementById('wrt-backdrop');

  if (toggle && sidebar && backdrop) {
    toggle.addEventListener('click', function() {
      sidebar.classList.toggle('open');
      backdrop.classList.toggle('open');
    });
    backdrop.addEventListener('click', function() {
      sidebar.classList.remove('open');
      backdrop.classList.remove('open');
    });
  }

  var parents = document.querySelectorAll('.wrt-nav > li > a.has-sub');
  parents.forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      var li = this.parentElement;
      li.classList.toggle('open');
    });
  });
});
