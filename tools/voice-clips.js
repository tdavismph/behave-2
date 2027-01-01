/* Lists the clips to record, and writes js/voice-manifest.js from the recordings that exist.
   node tools/voice-clips.js list en      -> JSON [{id, text}] of clips not yet recorded from the current text
   node tools/voice-clips.js manifest en  -> adds every audio/cards/en/*.mp3 to the manifest with the hash of the current text
   Run "manifest" only right after recording, because it marks the files as matching the current cards. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
global.window = {};
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const m of html.matchAll(/<script src="([^"?]+)/g)) if (!/game\.js$/.test(m[1])) (0, eval)(fs.readFileSync(path.join(root, m[1]), "utf8"));
const V = window.BehaveVoice, [cmd, lang = "en"] = process.argv.slice(2);
const T = (window.CARD_TEXT || {})[lang] || {}, all = Object.assign({}, V.FIXED[lang]);
window.CARDS.forEach((c) => Object.assign(all, V.clips(Object.assign({}, c, T[c.id]), lang)));
const M = window.VOICE_CLIPS, have = M[lang] || {};
if (cmd === "list") console.log(JSON.stringify(Object.keys(all).filter((id) => have[id] !== V.hash(all[id])).map((id) => ({ id, text: all[id] })), null, 1));
else if (cmd === "manifest") {
  const dir = path.join(root, "audio/cards", lang), out = {};
  fs.readdirSync(dir).forEach((f) => { const id = f.replace(/\.mp3$/, ""); if (all[id]) out[id] = V.hash(all[id]); });
  M[lang] = out;
  fs.writeFileSync(path.join(root, "js/voice-manifest.js"), "// Written by tools/voice-clips.js: recorded clips and the hash of the text each one speaks.\nwindow.VOICE_CLIPS = " + JSON.stringify(M) + ";\n");
  console.log(lang, Object.keys(out).length, "of", Object.keys(all).length, "clips recorded");
}
