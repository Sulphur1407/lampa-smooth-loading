// Lampa Smooth Loading 0.1.0 — style the pre-roll intro only.
(function () {
    'use strict';
    var id = 'lampa-smooth-loading';
    if (document.getElementById(id)) return;

    var style = document.createElement('style');
    style.id = id;
    style.textContent = [
        '@keyframes lsl-fade {from{opacity:0}to{opacity:1}}',
        '@keyframes lsl-spin {to{transform:rotate(360deg)}}',
        'body .ad-preroll {background:#000;animation:lsl-fade .22s ease-out}',
        '.ad-preroll > .ad-preroll__bg, .ad-preroll > .ad-preroll__over,',
        '.ad-preroll > .ad-preroll__text {display:none}',
        '.ad-preroll::before {content:"";position:absolute;top:43%;left:50%;',
        'width:2em;height:2em;margin:-1em;box-sizing:border-box;',
        'border:3px solid #333;border-top-color:#eee;border-radius:50%;',
        'animation:lsl-spin 1s linear infinite}',
        '.ad-preroll::after {content:"Завантаження…";position:absolute;',
        'top:59%;left:0;width:100%;text-align:center;color:#ddd;font-size:1.15em}',
        '@media (prefers-reduced-motion:reduce){body .ad-preroll,.ad-preroll::before{animation:none}}'
    ].join('\n');
    document.head.appendChild(style);
})();
