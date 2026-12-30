document.querySelectorAll('.tp-page button[data-copy]').forEach(function (button) {
  var label = button.textContent;
  button.hidden = false;
  button.addEventListener('click', function () {
    var source = document.getElementById(button.dataset.copy);
    function say(text) {
      button.textContent = text;
      setTimeout(function () { button.textContent = label; }, 2000);
    }
    function select() {
      var range = document.createRange();
      range.selectNodeContents(source);
      var picked = window.getSelection();
      picked.removeAllRanges();
      picked.addRange(range);
      say('Selected: press copy');
    }
    if (!navigator.clipboard) { select(); return; }
    navigator.clipboard.writeText(source.textContent).then(function () { say('Copied'); }, select);
  });
});
