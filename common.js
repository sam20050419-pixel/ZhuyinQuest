// 各頁共用：按鍵對照、手指、儲存紀錄
const KEYMAP = {
  '1':['ㄅ','L5'],'2':['ㄉ','L4'],'3':['ˇ','L3'],'4':['ˋ','L2'],'5':['ㄓ','L2'],'6':['ˊ','R2'],'7':['˙','R2'],'8':['ㄚ','R3'],'9':['ㄞ','R4'],'0':['ㄢ','R5'],'-':['ㄦ','R5'],
  'q':['ㄆ','L5'],'w':['ㄊ','L4'],'e':['ㄍ','L3'],'r':['ㄐ','L2'],'t':['ㄔ','L2'],'y':['ㄗ','R2'],'u':['ㄧ','R2'],'i':['ㄛ','R3'],'o':['ㄟ','R4'],'p':['ㄣ','R5'],
  'a':['ㄇ','L5'],'s':['ㄋ','L4'],'d':['ㄎ','L3'],'f':['ㄑ','L2'],'g':['ㄕ','L2'],'h':['ㄘ','R2'],'j':['ㄨ','R2'],'k':['ㄜ','R3'],'l':['ㄠ','R4'],';':['ㄤ','R5'],
  'z':['ㄈ','L5'],'x':['ㄌ','L4'],'c':['ㄏ','L3'],'v':['ㄒ','L2'],'b':['ㄖ','L2'],'n':['ㄙ','R2'],'m':['ㄩ','R2'],',':['ㄝ','R3'],'.':['ㄡ','R4'],'/':['ㄥ','R5'],
  ' ':['一聲','T']
};
const FINGERS = {
  L5:{name:'左手小指',type:'pinky',keys:'ㄅㄆㄇㄈ'}, L4:{name:'左手無名指',type:'ring',keys:'ㄉㄊㄋㄌ'},
  L3:{name:'左手中指',type:'middle',keys:'ˇㄍㄎㄏ'}, L2:{name:'左手食指',type:'index',keys:'ˋㄓㄐㄔㄑㄕㄒㄖ'},
  R2:{name:'右手食指',type:'index',keys:'ˊ˙ㄗㄧㄘㄨㄙㄩ'}, R3:{name:'右手中指',type:'middle',keys:'ㄚㄛㄜㄝ'},
  R4:{name:'右手無名指',type:'ring',keys:'ㄞㄟㄠㄡ'}, R5:{name:'右手小指',type:'pinky',keys:'ㄢㄦㄣㄤㄥ'},
  T:{name:'拇指',type:'thumb',keys:''}
};
const ZY2KEY = {};
Object.keys(KEYMAP).forEach((k) => { if (k !== ' ') ZY2KEY[KEYMAP[k][0]] = k; });
const toKeys = (zy) => {
  const ks = zy.split('').map((c) => ZY2KEY[c]);
  if ('ˊˇˋ˙'.indexOf(zy[zy.length - 1]) < 0) ks.push(' ');
  return ks;
};
const LEVEL_NAMES = ['左手小指', '右手小指', '左手無名指', '右手無名指', '數字排與聲調', '全指混合'];

const SKEY = 'zhuyin-finger-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(SKEY)) || {}; } catch (e) { return {}; } };
const save = (d) => { try { localStorage.setItem(SKEY, JSON.stringify(d)); } catch (e) {} };
const dkey = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dkey(new Date());
const streakOf = (days) => {
  const d = new Date(); let n = 0;
  const okDay = () => days[dkey(d)] && days[dkey(d)].secs >= 300;
  if (!okDay()) d.setDate(d.getDate() - 1);
  while (okDay()) { n++; d.setDate(d.getDate() - 1); }
  return n;
};
const unlockedOf = (levels) => {
  let i = 0;
  while (i < LEVEL_NAMES.length - 1 && (levels[i + 1] || 0) >= 2) i++;
  return i;
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (id) => document.getElementById(id);
