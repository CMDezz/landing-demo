(function () {
  'use strict';
  try {
    if (typeof document < 'u') {
      var t = document.createElement('style');
      (t.appendChild(
        document.createTextNode(
          `/*! tailwindcss v4.1.18 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-space-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-animation-delay:0s;--tw-animation-direction:normal;--tw-animation-duration:initial;--tw-animation-fill-mode:none;--tw-animation-iteration-count:1;--tw-enter-blur:0;--tw-enter-opacity:1;--tw-enter-rotate:0;--tw-enter-scale:1;--tw-enter-translate-x:0;--tw-enter-translate-y:0;--tw-exit-blur:0;--tw-exit-opacity:1;--tw-exit-rotate:0;--tw-exit-scale:1;--tw-exit-translate-x:0;--tw-exit-translate-y:0}}}@layer theme{:root,:host{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-red-600:oklch(57.7% .245 27.325);--color-gray-50:oklch(98.5% .002 247.839);--color-gray-100:oklch(96.7% .003 264.542);--color-gray-400:oklch(70.7% .022 261.325);--color-gray-500:oklch(55.1% .027 264.364);--color-gray-800:oklch(27.8% .033 256.848);--color-gray-900:oklch(21% .034 264.665);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-md:28rem;--text-sm:.875rem;--text-sm--line-height:calc(1.25/.875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75/1.125);--text-3xl:1.875rem;--text-3xl--line-height: 1.2 ;--font-weight-semibold:600;--font-weight-bold:700;--tracking-tight:-.025em;--radius-lg:.5rem;--radius-2xl:1rem;--animate-spin:spin 1s linear infinite;--aspect-video:16/9;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}:where(:root),:root:has(input.theme-controller[value=light]:checked),[data-theme=light]{color-scheme:light;--color-base-100:oklch(100% 0 0);--color-base-200:oklch(98% 0 0);--color-base-300:oklch(95% 0 0);--color-base-content:oklch(21% .006 285.885);--color-primary:oklch(45% .24 277.023);--color-primary-content:oklch(93% .034 272.788);--color-secondary:oklch(65% .241 354.308);--color-secondary-content:oklch(94% .028 342.258);--color-accent:oklch(77% .152 181.912);--color-accent-content:oklch(38% .063 188.416);--color-neutral:oklch(14% .005 285.823);--color-neutral-content:oklch(92% .004 286.32);--color-info:oklch(74% .16 232.661);--color-info-content:oklch(29% .066 243.157);--color-success:oklch(76% .177 163.223);--color-success-content:oklch(37% .077 168.94);--color-warning:oklch(82% .189 84.429);--color-warning-content:oklch(41% .112 45.904);--color-error:oklch(71% .194 13.428);--color-error-content:oklch(27% .105 12.094);--radius-selector:.5rem;--radius-field:.25rem;--radius-box:.5rem;--size-selector:.25rem;--size-field:.25rem;--border:1px;--depth:1;--noise:0}@media (prefers-color-scheme:dark){:root:not([data-theme]){color-scheme:dark;--color-base-100:oklch(25.33% .016 252.42);--color-base-200:oklch(23.26% .014 253.1);--color-base-300:oklch(21.15% .012 254.09);--color-base-content:oklch(97.807% .029 256.847);--color-primary:oklch(58% .233 277.117);--color-primary-content:oklch(96% .018 272.314);--color-secondary:oklch(65% .241 354.308);--color-secondary-content:oklch(94% .028 342.258);--color-accent:oklch(77% .152 181.912);--color-accent-content:oklch(38% .063 188.416);--color-neutral:oklch(14% .005 285.823);--color-neutral-content:oklch(92% .004 286.32);--color-info:oklch(74% .16 232.661);--color-info-content:oklch(29% .066 243.157);--color-success:oklch(76% .177 163.223);--color-success-content:oklch(37% .077 168.94);--color-warning:oklch(82% .189 84.429);--color-warning-content:oklch(41% .112 45.904);--color-error:oklch(71% .194 13.428);--color-error-content:oklch(27% .105 12.094);--radius-selector:.5rem;--radius-field:.25rem;--radius-box:.5rem;--size-selector:.25rem;--size-field:.25rem;--border:1px;--depth:1;--noise:0}}:root:has(input.theme-controller[value=light]:checked),[data-theme=light]{color-scheme:light;--color-base-100:oklch(100% 0 0);--color-base-200:oklch(98% 0 0);--color-base-300:oklch(95% 0 0);--color-base-content:oklch(21% .006 285.885);--color-primary:oklch(45% .24 277.023);--color-primary-content:oklch(93% .034 272.788);--color-secondary:oklch(65% .241 354.308);--color-secondary-content:oklch(94% .028 342.258);--color-accent:oklch(77% .152 181.912);--color-accent-content:oklch(38% .063 188.416);--color-neutral:oklch(14% .005 285.823);--color-neutral-content:oklch(92% .004 286.32);--color-info:oklch(74% .16 232.661);--color-info-content:oklch(29% .066 243.157);--color-success:oklch(76% .177 163.223);--color-success-content:oklch(37% .077 168.94);--color-warning:oklch(82% .189 84.429);--color-warning-content:oklch(41% .112 45.904);--color-error:oklch(71% .194 13.428);--color-error-content:oklch(27% .105 12.094);--radius-selector:.5rem;--radius-field:.25rem;--radius-box:.5rem;--size-selector:.25rem;--size-field:.25rem;--border:1px;--depth:1;--noise:0}:root:has(input.theme-controller[value=dark]:checked),[data-theme=dark]{color-scheme:dark;--color-base-100:oklch(25.33% .016 252.42);--color-base-200:oklch(23.26% .014 253.1);--color-base-300:oklch(21.15% .012 254.09);--color-base-content:oklch(97.807% .029 256.847);--color-primary:oklch(58% .233 277.117);--color-primary-content:oklch(96% .018 272.314);--color-secondary:oklch(65% .241 354.308);--color-secondary-content:oklch(94% .028 342.258);--color-accent:oklch(77% .152 181.912);--color-accent-content:oklch(38% .063 188.416);--color-neutral:oklch(14% .005 285.823);--color-neutral-content:oklch(92% .004 286.32);--color-info:oklch(74% .16 232.661);--color-info-content:oklch(29% .066 243.157);--color-success:oklch(76% .177 163.223);--color-success-content:oklch(37% .077 168.94);--color-warning:oklch(82% .189 84.429);--color-warning-content:oklch(41% .112 45.904);--color-error:oklch(71% .194 13.428);--color-error-content:oklch(27% .105 12.094);--radius-selector:.5rem;--radius-field:.25rem;--radius-box:.5rem;--size-selector:.25rem;--size-field:.25rem;--border:1px;--depth:1;--noise:0}:root{--fx-noise:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.34' numOctaves='4' stitchTiles='stitch'%3E%3C/feTurbulence%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23a)' opacity='0.2'%3E%3C/rect%3E%3C/svg%3E");scrollbar-color:currentColor #0000}@supports (color:color-mix(in lab,red,red)){:root{scrollbar-color:color-mix(in oklch,currentColor 35%,#0000)#0000}}@property --radialprogress{syntax: "<percentage>"; inherits: true; initial-value: 0%;}:root:not(span){overflow:var(--page-overflow)}:root{background:var(--page-scroll-bg,var(--root-bg));--page-scroll-bg-on:linear-gradient(var(--root-bg,#0000),var(--root-bg,#0000))var(--root-bg,#0000)}@supports (color:color-mix(in lab,red,red)){:root{--page-scroll-bg-on:linear-gradient(var(--root-bg,#0000),var(--root-bg,#0000))color-mix(in srgb,var(--root-bg,#0000),oklch(0% 0 0) calc(var(--page-has-backdrop,0)*40%))}}:root{--page-scroll-transition-on:background-color .3s ease-out;transition:var(--page-scroll-transition);scrollbar-gutter:var(--page-scroll-gutter,unset);scrollbar-gutter:if(style(--page-has-scroll: 1): var(--page-scroll-gutter,unset); else: unset)}@keyframes set-page-has-scroll{0%,to{--page-has-scroll:1}}:root,[data-theme]{background:var(--page-scroll-bg,var(--root-bg));color:var(--color-base-content)}:where(:root,[data-theme]){--root-bg:var(--color-base-100)}}@layer components;@layer utilities{@layer daisyui.l1.l2.l3{.modal{pointer-events:none;visibility:hidden;width:100%;max-width:none;height:100%;max-height:none;color:inherit;transition:visibility .3s allow-discrete,background-color .3s ease-out,opacity .1s ease-out;overscroll-behavior:contain;z-index:999;scrollbar-gutter:auto;background-color:#0000;place-items:center;margin:0;padding:0;display:grid;position:fixed;top:0;right:0;bottom:0;left:0;overflow:clip}.modal::backdrop{display:none}:where(.btn){width:unset}.btn{cursor:pointer;text-align:center;vertical-align:middle;outline-offset:2px;webkit-user-select:none;-webkit-user-select:none;user-select:none;padding-inline:var(--btn-p);color:var(--btn-fg);--tw-prose-links:var(--btn-fg);height:var(--size);font-size:var(--fontsize,.875rem);outline-color:var(--btn-color,var(--color-base-content));background-color:var(--btn-bg);background-size:auto,calc(var(--noise)*100%);background-image:none,var(--btn-noise);border-width:var(--border);border-style:solid;border-color:var(--btn-border);text-shadow:0 .5px oklch(100% 0 0/calc(var(--depth)*.15));touch-action:manipulation;box-shadow:0 .5px 0 .5px oklch(100% 0 0/calc(var(--depth)*6%)) inset,var(--btn-shadow);--size:calc(var(--size-field,.25rem)*10);--btn-bg:var(--btn-color,var(--color-base-200));--btn-fg:var(--color-base-content);--btn-p:1rem;--btn-border:var(--btn-bg);border-start-start-radius:var(--join-ss,var(--radius-field));border-start-end-radius:var(--join-se,var(--radius-field));border-end-end-radius:var(--join-ee,var(--radius-field));border-end-start-radius:var(--join-es,var(--radius-field));flex-wrap:nowrap;flex-shrink:0;justify-content:center;align-items:center;gap:.375rem;font-weight:600;transition-property:color,background-color,border-color,box-shadow;transition-duration:.2s;transition-timing-function:cubic-bezier(0,0,.2,1);display:inline-flex}@supports (color:color-mix(in lab,red,red)){.btn{--btn-border:color-mix(in oklab,var(--btn-bg),#000 calc(var(--depth)*5%))}}.btn{--btn-shadow:0 3px 2px -2px var(--btn-bg),0 4px 3px -2px var(--btn-bg)}@supports (color:color-mix(in lab,red,red)){.btn{--btn-shadow:0 3px 2px -2px color-mix(in oklab,var(--btn-bg)calc(var(--depth)*30%),#0000),0 4px 3px -2px color-mix(in oklab,var(--btn-bg)calc(var(--depth)*30%),#0000)}}.btn{--btn-noise:var(--fx-noise)}@media (hover:hover){.btn:hover{--btn-bg:var(--btn-color,var(--color-base-200))}@supports (color:color-mix(in lab,red,red)){.btn:hover{--btn-bg:color-mix(in oklab,var(--btn-color,var(--color-base-200)),#000 7%)}}}.btn:focus-visible,.btn:has(:focus-visible){isolation:isolate;outline-width:2px;outline-style:solid}.btn:active:not(.btn-active){--btn-bg:var(--btn-color,var(--color-base-200));translate:0 .5px}@supports (color:color-mix(in lab,red,red)){.btn:active:not(.btn-active){--btn-bg:color-mix(in oklab,var(--btn-color,var(--color-base-200)),#000 5%)}}.btn:active:not(.btn-active){--btn-border:var(--btn-color,var(--color-base-200))}@supports (color:color-mix(in lab,red,red)){.btn:active:not(.btn-active){--btn-border:color-mix(in oklab,var(--btn-color,var(--color-base-200)),#000 7%)}}.btn:active:not(.btn-active){--btn-shadow:0 0 0 0 oklch(0% 0 0/0),0 0 0 0 oklch(0% 0 0/0)}.btn:is(input[type=checkbox],input[type=radio]){-webkit-appearance:none;-moz-appearance:none;appearance:none}.btn:is(input[type=checkbox],input[type=radio])[aria-label]:after{--tw-content:attr(aria-label);content:var(--tw-content)}.btn:where(input:checked:not(.filter .btn)){--btn-color:var(--color-primary);--btn-fg:var(--color-primary-content);isolation:isolate}.loading{pointer-events:none;aspect-ratio:1;vertical-align:middle;width:calc(var(--size-selector,.25rem)*6);background-color:currentColor;display:inline-block;-webkit-mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform-origin='center'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='none' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='2s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dasharray' values='0,150;42,150;42,150' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dashoffset' values='0;-16;-59' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg width='24' height='24' stroke='black' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cg transform-origin='center'%3E%3Ccircle cx='12' cy='12' r='9.5' fill='none' stroke-width='3' stroke-linecap='round'%3E%3CanimateTransform attributeName='transform' type='rotate' from='0 12 12' to='360 12 12' dur='2s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dasharray' values='0,150;42,150;42,150' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3Canimate attributeName='stroke-dashoffset' values='0;-16;-59' keyTimes='0;0.475;1' dur='1.5s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3C/svg%3E");-webkit-mask-position:50%;mask-position:50%;-webkit-mask-size:100%;mask-size:100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}.toast{translate:var(--toast-x,0)var(--toast-y,0);inset-inline:auto 1rem;background-color:#0000;flex-direction:column;gap:.5rem;width:max-content;max-width:calc(100vw - 2rem);display:flex;position:fixed;top:auto;bottom:1rem}@media (prefers-reduced-motion:no-preference){.toast>*{animation:.25s ease-out toast}}.card{border-radius:var(--radius-box);outline-offset:2px;outline:0 solid #0000;flex-direction:column;transition:outline .2s ease-in-out;display:flex;position:relative}.card:focus{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.card:focus{outline-offset:2px;outline:2px solid #0000}}.card:focus-visible{outline-color:currentColor}.card :where(figure:first-child){border-start-start-radius:inherit;border-start-end-radius:inherit;border-end-end-radius:unset;border-end-start-radius:unset;overflow:hidden}.card :where(figure:last-child){border-start-start-radius:unset;border-start-end-radius:unset;border-end-end-radius:inherit;border-end-start-radius:inherit;overflow:hidden}.card figure{justify-content:center;align-items:center;display:flex}.card:has(>input:is(input[type=checkbox],input[type=radio])){cursor:pointer;-webkit-user-select:none;user-select:none}.card:has(>:checked){outline:2px solid}.modal-backdrop{color:#0000;z-index:-1;grid-row-start:1;grid-column-start:1;place-self:stretch stretch;display:grid}.modal-backdrop button{cursor:pointer}.modal-box{background-color:var(--color-base-100);border-top-left-radius:var(--modal-tl,var(--radius-box));border-top-right-radius:var(--modal-tr,var(--radius-box));border-bottom-left-radius:var(--modal-bl,var(--radius-box));border-bottom-right-radius:var(--modal-br,var(--radius-box));opacity:0;overscroll-behavior:contain;grid-row-start:1;grid-column-start:1;width:91.6667%;max-width:32rem;max-height:100vh;padding:1.5rem;transition:translate .3s ease-out,scale .3s ease-out,opacity .2s ease-out 50ms,box-shadow .3s ease-out;overflow-y:auto;scale:95%;box-shadow:0 25px 50px -12px #00000040}.modal-action{justify-content:flex-end;gap:.5rem;margin-top:1.5rem;display:flex}.status{aspect-ratio:1;border-radius:var(--radius-selector);background-color:var(--color-base-content);width:.5rem;height:.5rem;display:inline-block}@supports (color:color-mix(in lab,red,red)){.status{background-color:color-mix(in oklab,var(--color-base-content)20%,transparent)}}.status{vertical-align:middle;color:#0000004d;background-position:50%;background-repeat:no-repeat}@supports (color:color-mix(in lab,red,red)){.status{color:color-mix(in oklab,var(--color-black)30%,transparent)}}.status{background-image:radial-gradient(circle at 35% 30%,oklch(1 0 0/calc(var(--depth)*.5)),#0000);box-shadow:0 2px 3px -1px}@supports (color:color-mix(in lab,red,red)){.status{box-shadow:0 2px 3px -1px color-mix(in oklab,currentColor calc(var(--depth)*100%),#0000)}}.card-body{padding:var(--card-p,1.5rem);font-size:var(--card-fs,.875rem);flex-direction:column;flex:auto;gap:.5rem;display:flex}.card-body :where(p){flex-grow:1}.card-actions{flex-wrap:wrap;align-items:flex-start;gap:.5rem;display:flex}.card-title{font-size:var(--cardtitle-fs,1.125rem);align-items:center;gap:.5rem;font-weight:600;display:flex}.btn-primary{--btn-color:var(--color-primary);--btn-fg:var(--color-primary-content)}.btn-success{--btn-color:var(--color-success);--btn-fg:var(--color-success-content)}.btn-warning{--btn-color:var(--color-warning);--btn-fg:var(--color-warning-content)}}@layer daisyui.l1.l2{.modal.modal-open,.modal[open],.modal:target,.modal-toggle:checked+.modal{pointer-events:auto;visibility:visible;opacity:1;transition:visibility 0s allow-discrete,background-color .3s ease-out,opacity .1s ease-out;background-color:#0006}:is(.modal.modal-open,.modal[open],.modal:target,.modal-toggle:checked+.modal) .modal-box{opacity:1;translate:0;scale:1}:root:has(:is(.modal.modal-open,.modal[open],.modal:target,.modal-toggle:checked+.modal)){--page-has-backdrop:1;--page-overflow:hidden;--page-scroll-bg:var(--page-scroll-bg-on);--page-scroll-gutter:stable;--page-scroll-transition:var(--page-scroll-transition-on);animation:forwards set-page-has-scroll;animation-timeline:scroll()}@starting-style{.modal.modal-open,.modal[open],.modal:target,.modal-toggle:checked+.modal{opacity:0}}.btn:disabled:not(.btn-link,.btn-ghost){background-color:var(--color-base-content)}@supports (color:color-mix(in lab,red,red)){.btn:disabled:not(.btn-link,.btn-ghost){background-color:color-mix(in oklab,var(--color-base-content)10%,transparent)}}.btn:disabled:not(.btn-link,.btn-ghost){box-shadow:none}.btn:disabled{pointer-events:none;--btn-border:#0000;--btn-noise:none;--btn-fg:var(--color-base-content)}@supports (color:color-mix(in lab,red,red)){.btn:disabled{--btn-fg:color-mix(in oklch,var(--color-base-content)20%,#0000)}}.btn[disabled]:not(.btn-link,.btn-ghost){background-color:var(--color-base-content)}@supports (color:color-mix(in lab,red,red)){.btn[disabled]:not(.btn-link,.btn-ghost){background-color:color-mix(in oklab,var(--color-base-content)10%,transparent)}}.btn[disabled]:not(.btn-link,.btn-ghost){box-shadow:none}.btn[disabled]{pointer-events:none;--btn-border:#0000;--btn-noise:none;--btn-fg:var(--color-base-content)}@supports (color:color-mix(in lab,red,red)){.btn[disabled]{--btn-fg:color-mix(in oklch,var(--color-base-content)20%,#0000)}}.btn-circle{width:var(--size);height:var(--size);border-radius:3.40282e38px;padding-inline:0}.btn-sm{--fontsize:.75rem;--btn-p:.75rem;--size:calc(var(--size-field,.25rem)*8)}}.absolute{position:absolute}.top-2{top:calc(var(--spacing)*2)}.right-2{right:calc(var(--spacing)*2)}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.m-auto{margin:auto}.mt-6{margin-top:calc(var(--spacing)*6)}.mb-2{margin-bottom:calc(var(--spacing)*2)}.flex{display:flex}.aspect-video{aspect-ratio:var(--aspect-video)}.size-4{width:calc(var(--spacing)*4);height:calc(var(--spacing)*4)}.h-full{height:100%}.min-h-75{min-height:calc(var(--spacing)*75)}.min-h-\\[300px\\]{min-height:300px}.min-h-screen{min-height:100vh}.w-96{width:calc(var(--spacing)*96)}.w-full{width:100%}.max-w-md{max-width:var(--container-md)}.min-w-75{min-width:calc(var(--spacing)*75)}.animate-spin{animation:var(--animate-spin)}.items-center{align-items:center}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-3{gap:calc(var(--spacing)*3)}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*2)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*2)*calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*4)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*4)*calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-8>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*8)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*8)*calc(1 - var(--tw-space-y-reverse)))}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-lg{border-radius:var(--radius-lg)}.border{border-style:var(--tw-border-style);border-width:1px}.border-red-600{border-color:var(--color-red-600)}.bg-base-100{background-color:var(--color-base-100)}.bg-gray-400{background-color:var(--color-gray-400)}.bg-white{background-color:var(--color-white)}.bg-gradient-to-br{--tw-gradient-position:to bottom right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.from-gray-50{--tw-gradient-from:var(--color-gray-50);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.to-gray-100{--tw-gradient-to:var(--color-gray-100);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.object-cover{object-fit:cover}.p-4{padding:calc(var(--spacing)*4)}.p-6{padding:calc(var(--spacing)*6)}.p-8{padding:calc(var(--spacing)*8)}.py-4{padding-block:calc(var(--spacing)*4)}.py-6{padding-block:calc(var(--spacing)*6)}.text-center{text-align:center}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.text-gray-500{color:var(--color-gray-500)}.text-gray-800{color:var(--color-gray-800)}.text-gray-900{color:var(--color-gray-900)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a),0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-gray-900\\/5{--tw-ring-color:#1018280d}@supports (color:color-mix(in lab,red,red)){.ring-gray-900\\/5{--tw-ring-color:color-mix(in oklab,var(--color-gray-900)5%,transparent)}}.outline{outline-style:var(--tw-outline-style);outline-width:1px}@layer daisyui.l1{.btn-ghost:not(.btn-active,:hover,:active:focus,:focus-visible,input:checked:not(.filter .btn)){--btn-shadow:"";--btn-bg:#0000;--btn-border:#0000;--btn-noise:none}.btn-ghost:not(.btn-active,:hover,:active:focus,:focus-visible,input:checked:not(.filter .btn)):not(:disabled,[disabled],.btn-disabled){--btn-fg:var(--btn-color,currentColor);outline-color:currentColor}@media (hover:none){.btn-ghost:not(.btn-active,:active,:focus-visible,input:checked:not(.filter .btn)):hover{--btn-shadow:"";--btn-bg:#0000;--btn-fg:var(--btn-color,currentColor);--btn-border:#0000;--btn-noise:none;outline-color:currentColor}}}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media (hover:hover){.hover\\:scale-\\[1\\.02\\]:hover{scale:1.02}}}@property --tw-animation-delay{syntax:"*";inherits:false;initial-value:0s}@property --tw-animation-direction{syntax:"*";inherits:false;initial-value:normal}@property --tw-animation-duration{syntax:"*";inherits:false}@property --tw-animation-fill-mode{syntax:"*";inherits:false;initial-value:none}@property --tw-animation-iteration-count{syntax:"*";inherits:false;initial-value:1}@property --tw-enter-blur{syntax:"*";inherits:false;initial-value:0}@property --tw-enter-opacity{syntax:"*";inherits:false;initial-value:1}@property --tw-enter-rotate{syntax:"*";inherits:false;initial-value:0}@property --tw-enter-scale{syntax:"*";inherits:false;initial-value:1}@property --tw-enter-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-enter-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-exit-blur{syntax:"*";inherits:false;initial-value:0}@property --tw-exit-opacity{syntax:"*";inherits:false;initial-value:1}@property --tw-exit-rotate{syntax:"*";inherits:false;initial-value:0}@property --tw-exit-scale{syntax:"*";inherits:false;initial-value:1}@property --tw-exit-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-exit-translate-y{syntax:"*";inherits:false;initial-value:0}@keyframes rating{0%,40%{filter:brightness(1.05)contrast(1.05);scale:1.1}}@keyframes dropdown{0%{opacity:0}}@keyframes radio{0%{padding:5px}50%{padding:3px}}@keyframes toast{0%{opacity:0;scale:.9}to{opacity:1;scale:1}}@keyframes rotator{89.9999%,to{--first-item-position:0 0%}90%,99.9999%{--first-item-position:0 calc(var(--items)*100%)}to{translate:0 -100%}}@keyframes skeleton{0%{background-position:150%}to{background-position:-50%}}@keyframes menu{0%{opacity:0}}@keyframes progress{50%{background-position-x:-115%}}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@keyframes spin{to{transform:rotate(360deg)}}`,
        ),
      ),
        document.head.appendChild(t));
    }
  } catch (e) {
    console.error('vite-plugin-css-injected-by-js', e);
  }
})();
var No = Object.defineProperty;
var Co = (e, t, n) =>
  t in e ? No(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : (e[t] = n);
var ye = (e, t, n) => Co(e, typeof t != 'symbol' ? t + '' : t, n);
var Ge,
  S,
  ir,
  Te,
  wn,
  ar,
  lr,
  cr,
  Qt,
  jt,
  Mt,
  ur,
  Je = {},
  dr = [],
  Ro = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,
  Xe = Array.isArray;
function pe(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function en(e) {
  e && e.parentNode && e.parentNode.removeChild(e);
}
function be(e, t, n) {
  var r,
    o,
    s,
    i = {};
  for (s in t) s == 'key' ? (r = t[s]) : s == 'ref' ? (o = t[s]) : (i[s] = t[s]);
  if (
    (arguments.length > 2 && (i.children = arguments.length > 3 ? Ge.call(arguments, 2) : n),
    typeof e == 'function' && e.defaultProps != null)
  )
    for (s in e.defaultProps) i[s] === void 0 && (i[s] = e.defaultProps[s]);
  return Ke(e, i, r, o, null);
}
function Ke(e, t, n, r, o) {
  var s = {
    type: e,
    props: t,
    key: n,
    ref: r,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __c: null,
    constructor: void 0,
    __v: o ?? ++ir,
    __i: -1,
    __u: 0,
  };
  return (o == null && S.vnode != null && S.vnode(s), s);
}
function Oo() {
  return { current: null };
}
function me(e) {
  return e.children;
}
function he(e, t) {
  ((this.props = e), (this.context = t));
}
function Be(e, t) {
  if (t == null) return e.__ ? Be(e.__, e.__i + 1) : null;
  for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
  return typeof e.type == 'function' ? Be(e) : null;
}
function fr(e) {
  var t, n;
  if ((e = e.__) != null && e.__c != null) {
    for (e.__e = e.__c.base = null, t = 0; t < e.__k.length; t++)
      if ((n = e.__k[t]) != null && n.__e != null) {
        e.__e = e.__c.base = n.__e;
        break;
      }
    return fr(e);
  }
}
function Ht(e) {
  ((!e.__d && (e.__d = !0) && Te.push(e) && !gt.__r++) || wn != S.debounceRendering) &&
    ((wn = S.debounceRendering) || ar)(gt);
}
function gt() {
  for (var e, t, n, r, o, s, i, l = 1; Te.length; )
    (Te.length > l && Te.sort(lr),
      (e = Te.shift()),
      (l = Te.length),
      e.__d &&
        ((n = void 0),
        (r = void 0),
        (o = (r = (t = e).__v).__e),
        (s = []),
        (i = []),
        t.__P &&
          (((n = pe({}, r)).__v = r.__v + 1),
          S.vnode && S.vnode(n),
          tn(
            t.__P,
            n,
            r,
            t.__n,
            t.__P.namespaceURI,
            32 & r.__u ? [o] : null,
            s,
            o ?? Be(r),
            !!(32 & r.__u),
            i,
          ),
          (n.__v = r.__v),
          (n.__.__k[n.__i] = n),
          mr(s, n, i),
          (r.__e = r.__ = null),
          n.__e != o && fr(n))));
  gt.__r = 0;
}
function pr(e, t, n, r, o, s, i, l, u, c, d) {
  var a,
    _,
    g,
    p,
    b,
    m,
    y,
    v = (r && r.__k) || dr,
    C = t.length;
  for (u = ko(n, t, v, u, C), a = 0; a < C; a++)
    (g = n.__k[a]) != null &&
      ((_ = g.__i == -1 ? Je : v[g.__i] || Je),
      (g.__i = a),
      (m = tn(e, g, _, o, s, i, l, u, c, d)),
      (p = g.__e),
      g.ref && _.ref != g.ref && (_.ref && nn(_.ref, null, g), d.push(g.ref, g.__c || p, g)),
      b == null && p != null && (b = p),
      (y = !!(4 & g.__u)) || _.__k === g.__k
        ? (u = hr(g, u, e, y))
        : typeof g.type == 'function' && m !== void 0
          ? (u = m)
          : p && (u = p.nextSibling),
      (g.__u &= -7));
  return ((n.__e = b), u);
}
function ko(e, t, n, r, o) {
  var s,
    i,
    l,
    u,
    c,
    d = n.length,
    a = d,
    _ = 0;
  for (e.__k = new Array(o), s = 0; s < o; s++)
    (i = t[s]) != null && typeof i != 'boolean' && typeof i != 'function'
      ? (typeof i == 'string' ||
        typeof i == 'number' ||
        typeof i == 'bigint' ||
        i.constructor == String
          ? (i = e.__k[s] = Ke(null, i, null, null, null))
          : Xe(i)
            ? (i = e.__k[s] = Ke(me, { children: i }, null, null, null))
            : i.constructor == null && i.__b > 0
              ? (i = e.__k[s] = Ke(i.type, i.props, i.key, i.ref ? i.ref : null, i.__v))
              : (e.__k[s] = i),
        (u = s + _),
        (i.__ = e),
        (i.__b = e.__b + 1),
        (c = i.__i = Ao(i, n, u, a)) != -1 && (a--, (l = n[c]) && (l.__u |= 2)),
        l == null || l.__v == null
          ? (c == -1 && (o > d ? _-- : o < d && _++), typeof i.type != 'function' && (i.__u |= 4))
          : c != u && (c == u - 1 ? _-- : c == u + 1 ? _++ : (c > u ? _-- : _++, (i.__u |= 4))))
      : (e.__k[s] = null);
  if (a)
    for (s = 0; s < d; s++)
      (l = n[s]) != null && !(2 & l.__u) && (l.__e == r && (r = Be(l)), yr(l, l));
  return r;
}
function hr(e, t, n, r) {
  var o, s;
  if (typeof e.type == 'function') {
    for (o = e.__k, s = 0; o && s < o.length; s++) o[s] && ((o[s].__ = e), (t = hr(o[s], t, n, r)));
    return t;
  }
  e.__e != t &&
    (r && (t && e.type && !t.parentNode && (t = Be(e)), n.insertBefore(e.__e, t || null)),
    (t = e.__e));
  do t = t && t.nextSibling;
  while (t != null && t.nodeType == 8);
  return t;
}
function ge(e, t) {
  return (
    (t = t || []),
    e == null ||
      typeof e == 'boolean' ||
      (Xe(e)
        ? e.some(function (n) {
            ge(n, t);
          })
        : t.push(e)),
    t
  );
}
function Ao(e, t, n, r) {
  var o,
    s,
    i,
    l = e.key,
    u = e.type,
    c = t[n],
    d = c != null && (2 & c.__u) == 0;
  if ((c === null && l == null) || (d && l == c.key && u == c.type)) return n;
  if (r > (d ? 1 : 0)) {
    for (o = n - 1, s = n + 1; o >= 0 || s < t.length; )
      if ((c = t[(i = o >= 0 ? o-- : s++)]) != null && !(2 & c.__u) && l == c.key && u == c.type)
        return i;
  }
  return -1;
}
function En(e, t, n) {
  t[0] == '-'
    ? e.setProperty(t, n ?? '')
    : (e[t] = n == null ? '' : typeof n != 'number' || Ro.test(t) ? n : n + 'px');
}
function ct(e, t, n, r, o) {
  var s, i;
  e: if (t == 'style')
    if (typeof n == 'string') e.style.cssText = n;
    else {
      if ((typeof r == 'string' && (e.style.cssText = r = ''), r))
        for (t in r) (n && t in n) || En(e.style, t, '');
      if (n) for (t in n) (r && n[t] == r[t]) || En(e.style, t, n[t]);
    }
  else if (t[0] == 'o' && t[1] == 'n')
    ((s = t != (t = t.replace(cr, '$1'))),
      (i = t.toLowerCase()),
      (t = i in e || t == 'onFocusOut' || t == 'onFocusIn' ? i.slice(2) : t.slice(2)),
      e.l || (e.l = {}),
      (e.l[t + s] = n),
      n
        ? r
          ? (n.u = r.u)
          : ((n.u = Qt), e.addEventListener(t, s ? Mt : jt, s))
        : e.removeEventListener(t, s ? Mt : jt, s));
  else {
    if (o == 'http://www.w3.org/2000/svg') t = t.replace(/xlink(H|:h)/, 'h').replace(/sName$/, 's');
    else if (
      t != 'width' &&
      t != 'height' &&
      t != 'href' &&
      t != 'list' &&
      t != 'form' &&
      t != 'tabIndex' &&
      t != 'download' &&
      t != 'rowSpan' &&
      t != 'colSpan' &&
      t != 'role' &&
      t != 'popover' &&
      t in e
    )
      try {
        e[t] = n ?? '';
        break e;
      } catch {}
    typeof n == 'function' ||
      (n == null || (n === !1 && t[4] != '-')
        ? e.removeAttribute(t)
        : e.setAttribute(t, t == 'popover' && n == 1 ? '' : n));
  }
}
function xn(e) {
  return function (t) {
    if (this.l) {
      var n = this.l[t.type + e];
      if (t.t == null) t.t = Qt++;
      else if (t.t < n.u) return;
      return n(S.event ? S.event(t) : t);
    }
  };
}
function tn(e, t, n, r, o, s, i, l, u, c) {
  var d,
    a,
    _,
    g,
    p,
    b,
    m,
    y,
    v,
    C,
    R,
    B,
    I,
    F,
    q,
    Y,
    se,
    j = t.type;
  if (t.constructor != null) return null;
  (128 & n.__u && ((u = !!(32 & n.__u)), (s = [(l = t.__e = n.__e)])), (d = S.__b) && d(t));
  e: if (typeof j == 'function')
    try {
      if (
        ((y = t.props),
        (v = 'prototype' in j && j.prototype.render),
        (C = (d = j.contextType) && r[d.__c]),
        (R = d ? (C ? C.props.value : d.__) : r),
        n.__c
          ? (m = (a = t.__c = n.__c).__ = a.__E)
          : (v
              ? (t.__c = a = new j(y, R))
              : ((t.__c = a = new he(y, R)), (a.constructor = j), (a.render = Io)),
            C && C.sub(a),
            a.state || (a.state = {}),
            (a.__n = r),
            (_ = a.__d = !0),
            (a.__h = []),
            (a._sb = [])),
        v && a.__s == null && (a.__s = a.state),
        v &&
          j.getDerivedStateFromProps != null &&
          (a.__s == a.state && (a.__s = pe({}, a.__s)),
          pe(a.__s, j.getDerivedStateFromProps(y, a.__s))),
        (g = a.props),
        (p = a.state),
        (a.__v = t),
        _)
      )
        (v &&
          j.getDerivedStateFromProps == null &&
          a.componentWillMount != null &&
          a.componentWillMount(),
          v && a.componentDidMount != null && a.__h.push(a.componentDidMount));
      else {
        if (
          (v &&
            j.getDerivedStateFromProps == null &&
            y !== g &&
            a.componentWillReceiveProps != null &&
            a.componentWillReceiveProps(y, R),
          t.__v == n.__v ||
            (!a.__e &&
              a.shouldComponentUpdate != null &&
              a.shouldComponentUpdate(y, a.__s, R) === !1))
        ) {
          for (
            t.__v != n.__v && ((a.props = y), (a.state = a.__s), (a.__d = !1)),
              t.__e = n.__e,
              t.__k = n.__k,
              t.__k.some(function (M) {
                M && (M.__ = t);
              }),
              B = 0;
            B < a._sb.length;
            B++
          )
            a.__h.push(a._sb[B]);
          ((a._sb = []), a.__h.length && i.push(a));
          break e;
        }
        (a.componentWillUpdate != null && a.componentWillUpdate(y, a.__s, R),
          v &&
            a.componentDidUpdate != null &&
            a.__h.push(function () {
              a.componentDidUpdate(g, p, b);
            }));
      }
      if (((a.context = R), (a.props = y), (a.__P = e), (a.__e = !1), (I = S.__r), (F = 0), v)) {
        for (
          a.state = a.__s, a.__d = !1, I && I(t), d = a.render(a.props, a.state, a.context), q = 0;
          q < a._sb.length;
          q++
        )
          a.__h.push(a._sb[q]);
        a._sb = [];
      } else
        do
          ((a.__d = !1), I && I(t), (d = a.render(a.props, a.state, a.context)), (a.state = a.__s));
        while (a.__d && ++F < 25);
      ((a.state = a.__s),
        a.getChildContext != null && (r = pe(pe({}, r), a.getChildContext())),
        v && !_ && a.getSnapshotBeforeUpdate != null && (b = a.getSnapshotBeforeUpdate(g, p)),
        (Y = d),
        d != null && d.type === me && d.key == null && (Y = _r(d.props.children)),
        (l = pr(e, Xe(Y) ? Y : [Y], t, n, r, o, s, i, l, u, c)),
        (a.base = t.__e),
        (t.__u &= -161),
        a.__h.length && i.push(a),
        m && (a.__E = a.__ = null));
    } catch (M) {
      if (((t.__v = null), u || s != null))
        if (M.then) {
          for (t.__u |= u ? 160 : 128; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
          ((s[s.indexOf(l)] = null), (t.__e = l));
        } else {
          for (se = s.length; se--; ) en(s[se]);
          zt(t);
        }
      else ((t.__e = n.__e), (t.__k = n.__k), M.then || zt(t));
      S.__e(M, t, n);
    }
  else
    s == null && t.__v == n.__v
      ? ((t.__k = n.__k), (t.__e = n.__e))
      : (l = t.__e = Po(n.__e, t, n, r, o, s, i, u, c));
  return ((d = S.diffed) && d(t), 128 & t.__u ? void 0 : l);
}
function zt(e) {
  (e && e.__c && (e.__c.__e = !0), e && e.__k && e.__k.forEach(zt));
}
function mr(e, t, n) {
  for (var r = 0; r < n.length; r++) nn(n[r], n[++r], n[++r]);
  (S.__c && S.__c(t, e),
    e.some(function (o) {
      try {
        ((e = o.__h),
          (o.__h = []),
          e.some(function (s) {
            s.call(o);
          }));
      } catch (s) {
        S.__e(s, o.__v);
      }
    }));
}
function _r(e) {
  return typeof e != 'object' || e == null || (e.__b && e.__b > 0)
    ? e
    : Xe(e)
      ? e.map(_r)
      : pe({}, e);
}
function Po(e, t, n, r, o, s, i, l, u) {
  var c,
    d,
    a,
    _,
    g,
    p,
    b,
    m = n.props || Je,
    y = t.props,
    v = t.type;
  if (
    (v == 'svg'
      ? (o = 'http://www.w3.org/2000/svg')
      : v == 'math'
        ? (o = 'http://www.w3.org/1998/Math/MathML')
        : o || (o = 'http://www.w3.org/1999/xhtml'),
    s != null)
  ) {
    for (c = 0; c < s.length; c++)
      if ((g = s[c]) && 'setAttribute' in g == !!v && (v ? g.localName == v : g.nodeType == 3)) {
        ((e = g), (s[c] = null));
        break;
      }
  }
  if (e == null) {
    if (v == null) return document.createTextNode(y);
    ((e = document.createElementNS(o, v, y.is && y)),
      l && (S.__m && S.__m(t, s), (l = !1)),
      (s = null));
  }
  if (v == null) m === y || (l && e.data == y) || (e.data = y);
  else {
    if (((s = s && Ge.call(e.childNodes)), !l && s != null))
      for (m = {}, c = 0; c < e.attributes.length; c++) m[(g = e.attributes[c]).name] = g.value;
    for (c in m)
      if (((g = m[c]), c != 'children')) {
        if (c == 'dangerouslySetInnerHTML') a = g;
        else if (!(c in y)) {
          if ((c == 'value' && 'defaultValue' in y) || (c == 'checked' && 'defaultChecked' in y))
            continue;
          ct(e, c, null, g, o);
        }
      }
    for (c in y)
      ((g = y[c]),
        c == 'children'
          ? (_ = g)
          : c == 'dangerouslySetInnerHTML'
            ? (d = g)
            : c == 'value'
              ? (p = g)
              : c == 'checked'
                ? (b = g)
                : (l && typeof g != 'function') || m[c] === g || ct(e, c, g, m[c], o));
    if (d)
      (l || (a && (d.__html == a.__html || d.__html == e.innerHTML)) || (e.innerHTML = d.__html),
        (t.__k = []));
    else if (
      (a && (e.innerHTML = ''),
      pr(
        t.type == 'template' ? e.content : e,
        Xe(_) ? _ : [_],
        t,
        n,
        r,
        v == 'foreignObject' ? 'http://www.w3.org/1999/xhtml' : o,
        s,
        i,
        s ? s[0] : n.__k && Be(n, 0),
        l,
        u,
      ),
      s != null)
    )
      for (c = s.length; c--; ) en(s[c]);
    l ||
      ((c = 'value'),
      v == 'progress' && p == null
        ? e.removeAttribute('value')
        : p != null &&
          (p !== e[c] || (v == 'progress' && !p) || (v == 'option' && p != m[c])) &&
          ct(e, c, p, m[c], o),
      (c = 'checked'),
      b != null && b != e[c] && ct(e, c, b, m[c], o));
  }
  return e;
}
function nn(e, t, n) {
  try {
    if (typeof e == 'function') {
      var r = typeof e.__u == 'function';
      (r && e.__u(), (r && t == null) || (e.__u = e(t)));
    } else e.current = t;
  } catch (o) {
    S.__e(o, n);
  }
}
function yr(e, t, n) {
  var r, o;
  if (
    (S.unmount && S.unmount(e),
    (r = e.ref) && ((r.current && r.current != e.__e) || nn(r, null, t)),
    (r = e.__c) != null)
  ) {
    if (r.componentWillUnmount)
      try {
        r.componentWillUnmount();
      } catch (s) {
        S.__e(s, t);
      }
    r.base = r.__P = null;
  }
  if ((r = e.__k))
    for (o = 0; o < r.length; o++) r[o] && yr(r[o], t, n || typeof e.type != 'function');
  (n || en(e.__e), (e.__c = e.__ = e.__e = void 0));
}
function Io(e, t, n) {
  return this.constructor(e, n);
}
function Ye(e, t, n) {
  var r, o, s, i;
  (t == document && (t = document.documentElement),
    S.__ && S.__(e, t),
    (o = (r = typeof n == 'function') ? null : (n && n.__k) || t.__k),
    (s = []),
    (i = []),
    tn(
      t,
      (e = ((!r && n) || t).__k = be(me, null, [e])),
      o || Je,
      Je,
      t.namespaceURI,
      !r && n ? [n] : o ? null : t.firstChild ? Ge.call(t.childNodes) : null,
      s,
      !r && n ? n : o ? o.__e : t.firstChild,
      r,
      i,
    ),
    mr(s, e, i));
}
function gr(e, t) {
  Ye(e, t, gr);
}
function Do(e, t, n) {
  var r,
    o,
    s,
    i,
    l = pe({}, e.props);
  for (s in (e.type && e.type.defaultProps && (i = e.type.defaultProps), t))
    s == 'key'
      ? (r = t[s])
      : s == 'ref'
        ? (o = t[s])
        : (l[s] = t[s] === void 0 && i != null ? i[s] : t[s]);
  return (
    arguments.length > 2 && (l.children = arguments.length > 3 ? Ge.call(arguments, 2) : n),
    Ke(e.type, l, r || e.key, o || e.ref, null)
  );
}
function Fo(e) {
  function t(n) {
    var r, o;
    return (
      this.getChildContext ||
        ((r = /* @__PURE__ */ new Set()),
        ((o = {})[t.__c] = this),
        (this.getChildContext = function () {
          return o;
        }),
        (this.componentWillUnmount = function () {
          r = null;
        }),
        (this.shouldComponentUpdate = function (s) {
          this.props.value != s.value &&
            r.forEach(function (i) {
              ((i.__e = !0), Ht(i));
            });
        }),
        (this.sub = function (s) {
          r.add(s);
          var i = s.componentWillUnmount;
          s.componentWillUnmount = function () {
            (r && r.delete(s), i && i.call(s));
          };
        })),
      n.children
    );
  }
  return (
    (t.__c = '__cC' + ur++),
    (t.__ = e),
    (t.Provider =
      t.__l =
      (t.Consumer = function (n, r) {
        return n.children(r);
      }).contextType =
        t),
    t
  );
}
((Ge = dr.slice),
  (S = {
    __e: function (e, t, n, r) {
      for (var o, s, i; (t = t.__); )
        if ((o = t.__c) && !o.__)
          try {
            if (
              ((s = o.constructor) &&
                s.getDerivedStateFromError != null &&
                (o.setState(s.getDerivedStateFromError(e)), (i = o.__d)),
              o.componentDidCatch != null && (o.componentDidCatch(e, r || {}), (i = o.__d)),
              i)
            )
              return (o.__E = o);
          } catch (l) {
            e = l;
          }
      throw e;
    },
  }),
  (ir = 0),
  (he.prototype.setState = function (e, t) {
    var n;
    ((n = this.__s != null && this.__s != this.state ? this.__s : (this.__s = pe({}, this.state))),
      typeof e == 'function' && (e = e(pe({}, n), this.props)),
      e && pe(n, e),
      e != null && this.__v && (t && this._sb.push(t), Ht(this)));
  }),
  (he.prototype.forceUpdate = function (e) {
    this.__v && ((this.__e = !0), e && this.__h.push(e), Ht(this));
  }),
  (he.prototype.render = me),
  (Te = []),
  (ar = typeof Promise == 'function' ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout),
  (lr = function (e, t) {
    return e.__v.__b - t.__v.__b;
  }),
  (gt.__r = 0),
  (cr = /(PointerCapture)$|Capture$/i),
  (Qt = 0),
  (jt = xn(!1)),
  (Mt = xn(!0)),
  (ur = 0));
var Lo = 0;
function w(e, t, n, r, o, s) {
  t || (t = {});
  var i,
    l,
    u = t;
  if ('ref' in u) for (l in ((u = {}), t)) l == 'ref' ? (i = t[l]) : (u[l] = t[l]);
  var c = {
    type: e,
    props: u,
    key: n,
    ref: i,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __c: null,
    constructor: void 0,
    __v: --Lo,
    __i: -1,
    __u: 0,
    __source: o,
    __self: s,
  };
  if (typeof e == 'function' && (i = e.defaultProps)) for (l in i) u[l] === void 0 && (u[l] = i[l]);
  return (S.vnode && S.vnode(c), c);
}
var Ee,
  A,
  It,
  Sn,
  Ue = 0,
  br = [],
  D = S,
  Tn = D.__b,
  Nn = D.__r,
  Cn = D.diffed,
  Rn = D.__c,
  On = D.unmount,
  kn = D.__;
function je(e, t) {
  (D.__h && D.__h(A, e, Ue || t), (Ue = 0));
  var n = A.__H || (A.__H = { __: [], __h: [] });
  return (e >= n.__.length && n.__.push({}), n.__[e]);
}
function xe(e) {
  return ((Ue = 1), rn(Tr, e));
}
function rn(e, t, n) {
  var r = je(Ee++, 2);
  if (
    ((r.t = e),
    !r.__c &&
      ((r.__ = [
        n ? n(t) : Tr(void 0, t),
        function (l) {
          var u = r.__N ? r.__N[0] : r.__[0],
            c = r.t(u, l);
          u !== c && ((r.__N = [c, r.__[1]]), r.__c.setState({}));
        },
      ]),
      (r.__c = A),
      !A.__f))
  ) {
    var o = function (l, u, c) {
      if (!r.__c.__H) return !0;
      var d = r.__c.__H.__.filter(function (_) {
        return !!_.__c;
      });
      if (
        d.every(function (_) {
          return !_.__N;
        })
      )
        return !s || s.call(this, l, u, c);
      var a = r.__c.props !== l;
      return (
        d.forEach(function (_) {
          if (_.__N) {
            var g = _.__[0];
            ((_.__ = _.__N), (_.__N = void 0), g !== _.__[0] && (a = !0));
          }
        }),
        (s && s.call(this, l, u, c)) || a
      );
    };
    A.__f = !0;
    var s = A.shouldComponentUpdate,
      i = A.componentWillUpdate;
    ((A.componentWillUpdate = function (l, u, c) {
      if (this.__e) {
        var d = s;
        ((s = void 0), o(l, u, c), (s = d));
      }
      i && i.call(this, l, u, c);
    }),
      (A.shouldComponentUpdate = o));
  }
  return r.__N || r.__;
}
function Me(e, t) {
  var n = je(Ee++, 3);
  !D.__s && sn(n.__H, t) && ((n.__ = e), (n.u = t), A.__H.__h.push(n));
}
function Ze(e, t) {
  var n = je(Ee++, 4);
  !D.__s && sn(n.__H, t) && ((n.__ = e), (n.u = t), A.__h.push(n));
}
function on(e) {
  return (
    (Ue = 5),
    Qe(function () {
      return { current: e };
    }, [])
  );
}
function vr(e, t, n) {
  ((Ue = 6),
    Ze(
      function () {
        if (typeof e == 'function') {
          var r = e(t());
          return function () {
            (e(null), r && typeof r == 'function' && r());
          };
        }
        if (e)
          return (
            (e.current = t()),
            function () {
              return (e.current = null);
            }
          );
      },
      n == null ? n : n.concat(e),
    ));
}
function Qe(e, t) {
  var n = je(Ee++, 7);
  return (sn(n.__H, t) && ((n.__ = e()), (n.__H = t), (n.__h = e)), n.__);
}
function wr(e, t) {
  return (
    (Ue = 8),
    Qe(function () {
      return e;
    }, t)
  );
}
function Er(e) {
  var t = A.context[e.__c],
    n = je(Ee++, 9);
  return ((n.c = e), t ? (n.__ == null && ((n.__ = !0), t.sub(A)), t.props.value) : e.__);
}
function xr(e, t) {
  D.useDebugValue && D.useDebugValue(t ? t(e) : e);
}
function Sr() {
  var e = je(Ee++, 11);
  if (!e.__) {
    for (var t = A.__v; t !== null && !t.__m && t.__ !== null; ) t = t.__;
    var n = t.__m || (t.__m = [0, 0]);
    e.__ = 'P' + n[0] + '-' + n[1]++;
  }
  return e.__;
}
function Bo() {
  for (var e; (e = br.shift()); )
    if (e.__P && e.__H)
      try {
        (e.__H.__h.forEach(pt), e.__H.__h.forEach(qt), (e.__H.__h = []));
      } catch (t) {
        ((e.__H.__h = []), D.__e(t, e.__v));
      }
}
((D.__b = function (e) {
  ((A = null), Tn && Tn(e));
}),
  (D.__ = function (e, t) {
    (e && t.__k && t.__k.__m && (e.__m = t.__k.__m), kn && kn(e, t));
  }),
  (D.__r = function (e) {
    (Nn && Nn(e), (Ee = 0));
    var t = (A = e.__c).__H;
    (t &&
      (It === A
        ? ((t.__h = []),
          (A.__h = []),
          t.__.forEach(function (n) {
            (n.__N && (n.__ = n.__N), (n.u = n.__N = void 0));
          }))
        : (t.__h.forEach(pt), t.__h.forEach(qt), (t.__h = []), (Ee = 0))),
      (It = A));
  }),
  (D.diffed = function (e) {
    Cn && Cn(e);
    var t = e.__c;
    (t &&
      t.__H &&
      (t.__H.__h.length &&
        ((br.push(t) !== 1 && Sn === D.requestAnimationFrame) ||
          ((Sn = D.requestAnimationFrame) || Uo)(Bo)),
      t.__H.__.forEach(function (n) {
        (n.u && (n.__H = n.u), (n.u = void 0));
      })),
      (It = A = null));
  }),
  (D.__c = function (e, t) {
    (t.some(function (n) {
      try {
        (n.__h.forEach(pt),
          (n.__h = n.__h.filter(function (r) {
            return !r.__ || qt(r);
          })));
      } catch (r) {
        (t.some(function (o) {
          o.__h && (o.__h = []);
        }),
          (t = []),
          D.__e(r, n.__v));
      }
    }),
      Rn && Rn(e, t));
  }),
  (D.unmount = function (e) {
    On && On(e);
    var t,
      n = e.__c;
    n &&
      n.__H &&
      (n.__H.__.forEach(function (r) {
        try {
          pt(r);
        } catch (o) {
          t = o;
        }
      }),
      (n.__H = void 0),
      t && D.__e(t, n.__v));
  }));
var An = typeof requestAnimationFrame == 'function';
function Uo(e) {
  var t,
    n = function () {
      (clearTimeout(r), An && cancelAnimationFrame(t), setTimeout(e));
    },
    r = setTimeout(n, 35);
  An && (t = requestAnimationFrame(n));
}
function pt(e) {
  var t = A,
    n = e.__c;
  (typeof n == 'function' && ((e.__c = void 0), n()), (A = t));
}
function qt(e) {
  var t = A;
  ((e.__c = e.__()), (A = t));
}
function sn(e, t) {
  return (
    !e ||
    e.length !== t.length ||
    t.some(function (n, r) {
      return n !== e[r];
    })
  );
}
function Tr(e, t) {
  return typeof t == 'function' ? t(e) : t;
}
function Nr(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function Vt(e, t) {
  for (var n in e) if (n !== '__source' && !(n in t)) return !0;
  for (var r in t) if (r !== '__source' && e[r] !== t[r]) return !0;
  return !1;
}
function Cr(e, t) {
  var n = t(),
    r = xe({ t: { __: n, u: t } }),
    o = r[0].t,
    s = r[1];
  return (
    Ze(
      function () {
        ((o.__ = n), (o.u = t), Dt(o) && s({ t: o }));
      },
      [e, n, t],
    ),
    Me(
      function () {
        return (
          Dt(o) && s({ t: o }),
          e(function () {
            Dt(o) && s({ t: o });
          })
        );
      },
      [e],
    ),
    n
  );
}
function Dt(e) {
  var t,
    n,
    r = e.u,
    o = e.__;
  try {
    var s = r();
    return !(((t = o) === (n = s) && (t !== 0 || 1 / t == 1 / n)) || (t != t && n != n));
  } catch {
    return !0;
  }
}
function Rr(e) {
  e();
}
function Or(e) {
  return e;
}
function kr() {
  return [!1, Rr];
}
var Ar = Ze;
function Wt(e, t) {
  ((this.props = e), (this.context = t));
}
function $o(e, t) {
  function n(o) {
    var s = this.props.ref,
      i = s == o.ref;
    return (
      !i && s && (s.call ? s(null) : (s.current = null)),
      t ? !t(this.props, o) || !i : Vt(this.props, o)
    );
  }
  function r(o) {
    return ((this.shouldComponentUpdate = n), be(e, o));
  }
  return (
    (r.displayName = 'Memo(' + (e.displayName || e.name) + ')'),
    (r.prototype.isReactComponent = !0),
    (r.__f = !0),
    (r.type = e),
    r
  );
}
(((Wt.prototype = new he()).isPureReactComponent = !0),
  (Wt.prototype.shouldComponentUpdate = function (e, t) {
    return Vt(this.props, e) || Vt(this.state, t);
  }));
var Pn = S.__b;
S.__b = function (e) {
  (e.type && e.type.__f && e.ref && ((e.props.ref = e.ref), (e.ref = null)), Pn && Pn(e));
};
var jo = (typeof Symbol < 'u' && Symbol.for && Symbol.for('react.forward_ref')) || 3911;
function Mo(e) {
  function t(n) {
    var r = Nr({}, n);
    return (delete r.ref, e(r, n.ref || null));
  }
  return (
    (t.$$typeof = jo),
    (t.render = e),
    (t.prototype.isReactComponent = t.__f = !0),
    (t.displayName = 'ForwardRef(' + (e.displayName || e.name) + ')'),
    t
  );
}
var In = function (e, t) {
    return e == null ? null : ge(ge(e).map(t));
  },
  Ho = {
    map: In,
    forEach: In,
    count: function (e) {
      return e ? ge(e).length : 0;
    },
    only: function (e) {
      var t = ge(e);
      if (t.length !== 1) throw 'Children.only';
      return t[0];
    },
    toArray: ge,
  },
  zo = S.__e;
S.__e = function (e, t, n, r) {
  if (e.then) {
    for (var o, s = t; (s = s.__); )
      if ((o = s.__c) && o.__c)
        return (t.__e == null && ((t.__e = n.__e), (t.__k = n.__k)), o.__c(e, t));
  }
  zo(e, t, n, r);
};
var Dn = S.unmount;
function Pr(e, t, n) {
  return (
    e &&
      (e.__c &&
        e.__c.__H &&
        (e.__c.__H.__.forEach(function (r) {
          typeof r.__c == 'function' && r.__c();
        }),
        (e.__c.__H = null)),
      (e = Nr({}, e)).__c != null &&
        (e.__c.__P === n && (e.__c.__P = t), (e.__c.__e = !0), (e.__c = null)),
      (e.__k =
        e.__k &&
        e.__k.map(function (r) {
          return Pr(r, t, n);
        }))),
    e
  );
}
function Ir(e, t, n) {
  return (
    e &&
      n &&
      ((e.__v = null),
      (e.__k =
        e.__k &&
        e.__k.map(function (r) {
          return Ir(r, t, n);
        })),
      e.__c &&
        e.__c.__P === t &&
        (e.__e && n.appendChild(e.__e), (e.__c.__e = !0), (e.__c.__P = n))),
    e
  );
}
function ht() {
  ((this.__u = 0), (this.o = null), (this.__b = null));
}
function Dr(e) {
  var t = e.__.__c;
  return t && t.__a && t.__a(e);
}
function qo(e) {
  var t,
    n,
    r,
    o = null;
  function s(i) {
    if (
      (t ||
        (t = e()).then(
          function (l) {
            (l && (o = l.default || l), (r = !0));
          },
          function (l) {
            ((n = l), (r = !0));
          },
        ),
      n)
    )
      throw n;
    if (!r) throw t;
    return o ? be(o, i) : null;
  }
  return ((s.displayName = 'Lazy'), (s.__f = !0), s);
}
function We() {
  ((this.i = null), (this.l = null));
}
((S.unmount = function (e) {
  var t = e.__c;
  (t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), Dn && Dn(e));
}),
  ((ht.prototype = new he()).__c = function (e, t) {
    var n = t.__c,
      r = this;
    (r.o == null && (r.o = []), r.o.push(n));
    var o = Dr(r.__v),
      s = !1,
      i = function () {
        s || ((s = !0), (n.__R = null), o ? o(l) : l());
      };
    n.__R = i;
    var l = function () {
      if (!--r.__u) {
        if (r.state.__a) {
          var u = r.state.__a;
          r.__v.__k[0] = Ir(u, u.__c.__P, u.__c.__O);
        }
        var c;
        for (r.setState({ __a: (r.__b = null) }); (c = r.o.pop()); ) c.forceUpdate();
      }
    };
    (r.__u++ || 32 & t.__u || r.setState({ __a: (r.__b = r.__v.__k[0]) }), e.then(i, i));
  }),
  (ht.prototype.componentWillUnmount = function () {
    this.o = [];
  }),
  (ht.prototype.render = function (e, t) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement('div'),
          r = this.__v.__k[0].__c;
        this.__v.__k[0] = Pr(this.__b, n, (r.__O = r.__P));
      }
      this.__b = null;
    }
    var o = t.__a && be(me, null, e.fallback);
    return (o && (o.__u &= -33), [be(me, null, t.__a ? null : e.children), o]);
  }));
var Fn = function (e, t, n) {
  if (
    (++n[1] === n[0] && e.l.delete(t),
    e.props.revealOrder && (e.props.revealOrder[0] !== 't' || !e.l.size))
  )
    for (n = e.i; n; ) {
      for (; n.length > 3; ) n.pop()();
      if (n[1] < n[0]) break;
      e.i = n = n[2];
    }
};
function Vo(e) {
  return (
    (this.getChildContext = function () {
      return e.context;
    }),
    e.children
  );
}
function Wo(e) {
  var t = this,
    n = e.h;
  if (
    ((t.componentWillUnmount = function () {
      (Ye(null, t.v), (t.v = null), (t.h = null));
    }),
    t.h && t.h !== n && t.componentWillUnmount(),
    !t.v)
  ) {
    for (var r = t.__v; r !== null && !r.__m && r.__ !== null; ) r = r.__;
    ((t.h = n),
      (t.v = {
        nodeType: 1,
        parentNode: n,
        childNodes: [],
        __k: { __m: r.__m },
        contains: function () {
          return !0;
        },
        insertBefore: function (o, s) {
          (this.childNodes.push(o), t.h.insertBefore(o, s));
        },
        removeChild: function (o) {
          (this.childNodes.splice(this.childNodes.indexOf(o) >>> 1, 1), t.h.removeChild(o));
        },
      }));
  }
  Ye(be(Vo, { context: t.context }, e.__v), t.v);
}
function Fr(e, t) {
  var n = be(Wo, { __v: e, h: t });
  return ((n.containerInfo = t), n);
}
(((We.prototype = new he()).__a = function (e) {
  var t = this,
    n = Dr(t.__v),
    r = t.l.get(e);
  return (
    r[0]++,
    function (o) {
      var s = function () {
        t.props.revealOrder ? (r.push(o), Fn(t, e, r)) : o();
      };
      n ? n(s) : s();
    }
  );
}),
  (We.prototype.render = function (e) {
    ((this.i = null), (this.l = /* @__PURE__ */ new Map()));
    var t = ge(e.children);
    e.revealOrder && e.revealOrder[0] === 'b' && t.reverse();
    for (var n = t.length; n--; ) this.l.set(t[n], (this.i = [1, 0, this.i]));
    return e.children;
  }),
  (We.prototype.componentDidUpdate = We.prototype.componentDidMount =
    function () {
      var e = this;
      this.l.forEach(function (t, n) {
        Fn(e, n, t);
      });
    }));
var Lr = (typeof Symbol < 'u' && Symbol.for && Symbol.for('react.element')) || 60103,
  Ko =
    /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,
  Jo = /^on(Ani|Tra|Tou|BeforeInp|Compo)/,
  Yo = /[A-Z0-9]/g,
  Go = typeof document < 'u',
  Xo = function (e) {
    return (typeof Symbol < 'u' && typeof Symbol() == 'symbol' ? /fil|che|rad/ : /fil|che|ra/).test(
      e,
    );
  };
function Br(e, t, n) {
  return (
    t.__k == null && (t.textContent = ''),
    Ye(e, t),
    typeof n == 'function' && n(),
    e ? e.__c : null
  );
}
function Zo(e, t, n) {
  return (gr(e, t), typeof n == 'function' && n(), e ? e.__c : null);
}
((he.prototype.isReactComponent = {}),
  ['componentWillMount', 'componentWillReceiveProps', 'componentWillUpdate'].forEach(function (e) {
    Object.defineProperty(he.prototype, e, {
      configurable: !0,
      get: function () {
        return this['UNSAFE_' + e];
      },
      set: function (t) {
        Object.defineProperty(this, e, {
          configurable: !0,
          writable: !0,
          value: t,
        });
      },
    });
  }));
var Ln = S.event;
function Qo() {}
function es() {
  return this.cancelBubble;
}
function ts() {
  return this.defaultPrevented;
}
S.event = function (e) {
  return (
    Ln && (e = Ln(e)),
    (e.persist = Qo),
    (e.isPropagationStopped = es),
    (e.isDefaultPrevented = ts),
    (e.nativeEvent = e)
  );
};
var an,
  ns = {
    enumerable: !1,
    configurable: !0,
    get: function () {
      return this.class;
    },
  },
  Bn = S.vnode;
S.vnode = function (e) {
  (typeof e.type == 'string' &&
    (function (t) {
      var n = t.props,
        r = t.type,
        o = {},
        s = r.indexOf('-') === -1;
      for (var i in n) {
        var l = n[i];
        if (
          !(
            (i === 'value' && 'defaultValue' in n && l == null) ||
            (Go && i === 'children' && r === 'noscript') ||
            i === 'class' ||
            i === 'className'
          )
        ) {
          var u = i.toLowerCase();
          (i === 'defaultValue' && 'value' in n && n.value == null
            ? (i = 'value')
            : i === 'download' && l === !0
              ? (l = '')
              : u === 'translate' && l === 'no'
                ? (l = !1)
                : u[0] === 'o' && u[1] === 'n'
                  ? u === 'ondoubleclick'
                    ? (i = 'ondblclick')
                    : u !== 'onchange' || (r !== 'input' && r !== 'textarea') || Xo(n.type)
                      ? u === 'onfocus'
                        ? (i = 'onfocusin')
                        : u === 'onblur'
                          ? (i = 'onfocusout')
                          : Jo.test(i) && (i = u)
                      : (u = i = 'oninput')
                  : s && Ko.test(i)
                    ? (i = i.replace(Yo, '-$&').toLowerCase())
                    : l === null && (l = void 0),
            u === 'oninput' && o[(i = u)] && (i = 'oninputCapture'),
            (o[i] = l));
        }
      }
      (r == 'select' &&
        o.multiple &&
        Array.isArray(o.value) &&
        (o.value = ge(n.children).forEach(function (c) {
          c.props.selected = o.value.indexOf(c.props.value) != -1;
        })),
        r == 'select' &&
          o.defaultValue != null &&
          (o.value = ge(n.children).forEach(function (c) {
            c.props.selected = o.multiple
              ? o.defaultValue.indexOf(c.props.value) != -1
              : o.defaultValue == c.props.value;
          })),
        n.class && !n.className
          ? ((o.class = n.class), Object.defineProperty(o, 'className', ns))
          : ((n.className && !n.class) || (n.class && n.className)) &&
            (o.class = o.className = n.className),
        (t.props = o));
    })(e),
    (e.$$typeof = Lr),
    Bn && Bn(e));
};
var Un = S.__r;
S.__r = function (e) {
  (Un && Un(e), (an = e.__c));
};
var $n = S.diffed;
S.diffed = function (e) {
  $n && $n(e);
  var t = e.props,
    n = e.__e;
  (n != null &&
    e.type === 'textarea' &&
    'value' in t &&
    t.value !== n.value &&
    (n.value = t.value == null ? '' : t.value),
    (an = null));
};
var rs = {
  ReactCurrentDispatcher: {
    current: {
      readContext: function (e) {
        return an.__n[e.__c].props.value;
      },
      useCallback: wr,
      useContext: Er,
      useDebugValue: xr,
      useDeferredValue: Or,
      useEffect: Me,
      useId: Sr,
      useImperativeHandle: vr,
      useInsertionEffect: Ar,
      useLayoutEffect: Ze,
      useMemo: Qe,
      useReducer: rn,
      useRef: on,
      useState: xe,
      useSyncExternalStore: Cr,
      useTransition: kr,
    },
  },
};
function os(e) {
  return be.bind(null, e);
}
function Et(e) {
  return !!e && e.$$typeof === Lr;
}
function ss(e) {
  return Et(e) && e.type === me;
}
function is(e) {
  return (
    !!e &&
    !!e.displayName &&
    (typeof e.displayName == 'string' || e.displayName instanceof String) &&
    e.displayName.startsWith('Memo(')
  );
}
function as(e) {
  return Et(e) ? Do.apply(null, arguments) : e;
}
function Ur(e) {
  return !!e.__k && (Ye(null, e), !0);
}
function ls(e) {
  return (e && (e.base || (e.nodeType === 1 && e))) || null;
}
var cs = function (e, t) {
    return e(t);
  },
  us = function (e, t) {
    return e(t);
  },
  ds = me,
  fs = Et,
  h = {
    useState: xe,
    useId: Sr,
    useReducer: rn,
    useEffect: Me,
    useLayoutEffect: Ze,
    useInsertionEffect: Ar,
    useTransition: kr,
    useDeferredValue: Or,
    useSyncExternalStore: Cr,
    startTransition: Rr,
    useRef: on,
    useImperativeHandle: vr,
    useMemo: Qe,
    useCallback: wr,
    useContext: Er,
    useDebugValue: xr,
    version: '18.3.1',
    Children: Ho,
    render: Br,
    hydrate: Zo,
    unmountComponentAtNode: Ur,
    createPortal: Fr,
    createElement: be,
    createContext: Fo,
    createFactory: os,
    cloneElement: as,
    createRef: Oo,
    Fragment: me,
    isValidElement: Et,
    isElement: fs,
    isFragment: ss,
    isMemo: is,
    findDOMNode: ls,
    Component: he,
    PureComponent: Wt,
    memo: $o,
    forwardRef: Mo,
    flushSync: us,
    unstable_batchedUpdates: cs,
    StrictMode: ds,
    Suspense: ht,
    SuspenseList: We,
    lazy: qo,
    __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: rs,
  };
function ps(e) {
  return {
    // eslint-disable-next-line
    render: function (t) {
      Br(t, e);
    },
    // eslint-disable-next-line
    unmount: function () {
      Ur(e);
    },
  };
}
var Le = /* @__PURE__ */ ((e) => (
  (e.INVALID_CONFIG = 'INVALID CONFIGS, PLEASE CHECK CONFIGS'),
  (e.NOT_INITIALIZED = 'PLEASE INITIALIZE THE SDK FIRST'),
  (e.MISSING_API_KEY = 'MISSING API KEY, PLEASE CHECK AGAIN'),
  (e.MISSING_TARGET = 'MISSING TARGET FRAMEWORK, PLEASE CHECK AGAIN'),
  (e.INVALID_API_KEY = 'IVVALID API KEY, PLEASE CHECK AGAIN'),
  (e.MISSING_CONTAINER = 'MISSING CONTAINER ZONE, PLEASE CHECK AGAIN'),
  e
))(Le || {});
class xt extends Error {
  constructor(n, r = 'UNKNOWN', o = !1) {
    super(n);
    ye(this, 'type');
    ye(this, 'recoverable');
    ((this.type = r), (this.recoverable = o), Object.setPrototypeOf(this, xt.prototype));
  }
}
class Ne extends xt {
  constructor(t, n = !1) {
    (super(t, 'INITIALIZE', n), Object.setPrototypeOf(this, Ne.prototype));
  }
}
const $r = ({ err: e, resetErrorBoundary: t }) => (
  e instanceof xt && e.recoverable,
  /* @__PURE__ */ w('div', {
    className:
      'flex items-center justify-center p-6 w-full min-h-[300px] border-red-600 rounded-lg',
    children: /* @__PURE__ */ w('div', {
      className: 'card bg-base-100 w-96 shadow-sm',
      children: /* @__PURE__ */ w('div', {
        className: 'card-body',
        children: [
          /* @__PURE__ */ w('h2', {
            className: 'card-title',
            children: 'SDK Error!',
          }),
          /* @__PURE__ */ w('p', { children: ['Detail:', e.message] }),
          /* @__PURE__ */ w('div', {
            className: 'card-actions justify-end',
            children: /* @__PURE__ */ w('button', {
              className: 'btn btn-warning',
              children: 'Contact',
            }),
          }),
        ],
      }),
    }),
  })
);
function hs({ onCapture: e, onBack: t }) {
  return /* @__PURE__ */ w('div', {
    className: 'sdk-view-back',
    children: [
      /* @__PURE__ */ w('h3', { children: 'Scan Back Side' }),
      /* @__PURE__ */ w('div', {
        style: {
          height: 200,
          background: '#eee',
          margin: '1rem 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
        children: 'Back Camera Preview',
      }),
      /* @__PURE__ */ w('div', {
        style: { display: 'flex', gap: '10px' },
        children: [
          /* @__PURE__ */ w('button', {
            className: 'btn',
            onClick: t,
            children: 'Back',
          }),
          /* @__PURE__ */ w('button', {
            className: 'btn',
            onClick: () => {
              e({
                image: 'back_img_base64',
                info: 'Back side info',
              });
            },
            children: 'Capture Back',
          }),
        ],
      }),
    ],
  });
}
function ms({ data: e, onRestart: t }) {
  return /* @__PURE__ */ w('div', {
    className: 'sdk-view-result',
    children: [
      /* @__PURE__ */ w('h3', { children: 'Scan Results' }),
      /* @__PURE__ */ w('div', {
        style: {
          background: '#f9f9f9',
          padding: '1rem',
          borderRadius: 4,
          margin: '1rem 0',
        },
        children: /* @__PURE__ */ w('pre', {
          children: JSON.stringify(e, null, 2),
        }),
      }),
      /* @__PURE__ */ w('button', {
        className: 'btn',
        onClick: t,
        children: 'Done',
      }),
    ],
  });
}
var jr = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0,
  },
  jn = h.createContext && /* @__PURE__ */ h.createContext(jr),
  _s = ['attr', 'size', 'title'];
function ys(e, t) {
  if (e == null) return {};
  var n = gs(e, t),
    r,
    o;
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    for (o = 0; o < s.length; o++)
      ((r = s[o]),
        !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]));
  }
  return n;
}
function gs(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function bt() {
  return (
    (bt = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    bt.apply(this, arguments)
  );
}
function Mn(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (o) {
        return Object.getOwnPropertyDescriptor(e, o).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function vt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Mn(Object(n), !0).forEach(function (r) {
          bs(e, r, n[r]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Mn(Object(n)).forEach(function (r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
          });
  }
  return e;
}
function bs(e, t, n) {
  return (
    (t = vs(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function vs(e) {
  var t = ws(e, 'string');
  return typeof t == 'symbol' ? t : t + '';
}
function ws(e, t) {
  if (typeof e != 'object' || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (typeof r != 'object') return r;
    throw new TypeError('@@toPrimitive must return a primitive value.');
  }
  return (t === 'string' ? String : Number)(e);
}
function Mr(e) {
  return (
    e &&
    e.map((t, n) =>
      /* @__PURE__ */ h.createElement(
        t.tag,
        vt(
          {
            key: n,
          },
          t.attr,
        ),
        Mr(t.child),
      ),
    )
  );
}
function Es(e) {
  return (t) =>
    /* @__PURE__ */ h.createElement(
      xs,
      bt(
        {
          attr: vt({}, e.attr),
        },
        t,
      ),
      Mr(e.child),
    );
}
function xs(e) {
  var t = (n) => {
    var { attr: r, size: o, title: s } = e,
      i = ys(e, _s),
      l = o || n.size || '1em',
      u;
    return (
      n.className && (u = n.className),
      e.className && (u = (u ? u + ' ' : '') + e.className),
      /* @__PURE__ */ h.createElement(
        'svg',
        bt(
          {
            stroke: 'currentColor',
            fill: 'currentColor',
            strokeWidth: '0',
          },
          n.attr,
          r,
          i,
          {
            className: u,
            style: vt(
              vt(
                {
                  color: e.color || n.color,
                },
                n.style,
              ),
              e.style,
            ),
            height: l,
            width: l,
            xmlns: 'http://www.w3.org/2000/svg',
          },
        ),
        s && /* @__PURE__ */ h.createElement('title', null, s),
        e.children,
      )
    );
  };
  return jn !== void 0 ? /* @__PURE__ */ h.createElement(jn.Consumer, null, (n) => t(n)) : t(jr);
}
function Ss(e) {
  return Es({
    attr: { viewBox: '0 0 512 512' },
    child: [
      {
        tag: 'path',
        attr: {
          d: 'M512 144v288c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V144c0-26.5 21.5-48 48-48h88l12.3-32.9c7-18.7 24.9-31.1 44.9-31.1h125.5c20 0 37.9 12.4 44.9 31.1L376 96h88c26.5 0 48 21.5 48 48zM376 288c0-66.2-53.8-120-120-120s-120 53.8-120 120 53.8 120 120 120 120-53.8 120-120zm-32 0c0 48.5-39.5 88-88 88s-88-39.5-88-88 39.5-88 88-88 88 39.5 88 88z',
        },
        child: [],
      },
    ],
  })(e);
}
class Ts {
  constructor() {
    ye(this, 'stream', null);
  }
  // Open the webcam
  async startVideo(t, n = { video: !0, audio: !1 }) {
    if (!t) throw new Error('Video element is not defined');
    try {
      return (
        (this.stream = await navigator.mediaDevices.getUserMedia(n)),
        (t.srcObject = this.stream),
        this.stream
      );
    } catch (r) {
      throw (console.error('Webcam Access Error:', r), r);
    }
  }
  // Close the webcam and cleanup tracks
  stopVideo() {
    this.stream && (this.stream.getTracks().forEach((t) => t.stop()), (this.stream = null));
  }
  // Check if camera is currently active
  get isStreaming() {
    return !!this.stream && this.stream.active;
  }
}
const Ft = new Ts();
function Ns({ onCapture: e, onBack: t }) {
  const n = on(null);
  return (
    Me(() => {
      (n.current && Ft.stopVideo(),
        (async () => {
          await Ft.startVideo(n.current);
        })());
    }, []),
    /* @__PURE__ */ w(me, {
      children: [
        /* @__PURE__ */ w('div', {
          className: 'w-full',
          children: [
            /* @__PURE__ */ w('h3', {
              className: 'text-lg font-semibold text-gray-800 mb-2',
              children: 'Face Search',
            }),
            /* @__PURE__ */ w('div', {
              className: 'm-auto w-full bg-gray-400 aspect-video rounded-lg',
              children: /* @__PURE__ */ w('video', {
                ref: n,
                autoPlay: !0,
                className: 'w-full h-full rounded-lg object-cover',
                playsInline: !0,
                muted: !0,
              }),
            }),
          ],
        }),
        /* @__PURE__ */ w('div', {
          className: 'mt-6 flex justify-center gap-3',
          children: [
            /* @__PURE__ */ w('button', {
              className: 'btn',
              onClick: () => {
                (Ft.stopVideo(), t());
              },
              children: 'Back',
            }),
            /* @__PURE__ */ w('button', {
              className: ' btn btn-success',
              onClick: (o) => {
                e(o);
              },
              children: [/* @__PURE__ */ w(Ss, { size: 24, color: 'white' }), ' Capture'],
            }),
          ],
        }),
      ],
    })
  );
}
function Cs(e) {
  if (typeof document > 'u') return;
  let t = document.head || document.getElementsByTagName('head')[0],
    n = document.createElement('style');
  ((n.type = 'text/css'),
    t.appendChild(n),
    n.styleSheet ? (n.styleSheet.cssText = e) : n.appendChild(document.createTextNode(e)));
}
const Rs = (e) => {
    switch (e) {
      case 'success':
        return As;
      case 'info':
        return Is;
      case 'warning':
        return Ps;
      case 'error':
        return Ds;
      default:
        return null;
    }
  },
  Os = Array(12).fill(0),
  ks = ({ visible: e, className: t }) =>
    /* @__PURE__ */ h.createElement(
      'div',
      {
        className: ['sonner-loading-wrapper', t].filter(Boolean).join(' '),
        'data-visible': e,
      },
      /* @__PURE__ */ h.createElement(
        'div',
        {
          className: 'sonner-spinner',
        },
        Os.map((n, r) =>
          /* @__PURE__ */ h.createElement('div', {
            className: 'sonner-loading-bar',
            key: `spinner-bar-${r}`,
          }),
        ),
      ),
    ),
  As = /* @__PURE__ */ h.createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: '0 0 20 20',
      fill: 'currentColor',
      height: '20',
      width: '20',
    },
    /* @__PURE__ */ h.createElement('path', {
      fillRule: 'evenodd',
      d: 'M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z',
      clipRule: 'evenodd',
    }),
  ),
  Ps = /* @__PURE__ */ h.createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: '0 0 24 24',
      fill: 'currentColor',
      height: '20',
      width: '20',
    },
    /* @__PURE__ */ h.createElement('path', {
      fillRule: 'evenodd',
      d: 'M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z',
      clipRule: 'evenodd',
    }),
  ),
  Is = /* @__PURE__ */ h.createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: '0 0 20 20',
      fill: 'currentColor',
      height: '20',
      width: '20',
    },
    /* @__PURE__ */ h.createElement('path', {
      fillRule: 'evenodd',
      d: 'M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z',
      clipRule: 'evenodd',
    }),
  ),
  Ds = /* @__PURE__ */ h.createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: '0 0 20 20',
      fill: 'currentColor',
      height: '20',
      width: '20',
    },
    /* @__PURE__ */ h.createElement('path', {
      fillRule: 'evenodd',
      d: 'M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z',
      clipRule: 'evenodd',
    }),
  ),
  Fs = /* @__PURE__ */ h.createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '12',
      height: '12',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '1.5',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    },
    /* @__PURE__ */ h.createElement('line', {
      x1: '18',
      y1: '6',
      x2: '6',
      y2: '18',
    }),
    /* @__PURE__ */ h.createElement('line', {
      x1: '6',
      y1: '6',
      x2: '18',
      y2: '18',
    }),
  ),
  Ls = () => {
    const [e, t] = h.useState(document.hidden);
    return (
      h.useEffect(() => {
        const n = () => {
          t(document.hidden);
        };
        return (
          document.addEventListener('visibilitychange', n),
          () => window.removeEventListener('visibilitychange', n)
        );
      }, []),
      e
    );
  };
let Kt = 1;
class Bs {
  constructor() {
    ((this.subscribe = (t) => (
      this.subscribers.push(t),
      () => {
        const n = this.subscribers.indexOf(t);
        this.subscribers.splice(n, 1);
      }
    )),
      (this.publish = (t) => {
        this.subscribers.forEach((n) => n(t));
      }),
      (this.addToast = (t) => {
        (this.publish(t), (this.toasts = [...this.toasts, t]));
      }),
      (this.create = (t) => {
        var n;
        const { message: r, ...o } = t,
          s =
            typeof (t == null ? void 0 : t.id) == 'number' ||
            ((n = t.id) == null ? void 0 : n.length) > 0
              ? t.id
              : Kt++,
          i = this.toasts.find((u) => u.id === s),
          l = t.dismissible === void 0 ? !0 : t.dismissible;
        return (
          this.dismissedToasts.has(s) && this.dismissedToasts.delete(s),
          i
            ? (this.toasts = this.toasts.map((u) =>
                u.id === s
                  ? (this.publish({
                      ...u,
                      ...t,
                      id: s,
                      title: r,
                    }),
                    {
                      ...u,
                      ...t,
                      id: s,
                      dismissible: l,
                      title: r,
                    })
                  : u,
              ))
            : this.addToast({
                title: r,
                ...o,
                dismissible: l,
                id: s,
              }),
          s
        );
      }),
      (this.dismiss = (t) => (
        t
          ? (this.dismissedToasts.add(t),
            requestAnimationFrame(() =>
              this.subscribers.forEach((n) =>
                n({
                  id: t,
                  dismiss: !0,
                }),
              ),
            ))
          : this.toasts.forEach((n) => {
              this.subscribers.forEach((r) =>
                r({
                  id: n.id,
                  dismiss: !0,
                }),
              );
            }),
        t
      )),
      (this.message = (t, n) =>
        this.create({
          ...n,
          message: t,
        })),
      (this.error = (t, n) =>
        this.create({
          ...n,
          message: t,
          type: 'error',
        })),
      (this.success = (t, n) =>
        this.create({
          ...n,
          type: 'success',
          message: t,
        })),
      (this.info = (t, n) =>
        this.create({
          ...n,
          type: 'info',
          message: t,
        })),
      (this.warning = (t, n) =>
        this.create({
          ...n,
          type: 'warning',
          message: t,
        })),
      (this.loading = (t, n) =>
        this.create({
          ...n,
          type: 'loading',
          message: t,
        })),
      (this.promise = (t, n) => {
        if (!n) return;
        let r;
        n.loading !== void 0 &&
          (r = this.create({
            ...n,
            promise: t,
            type: 'loading',
            message: n.loading,
            description: typeof n.description != 'function' ? n.description : void 0,
          }));
        const o = Promise.resolve(t instanceof Function ? t() : t);
        let s = r !== void 0,
          i;
        const l = o
            .then(async (c) => {
              if (((i = ['resolve', c]), h.isValidElement(c)))
                ((s = !1),
                  this.create({
                    id: r,
                    type: 'default',
                    message: c,
                  }));
              else if ($s(c) && !c.ok) {
                s = !1;
                const a =
                    typeof n.error == 'function'
                      ? await n.error(`HTTP error! status: ${c.status}`)
                      : n.error,
                  _ =
                    typeof n.description == 'function'
                      ? await n.description(`HTTP error! status: ${c.status}`)
                      : n.description,
                  p =
                    typeof a == 'object' && !h.isValidElement(a)
                      ? a
                      : {
                          message: a,
                        };
                this.create({
                  id: r,
                  type: 'error',
                  description: _,
                  ...p,
                });
              } else if (c instanceof Error) {
                s = !1;
                const a = typeof n.error == 'function' ? await n.error(c) : n.error,
                  _ = typeof n.description == 'function' ? await n.description(c) : n.description,
                  p =
                    typeof a == 'object' && !h.isValidElement(a)
                      ? a
                      : {
                          message: a,
                        };
                this.create({
                  id: r,
                  type: 'error',
                  description: _,
                  ...p,
                });
              } else if (n.success !== void 0) {
                s = !1;
                const a = typeof n.success == 'function' ? await n.success(c) : n.success,
                  _ = typeof n.description == 'function' ? await n.description(c) : n.description,
                  p =
                    typeof a == 'object' && !h.isValidElement(a)
                      ? a
                      : {
                          message: a,
                        };
                this.create({
                  id: r,
                  type: 'success',
                  description: _,
                  ...p,
                });
              }
            })
            .catch(async (c) => {
              if (((i = ['reject', c]), n.error !== void 0)) {
                s = !1;
                const d = typeof n.error == 'function' ? await n.error(c) : n.error,
                  a = typeof n.description == 'function' ? await n.description(c) : n.description,
                  g =
                    typeof d == 'object' && !h.isValidElement(d)
                      ? d
                      : {
                          message: d,
                        };
                this.create({
                  id: r,
                  type: 'error',
                  description: a,
                  ...g,
                });
              }
            })
            .finally(() => {
              (s && (this.dismiss(r), (r = void 0)), n.finally == null || n.finally.call(n));
            }),
          u = () =>
            new Promise((c, d) => l.then(() => (i[0] === 'reject' ? d(i[1]) : c(i[1]))).catch(d));
        return typeof r != 'string' && typeof r != 'number'
          ? {
              unwrap: u,
            }
          : Object.assign(r, {
              unwrap: u,
            });
      }),
      (this.custom = (t, n) => {
        const r = (n == null ? void 0 : n.id) || Kt++;
        return (
          this.create({
            jsx: t(r),
            id: r,
            ...n,
          }),
          r
        );
      }),
      (this.getActiveToasts = () => this.toasts.filter((t) => !this.dismissedToasts.has(t.id))),
      (this.subscribers = []),
      (this.toasts = []),
      (this.dismissedToasts = /* @__PURE__ */ new Set()));
  }
}
const G = new Bs(),
  Us = (e, t) => {
    const n = (t == null ? void 0 : t.id) || Kt++;
    return (
      G.addToast({
        title: e,
        ...t,
        id: n,
      }),
      n
    );
  },
  $s = (e) =>
    e &&
    typeof e == 'object' &&
    'ok' in e &&
    typeof e.ok == 'boolean' &&
    'status' in e &&
    typeof e.status == 'number',
  js = Us,
  Ms = () => G.toasts,
  Hs = () => G.getActiveToasts(),
  zs = Object.assign(
    js,
    {
      success: G.success,
      info: G.info,
      warning: G.warning,
      error: G.error,
      custom: G.custom,
      message: G.message,
      promise: G.promise,
      dismiss: G.dismiss,
      loading: G.loading,
    },
    {
      getHistory: Ms,
      getToasts: Hs,
    },
  );
Cs(
  "[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}",
);
function ut(e) {
  return e.label !== void 0;
}
const qs = 3,
  Vs = '24px',
  Ws = '16px',
  Hn = 4e3,
  Ks = 356,
  Js = 14,
  Ys = 45,
  Gs = 200;
function de(...e) {
  return e.filter(Boolean).join(' ');
}
function Xs(e) {
  const [t, n] = e.split('-'),
    r = [];
  return (t && r.push(t), n && r.push(n), r);
}
const Zs = (e) => {
  var t, n, r, o, s, i, l, u, c;
  const {
      invert: d,
      toast: a,
      unstyled: _,
      interacting: g,
      setHeights: p,
      visibleToasts: b,
      heights: m,
      index: y,
      toasts: v,
      expanded: C,
      removeToast: R,
      defaultRichColors: B,
      closeButton: I,
      style: F,
      cancelButtonStyle: q,
      actionButtonStyle: Y,
      className: se = '',
      descriptionClassName: j = '',
      duration: M,
      position: V,
      gap: ne,
      expandByDefault: ve,
      classNames: T,
      icons: U,
      closeButtonAriaLabel: H = 'Close toast',
    } = e,
    [ue, Q] = h.useState(null),
    [W, ie] = h.useState(null),
    [N, O] = h.useState(!1),
    [k, re] = h.useState(!1),
    [ke, P] = h.useState(!1),
    [Ae, ot] = h.useState(!1),
    [st, Pe] = h.useState(!1),
    [ho, kt] = h.useState(0),
    [mo, fn] = h.useState(0),
    qe = h.useRef(a.duration || M || Hn),
    pn = h.useRef(null),
    _e = h.useRef(null),
    _o = y === 0,
    yo = y + 1 <= b,
    ee = a.type,
    Ie = a.dismissible !== !1,
    go = a.className || '',
    bo = a.descriptionClassName || '',
    it = h.useMemo(() => m.findIndex((x) => x.toastId === a.id) || 0, [m, a.id]),
    vo = h.useMemo(() => {
      var x;
      return (x = a.closeButton) != null ? x : I;
    }, [a.closeButton, I]),
    hn = h.useMemo(() => a.duration || M || Hn, [a.duration, M]),
    At = h.useRef(0),
    De = h.useRef(0),
    mn = h.useRef(0),
    Fe = h.useRef(null),
    [wo, Eo] = V.split('-'),
    _n = h.useMemo(() => m.reduce((x, $, K) => (K >= it ? x : x + $.height), 0), [m, it]),
    yn = Ls(),
    xo = a.invert || d,
    Pt = ee === 'loading';
  ((De.current = h.useMemo(() => it * ne + _n, [it, _n])),
    h.useEffect(() => {
      qe.current = hn;
    }, [hn]),
    h.useEffect(() => {
      O(!0);
    }, []),
    h.useEffect(() => {
      const x = _e.current;
      if (x) {
        const $ = x.getBoundingClientRect().height;
        return (
          fn($),
          p((K) => [
            {
              toastId: a.id,
              height: $,
              position: a.position,
            },
            ...K,
          ]),
          () => p((K) => K.filter((te) => te.toastId !== a.id))
        );
      }
    }, [p, a.id]),
    h.useLayoutEffect(() => {
      if (!N) return;
      const x = _e.current,
        $ = x.style.height;
      x.style.height = 'auto';
      const K = x.getBoundingClientRect().height;
      ((x.style.height = $),
        fn(K),
        p((te) =>
          te.find((z) => z.toastId === a.id)
            ? te.map((z) =>
                z.toastId === a.id
                  ? {
                      ...z,
                      height: K,
                    }
                  : z,
              )
            : [
                {
                  toastId: a.id,
                  height: K,
                  position: a.position,
                },
                ...te,
              ],
        ));
    }, [N, a.title, a.description, p, a.id, a.jsx, a.action, a.cancel]));
  const we = h.useCallback(() => {
    (re(!0),
      kt(De.current),
      p((x) => x.filter(($) => $.toastId !== a.id)),
      setTimeout(() => {
        R(a);
      }, Gs));
  }, [a, R, p, De]);
  (h.useEffect(() => {
    if ((a.promise && ee === 'loading') || a.duration === 1 / 0 || a.type === 'loading') return;
    let x;
    return (
      C || g || yn
        ? (() => {
            if (mn.current < At.current) {
              const te = /* @__PURE__ */ new Date().getTime() - At.current;
              qe.current = qe.current - te;
            }
            mn.current = /* @__PURE__ */ new Date().getTime();
          })()
        : (() => {
            qe.current !== 1 / 0 &&
              ((At.current = /* @__PURE__ */ new Date().getTime()),
              (x = setTimeout(() => {
                (a.onAutoClose == null || a.onAutoClose.call(a, a), we());
              }, qe.current)));
          })(),
      () => clearTimeout(x)
    );
  }, [C, g, a, ee, yn, we]),
    h.useEffect(() => {
      a.delete && (we(), a.onDismiss == null || a.onDismiss.call(a, a));
    }, [we, a.delete]));
  function So() {
    var x;
    if (U != null && U.loading) {
      var $;
      return /* @__PURE__ */ h.createElement(
        'div',
        {
          className: de(
            T == null ? void 0 : T.loader,
            a == null || ($ = a.classNames) == null ? void 0 : $.loader,
            'sonner-loader',
          ),
          'data-visible': ee === 'loading',
        },
        U.loading,
      );
    }
    return /* @__PURE__ */ h.createElement(ks, {
      className: de(
        T == null ? void 0 : T.loader,
        a == null || (x = a.classNames) == null ? void 0 : x.loader,
      ),
      visible: ee === 'loading',
    });
  }
  const To = a.icon || (U == null ? void 0 : U[ee]) || Rs(ee);
  var gn, bn;
  return /* @__PURE__ */ h.createElement(
    'li',
    {
      tabIndex: 0,
      ref: _e,
      className: de(
        se,
        go,
        T == null ? void 0 : T.toast,
        a == null || (t = a.classNames) == null ? void 0 : t.toast,
        T == null ? void 0 : T.default,
        T == null ? void 0 : T[ee],
        a == null || (n = a.classNames) == null ? void 0 : n[ee],
      ),
      'data-sonner-toast': '',
      'data-rich-colors': (gn = a.richColors) != null ? gn : B,
      'data-styled': !(a.jsx || a.unstyled || _),
      'data-mounted': N,
      'data-promise': !!a.promise,
      'data-swiped': st,
      'data-removed': k,
      'data-visible': yo,
      'data-y-position': wo,
      'data-x-position': Eo,
      'data-index': y,
      'data-front': _o,
      'data-swiping': ke,
      'data-dismissible': Ie,
      'data-type': ee,
      'data-invert': xo,
      'data-swipe-out': Ae,
      'data-swipe-direction': W,
      'data-expanded': !!(C || (ve && N)),
      'data-testid': a.testId,
      style: {
        '--index': y,
        '--toasts-before': y,
        '--z-index': v.length - y,
        '--offset': `${k ? ho : De.current}px`,
        '--initial-height': ve ? 'auto' : `${mo}px`,
        ...F,
        ...a.style,
      },
      onDragEnd: () => {
        (P(!1), Q(null), (Fe.current = null));
      },
      onPointerDown: (x) => {
        x.button !== 2 &&
          (Pt ||
            !Ie ||
            ((pn.current = /* @__PURE__ */ new Date()),
            kt(De.current),
            x.target.setPointerCapture(x.pointerId),
            x.target.tagName !== 'BUTTON' &&
              (P(!0),
              (Fe.current = {
                x: x.clientX,
                y: x.clientY,
              }))));
      },
      onPointerUp: () => {
        var x, $, K;
        if (Ae || !Ie) return;
        Fe.current = null;
        const te = Number(
            ((x = _e.current) == null
              ? void 0
              : x.style.getPropertyValue('--swipe-amount-x').replace('px', '')) || 0,
          ),
          at = Number(
            (($ = _e.current) == null
              ? void 0
              : $.style.getPropertyValue('--swipe-amount-y').replace('px', '')) || 0,
          ),
          z =
            /* @__PURE__ */ new Date().getTime() -
            ((K = pn.current) == null ? void 0 : K.getTime()),
          oe = ue === 'x' ? te : at,
          lt = Math.abs(oe) / z;
        if (Math.abs(oe) >= Ys || lt > 0.11) {
          (kt(De.current),
            a.onDismiss == null || a.onDismiss.call(a, a),
            ie(ue === 'x' ? (te > 0 ? 'right' : 'left') : at > 0 ? 'down' : 'up'),
            we(),
            ot(!0));
          return;
        } else {
          var ae, le;
          ((ae = _e.current) == null || ae.style.setProperty('--swipe-amount-x', '0px'),
            (le = _e.current) == null || le.style.setProperty('--swipe-amount-y', '0px'));
        }
        (Pe(!1), P(!1), Q(null));
      },
      onPointerMove: (x) => {
        var $, K, te;
        if (
          !Fe.current ||
          !Ie ||
          (($ = window.getSelection()) == null ? void 0 : $.toString().length) > 0
        )
          return;
        const z = x.clientY - Fe.current.y,
          oe = x.clientX - Fe.current.x;
        var lt;
        const ae = (lt = e.swipeDirections) != null ? lt : Xs(V);
        !ue && (Math.abs(oe) > 1 || Math.abs(z) > 1) && Q(Math.abs(oe) > Math.abs(z) ? 'x' : 'y');
        let le = {
          x: 0,
          y: 0,
        };
        const vn = (Se) => 1 / (1.5 + Math.abs(Se) / 20);
        if (ue === 'y') {
          if (ae.includes('top') || ae.includes('bottom'))
            if ((ae.includes('top') && z < 0) || (ae.includes('bottom') && z > 0)) le.y = z;
            else {
              const Se = z * vn(z);
              le.y = Math.abs(Se) < Math.abs(z) ? Se : z;
            }
        } else if (ue === 'x' && (ae.includes('left') || ae.includes('right')))
          if ((ae.includes('left') && oe < 0) || (ae.includes('right') && oe > 0)) le.x = oe;
          else {
            const Se = oe * vn(oe);
            le.x = Math.abs(Se) < Math.abs(oe) ? Se : oe;
          }
        ((Math.abs(le.x) > 0 || Math.abs(le.y) > 0) && Pe(!0),
          (K = _e.current) == null || K.style.setProperty('--swipe-amount-x', `${le.x}px`),
          (te = _e.current) == null || te.style.setProperty('--swipe-amount-y', `${le.y}px`));
      },
    },
    vo && !a.jsx && ee !== 'loading'
      ? /* @__PURE__ */ h.createElement(
          'button',
          {
            'aria-label': H,
            'data-disabled': Pt,
            'data-close-button': !0,
            onClick:
              Pt || !Ie
                ? () => {}
                : () => {
                    (we(), a.onDismiss == null || a.onDismiss.call(a, a));
                  },
            className: de(
              T == null ? void 0 : T.closeButton,
              a == null || (r = a.classNames) == null ? void 0 : r.closeButton,
            ),
          },
          (bn = U == null ? void 0 : U.close) != null ? bn : Fs,
        )
      : null,
    (ee || a.icon || a.promise) &&
      a.icon !== null &&
      ((U == null ? void 0 : U[ee]) !== null || a.icon)
      ? /* @__PURE__ */ h.createElement(
          'div',
          {
            'data-icon': '',
            className: de(
              T == null ? void 0 : T.icon,
              a == null || (o = a.classNames) == null ? void 0 : o.icon,
            ),
          },
          a.promise || (a.type === 'loading' && !a.icon) ? a.icon || So() : null,
          a.type !== 'loading' ? To : null,
        )
      : null,
    /* @__PURE__ */ h.createElement(
      'div',
      {
        'data-content': '',
        className: de(
          T == null ? void 0 : T.content,
          a == null || (s = a.classNames) == null ? void 0 : s.content,
        ),
      },
      /* @__PURE__ */ h.createElement(
        'div',
        {
          'data-title': '',
          className: de(
            T == null ? void 0 : T.title,
            a == null || (i = a.classNames) == null ? void 0 : i.title,
          ),
        },
        a.jsx ? a.jsx : typeof a.title == 'function' ? a.title() : a.title,
      ),
      a.description
        ? /* @__PURE__ */ h.createElement(
            'div',
            {
              'data-description': '',
              className: de(
                j,
                bo,
                T == null ? void 0 : T.description,
                a == null || (l = a.classNames) == null ? void 0 : l.description,
              ),
            },
            typeof a.description == 'function' ? a.description() : a.description,
          )
        : null,
    ),
    /* @__PURE__ */ h.isValidElement(a.cancel)
      ? a.cancel
      : a.cancel && ut(a.cancel)
        ? /* @__PURE__ */ h.createElement(
            'button',
            {
              'data-button': !0,
              'data-cancel': !0,
              style: a.cancelButtonStyle || q,
              onClick: (x) => {
                ut(a.cancel) &&
                  Ie &&
                  (a.cancel.onClick == null || a.cancel.onClick.call(a.cancel, x), we());
              },
              className: de(
                T == null ? void 0 : T.cancelButton,
                a == null || (u = a.classNames) == null ? void 0 : u.cancelButton,
              ),
            },
            a.cancel.label,
          )
        : null,
    /* @__PURE__ */ h.isValidElement(a.action)
      ? a.action
      : a.action && ut(a.action)
        ? /* @__PURE__ */ h.createElement(
            'button',
            {
              'data-button': !0,
              'data-action': !0,
              style: a.actionButtonStyle || Y,
              onClick: (x) => {
                ut(a.action) &&
                  (a.action.onClick == null || a.action.onClick.call(a.action, x),
                  !x.defaultPrevented && we());
              },
              className: de(
                T == null ? void 0 : T.actionButton,
                a == null || (c = a.classNames) == null ? void 0 : c.actionButton,
              ),
            },
            a.action.label,
          )
        : null,
  );
};
function zn() {
  if (typeof window > 'u' || typeof document > 'u') return 'ltr';
  const e = document.documentElement.getAttribute('dir');
  return e === 'auto' || !e ? window.getComputedStyle(document.documentElement).direction : e;
}
function Qs(e, t) {
  const n = {};
  return (
    [e, t].forEach((r, o) => {
      const s = o === 1,
        i = s ? '--mobile-offset' : '--offset',
        l = s ? Ws : Vs;
      function u(c) {
        ['top', 'right', 'bottom', 'left'].forEach((d) => {
          n[`${i}-${d}`] = typeof c == 'number' ? `${c}px` : c;
        });
      }
      typeof r == 'number' || typeof r == 'string'
        ? u(r)
        : typeof r == 'object'
          ? ['top', 'right', 'bottom', 'left'].forEach((c) => {
              r[c] === void 0
                ? (n[`${i}-${c}`] = l)
                : (n[`${i}-${c}`] = typeof r[c] == 'number' ? `${r[c]}px` : r[c]);
            })
          : u(l);
    }),
    n
  );
}
const ei = /* @__PURE__ */ h.forwardRef(function (t, n) {
  const {
      id: r,
      invert: o,
      position: s = 'bottom-right',
      hotkey: i = ['altKey', 'KeyT'],
      expand: l,
      closeButton: u,
      className: c,
      offset: d,
      mobileOffset: a,
      theme: _ = 'light',
      richColors: g,
      duration: p,
      style: b,
      visibleToasts: m = qs,
      toastOptions: y,
      dir: v = zn(),
      gap: C = Js,
      icons: R,
      containerAriaLabel: B = 'Notifications',
    } = t,
    [I, F] = h.useState([]),
    q = h.useMemo(
      () => (r ? I.filter((N) => N.toasterId === r) : I.filter((N) => !N.toasterId)),
      [I, r],
    ),
    Y = h.useMemo(
      () => Array.from(new Set([s].concat(q.filter((N) => N.position).map((N) => N.position)))),
      [q, s],
    ),
    [se, j] = h.useState([]),
    [M, V] = h.useState(!1),
    [ne, ve] = h.useState(!1),
    [T, U] = h.useState(
      _ !== 'system'
        ? _
        : typeof window < 'u' &&
            window.matchMedia &&
            window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light',
    ),
    H = h.useRef(null),
    ue = i.join('+').replace(/Key/g, '').replace(/Digit/g, ''),
    Q = h.useRef(null),
    W = h.useRef(!1),
    ie = h.useCallback((N) => {
      F((O) => {
        var k;
        return (
          ((k = O.find((re) => re.id === N.id)) != null && k.delete) || G.dismiss(N.id),
          O.filter(({ id: re }) => re !== N.id)
        );
      });
    }, []);
  return (
    h.useEffect(
      () =>
        G.subscribe((N) => {
          if (N.dismiss) {
            requestAnimationFrame(() => {
              F((O) =>
                O.map((k) =>
                  k.id === N.id
                    ? {
                        ...k,
                        delete: !0,
                      }
                    : k,
                ),
              );
            });
            return;
          }
          setTimeout(() => {
            h.flushSync(() => {
              F((O) => {
                const k = O.findIndex((re) => re.id === N.id);
                return k !== -1
                  ? [
                      ...O.slice(0, k),
                      {
                        ...O[k],
                        ...N,
                      },
                      ...O.slice(k + 1),
                    ]
                  : [N, ...O];
              });
            });
          });
        }),
      [I],
    ),
    h.useEffect(() => {
      if (_ !== 'system') {
        U(_);
        return;
      }
      if (
        (_ === 'system' &&
          (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
            ? U('dark')
            : U('light')),
        typeof window > 'u')
      )
        return;
      const N = window.matchMedia('(prefers-color-scheme: dark)');
      try {
        N.addEventListener('change', ({ matches: O }) => {
          U(O ? 'dark' : 'light');
        });
      } catch {
        N.addListener(({ matches: k }) => {
          try {
            U(k ? 'dark' : 'light');
          } catch (re) {
            console.error(re);
          }
        });
      }
    }, [_]),
    h.useEffect(() => {
      I.length <= 1 && V(!1);
    }, [I]),
    h.useEffect(() => {
      const N = (O) => {
        var k;
        if (i.every((P) => O[P] || O.code === P)) {
          var ke;
          (V(!0), (ke = H.current) == null || ke.focus());
        }
        O.code === 'Escape' &&
          (document.activeElement === H.current ||
            ((k = H.current) != null && k.contains(document.activeElement))) &&
          V(!1);
      };
      return (
        document.addEventListener('keydown', N),
        () => document.removeEventListener('keydown', N)
      );
    }, [i]),
    h.useEffect(() => {
      if (H.current)
        return () => {
          Q.current &&
            (Q.current.focus({
              preventScroll: !0,
            }),
            (Q.current = null),
            (W.current = !1));
        };
    }, [H.current]), // Remove item from normal navigation flow, only available via hotkey
    /* @__PURE__ */ h.createElement(
      'section',
      {
        ref: n,
        'aria-label': `${B} ${ue}`,
        tabIndex: -1,
        'aria-live': 'polite',
        'aria-relevant': 'additions text',
        'aria-atomic': 'false',
        suppressHydrationWarning: !0,
      },
      Y.map((N, O) => {
        var k;
        const [re, ke] = N.split('-');
        return q.length
          ? /* @__PURE__ */ h.createElement(
              'ol',
              {
                key: N,
                dir: v === 'auto' ? zn() : v,
                tabIndex: -1,
                ref: H,
                className: c,
                'data-sonner-toaster': !0,
                'data-sonner-theme': T,
                'data-y-position': re,
                'data-x-position': ke,
                style: {
                  '--front-toast-height': `${((k = se[0]) == null ? void 0 : k.height) || 0}px`,
                  '--width': `${Ks}px`,
                  '--gap': `${C}px`,
                  ...b,
                  ...Qs(d, a),
                },
                onBlur: (P) => {
                  W.current &&
                    !P.currentTarget.contains(P.relatedTarget) &&
                    ((W.current = !1),
                    Q.current &&
                      (Q.current.focus({
                        preventScroll: !0,
                      }),
                      (Q.current = null)));
                },
                onFocus: (P) => {
                  (P.target instanceof HTMLElement && P.target.dataset.dismissible === 'false') ||
                    W.current ||
                    ((W.current = !0), (Q.current = P.relatedTarget));
                },
                onMouseEnter: () => V(!0),
                onMouseMove: () => V(!0),
                onMouseLeave: () => {
                  ne || V(!1);
                },
                onDragEnd: () => V(!1),
                onPointerDown: (P) => {
                  (P.target instanceof HTMLElement && P.target.dataset.dismissible === 'false') ||
                    ve(!0);
                },
                onPointerUp: () => ve(!1),
              },
              q
                .filter((P) => (!P.position && O === 0) || P.position === N)
                .map((P, Ae) => {
                  var ot, st;
                  return /* @__PURE__ */ h.createElement(Zs, {
                    key: P.id,
                    icons: R,
                    index: Ae,
                    toast: P,
                    defaultRichColors: g,
                    duration: (ot = y == null ? void 0 : y.duration) != null ? ot : p,
                    className: y == null ? void 0 : y.className,
                    descriptionClassName: y == null ? void 0 : y.descriptionClassName,
                    invert: o,
                    visibleToasts: m,
                    closeButton: (st = y == null ? void 0 : y.closeButton) != null ? st : u,
                    interacting: ne,
                    position: N,
                    style: y == null ? void 0 : y.style,
                    unstyled: y == null ? void 0 : y.unstyled,
                    classNames: y == null ? void 0 : y.classNames,
                    cancelButtonStyle: y == null ? void 0 : y.cancelButtonStyle,
                    actionButtonStyle: y == null ? void 0 : y.actionButtonStyle,
                    closeButtonAriaLabel: y == null ? void 0 : y.closeButtonAriaLabel,
                    removeToast: ie,
                    toasts: q.filter((Pe) => Pe.position == P.position),
                    heights: se.filter((Pe) => Pe.position == P.position),
                    setHeights: j,
                    expandByDefault: l,
                    gap: C,
                    expanded: M,
                    swipeDirections: t.swipeDirections,
                  });
                }),
            )
          : null;
      }),
    )
  );
});
function Hr(e, t) {
  return function () {
    return e.apply(t, arguments);
  };
}
const { toString: ti } = Object.prototype,
  { getPrototypeOf: ln } = Object,
  { iterator: St, toStringTag: zr } = Symbol,
  Tt = /* @__PURE__ */ ((e) => (t) => {
    const n = ti.call(t);
    return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
  })(/* @__PURE__ */ Object.create(null)),
  ce = (e) => ((e = e.toLowerCase()), (t) => Tt(t) === e),
  Nt = (e) => (t) => typeof t === e,
  { isArray: He } = Array,
  $e = Nt('undefined');
function et(e) {
  return (
    e !== null &&
    !$e(e) &&
    e.constructor !== null &&
    !$e(e.constructor) &&
    X(e.constructor.isBuffer) &&
    e.constructor.isBuffer(e)
  );
}
const qr = ce('ArrayBuffer');
function ni(e) {
  let t;
  return (
    typeof ArrayBuffer < 'u' && ArrayBuffer.isView
      ? (t = ArrayBuffer.isView(e))
      : (t = e && e.buffer && qr(e.buffer)),
    t
  );
}
const ri = Nt('string'),
  X = Nt('function'),
  Vr = Nt('number'),
  tt = (e) => e !== null && typeof e == 'object',
  oi = (e) => e === !0 || e === !1,
  mt = (e) => {
    if (Tt(e) !== 'object') return !1;
    const t = ln(e);
    return (
      (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) &&
      !(zr in e) &&
      !(St in e)
    );
  },
  si = (e) => {
    if (!tt(e) || et(e)) return !1;
    try {
      return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
    } catch {
      return !1;
    }
  },
  ii = ce('Date'),
  ai = ce('File'),
  li = ce('Blob'),
  ci = ce('FileList'),
  ui = (e) => tt(e) && X(e.pipe),
  di = (e) => {
    let t;
    return (
      e &&
      ((typeof FormData == 'function' && e instanceof FormData) ||
        (X(e.append) &&
          ((t = Tt(e)) === 'formdata' || // detect form-data instance
            (t === 'object' && X(e.toString) && e.toString() === '[object FormData]'))))
    );
  },
  fi = ce('URLSearchParams'),
  [pi, hi, mi, _i] = ['ReadableStream', 'Request', 'Response', 'Headers'].map(ce),
  yi = (e) => (e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ''));
function nt(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > 'u') return;
  let r, o;
  if ((typeof e != 'object' && (e = [e]), He(e)))
    for (r = 0, o = e.length; r < o; r++) t.call(null, e[r], r, e);
  else {
    if (et(e)) return;
    const s = n ? Object.getOwnPropertyNames(e) : Object.keys(e),
      i = s.length;
    let l;
    for (r = 0; r < i; r++) ((l = s[r]), t.call(null, e[l], l, e));
  }
}
function Wr(e, t) {
  if (et(e)) return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length,
    o;
  for (; r-- > 0; ) if (((o = n[r]), t === o.toLowerCase())) return o;
  return null;
}
const Ce =
    typeof globalThis < 'u'
      ? globalThis
      : typeof self < 'u'
        ? self
        : typeof window < 'u'
          ? window
          : global,
  Kr = (e) => !$e(e) && e !== Ce;
function Jt() {
  const { caseless: e, skipUndefined: t } = (Kr(this) && this) || {},
    n = {},
    r = (o, s) => {
      const i = (e && Wr(n, s)) || s;
      mt(n[i]) && mt(o)
        ? (n[i] = Jt(n[i], o))
        : mt(o)
          ? (n[i] = Jt({}, o))
          : He(o)
            ? (n[i] = o.slice())
            : (!t || !$e(o)) && (n[i] = o);
    };
  for (let o = 0, s = arguments.length; o < s; o++) arguments[o] && nt(arguments[o], r);
  return n;
}
const gi = (e, t, n, { allOwnKeys: r } = {}) => (
    nt(
      t,
      (o, s) => {
        n && X(o) ? (e[s] = Hr(o, n)) : (e[s] = o);
      },
      { allOwnKeys: r },
    ),
    e
  ),
  bi = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e),
  vi = (e, t, n, r) => {
    ((e.prototype = Object.create(t.prototype, r)),
      (e.prototype.constructor = e),
      Object.defineProperty(e, 'super', {
        value: t.prototype,
      }),
      n && Object.assign(e.prototype, n));
  },
  wi = (e, t, n, r) => {
    let o, s, i;
    const l = {};
    if (((t = t || {}), e == null)) return t;
    do {
      for (o = Object.getOwnPropertyNames(e), s = o.length; s-- > 0; )
        ((i = o[s]), (!r || r(i, e, t)) && !l[i] && ((t[i] = e[i]), (l[i] = !0)));
      e = n !== !1 && ln(e);
    } while (e && (!n || n(e, t)) && e !== Object.prototype);
    return t;
  },
  Ei = (e, t, n) => {
    ((e = String(e)), (n === void 0 || n > e.length) && (n = e.length), (n -= t.length));
    const r = e.indexOf(t, n);
    return r !== -1 && r === n;
  },
  xi = (e) => {
    if (!e) return null;
    if (He(e)) return e;
    let t = e.length;
    if (!Vr(t)) return null;
    const n = new Array(t);
    for (; t-- > 0; ) n[t] = e[t];
    return n;
  },
  Si = /* @__PURE__ */ (
    (e) => (t) =>
      e && t instanceof e
  )(typeof Uint8Array < 'u' && ln(Uint8Array)),
  Ti = (e, t) => {
    const r = (e && e[St]).call(e);
    let o;
    for (; (o = r.next()) && !o.done; ) {
      const s = o.value;
      t.call(e, s[0], s[1]);
    }
  },
  Ni = (e, t) => {
    let n;
    const r = [];
    for (; (n = e.exec(t)) !== null; ) r.push(n);
    return r;
  },
  Ci = ce('HTMLFormElement'),
  Ri = (e) =>
    e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (n, r, o) {
      return r.toUpperCase() + o;
    }),
  qn = (
    ({ hasOwnProperty: e }) =>
    (t, n) =>
      e.call(t, n)
  )(Object.prototype),
  Oi = ce('RegExp'),
  Jr = (e, t) => {
    const n = Object.getOwnPropertyDescriptors(e),
      r = {};
    (nt(n, (o, s) => {
      let i;
      (i = t(o, s, e)) !== !1 && (r[s] = i || o);
    }),
      Object.defineProperties(e, r));
  },
  ki = (e) => {
    Jr(e, (t, n) => {
      if (X(e) && ['arguments', 'caller', 'callee'].indexOf(n) !== -1) return !1;
      const r = e[n];
      if (X(r)) {
        if (((t.enumerable = !1), 'writable' in t)) {
          t.writable = !1;
          return;
        }
        t.set ||
          (t.set = () => {
            throw Error("Can not rewrite read-only method '" + n + "'");
          });
      }
    });
  },
  Ai = (e, t) => {
    const n = {},
      r = (o) => {
        o.forEach((s) => {
          n[s] = !0;
        });
      };
    return (He(e) ? r(e) : r(String(e).split(t)), n);
  },
  Pi = () => {},
  Ii = (e, t) => (e != null && Number.isFinite((e = +e)) ? e : t);
function Di(e) {
  return !!(e && X(e.append) && e[zr] === 'FormData' && e[St]);
}
const Fi = (e) => {
    const t = new Array(10),
      n = (r, o) => {
        if (tt(r)) {
          if (t.indexOf(r) >= 0) return;
          if (et(r)) return r;
          if (!('toJSON' in r)) {
            t[o] = r;
            const s = He(r) ? [] : {};
            return (
              nt(r, (i, l) => {
                const u = n(i, o + 1);
                !$e(u) && (s[l] = u);
              }),
              (t[o] = void 0),
              s
            );
          }
        }
        return r;
      };
    return n(e, 0);
  },
  Li = ce('AsyncFunction'),
  Bi = (e) => e && (tt(e) || X(e)) && X(e.then) && X(e.catch),
  Yr = ((e, t) =>
    e
      ? setImmediate
      : t
        ? ((n, r) => (
            Ce.addEventListener(
              'message',
              ({ source: o, data: s }) => {
                o === Ce && s === n && r.length && r.shift()();
              },
              !1,
            ),
            (o) => {
              (r.push(o), Ce.postMessage(n, '*'));
            }
          ))(`axios@${Math.random()}`, [])
        : (n) => setTimeout(n))(typeof setImmediate == 'function', X(Ce.postMessage)),
  Ui =
    typeof queueMicrotask < 'u'
      ? queueMicrotask.bind(Ce)
      : (typeof process < 'u' && process.nextTick) || Yr,
  $i = (e) => e != null && X(e[St]),
  f = {
    isArray: He,
    isArrayBuffer: qr,
    isBuffer: et,
    isFormData: di,
    isArrayBufferView: ni,
    isString: ri,
    isNumber: Vr,
    isBoolean: oi,
    isObject: tt,
    isPlainObject: mt,
    isEmptyObject: si,
    isReadableStream: pi,
    isRequest: hi,
    isResponse: mi,
    isHeaders: _i,
    isUndefined: $e,
    isDate: ii,
    isFile: ai,
    isBlob: li,
    isRegExp: Oi,
    isFunction: X,
    isStream: ui,
    isURLSearchParams: fi,
    isTypedArray: Si,
    isFileList: ci,
    forEach: nt,
    merge: Jt,
    extend: gi,
    trim: yi,
    stripBOM: bi,
    inherits: vi,
    toFlatObject: wi,
    kindOf: Tt,
    kindOfTest: ce,
    endsWith: Ei,
    toArray: xi,
    forEachEntry: Ti,
    matchAll: Ni,
    isHTMLForm: Ci,
    hasOwnProperty: qn,
    hasOwnProp: qn,
    // an alias to avoid ESLint no-prototype-builtins detection
    reduceDescriptors: Jr,
    freezeMethods: ki,
    toObjectSet: Ai,
    toCamelCase: Ri,
    noop: Pi,
    toFiniteNumber: Ii,
    findKey: Wr,
    global: Ce,
    isContextDefined: Kr,
    isSpecCompliantForm: Di,
    toJSONObject: Fi,
    isAsyncFn: Li,
    isThenable: Bi,
    setImmediate: Yr,
    asap: Ui,
    isIterable: $i,
  };
function E(e, t, n, r, o) {
  (Error.call(this),
    Error.captureStackTrace
      ? Error.captureStackTrace(this, this.constructor)
      : (this.stack = new Error().stack),
    (this.message = e),
    (this.name = 'AxiosError'),
    t && (this.code = t),
    n && (this.config = n),
    r && (this.request = r),
    o && ((this.response = o), (this.status = o.status ? o.status : null)));
}
f.inherits(E, Error, {
  toJSON: function () {
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: f.toJSONObject(this.config),
      code: this.code,
      status: this.status,
    };
  },
});
const Gr = E.prototype,
  Xr = {};
[
  'ERR_BAD_OPTION_VALUE',
  'ERR_BAD_OPTION',
  'ECONNABORTED',
  'ETIMEDOUT',
  'ERR_NETWORK',
  'ERR_FR_TOO_MANY_REDIRECTS',
  'ERR_DEPRECATED',
  'ERR_BAD_RESPONSE',
  'ERR_BAD_REQUEST',
  'ERR_CANCELED',
  'ERR_NOT_SUPPORT',
  'ERR_INVALID_URL',
  // eslint-disable-next-line func-names
].forEach((e) => {
  Xr[e] = { value: e };
});
Object.defineProperties(E, Xr);
Object.defineProperty(Gr, 'isAxiosError', { value: !0 });
E.from = (e, t, n, r, o, s) => {
  const i = Object.create(Gr);
  f.toFlatObject(
    e,
    i,
    function (d) {
      return d !== Error.prototype;
    },
    (c) => c !== 'isAxiosError',
  );
  const l = e && e.message ? e.message : 'Error',
    u = t == null && e ? e.code : t;
  return (
    E.call(i, l, u, n, r, o),
    e && i.cause == null && Object.defineProperty(i, 'cause', { value: e, configurable: !0 }),
    (i.name = (e && e.name) || 'Error'),
    s && Object.assign(i, s),
    i
  );
};
const ji = null;
function Yt(e) {
  return f.isPlainObject(e) || f.isArray(e);
}
function Zr(e) {
  return f.endsWith(e, '[]') ? e.slice(0, -2) : e;
}
function Vn(e, t, n) {
  return e
    ? e
        .concat(t)
        .map(function (o, s) {
          return ((o = Zr(o)), !n && s ? '[' + o + ']' : o);
        })
        .join(n ? '.' : '')
    : t;
}
function Mi(e) {
  return f.isArray(e) && !e.some(Yt);
}
const Hi = f.toFlatObject(f, {}, null, function (t) {
  return /^is[A-Z]/.test(t);
});
function Ct(e, t, n) {
  if (!f.isObject(e)) throw new TypeError('target must be an object');
  ((t = t || new FormData()),
    (n = f.toFlatObject(
      n,
      {
        metaTokens: !0,
        dots: !1,
        indexes: !1,
      },
      !1,
      function (b, m) {
        return !f.isUndefined(m[b]);
      },
    )));
  const r = n.metaTokens,
    o = n.visitor || d,
    s = n.dots,
    i = n.indexes,
    u = (n.Blob || (typeof Blob < 'u' && Blob)) && f.isSpecCompliantForm(t);
  if (!f.isFunction(o)) throw new TypeError('visitor must be a function');
  function c(p) {
    if (p === null) return '';
    if (f.isDate(p)) return p.toISOString();
    if (f.isBoolean(p)) return p.toString();
    if (!u && f.isBlob(p)) throw new E('Blob is not supported. Use a Buffer instead.');
    return f.isArrayBuffer(p) || f.isTypedArray(p)
      ? u && typeof Blob == 'function'
        ? new Blob([p])
        : Buffer.from(p)
      : p;
  }
  function d(p, b, m) {
    let y = p;
    if (p && !m && typeof p == 'object') {
      if (f.endsWith(b, '{}')) ((b = r ? b : b.slice(0, -2)), (p = JSON.stringify(p)));
      else if (
        (f.isArray(p) && Mi(p)) ||
        ((f.isFileList(p) || f.endsWith(b, '[]')) && (y = f.toArray(p)))
      )
        return (
          (b = Zr(b)),
          y.forEach(function (C, R) {
            !(f.isUndefined(C) || C === null) &&
              t.append(
                // eslint-disable-next-line no-nested-ternary
                i === !0 ? Vn([b], R, s) : i === null ? b : b + '[]',
                c(C),
              );
          }),
          !1
        );
    }
    return Yt(p) ? !0 : (t.append(Vn(m, b, s), c(p)), !1);
  }
  const a = [],
    _ = Object.assign(Hi, {
      defaultVisitor: d,
      convertValue: c,
      isVisitable: Yt,
    });
  function g(p, b) {
    if (!f.isUndefined(p)) {
      if (a.indexOf(p) !== -1) throw Error('Circular reference detected in ' + b.join('.'));
      (a.push(p),
        f.forEach(p, function (y, v) {
          (!(f.isUndefined(y) || y === null) &&
            o.call(t, y, f.isString(v) ? v.trim() : v, b, _)) === !0 && g(y, b ? b.concat(v) : [v]);
        }),
        a.pop());
    }
  }
  if (!f.isObject(e)) throw new TypeError('data must be an object');
  return (g(e), t);
}
function Wn(e) {
  const t = {
    '!': '%21',
    "'": '%27',
    '(': '%28',
    ')': '%29',
    '~': '%7E',
    '%20': '+',
    '%00': '\0',
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, function (r) {
    return t[r];
  });
}
function cn(e, t) {
  ((this._pairs = []), e && Ct(e, this, t));
}
const Qr = cn.prototype;
Qr.append = function (t, n) {
  this._pairs.push([t, n]);
};
Qr.toString = function (t) {
  const n = t
    ? function (r) {
        return t.call(this, r, Wn);
      }
    : Wn;
  return this._pairs
    .map(function (o) {
      return n(o[0]) + '=' + n(o[1]);
    }, '')
    .join('&');
};
function zi(e) {
  return encodeURIComponent(e)
    .replace(/%3A/gi, ':')
    .replace(/%24/g, '$')
    .replace(/%2C/gi, ',')
    .replace(/%20/g, '+');
}
function eo(e, t, n) {
  if (!t) return e;
  const r = (n && n.encode) || zi;
  f.isFunction(n) &&
    (n = {
      serialize: n,
    });
  const o = n && n.serialize;
  let s;
  if (
    (o ? (s = o(t, n)) : (s = f.isURLSearchParams(t) ? t.toString() : new cn(t, n).toString(r)), s)
  ) {
    const i = e.indexOf('#');
    (i !== -1 && (e = e.slice(0, i)), (e += (e.indexOf('?') === -1 ? '?' : '&') + s));
  }
  return e;
}
class Kn {
  constructor() {
    this.handlers = [];
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(t, n, r) {
    return (
      this.handlers.push({
        fulfilled: t,
        rejected: n,
        synchronous: r ? r.synchronous : !1,
        runWhen: r ? r.runWhen : null,
      }),
      this.handlers.length - 1
    );
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(t) {
    this.handlers[t] && (this.handlers[t] = null);
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = []);
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(t) {
    f.forEach(this.handlers, function (r) {
      r !== null && t(r);
    });
  }
}
const to = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
  },
  qi = typeof URLSearchParams < 'u' ? URLSearchParams : cn,
  Vi = typeof FormData < 'u' ? FormData : null,
  Wi = typeof Blob < 'u' ? Blob : null,
  Ki = {
    isBrowser: !0,
    classes: {
      URLSearchParams: qi,
      FormData: Vi,
      Blob: Wi,
    },
    protocols: ['http', 'https', 'file', 'blob', 'url', 'data'],
  },
  un = typeof window < 'u' && typeof document < 'u',
  Gt = (typeof navigator == 'object' && navigator) || void 0,
  Ji = un && (!Gt || ['ReactNative', 'NativeScript', 'NS'].indexOf(Gt.product) < 0),
  Yi =
    typeof WorkerGlobalScope < 'u' && // eslint-disable-next-line no-undef
    self instanceof WorkerGlobalScope &&
    typeof self.importScripts == 'function',
  Gi = (un && window.location.href) || 'http://localhost',
  Xi = /* @__PURE__ */ Object.freeze(
    /* @__PURE__ */ Object.defineProperty(
      {
        __proto__: null,
        hasBrowserEnv: un,
        hasStandardBrowserEnv: Ji,
        hasStandardBrowserWebWorkerEnv: Yi,
        navigator: Gt,
        origin: Gi,
      },
      Symbol.toStringTag,
      { value: 'Module' },
    ),
  ),
  J = {
    ...Xi,
    ...Ki,
  };
function Zi(e, t) {
  return Ct(e, new J.classes.URLSearchParams(), {
    visitor: function (n, r, o, s) {
      return J.isNode && f.isBuffer(n)
        ? (this.append(r, n.toString('base64')), !1)
        : s.defaultVisitor.apply(this, arguments);
    },
    ...t,
  });
}
function Qi(e) {
  return f.matchAll(/\w+|\[(\w*)]/g, e).map((t) => (t[0] === '[]' ? '' : t[1] || t[0]));
}
function ea(e) {
  const t = {},
    n = Object.keys(e);
  let r;
  const o = n.length;
  let s;
  for (r = 0; r < o; r++) ((s = n[r]), (t[s] = e[s]));
  return t;
}
function no(e) {
  function t(n, r, o, s) {
    let i = n[s++];
    if (i === '__proto__') return !0;
    const l = Number.isFinite(+i),
      u = s >= n.length;
    return (
      (i = !i && f.isArray(o) ? o.length : i),
      u
        ? (f.hasOwnProp(o, i) ? (o[i] = [o[i], r]) : (o[i] = r), !l)
        : ((!o[i] || !f.isObject(o[i])) && (o[i] = []),
          t(n, r, o[i], s) && f.isArray(o[i]) && (o[i] = ea(o[i])),
          !l)
    );
  }
  if (f.isFormData(e) && f.isFunction(e.entries)) {
    const n = {};
    return (
      f.forEachEntry(e, (r, o) => {
        t(Qi(r), o, n, 0);
      }),
      n
    );
  }
  return null;
}
function ta(e, t, n) {
  if (f.isString(e))
    try {
      return ((t || JSON.parse)(e), f.trim(e));
    } catch (r) {
      if (r.name !== 'SyntaxError') throw r;
    }
  return (n || JSON.stringify)(e);
}
const rt = {
  transitional: to,
  adapter: ['xhr', 'http', 'fetch'],
  transformRequest: [
    function (t, n) {
      const r = n.getContentType() || '',
        o = r.indexOf('application/json') > -1,
        s = f.isObject(t);
      if ((s && f.isHTMLForm(t) && (t = new FormData(t)), f.isFormData(t)))
        return o ? JSON.stringify(no(t)) : t;
      if (
        f.isArrayBuffer(t) ||
        f.isBuffer(t) ||
        f.isStream(t) ||
        f.isFile(t) ||
        f.isBlob(t) ||
        f.isReadableStream(t)
      )
        return t;
      if (f.isArrayBufferView(t)) return t.buffer;
      if (f.isURLSearchParams(t))
        return (
          n.setContentType('application/x-www-form-urlencoded;charset=utf-8', !1),
          t.toString()
        );
      let l;
      if (s) {
        if (r.indexOf('application/x-www-form-urlencoded') > -1)
          return Zi(t, this.formSerializer).toString();
        if ((l = f.isFileList(t)) || r.indexOf('multipart/form-data') > -1) {
          const u = this.env && this.env.FormData;
          return Ct(l ? { 'files[]': t } : t, u && new u(), this.formSerializer);
        }
      }
      return s || o ? (n.setContentType('application/json', !1), ta(t)) : t;
    },
  ],
  transformResponse: [
    function (t) {
      const n = this.transitional || rt.transitional,
        r = n && n.forcedJSONParsing,
        o = this.responseType === 'json';
      if (f.isResponse(t) || f.isReadableStream(t)) return t;
      if (t && f.isString(t) && ((r && !this.responseType) || o)) {
        const i = !(n && n.silentJSONParsing) && o;
        try {
          return JSON.parse(t, this.parseReviver);
        } catch (l) {
          if (i)
            throw l.name === 'SyntaxError'
              ? E.from(l, E.ERR_BAD_RESPONSE, this, null, this.response)
              : l;
        }
      }
      return t;
    },
  ],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: J.classes.FormData,
    Blob: J.classes.Blob,
  },
  validateStatus: function (t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: 'application/json, text/plain, */*',
      'Content-Type': void 0,
    },
  },
};
f.forEach(['delete', 'get', 'head', 'post', 'put', 'patch'], (e) => {
  rt.headers[e] = {};
});
const na = f.toObjectSet([
    'age',
    'authorization',
    'content-length',
    'content-type',
    'etag',
    'expires',
    'from',
    'host',
    'if-modified-since',
    'if-unmodified-since',
    'last-modified',
    'location',
    'max-forwards',
    'proxy-authorization',
    'referer',
    'retry-after',
    'user-agent',
  ]),
  ra = (e) => {
    const t = {};
    let n, r, o;
    return (
      e &&
        e
          .split(
            `
`,
          )
          .forEach(function (i) {
            ((o = i.indexOf(':')),
              (n = i.substring(0, o).trim().toLowerCase()),
              (r = i.substring(o + 1).trim()),
              !(!n || (t[n] && na[n])) &&
                (n === 'set-cookie'
                  ? t[n]
                    ? t[n].push(r)
                    : (t[n] = [r])
                  : (t[n] = t[n] ? t[n] + ', ' + r : r)));
          }),
      t
    );
  },
  Jn = Symbol('internals');
function Ve(e) {
  return e && String(e).trim().toLowerCase();
}
function _t(e) {
  return e === !1 || e == null ? e : f.isArray(e) ? e.map(_t) : String(e);
}
function oa(e) {
  const t = /* @__PURE__ */ Object.create(null),
    n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; (r = n.exec(e)); ) t[r[1]] = r[2];
  return t;
}
const sa = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Lt(e, t, n, r, o) {
  if (f.isFunction(r)) return r.call(this, t, n);
  if ((o && (t = n), !!f.isString(t))) {
    if (f.isString(r)) return t.indexOf(r) !== -1;
    if (f.isRegExp(r)) return r.test(t);
  }
}
function ia(e) {
  return e
    .trim()
    .toLowerCase()
    .replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function aa(e, t) {
  const n = f.toCamelCase(' ' + t);
  ['get', 'set', 'has'].forEach((r) => {
    Object.defineProperty(e, r + n, {
      value: function (o, s, i) {
        return this[r].call(this, t, o, s, i);
      },
      configurable: !0,
    });
  });
}
let Z = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const o = this;
    function s(l, u, c) {
      const d = Ve(u);
      if (!d) throw new Error('header name must be a non-empty string');
      const a = f.findKey(o, d);
      (!a || o[a] === void 0 || c === !0 || (c === void 0 && o[a] !== !1)) && (o[a || u] = _t(l));
    }
    const i = (l, u) => f.forEach(l, (c, d) => s(c, d, u));
    if (f.isPlainObject(t) || t instanceof this.constructor) i(t, n);
    else if (f.isString(t) && (t = t.trim()) && !sa(t)) i(ra(t), n);
    else if (f.isObject(t) && f.isIterable(t)) {
      let l = {},
        u,
        c;
      for (const d of t) {
        if (!f.isArray(d)) throw TypeError('Object iterator must return a key-value pair');
        l[(c = d[0])] = (u = l[c]) ? (f.isArray(u) ? [...u, d[1]] : [u, d[1]]) : d[1];
      }
      i(l, n);
    } else t != null && s(n, t, r);
    return this;
  }
  get(t, n) {
    if (((t = Ve(t)), t)) {
      const r = f.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n) return o;
        if (n === !0) return oa(o);
        if (f.isFunction(n)) return n.call(this, o, r);
        if (f.isRegExp(n)) return n.exec(o);
        throw new TypeError('parser must be boolean|regexp|function');
      }
    }
  }
  has(t, n) {
    if (((t = Ve(t)), t)) {
      const r = f.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Lt(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function s(i) {
      if (((i = Ve(i)), i)) {
        const l = f.findKey(r, i);
        l && (!n || Lt(r, r[l], l, n)) && (delete r[l], (o = !0));
      }
    }
    return (f.isArray(t) ? t.forEach(s) : s(t), o);
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length,
      o = !1;
    for (; r--; ) {
      const s = n[r];
      (!t || Lt(this, this[s], s, t, !0)) && (delete this[s], (o = !0));
    }
    return o;
  }
  normalize(t) {
    const n = this,
      r = {};
    return (
      f.forEach(this, (o, s) => {
        const i = f.findKey(r, s);
        if (i) {
          ((n[i] = _t(o)), delete n[s]);
          return;
        }
        const l = t ? ia(s) : String(s).trim();
        (l !== s && delete n[s], (n[l] = _t(o)), (r[l] = !0));
      }),
      this
    );
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return (
      f.forEach(this, (r, o) => {
        r != null && r !== !1 && (n[o] = t && f.isArray(r) ? r.join(', ') : r);
      }),
      n
    );
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, n]) => t + ': ' + n).join(`
`);
  }
  getSetCookie() {
    return this.get('set-cookie') || [];
  }
  get [Symbol.toStringTag]() {
    return 'AxiosHeaders';
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return (n.forEach((o) => r.set(o)), r);
  }
  static accessor(t) {
    const r = (this[Jn] = this[Jn] =
        {
          accessors: {},
        }).accessors,
      o = this.prototype;
    function s(i) {
      const l = Ve(i);
      r[l] || (aa(o, i), (r[l] = !0));
    }
    return (f.isArray(t) ? t.forEach(s) : s(t), this);
  }
};
Z.accessor([
  'Content-Type',
  'Content-Length',
  'Accept',
  'Accept-Encoding',
  'User-Agent',
  'Authorization',
]);
f.reduceDescriptors(Z.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    },
  };
});
f.freezeMethods(Z);
function Bt(e, t) {
  const n = this || rt,
    r = t || n,
    o = Z.from(r.headers);
  let s = r.data;
  return (
    f.forEach(e, function (l) {
      s = l.call(n, s, o.normalize(), t ? t.status : void 0);
    }),
    o.normalize(),
    s
  );
}
function ro(e) {
  return !!(e && e.__CANCEL__);
}
function ze(e, t, n) {
  (E.call(this, e ?? 'canceled', E.ERR_CANCELED, t, n), (this.name = 'CanceledError'));
}
f.inherits(ze, E, {
  __CANCEL__: !0,
});
function oo(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status)
    ? e(n)
    : t(
        new E(
          'Request failed with status code ' + n.status,
          [E.ERR_BAD_REQUEST, E.ERR_BAD_RESPONSE][Math.floor(n.status / 100) - 4],
          n.config,
          n.request,
          n,
        ),
      );
}
function la(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return (t && t[1]) || '';
}
function ca(e, t) {
  e = e || 10;
  const n = new Array(e),
    r = new Array(e);
  let o = 0,
    s = 0,
    i;
  return (
    (t = t !== void 0 ? t : 1e3),
    function (u) {
      const c = Date.now(),
        d = r[s];
      (i || (i = c), (n[o] = u), (r[o] = c));
      let a = s,
        _ = 0;
      for (; a !== o; ) ((_ += n[a++]), (a = a % e));
      if (((o = (o + 1) % e), o === s && (s = (s + 1) % e), c - i < t)) return;
      const g = d && c - d;
      return g ? Math.round((_ * 1e3) / g) : void 0;
    }
  );
}
function ua(e, t) {
  let n = 0,
    r = 1e3 / t,
    o,
    s;
  const i = (c, d = Date.now()) => {
    ((n = d), (o = null), s && (clearTimeout(s), (s = null)), e(...c));
  };
  return [
    (...c) => {
      const d = Date.now(),
        a = d - n;
      a >= r
        ? i(c, d)
        : ((o = c),
          s ||
            (s = setTimeout(() => {
              ((s = null), i(o));
            }, r - a)));
    },
    () => o && i(o),
  ];
}
const wt = (e, t, n = 3) => {
    let r = 0;
    const o = ca(50, 250);
    return ua((s) => {
      const i = s.loaded,
        l = s.lengthComputable ? s.total : void 0,
        u = i - r,
        c = o(u),
        d = i <= l;
      r = i;
      const a = {
        loaded: i,
        total: l,
        progress: l ? i / l : void 0,
        bytes: u,
        rate: c || void 0,
        estimated: c && l && d ? (l - i) / c : void 0,
        event: s,
        lengthComputable: l != null,
        [t ? 'download' : 'upload']: !0,
      };
      e(a);
    }, n);
  },
  Yn = (e, t) => {
    const n = e != null;
    return [
      (r) =>
        t[0]({
          lengthComputable: n,
          total: e,
          loaded: r,
        }),
      t[1],
    ];
  },
  Gn =
    (e) =>
    (...t) =>
      f.asap(() => e(...t)),
  da = J.hasStandardBrowserEnv
    ? /* @__PURE__ */ ((e, t) => (n) => (
        (n = new URL(n, J.origin)),
        e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)
      ))(new URL(J.origin), J.navigator && /(msie|trident)/i.test(J.navigator.userAgent))
    : () => !0,
  fa = J.hasStandardBrowserEnv
    ? // Standard browser envs support document.cookie
      {
        write(e, t, n, r, o, s, i) {
          if (typeof document > 'u') return;
          const l = [`${e}=${encodeURIComponent(t)}`];
          (f.isNumber(n) && l.push(`expires=${new Date(n).toUTCString()}`),
            f.isString(r) && l.push(`path=${r}`),
            f.isString(o) && l.push(`domain=${o}`),
            s === !0 && l.push('secure'),
            f.isString(i) && l.push(`SameSite=${i}`),
            (document.cookie = l.join('; ')));
        },
        read(e) {
          if (typeof document > 'u') return null;
          const t = document.cookie.match(new RegExp('(?:^|; )' + e + '=([^;]*)'));
          return t ? decodeURIComponent(t[1]) : null;
        },
        remove(e) {
          this.write(e, '', Date.now() - 864e5, '/');
        },
      }
    : // Non-standard browser env (web workers, react-native) lack needed support.
      {
        write() {},
        read() {
          return null;
        },
        remove() {},
      };
function pa(e) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function ha(e, t) {
  return t ? e.replace(/\/?\/$/, '') + '/' + t.replace(/^\/+/, '') : e;
}
function so(e, t, n) {
  let r = !pa(t);
  return e && (r || n == !1) ? ha(e, t) : t;
}
const Xn = (e) => (e instanceof Z ? { ...e } : e);
function Oe(e, t) {
  t = t || {};
  const n = {};
  function r(c, d, a, _) {
    return f.isPlainObject(c) && f.isPlainObject(d)
      ? f.merge.call({ caseless: _ }, c, d)
      : f.isPlainObject(d)
        ? f.merge({}, d)
        : f.isArray(d)
          ? d.slice()
          : d;
  }
  function o(c, d, a, _) {
    if (f.isUndefined(d)) {
      if (!f.isUndefined(c)) return r(void 0, c, a, _);
    } else return r(c, d, a, _);
  }
  function s(c, d) {
    if (!f.isUndefined(d)) return r(void 0, d);
  }
  function i(c, d) {
    if (f.isUndefined(d)) {
      if (!f.isUndefined(c)) return r(void 0, c);
    } else return r(void 0, d);
  }
  function l(c, d, a) {
    if (a in t) return r(c, d);
    if (a in e) return r(void 0, c);
  }
  const u = {
    url: s,
    method: s,
    data: s,
    baseURL: i,
    transformRequest: i,
    transformResponse: i,
    paramsSerializer: i,
    timeout: i,
    timeoutMessage: i,
    withCredentials: i,
    withXSRFToken: i,
    adapter: i,
    responseType: i,
    xsrfCookieName: i,
    xsrfHeaderName: i,
    onUploadProgress: i,
    onDownloadProgress: i,
    decompress: i,
    maxContentLength: i,
    maxBodyLength: i,
    beforeRedirect: i,
    transport: i,
    httpAgent: i,
    httpsAgent: i,
    cancelToken: i,
    socketPath: i,
    responseEncoding: i,
    validateStatus: l,
    headers: (c, d, a) => o(Xn(c), Xn(d), a, !0),
  };
  return (
    f.forEach(Object.keys({ ...e, ...t }), function (d) {
      const a = u[d] || o,
        _ = a(e[d], t[d], d);
      (f.isUndefined(_) && a !== l) || (n[d] = _);
    }),
    n
  );
}
const io = (e) => {
    const t = Oe({}, e);
    let {
      data: n,
      withXSRFToken: r,
      xsrfHeaderName: o,
      xsrfCookieName: s,
      headers: i,
      auth: l,
    } = t;
    if (
      ((t.headers = i = Z.from(i)),
      (t.url = eo(so(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer)),
      l &&
        i.set(
          'Authorization',
          'Basic ' +
            btoa(
              (l.username || '') +
                ':' +
                (l.password ? unescape(encodeURIComponent(l.password)) : ''),
            ),
        ),
      f.isFormData(n))
    ) {
      if (J.hasStandardBrowserEnv || J.hasStandardBrowserWebWorkerEnv) i.setContentType(void 0);
      else if (f.isFunction(n.getHeaders)) {
        const u = n.getHeaders(),
          c = ['content-type', 'content-length'];
        Object.entries(u).forEach(([d, a]) => {
          c.includes(d.toLowerCase()) && i.set(d, a);
        });
      }
    }
    if (
      J.hasStandardBrowserEnv &&
      (r && f.isFunction(r) && (r = r(t)), r || (r !== !1 && da(t.url)))
    ) {
      const u = o && s && fa.read(s);
      u && i.set(o, u);
    }
    return t;
  },
  ma = typeof XMLHttpRequest < 'u',
  _a =
    ma &&
    function (e) {
      return new Promise(function (n, r) {
        const o = io(e);
        let s = o.data;
        const i = Z.from(o.headers).normalize();
        let { responseType: l, onUploadProgress: u, onDownloadProgress: c } = o,
          d,
          a,
          _,
          g,
          p;
        function b() {
          (g && g(),
            p && p(),
            o.cancelToken && o.cancelToken.unsubscribe(d),
            o.signal && o.signal.removeEventListener('abort', d));
        }
        let m = new XMLHttpRequest();
        (m.open(o.method.toUpperCase(), o.url, !0), (m.timeout = o.timeout));
        function y() {
          if (!m) return;
          const C = Z.from('getAllResponseHeaders' in m && m.getAllResponseHeaders()),
            B = {
              data: !l || l === 'text' || l === 'json' ? m.responseText : m.response,
              status: m.status,
              statusText: m.statusText,
              headers: C,
              config: e,
              request: m,
            };
          (oo(
            function (F) {
              (n(F), b());
            },
            function (F) {
              (r(F), b());
            },
            B,
          ),
            (m = null));
        }
        ('onloadend' in m
          ? (m.onloadend = y)
          : (m.onreadystatechange = function () {
              !m ||
                m.readyState !== 4 ||
                (m.status === 0 && !(m.responseURL && m.responseURL.indexOf('file:') === 0)) ||
                setTimeout(y);
            }),
          (m.onabort = function () {
            m && (r(new E('Request aborted', E.ECONNABORTED, e, m)), (m = null));
          }),
          (m.onerror = function (R) {
            const B = R && R.message ? R.message : 'Network Error',
              I = new E(B, E.ERR_NETWORK, e, m);
            ((I.event = R || null), r(I), (m = null));
          }),
          (m.ontimeout = function () {
            let R = o.timeout ? 'timeout of ' + o.timeout + 'ms exceeded' : 'timeout exceeded';
            const B = o.transitional || to;
            (o.timeoutErrorMessage && (R = o.timeoutErrorMessage),
              r(new E(R, B.clarifyTimeoutError ? E.ETIMEDOUT : E.ECONNABORTED, e, m)),
              (m = null));
          }),
          s === void 0 && i.setContentType(null),
          'setRequestHeader' in m &&
            f.forEach(i.toJSON(), function (R, B) {
              m.setRequestHeader(B, R);
            }),
          f.isUndefined(o.withCredentials) || (m.withCredentials = !!o.withCredentials),
          l && l !== 'json' && (m.responseType = o.responseType),
          c && (([_, p] = wt(c, !0)), m.addEventListener('progress', _)),
          u &&
            m.upload &&
            (([a, g] = wt(u)),
            m.upload.addEventListener('progress', a),
            m.upload.addEventListener('loadend', g)),
          (o.cancelToken || o.signal) &&
            ((d = (C) => {
              m && (r(!C || C.type ? new ze(null, e, m) : C), m.abort(), (m = null));
            }),
            o.cancelToken && o.cancelToken.subscribe(d),
            o.signal && (o.signal.aborted ? d() : o.signal.addEventListener('abort', d))));
        const v = la(o.url);
        if (v && J.protocols.indexOf(v) === -1) {
          r(new E('Unsupported protocol ' + v + ':', E.ERR_BAD_REQUEST, e));
          return;
        }
        m.send(s || null);
      });
    },
  ya = (e, t) => {
    const { length: n } = (e = e ? e.filter(Boolean) : []);
    if (t || n) {
      let r = new AbortController(),
        o;
      const s = function (c) {
        if (!o) {
          ((o = !0), l());
          const d = c instanceof Error ? c : this.reason;
          r.abort(d instanceof E ? d : new ze(d instanceof Error ? d.message : d));
        }
      };
      let i =
        t &&
        setTimeout(() => {
          ((i = null), s(new E(`timeout ${t} of ms exceeded`, E.ETIMEDOUT)));
        }, t);
      const l = () => {
        e &&
          (i && clearTimeout(i),
          (i = null),
          e.forEach((c) => {
            c.unsubscribe ? c.unsubscribe(s) : c.removeEventListener('abort', s);
          }),
          (e = null));
      };
      e.forEach((c) => c.addEventListener('abort', s));
      const { signal: u } = r;
      return ((u.unsubscribe = () => f.asap(l)), u);
    }
  },
  ga = function* (e, t) {
    let n = e.byteLength;
    if (n < t) {
      yield e;
      return;
    }
    let r = 0,
      o;
    for (; r < n; ) ((o = r + t), yield e.slice(r, o), (r = o));
  },
  ba = async function* (e, t) {
    for await (const n of va(e)) yield* ga(n, t);
  },
  va = async function* (e) {
    if (e[Symbol.asyncIterator]) {
      yield* e;
      return;
    }
    const t = e.getReader();
    try {
      for (;;) {
        const { done: n, value: r } = await t.read();
        if (n) break;
        yield r;
      }
    } finally {
      await t.cancel();
    }
  },
  Zn = (e, t, n, r) => {
    const o = ba(e, t);
    let s = 0,
      i,
      l = (u) => {
        i || ((i = !0), r && r(u));
      };
    return new ReadableStream(
      {
        async pull(u) {
          try {
            const { done: c, value: d } = await o.next();
            if (c) {
              (l(), u.close());
              return;
            }
            let a = d.byteLength;
            if (n) {
              let _ = (s += a);
              n(_);
            }
            u.enqueue(new Uint8Array(d));
          } catch (c) {
            throw (l(c), c);
          }
        },
        cancel(u) {
          return (l(u), o.return());
        },
      },
      {
        highWaterMark: 2,
      },
    );
  },
  Qn = 64 * 1024,
  { isFunction: dt } = f,
  wa = (({ Request: e, Response: t }) => ({
    Request: e,
    Response: t,
  }))(f.global),
  { ReadableStream: er, TextEncoder: tr } = f.global,
  nr = (e, ...t) => {
    try {
      return !!e(...t);
    } catch {
      return !1;
    }
  },
  Ea = (e) => {
    e = f.merge.call(
      {
        skipUndefined: !0,
      },
      wa,
      e,
    );
    const { fetch: t, Request: n, Response: r } = e,
      o = t ? dt(t) : typeof fetch == 'function',
      s = dt(n),
      i = dt(r);
    if (!o) return !1;
    const l = o && dt(er),
      u =
        o &&
        (typeof tr == 'function'
          ? /* @__PURE__ */ (
              (p) => (b) =>
                p.encode(b)
            )(new tr())
          : async (p) => new Uint8Array(await new n(p).arrayBuffer())),
      c =
        s &&
        l &&
        nr(() => {
          let p = !1;
          const b = new n(J.origin, {
            body: new er(),
            method: 'POST',
            get duplex() {
              return ((p = !0), 'half');
            },
          }).headers.has('Content-Type');
          return p && !b;
        }),
      d = i && l && nr(() => f.isReadableStream(new r('').body)),
      a = {
        stream: d && ((p) => p.body),
      };
    o &&
      ['text', 'arrayBuffer', 'blob', 'formData', 'stream'].forEach((p) => {
        !a[p] &&
          (a[p] = (b, m) => {
            let y = b && b[p];
            if (y) return y.call(b);
            throw new E(`Response type '${p}' is not supported`, E.ERR_NOT_SUPPORT, m);
          });
      });
    const _ = async (p) => {
        if (p == null) return 0;
        if (f.isBlob(p)) return p.size;
        if (f.isSpecCompliantForm(p))
          return (
            await new n(J.origin, {
              method: 'POST',
              body: p,
            }).arrayBuffer()
          ).byteLength;
        if (f.isArrayBufferView(p) || f.isArrayBuffer(p)) return p.byteLength;
        if ((f.isURLSearchParams(p) && (p = p + ''), f.isString(p))) return (await u(p)).byteLength;
      },
      g = async (p, b) => {
        const m = f.toFiniteNumber(p.getContentLength());
        return m ?? _(b);
      };
    return async (p) => {
      let {
          url: b,
          method: m,
          data: y,
          signal: v,
          cancelToken: C,
          timeout: R,
          onDownloadProgress: B,
          onUploadProgress: I,
          responseType: F,
          headers: q,
          withCredentials: Y = 'same-origin',
          fetchOptions: se,
        } = io(p),
        j = t || fetch;
      F = F ? (F + '').toLowerCase() : 'text';
      let M = ya([v, C && C.toAbortSignal()], R),
        V = null;
      const ne =
        M &&
        M.unsubscribe &&
        (() => {
          M.unsubscribe();
        });
      let ve;
      try {
        if (I && c && m !== 'get' && m !== 'head' && (ve = await g(q, y)) !== 0) {
          let W = new n(b, {
              method: 'POST',
              body: y,
              duplex: 'half',
            }),
            ie;
          if (
            (f.isFormData(y) && (ie = W.headers.get('content-type')) && q.setContentType(ie),
            W.body)
          ) {
            const [N, O] = Yn(ve, wt(Gn(I)));
            y = Zn(W.body, Qn, N, O);
          }
        }
        f.isString(Y) || (Y = Y ? 'include' : 'omit');
        const T = s && 'credentials' in n.prototype,
          U = {
            ...se,
            signal: M,
            method: m.toUpperCase(),
            headers: q.normalize().toJSON(),
            body: y,
            duplex: 'half',
            credentials: T ? Y : void 0,
          };
        V = s && new n(b, U);
        let H = await (s ? j(V, se) : j(b, U));
        const ue = d && (F === 'stream' || F === 'response');
        if (d && (B || (ue && ne))) {
          const W = {};
          ['status', 'statusText', 'headers'].forEach((k) => {
            W[k] = H[k];
          });
          const ie = f.toFiniteNumber(H.headers.get('content-length')),
            [N, O] = (B && Yn(ie, wt(Gn(B), !0))) || [];
          H = new r(
            Zn(H.body, Qn, N, () => {
              (O && O(), ne && ne());
            }),
            W,
          );
        }
        F = F || 'text';
        let Q = await a[f.findKey(a, F) || 'text'](H, p);
        return (
          !ue && ne && ne(),
          await new Promise((W, ie) => {
            oo(W, ie, {
              data: Q,
              headers: Z.from(H.headers),
              status: H.status,
              statusText: H.statusText,
              config: p,
              request: V,
            });
          })
        );
      } catch (T) {
        throw (
          ne && ne(),
          T && T.name === 'TypeError' && /Load failed|fetch/i.test(T.message)
            ? Object.assign(new E('Network Error', E.ERR_NETWORK, p, V), {
                cause: T.cause || T,
              })
            : E.from(T, T && T.code, p, V)
        );
      }
    };
  },
  xa = /* @__PURE__ */ new Map(),
  ao = (e) => {
    let t = (e && e.env) || {};
    const { fetch: n, Request: r, Response: o } = t,
      s = [r, o, n];
    let i = s.length,
      l = i,
      u,
      c,
      d = xa;
    for (; l--; )
      ((u = s[l]),
        (c = d.get(u)),
        c === void 0 && d.set(u, (c = l ? /* @__PURE__ */ new Map() : Ea(t))),
        (d = c));
    return c;
  };
ao();
const dn = {
  http: ji,
  xhr: _a,
  fetch: {
    get: ao,
  },
};
f.forEach(dn, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, 'name', { value: t });
    } catch {}
    Object.defineProperty(e, 'adapterName', { value: t });
  }
});
const rr = (e) => `- ${e}`,
  Sa = (e) => f.isFunction(e) || e === null || e === !1;
function Ta(e, t) {
  e = f.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const s = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let l;
    if (((o = r), !Sa(r) && ((o = dn[(l = String(r)).toLowerCase()]), o === void 0)))
      throw new E(`Unknown adapter '${l}'`);
    if (o && (f.isFunction(o) || (o = o.get(t)))) break;
    s[l || '#' + i] = o;
  }
  if (!o) {
    const i = Object.entries(s).map(
      ([u, c]) =>
        `adapter ${u} ` +
        (c === !1 ? 'is not supported by the environment' : 'is not available in the build'),
    );
    let l = n
      ? i.length > 1
        ? `since :
` +
          i.map(rr).join(`
`)
        : ' ' + rr(i[0])
      : 'as no adapter specified';
    throw new E('There is no suitable adapter to dispatch the request ' + l, 'ERR_NOT_SUPPORT');
  }
  return o;
}
const lo = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Ta,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: dn,
};
function Ut(e) {
  if ((e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted))
    throw new ze(null, e);
}
function or(e) {
  return (
    Ut(e),
    (e.headers = Z.from(e.headers)),
    (e.data = Bt.call(e, e.transformRequest)),
    ['post', 'put', 'patch'].indexOf(e.method) !== -1 &&
      e.headers.setContentType('application/x-www-form-urlencoded', !1),
    lo
      .getAdapter(
        e.adapter || rt.adapter,
        e,
      )(e)
      .then(
        function (r) {
          return (
            Ut(e),
            (r.data = Bt.call(e, e.transformResponse, r)),
            (r.headers = Z.from(r.headers)),
            r
          );
        },
        function (r) {
          return (
            ro(r) ||
              (Ut(e),
              r &&
                r.response &&
                ((r.response.data = Bt.call(e, e.transformResponse, r.response)),
                (r.response.headers = Z.from(r.response.headers)))),
            Promise.reject(r)
          );
        },
      )
  );
}
const co = '1.13.2',
  Rt = {};
['object', 'boolean', 'number', 'function', 'string', 'symbol'].forEach((e, t) => {
  Rt[e] = function (r) {
    return typeof r === e || 'a' + (t < 1 ? 'n ' : ' ') + e;
  };
});
const sr = {};
Rt.transitional = function (t, n, r) {
  function o(s, i) {
    return '[Axios v' + co + "] Transitional option '" + s + "'" + i + (r ? '. ' + r : '');
  }
  return (s, i, l) => {
    if (t === !1) throw new E(o(i, ' has been removed' + (n ? ' in ' + n : '')), E.ERR_DEPRECATED);
    return (
      n &&
        !sr[i] &&
        ((sr[i] = !0),
        console.warn(
          o(i, ' has been deprecated since v' + n + ' and will be removed in the near future'),
        )),
      t ? t(s, i, l) : !0
    );
  };
};
Rt.spelling = function (t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function Na(e, t, n) {
  if (typeof e != 'object') throw new E('options must be an object', E.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let o = r.length;
  for (; o-- > 0; ) {
    const s = r[o],
      i = t[s];
    if (i) {
      const l = e[s],
        u = l === void 0 || i(l, s, e);
      if (u !== !0) throw new E('option ' + s + ' must be ' + u, E.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (n !== !0) throw new E('Unknown option ' + s, E.ERR_BAD_OPTION);
  }
}
const yt = {
    assertOptions: Na,
    validators: Rt,
  },
  fe = yt.validators;
let Re = class {
  constructor(t) {
    ((this.defaults = t || {}),
      (this.interceptors = {
        request: new Kn(),
        response: new Kn(),
      }));
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(t, n) {
    try {
      return await this._request(t, n);
    } catch (r) {
      if (r instanceof Error) {
        let o = {};
        Error.captureStackTrace ? Error.captureStackTrace(o) : (o = new Error());
        const s = o.stack ? o.stack.replace(/^.+\n/, '') : '';
        try {
          r.stack
            ? s &&
              !String(r.stack).endsWith(s.replace(/^.+\n.+\n/, '')) &&
              (r.stack +=
                `
` + s)
            : (r.stack = s);
        } catch {}
      }
      throw r;
    }
  }
  _request(t, n) {
    (typeof t == 'string' ? ((n = n || {}), (n.url = t)) : (n = t || {}),
      (n = Oe(this.defaults, n)));
    const { transitional: r, paramsSerializer: o, headers: s } = n;
    (r !== void 0 &&
      yt.assertOptions(
        r,
        {
          silentJSONParsing: fe.transitional(fe.boolean),
          forcedJSONParsing: fe.transitional(fe.boolean),
          clarifyTimeoutError: fe.transitional(fe.boolean),
        },
        !1,
      ),
      o != null &&
        (f.isFunction(o)
          ? (n.paramsSerializer = {
              serialize: o,
            })
          : yt.assertOptions(
              o,
              {
                encode: fe.function,
                serialize: fe.function,
              },
              !0,
            )),
      n.allowAbsoluteUrls !== void 0 ||
        (this.defaults.allowAbsoluteUrls !== void 0
          ? (n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
          : (n.allowAbsoluteUrls = !0)),
      yt.assertOptions(
        n,
        {
          baseUrl: fe.spelling('baseURL'),
          withXsrfToken: fe.spelling('withXSRFToken'),
        },
        !0,
      ),
      (n.method = (n.method || this.defaults.method || 'get').toLowerCase()));
    let i = s && f.merge(s.common, s[n.method]);
    (s &&
      f.forEach(['delete', 'get', 'head', 'post', 'put', 'patch', 'common'], (p) => {
        delete s[p];
      }),
      (n.headers = Z.concat(i, s)));
    const l = [];
    let u = !0;
    this.interceptors.request.forEach(function (b) {
      (typeof b.runWhen == 'function' && b.runWhen(n) === !1) ||
        ((u = u && b.synchronous), l.unshift(b.fulfilled, b.rejected));
    });
    const c = [];
    this.interceptors.response.forEach(function (b) {
      c.push(b.fulfilled, b.rejected);
    });
    let d,
      a = 0,
      _;
    if (!u) {
      const p = [or.bind(this), void 0];
      for (p.unshift(...l), p.push(...c), _ = p.length, d = Promise.resolve(n); a < _; )
        d = d.then(p[a++], p[a++]);
      return d;
    }
    _ = l.length;
    let g = n;
    for (; a < _; ) {
      const p = l[a++],
        b = l[a++];
      try {
        g = p(g);
      } catch (m) {
        b.call(this, m);
        break;
      }
    }
    try {
      d = or.call(this, g);
    } catch (p) {
      return Promise.reject(p);
    }
    for (a = 0, _ = c.length; a < _; ) d = d.then(c[a++], c[a++]);
    return d;
  }
  getUri(t) {
    t = Oe(this.defaults, t);
    const n = so(t.baseURL, t.url, t.allowAbsoluteUrls);
    return eo(n, t.params, t.paramsSerializer);
  }
};
f.forEach(['delete', 'get', 'head', 'options'], function (t) {
  Re.prototype[t] = function (n, r) {
    return this.request(
      Oe(r || {}, {
        method: t,
        url: n,
        data: (r || {}).data,
      }),
    );
  };
});
f.forEach(['post', 'put', 'patch'], function (t) {
  function n(r) {
    return function (s, i, l) {
      return this.request(
        Oe(l || {}, {
          method: t,
          headers: r
            ? {
                'Content-Type': 'multipart/form-data',
              }
            : {},
          url: s,
          data: i,
        }),
      );
    };
  }
  ((Re.prototype[t] = n()), (Re.prototype[t + 'Form'] = n(!0)));
});
let Ca = class uo {
  constructor(t) {
    if (typeof t != 'function') throw new TypeError('executor must be a function.');
    let n;
    this.promise = new Promise(function (s) {
      n = s;
    });
    const r = this;
    (this.promise.then((o) => {
      if (!r._listeners) return;
      let s = r._listeners.length;
      for (; s-- > 0; ) r._listeners[s](o);
      r._listeners = null;
    }),
      (this.promise.then = (o) => {
        let s;
        const i = new Promise((l) => {
          (r.subscribe(l), (s = l));
        }).then(o);
        return (
          (i.cancel = function () {
            r.unsubscribe(s);
          }),
          i
        );
      }),
      t(function (s, i, l) {
        r.reason || ((r.reason = new ze(s, i, l)), n(r.reason));
      }));
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : (this._listeners = [t]);
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(t) {
    if (!this._listeners) return;
    const n = this._listeners.indexOf(t);
    n !== -1 && this._listeners.splice(n, 1);
  }
  toAbortSignal() {
    const t = new AbortController(),
      n = (r) => {
        t.abort(r);
      };
    return (this.subscribe(n), (t.signal.unsubscribe = () => this.unsubscribe(n)), t.signal);
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let t;
    return {
      token: new uo(function (o) {
        t = o;
      }),
      cancel: t,
    };
  }
};
function Ra(e) {
  return function (n) {
    return e.apply(null, n);
  };
}
function Oa(e) {
  return f.isObject(e) && e.isAxiosError === !0;
}
const Xt = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526,
};
Object.entries(Xt).forEach(([e, t]) => {
  Xt[t] = e;
});
function fo(e) {
  const t = new Re(e),
    n = Hr(Re.prototype.request, t);
  return (
    f.extend(n, Re.prototype, t, { allOwnKeys: !0 }),
    f.extend(n, t, null, { allOwnKeys: !0 }),
    (n.create = function (o) {
      return fo(Oe(e, o));
    }),
    n
  );
}
const L = fo(rt);
L.Axios = Re;
L.CanceledError = ze;
L.CancelToken = Ca;
L.isCancel = ro;
L.VERSION = co;
L.toFormData = Ct;
L.AxiosError = E;
L.Cancel = L.CanceledError;
L.all = function (t) {
  return Promise.all(t);
};
L.spread = Ra;
L.isAxiosError = Oa;
L.mergeConfig = Oe;
L.AxiosHeaders = Z;
L.formToJSON = (e) => no(f.isHTMLForm(e) ? new FormData(e) : e);
L.getAdapter = lo.getAdapter;
L.HttpStatusCode = Xt;
L.default = L;
const {
    Axios: Ja,
    AxiosError: Ya,
    CanceledError: Ga,
    isCancel: Xa,
    CancelToken: Za,
    VERSION: Qa,
    all: el,
    Cancel: tl,
    isAxiosError: nl,
    spread: rl,
    toFormData: ol,
    AxiosHeaders: sl,
    HttpStatusCode: il,
    formToJSON: al,
    getAdapter: ll,
    mergeConfig: cl,
  } = L,
  ka = {
    baseURL: 'https://api.example.com',
    timeout: 1e4,
    headers: {
      'Content-Type': 'application/json',
    },
  };
class Aa {
  // private sessionId: string | null;
  constructor() {
    ye(this, 'instance');
    ye(this, 'authToken');
    ((this.instance = L.create(ka)),
      (this.authToken = null),
      console.log('import.meta.env.DEV ', !1),
      (this.instance.defaults.withCredentials = !0),
      this.instance.interceptors.request.use(
        (t) => (this.authToken && (t.headers.Authorization = `Bearer ${this.authToken}`), t),
        (t) => Promise.reject(t),
      ),
      this.instance.interceptors.response.use(
        (t) => t.data,
        (t) => {
          var r, o;
          const n =
            ((o = (r = t.response) == null ? void 0 : r.data) == null ? void 0 : o.message) ||
            t.message ||
            'An unexpected error occurred';
          return (
            zs.error(n, {
              position: 'top-center',
            }),
            Promise.reject(t)
          );
        },
      ));
  }
  setAuthToken(t) {
    this.authToken = t;
  }
  get(t, n) {
    return this.instance.get(t, n);
  }
  async post(t, n, r) {
    return await this.instance.post(t, n, r);
  }
  postForm(t, n, r) {
    return this.instance.post(t, n, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      ...r,
    });
  }
  put(t, n, r) {
    return this.instance.put(t, n, r);
  }
  putForm(t, n, r) {
    return this.instance.post(t, n, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      ...r,
    });
  }
  delete(t, n) {
    return this.instance.delete(t, n);
  }
}
const ft = new Aa(),
  Ot = {
    authToken: async (e) =>
      await ft.post('/auth/token', {
        API_KEY: e,
        // userContext,
      }),
    session: async (e) =>
      await ft.post('/sessions', {
        mode: e,
        // memberRef,
        // userContext,
      }),
    sessionDocuments: async (e, t, n) => {
      const r = `/sessions/${t}/documents`,
        o = new FormData();
      return (o.append('docSide', e + ''), o.append('image', n), ft.postForm(r, o));
    },
    sessionLiveness: async (e, t, n) => {
      const r = `/sessions/${t}/liveness`,
        o = new FormData();
      return (
        o.append('docSide', e + ''),
        n.forEach((s) => {
          o.append('image', s);
        }),
        ft.postForm(r, o)
      );
    },
  },
  Pa = (e) => {
    const t = async () => {
      const n = await Ot.authToken(e);
      console.log('res ', n);
    };
    Me(() => {
      t();
    }, []);
  },
  Ia = (e) => {
    const [t, n] = xe(null),
      r = async () => {
        const o = await Ot.session(e);
        (console.log('res', o),
          o.data.sessionId && (console.log(o.data.sessionId), n(o.data.sessionId)));
      };
    return (
      Me(() => {
        r();
      }, []),
      {
        sessionId: t,
      }
    );
  };
var po = /* @__PURE__ */ ((e) => (
    (e[(e.OCR_LIVENESS = 0)] = 'OCR_LIVENESS'),
    (e[(e.LIVENESS = 1)] = 'LIVENESS'),
    e
  ))(po || {}),
  Zt = /* @__PURE__ */ ((e) => ((e[(e.FRONT = 0)] = 'FRONT'), (e[(e.BACK = 1)] = 'BACK'), e))(
    Zt || {},
  );
const Da = () => {
    const [e, t] = xe(!1);
    return {
      loading: e,
      requestOcr: async (r, o, s) => (
        t(!0),
        await Ot.sessionDocuments(o, r, s)
          .then((i) => {
            console.log('--res ', i);
          })
          .catch((i) => {
            console.log('-err ', i);
          })
          .finally(() => {
            t(!1);
          })
      ),
    };
  },
  Fa = () => {
    const [e, t] = xe(!1);
    return {
      loading: e,
      requestLiveness: async (r, o, s) => (
        t(!0),
        await Ot.sessionLiveness(o, r, s)
          .then((i) => {
            console.log('--res ', i);
          })
          .catch((i) => {
            console.log('-err ', i);
          })
          .finally(() => {
            t(!1);
          })
      ),
    };
  };
function La({ context: e, err: t }) {
  Pa(e.config.core.API_KEY);
  const { sessionId: n } = Ia(po.LIVENESS);
  console.log('sessionId ', n);
  const { loading: r, requestOcr: o } = Da(),
    {
      // loading,
      requestLiveness: s,
    } = Fa();
  console.log('--loading ', r);
  const [i, l] = xe('FRONT'),
    [u, c] = xe({});
  if (t) return /* @__PURE__ */ w($r, { context: e, err: t });
  const d = () => {
      (c((p) => ({ ...p, front: 'Front Image Data' })), l('BACK'));
    },
    a = (p) => {
      (c((b) => ({ ...b, back: p })), l('FACE'));
    },
    _ = () => {
      (c({}), l('FRONT'));
    },
    g = Qe(() => Fr(/* @__PURE__ */ w(ei, { position: 'top-center' }), document.body), []);
  return /* @__PURE__ */ w('div', {
    className: 'sdk-container min-w-75 min-h-75 ',
    children: [
      /* @__PURE__ */ w('button', {
        className: 'btn',
        onClick: () => {
          o(
            '123',
            Zt.BACK,
            new File([], 'test.png', {
              type: 'image/png',
            }),
          );
        },
        children: 'Mock Ocr',
      }),
      /* @__PURE__ */ w('button', {
        className: 'btn',
        onClick: () => {
          s(
            '123',
            Zt.BACK,
            [1, 2, 3, 4, 5].map(
              (p) =>
                new File([], `test-${p}.png`, {
                  type: 'image/png',
                }),
            ),
          );
        },
        children: 'Mock Liveness',
      }),
      i === 'FRONT' &&
        /* @__PURE__ */ w('div', {
          className: 'sdk-view-front',
          children: [
            /* @__PURE__ */ w('h3', { children: 'Scan Front Side' }),
            /* @__PURE__ */ w('div', {
              style: {
                height: 200,
                background: '#eee',
                margin: '1rem 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              },
              children: /* @__PURE__ */ w('p', {
                children: 'Front Camera Previewzasdfasdasd',
              }),
            }),
            /* @__PURE__ */ w('button', {
              className: 'btn',
              onClick: d,
              children: 'Capture Front',
            }),
          ],
        }),
      i === 'BACK' &&
        /* @__PURE__ */ w(hs, {
          onCapture: a,
          onBack: () => l('FRONT'),
        }),
      i === 'FACE' &&
        /* @__PURE__ */ w(Ns, {
          onCapture: (p) => {
            (c((b) => ({ ...b, face: p })), l('RESULT'));
          },
          onBack: () => l('BACK'),
        }),
      i === 'RESULT' && /* @__PURE__ */ w(ms, { data: u, onRestart: _ }),
      g,
    ],
  });
}
function Ba({ context: e, err: t }) {
  return t
    ? /* @__PURE__ */ w($r, { context: e, err: t })
    : /* @__PURE__ */ w(La, { context: e, err: t });
}
class Ua extends HTMLDivElement {
  constructor() {
    (super(), this.attachShadow({ mode: 'open' }));
  }
  connectedCallback() {
    this.shadowRoot.innerHTML || (this.shadowRoot.innerHTML = '<slot></slot>');
  }
}
customElements.define('savvy-sdk-comp', Ua, {
  extends: 'div',
});
const $a = {
    API_KEY: '',
    AUTH_TOKEN: '',
    TARGET: 'REACT',
    TARGET_VERSION: '',
  },
  ja = {
    colors: {
      // common
      primary: '#1677ff',
      // main brand / actions
      secondary: '#13c2c2',
      // secondary accent
      success: '#52c41a',
      // success state
      info: '#1677ff',
      // info messages
      warning: '#faad14',
      // warning state
      danger: '#ff4d4f',
      // error / danger
      // text
      text_primary: '#1f1f1f',
      // main text
      text_secondary: '#595959',
      // muted text
      text_active: '#1677ff',
      // links / active text
      // border
      border_primary: '#d9d9d9',
      // default borders
      border_secondary: '#f0f0f0',
      // light dividers
      border_active: '#1677ff',
      // focused / active
      // background
      background_primary: '#ffffff',
      // main surface
      background_secondary: '#f5f5f5',
      // secondary surface
    },
  },
  Ma = {
    OCRAndLiveness: !1,
    FaceMatching: !1,
    Liveness: !1,
  },
  Ha = {
    core: $a,
    theme: ja,
    module: Ma,
  },
  $t = /* @__PURE__ */ new WeakMap();
class za {
  constructor() {
    ye(this, 'context');
    ye(this, 'initialized');
    ye(this, 'root');
    ((this.initialized = !1),
      (this.context = {
        config: Ha,
        shadowContainer: null,
        container: null,
      }),
      (this.root = null));
  }
  checkSelector() {
    const t = document.querySelector('div[is="savvy-sdk-comp"]');
    if (t) {
      if (!this.root && !this.initialized) {
        const n = $t.get(t);
        n && ($t.set(t, n), (this.root = n));
      }
      ((this.context.container = t), (this.context.shadowContainer = t.shadowRoot));
    } else throw new Ne(Le.MISSING_CONTAINER);
  }
  loadConfig(t) {
    if (typeof t > 'u' || !t) throw new Ne(Le.INVALID_CONFIG);
    const { core: n, theme: r, module: o } = t;
    if (!(n != null && n.API_KEY)) throw new Ne(Le.MISSING_API_KEY);
    ((this.context.config.core = n),
      typeof (r == null ? void 0 : r.colors) == 'object' &&
        r != null &&
        r.colors &&
        Object.keys(r.colors).forEach((s) => {
          this.context.config.theme.colors[s] = r.colors[s];
        }),
      typeof o == 'object' &&
        o &&
        Object.keys(o).forEach((s) => {
          this.context.config.module[s] = o[s];
        }));
  }
  validatePresequites(t) {
    (this.checkSelector(), this.loadConfig(t));
  }
  //handle error processors
  errorProcessor(t) {
    this.renderUI(t);
  }
  renderUI(t) {
    if ((console.log(' this.context.container ', this.context.container), !this.context.container))
      throw new Ne(Le.MISSING_CONTAINER);
    if (!this.root) {
      const n = ps(this.context.container);
      ($t.set(this.context.container, n), (this.root = n));
    }
    this.root.render(/* @__PURE__ */ w(Ba, { context: this.context, err: t }));
  }
  //init sdk
  initialize(t) {
    try {
      (this.validatePresequites(t), (this.initialized = !0));
    } catch (n) {
      (console.log('@@err => ', n), this.errorProcessor(n));
    }
  }
  //render ui ekyc
  render() {
    try {
      if (!this.initialized) throw new Ne(Le.NOT_INITIALIZED);
      this.renderUI();
    } catch (t) {
      this.errorProcessor(t);
    }
  }
  //expose UI cemera processors
  //another sdk apis
}
window.EkycInstance = za;
