/* main.js: entry point. */

TF.main = function main() {
  // Each step is isolated: one failing module must not leave the rest of the page unconfigured.
  const steps = [
    () => TF.applyLayout(), // document_start: apply CSS before first paint to avoid a flash of Twitch's default layout
    () => TF.onSettings(() => TF.applyLayout()),
    // Twitch can drop nodes in <head> while booting; re-apply (idempotent) after each navigation.
    () => TF.onNavigate(() => TF.applyLayout()),
    () => TF.watchStorage(),
    () => TF.features.init(),
    () => TF.panel.init(),
  ];
  for (const step of steps) {
    try { step(); } catch (e) { console.error(`[${TF.NAME}]`, e); }
  }
};

if (!TF.TEST) TF.main();
