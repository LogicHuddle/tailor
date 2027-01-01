// What the visitor has chosen, kept once: the 3D, the price, the plan and the form all read it from here.
//
//   const choice = makeChoice({ room: 'garden', nights: 2 });
//   choice.on(c => { price.textContent = priceOf(c); });      // runs now, and after every change
//   choice.fill(form);                                        // form fields of the same name follow it
//   choice.set({ nights: 3 });
export function makeChoice(first) {
  let now = { ...first };
  const list = new Set();
  return {
    get now() { return { ...now }; },
    set(next) {
      for (const k of Object.keys(next)) if (!(k in now)) throw new Error(`"${k}" is not something the visitor can choose`);
      const changed = Object.keys(next).filter(k => next[k] !== now[k]);
      if (!changed.length) return;
      now = { ...now, ...next };
      for (const f of list) f({ ...now }, changed);
    },
    on(f) { list.add(f); f({ ...now }, Object.keys(now)); return () => list.delete(f); },
    // Fields named after a choice show it, and changing one of them changes the choice.
    fill(form) {
      const typed = (k, v) => typeof first[k] === 'number' ? Number(v) : typeof first[k] === 'boolean' ? !!v : v;
      form.addEventListener('change', e => { const { name, type, checked, value } = e.target; if (name in now) this.set({ [name]: typed(name, type === 'checkbox' ? checked : value) }); });
      return this.on((c, changed) => { for (const k of changed) { const f = form.elements[k]; if (!f) continue; if (f.type === 'checkbox') f.checked = !!c[k]; else f.value = String(c[k]); } });
    },
  };
}
