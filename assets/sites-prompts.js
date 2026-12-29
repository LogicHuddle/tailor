/* Puts each prompt into the Sites page, ready to copy. The text comes from prompts.js. */
document.querySelectorAll('[data-prompt-key]').forEach(function(p){p.textContent=(window.TAILOR_PROMPTS||{})[p.dataset.promptKey]||''});
