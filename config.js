/* VERSIONE DI PROVA: collegata al progetto owl-prova, non ai dati veri.
   Collegamento al database Supabase.
   Incolla qui i due valori di Supabase → Project Settings → API (sono pubblici per natura:
   la protezione la fanno il login e la tabella "membri").
   Se li lasci vuoti, l'app li chiede al primo avvio su ogni telefono. */
/* Le preferenze salvate sul telefono (eroe, casa…) restano separate da quelle dell'app vera. */
(function () {
  const S = Storage.prototype, g = S.getItem, s = S.setItem, r = S.removeItem;
  const k = x => (/^olw-/.test(x) ? "prova:" + x : x);
  S.getItem = function (x) { return g.call(this, k(x)); };
  S.setItem = function (x, v) { return s.call(this, k(x), v); };
  S.removeItem = function (x) { return r.call(this, k(x)); };
})();
window.OLW_CONFIG = {
  supabaseUrl: "https://okljqlsbexgjuqccifqr.supabase.co",
  supabaseKey: "sb_publishable_iht28hx2wLUw1lSfI0fNjQ_GnWVj62S"
};
