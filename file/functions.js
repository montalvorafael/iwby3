/*
 * http://love.hackerzhou.me
 */

// variables
var $win = $(window);
var clientWidth = $win.width();
var clientHeight = $win.height();

$(window).resize(function() {
    var newWidth = $win.width();
    var newHeight = $win.height();
    if (newWidth != clientWidth && newHeight != clientHeight) {
        location.replace(location);
    }
});

(function($) {
	$.fn.typewriter = function() {
		this.each(function() {
			var $ele = $(this), str = $ele.html(), progress = 0;
			$ele.html('');
			var timer = setInterval(function() {
				var current = str.substr(progress, 1);
				if (current == '<') {
					progress = str.indexOf('>', progress) + 1;
				} else {
					progress++;
				}
				$ele.html(str.substring(0, progress) + (progress & 1 ? '_' : ''));
				if (progress >= str.length) {
					clearInterval(timer);
				}
			}, 75);
		});
		return this;
	};
})(jQuery);

function timeElapse(start) {
	var now = new Date();
	var ms = now - start;
	if (ms < 0) ms = 0;
  
	var totalSeconds = Math.floor(ms / 1000);
	var days  = Math.floor(totalSeconds / (24 * 3600));
	var hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
	var mins  = Math.floor((totalSeconds % 3600) / 60);
	var secs  = totalSeconds % 60;
  
	function pad(n){ return (n < 10 ? "0" : "") + n; }
  
	var texto =
	  days + (days === 1 ? " día " : " días ") +
	  pad(hours) + " horas " +
	  pad(mins)  + " min " +
	  pad(secs)  + " s";
  
	var el = document.getElementById("clock");
	if (el) el.innerHTML = texto;
  }
