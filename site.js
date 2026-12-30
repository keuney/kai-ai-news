// 지난 브리핑 목록을 날짜나 제목으로 거른다. 이 파일이 없어도 사이트는 그대로 읽을 수 있다.
(function () {
  var box = document.getElementById('q');
  if (!box) return;
  var rows = Array.prototype.slice.call(document.querySelectorAll('[data-search]'));
  var empty = document.getElementById('q-empty');
  box.addEventListener('input', function () {
    var words = box.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    rows.forEach(function (row) {
      var text = row.getAttribute('data-search');
      var match = words.every(function (word) { return text.indexOf(word) !== -1; });
      row.hidden = !match;
      if (match) shown += 1;
    });
    Array.prototype.forEach.call(document.querySelectorAll('section.month'), function (month) {
      month.hidden = !month.querySelector('li:not([hidden])');
    });
    if (empty) empty.hidden = shown > 0;
  });
})();
