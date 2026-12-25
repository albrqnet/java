/* =========================================================
   roomFx: خلفيات الرومات + إخفاء الإعلانات + حجب الدخول والخروج
   يعتمد على: jQuery ($) ومتغير عام myroom (معرّف الروم الحالي)
   ========================================================= */

/* ---------- 1) تنسيق الثيمات ---------- */

// الفروقات الوحيدة بين الثيمات
// bubble: خلفية الرسالة | shadow: ظل | pm: خلفية رسائل pmsgc
// hmsgClear: رسائل hmsg بلا فقاعة | hmsgColor: لون نص hmsg
var THEMES = {
  thahkh: { img: 'https://files.catbox.moe/hu7wd8.jpeg', size: '100%', bubble: '#000000bf', shadow: true, pm: '#0000', hmsgClear: true },
  aaz:    { img: 'https://i.postimg.cc/T1F2HdW6/j-Ttq1Mw-Jw.jpg', size: 'cover', bubble: '#000000bf', shadow: true, pm: '#0024539c', hmsgClear: true },
  grbih:  { img: 'https://i.postimg.cc/NFjm8jgn/1nh-Bx-Gntx-1.jpg', size: '100%', bubble: '#0000009e', shadow: false, pm: '#0024539c', hmsgClear: false, hmsgColor: '#000' },
  blcon:  { img: 'https://i.postimg.cc/6p72pY7V/Result-0d31c91fbc634774ae62se336ce7689d1.jpg', size: '100%', bubble: '#000000bf', shadow: true, pm: '#0000', hmsgClear: true },
  hboo:   { img: 'https://i.postimg.cc/tC6GR6q2/Whats-App-Image-2026-05-24-at-11-27-34-PM.jpg', size: '100%', bubble: '#0000009e', shadow: false, pm: '#310a459c', hmsgClear: false },
  famos:  { img: 'https://i.postimg.cc/YSYv10zx/khlfyt-rwm-famwsl.jpg', size: '100%', bubble: '#000000a3', shadow: true, pm: '#0000', hmsgClear: true },
  dddddd: { img: 'https://i.postimg.cc/L4Nnkrjp/Whats-App-Image-2026-05-24-at-1-24ds.jpg', size: '100%', bubble: '#000000a3', shadow: true, pm: '#0000', hmsgClear: true },
  melaco: { img: 'https://i.postimg.cc/VLv5KDFQ/Whats-App-Image-2026-05-23-at-11-39.jpg', size: '100%', bubble: '#000000a3', shadow: true, pm: '#0000', hmsgClear: true }
};

function buildThemeCss(name, t) {
  var d = '#d2.' + name;
  return `
${d}{ background-image:url(${t.img}); background-size:${t.size}; }
${d} .uzr.d-flex.mm{
  border:0px solid #0000!important; background-color:#0000!important;
  position:relative !important; padding-right:34px !important;
}
${d} .u-msg.break{
  display:inline-block !important; width:auto !important; max-width:110% !important;
  padding:2px 6px !important; border-radius:0px 12px 12px 12px !important;
  background-color:${t.bubble}!important; color:#fff !important;
  ${t.shadow ? 'box-shadow:0 6px 18px rgba(0,0,0,.35) !important;' : ''}
  line-height:1.55 !important; word-break:break-word !important;
  overflow-wrap:anywhere !important; margin-left:3px !important;
}
${d} button.bdel.corner.btn.minix.btn-primary.fa.fa-times,
${d} span.minix.tago{ display:none !important; }
${d} .uzr.d-flex.mm.pmsgc{
  background-color:#0035ff0f !important;
  border-top:1px solid rgb(0 100 255 / 18%) !important;
  border-bottom:1px solid rgb(0 100 255 / 18%) !important;
  border-left:0 !important; border-right:0 !important; border-radius:0 !important;
  margin-top:2px !important; margin-bottom:2px !important;
}
${d} .uzr.d-flex.mm.pmsgc .u-msg.break{ background-color:${t.pm}!important; }
${d} span.nosel.u-topic.dots.hand{ background-color:#0000 !important; }
${d} .fl.fa.fa-sign-in.btn.btn-primary.dots.roomh.border.corner.minix{ background-color:#000 !important; }
${d} .uzr .fitimg.u-pic{
  border-radius:100px; height:52px!important; border:1px solid #000; margin-top:2px;
  box-shadow:inset 0 0 0 rgba(0,0,0,.08),0 0 2px #000
}
#room.${name} .tablebox.d-flex.footer.fl.light{
  border-radius:0px 5px 0px 5px !important; border:0px solid #0000!important;
  background-color:#696969;
}
${d} .uzr.d-flex.mm.hmsg{
  background-color:#ff00ce0f !important;
  border-left:0 !important; border-right:0 !important; border-radius:0 !important;
  margin-top:2px !important; margin-bottom:2px !important;
  ${t.hmsgColor ? 'color:' + t.hmsgColor + ' !important;' : ''}
}
${t.hmsgClear ? d + ' .uzr.d-flex.mm.hmsg .u-msg.break{ background-color:#0000 !important; }' : ''}
${d} .uzr img.u-ico{ background-color:#fafafa!important; border-radius:0px 2px 0px 2px !important; }
`;
}

// إخفاء الإعلانات / الدخول والخروج + تنسيق نافذة الاشتراك
var COMMON_CSS = `
#d2.noads .uzr.d-flex.mm.pmsgc{display:none !important;}
#d2.nojoin .uzr.d-flex.mm.hmsg{display:none !important;}

#roomFxSubModal{
  position:fixed !important; inset:0 !important; z-index:999999999 !important;
  display:none; align-items:center !important; justify-content:center !important;
  background:rgba(0,0,0,.58) !important; direction:rtl !important;
  font-family:Tahoma,Arial,sans-serif !important;
}
#roomFxSubModal .roomFxSubBox{
  width:min(92vw,360px) !important; max-height:88vh !important; overflow:auto !important;
  background:linear-gradient(180deg,#111827,#050816) !important;
  border:1px solid rgba(255,255,255,.18) !important; border-radius:14px !important;
  color:#fff !important;
  box-shadow:0 0 18px rgba(55,213,255,.40),0 0 28px rgba(255,79,216,.25) !important;
  padding:12px !important; text-align:center !important;
}
#roomFxSubModal .roomFxSubTitle{
  font-size:16px !important; font-weight:800 !important;
  margin-bottom:8px !important; color:#37d5ff !important;
}
#roomFxSubModal .roomFxSubText{
  font-size:13px !important; line-height:1.8 !important;
  margin:0 0 10px 0 !important; color:#f8fafc !important;
}
#roomFxSubModal .roomFxSubImgWrap{
  position:relative !important; width:100% !important; max-width:330px !important;
  margin:8px auto 10px auto !important;
}
#roomFxSubModal .roomFxSubImg{
  width:100% !important; max-width:330px !important; border-radius:10px !important;
  display:block !important; margin:0 auto !important;
  border:1px solid rgba(255,255,255,.16) !important;
}
#roomFxSubModal .roomFxSubArrow{
  position:absolute !important; top:50% !important; transform:translateY(-50%) !important;
  width:34px !important; height:38px !important; border:0 !important;
  border-radius:10px !important; background:rgba(0,0,0,.58) !important; color:#fff !important;
  font-size:24px !important; font-weight:900 !important; line-height:38px !important;
  text-align:center !important; cursor:pointer !important;
  box-shadow:0 0 10px rgba(55,213,255,.45),0 0 14px rgba(255,79,216,.25) !important;
  z-index:2 !important;
}
#roomFxSubModal .roomFxSubArrowRight{right:6px !important;}
#roomFxSubModal .roomFxSubArrowLeft{left:6px !important;}
#roomFxSubModal .roomFxSubClose{
  width:100% !important; height:32px !important; border:0 !important;
  border-radius:9px !important;
  background:linear-gradient(90deg,#37d5ff,#8b5cf6,#ff4fd8) !important;
  color:#fff !important; font-size:14px !important; font-weight:800 !important;
  cursor:pointer !important;
}
`;

$('style').last().append(
  Object.keys(THEMES).map(function (n) { return buildThemeCss(n, THEMES[n]); }).join('') + COMMON_CSS
);

/* ---------- 2) الإعدادات ---------- */

var roomFxActive = '';   // الثيم المفعّل حالياً
var roomFxOld = '';      // آخر روم تمت معالجته

var ROOM_FX_TARGETS = '#d0, #users, #d2, #mic, #settings, #rooms, #room, #chats, #d2bc, #muteall, #wall, #dpnl, #upro';

function themeConfig(cls) {
  return {
    cls: cls,
    btnId: 'roomFxBgBtn',
    onTxt: 'https://i.postimg.cc/XYN3zDBv/zr-aldark.png',
    offTxt: 'https://i.postimg.cc/50zMChDM/zr-aldark2.png'
  };
}

// معرّف الروم ← الثيم الخاص به (الرومات المشتركة)
var ROOM_FX_MAP = {
  '19d8bdec869x664551dx-b24n6x':  themeConfig('dddddd'),
  '90eb3c4ef4x79581b64-x-458t78':   themeConfig('hboo'),
  '1a25260e43fx83288414x-lh3cr1':  themeConfig('blcon'),
  '19d8ddfc0efxaed76487xerm8fk':   themeConfig('thahkh'),
  '19272ad48ddx0a60866-xjc7qx0':  themeConfig('aaz'),
  '192f927607cxe1ad3cc7-x-d03xls':   themeConfig('grbih'),
  '18d18c1a09dxf49767e4-x-pbr2jg':  themeConfig('famos'),
  '1a238188dbex0fec0e77-x-sh6d4b':   themeConfig('melaco')
};

var ROOM_FX_PUBLIC_BTN = { offTxt: 'https://i.postimg.cc/50zMChDM/zr-aldark2.png' };

var ROOM_FX_SUB_IMGS = [
  'https://i.postimg.cc/V6fNBL97/Gemini-Generated-Image-fc3fe7d0042a3964.jpg',
  'https://i.postimg.cc/bJyvHNHw/Gemini-Generated-Image-fc3fe7d0042a3964-(1).jpg'
];
ROOM_FX_SUB_IMGS.forEach(function (src) { new Image().src = src; }); // تحميل مسبق

var roomFxSubImgIndex = 0;

/* ---------- 3) أدوات مساعدة ---------- */

function roomFxKey(room, name) { return 'roomFx_' + room + '_' + name; }

function roomFxGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function roomFxSet(key, value) {
  try { localStorage.setItem(key, value); } catch (e) {}
}

function roomFxRemoveButtons() {
  $('#roomFxNoAdsBtn').remove();
  $('#roomFxJoinBtn').remove();
}

function roomFxResetAll() {
  $(ROOM_FX_TARGETS).removeClass('aaz grbih blcon thahkh hboo famos dddddd melaco');
  $('#d2').removeClass('noads nojoin');
}

/* ---------- 4) نافذة الاشتراك ---------- */

function roomFxEnsureSubModal() {
  if ($('#roomFxSubModal').length) return;
  $('body').append(
    '<div id="roomFxSubModal">' +
      '<div class="roomFxSubBox">' +
        '<div class="roomFxSubTitle">اشتراك مود خلفية الروم الليلية</div>' +
        '<p class="roomFxSubText">اشتراك مود الروم مع خاصية اخفاء الاعلانات واخفاء من دخل وخرج بالنسبة للعضو / أي عضو يدخل الروم.<br>عند دخول العضو للروم المشترك يستطيع ضغط زر اخفاء الاعلانات فتختفي الاعلانات المزعجة ويمارس اجتماعه بالروم، او اخفاء دخول وخروج الاعضاء بالرومات العامه لتجنب زحمة المحادثة وعند الضغط مرة ثانية يرجع كل شي مثل ماهو .. المثال في روم العامة 2 وتستطيع طلب خلفية خاصه لرومك مع تمنياتنا لكم قضاء أجمل الاوقات.</p>' +
        '<div class="roomFxSubImgWrap">' +
          '<button type="button" class="roomFxSubArrow roomFxSubArrowRight">›</button>' +
          '<img class="roomFxSubImg" src="' + ROOM_FX_SUB_IMGS[roomFxSubImgIndex] + '">' +
          '<button type="button" class="roomFxSubArrow roomFxSubArrowLeft">‹</button>' +
        '</div>' +
        '<button class="roomFxSubClose">إغلاق</button>' +
      '</div>' +
    '</div>'
  );
}

function roomFxUpdateSubImg() {
  roomFxEnsureSubModal();
  $('#roomFxSubModal .roomFxSubImg').attr('src', ROOM_FX_SUB_IMGS[roomFxSubImgIndex]);
}

function roomFxNextSubImg(step) {
  var n = ROOM_FX_SUB_IMGS.length;
  roomFxSubImgIndex = (roomFxSubImgIndex + step + n) % n;
  roomFxUpdateSubImg();
}

function roomFxShowSubModal() {
  roomFxEnsureSubModal();
  roomFxUpdateSubImg();
  $('#roomFxSubModal').css('display', 'flex');
}

$(document).on('click', '#roomFxSubModal .roomFxSubArrowRight', function (e) {
  e.preventDefault(); e.stopPropagation(); roomFxNextSubImg(1);
});
$(document).on('click', '#roomFxSubModal .roomFxSubArrowLeft', function (e) {
  e.preventDefault(); e.stopPropagation(); roomFxNextSubImg(-1);
});
$(document).on('click', '#roomFxSubModal, #roomFxSubModal .roomFxSubClose', function (e) {
  if (e.target.id === 'roomFxSubModal' || $(e.target).hasClass('roomFxSubClose')) {
    $('#roomFxSubModal').hide();
  }
});

/* ---------- 5) زر الخلفية ---------- */

function roomFxEnsureBtnCss() {
  if ($('#roomFxBtnCss').length) return;
  $('style').last().append(`
.mic{ width:47px !important; height:48px !important; }
#roomFxBtnCss{}

#roomFxBgBtn{
  width:47px !important; height:45px !important;
  margin-left:1px !important; margin-top:2px !important;
  position:relative !important; left:1px !important; padding:0 !important;
  border-radius:6px !important; background:#000 !important;
  border:1px solid rgba(255,255,255,.12) !important;
  box-shadow:
    -2px -2px 0 rgba(255,79,216,1),
    -2px -2px 10px rgba(255,79,216,.55),
    2px 2px 0 rgba(55,213,255,1),
    2px 2px 10px rgba(55,213,255,.55);
}
#roomFxBgBtn img{
  width:100% !important; height:100% !important; display:block !important;
  object-fit:cover !important; border-radius:6px !important;
}
/* زر المود الخاص بروم aaz فقط */
#roomFxBgBtn.roomFxAazModeBtn{
  display:block !important; width:190px !important; height:28px !important;
  margin:4px 0 2px 0 !important; position:relative !important; left:auto !important;
  padding:1px 6px !important; border-radius:6px !important; background:#050505 !important;
  color:#ff6bd6 !important; border:1px solid #ff4fd8 !important;
  font-size:13px !important; font-weight:800 !important; text-align:center !important;
  cursor:pointer !important;
  box-shadow:0 0 8px rgba(255,79,216,.55), inset 0 0 8px rgba(255,79,216,.10) !important;
}
`);
  // علامة حتى لا يُضاف التنسيق مرة ثانية
  $('style').last().append('<span id="roomFxBtnCss"></span>');
}

function roomFxSetBgBtnIcon(cfg, isOn) {
  if (cfg && cfg.cls === 'aaz') {
    $('#roomFxBgBtn').addClass('roomFxAazModeBtn').text(isOn ? 'اطفاء المود' : 'تشغيل المود');
    return;
  }
  var src = isOn ? cfg.onTxt : cfg.offTxt;
  $('#roomFxBgBtn').removeClass('roomFxAazModeBtn').html('<img src="' + src + '">');
}

// في روم aaz يوضع الزر تحت أزرار الإعدادات بدل شريط المايك
function roomFxPlaceAazBgBtn() {
  roomFxPlaceNoAdsBtnOnce();
  roomFxPlaceJoinBtn();
  var join = $('#roomFxJoinBtn');
  if (!join.length) return false;
  if (!$('#roomFxBgBtn').length) join.after('<button id="roomFxBgBtn" type="button"></button>');
  else $('#roomFxBgBtn').insertAfter(join);
  $('#roomFxBgBtn').addClass('roomFxAazModeBtn');
  return true;
}

// يضع الزر داخل شريط المايك
function roomFxPutBtnInMic() {
  if (!$('#roomFxBgBtn').length) $('#mic').append('<button id="roomFxBgBtn"></button>');
  else if ($('#mic').length && !$('#roomFxBgBtn').parent().is('#mic')) $('#roomFxBgBtn').appendTo('#mic');
}

// زر الرومات المشتركة
function roomFxInitBgBtn(cfg) {
  roomFxEnsureBtnCss();
  if (cfg && cfg.cls === 'aaz') {
    roomFxPlaceAazBgBtn();
  } else {
    roomFxPutBtnInMic();
    $('#roomFxBgBtn').removeClass('roomFxAazModeBtn');
  }
  var isOn = roomFxGet(roomFxKey(myroom, 'bg')) === '1';
  $(ROOM_FX_TARGETS).toggleClass(cfg.cls, isOn);
  roomFxSetBgBtnIcon(cfg, isOn);
}

// زر الرومات غير المشتركة (يفتح نافذة الاشتراك)
function roomFxInitPublicBgBtn() {
  roomFxEnsureBtnCss();
  roomFxPutBtnInMic();
  $('#roomFxBgBtn').removeClass('roomFxAazModeBtn')
    .html('<img src="' + ROOM_FX_PUBLIC_BTN.offTxt + '">');
}

/* ---------- 6) زر إخفاء الإعلانات وزر الدخول/الخروج ---------- */

function roomFxPlaceNoAdsBtnOnce() {
  if ($('#roomFxNoAdsBtn').length) return true;
  var anchor = $('#settings button.border.btn.mini.btn-success.hand.fl').first();
  if (!anchor.length) return false;
  anchor.before('<button id="roomFxNoAdsBtn" style="display:inline-block;width:170px;margin-top:2px;margin-bottom:2px;padding:2px 6px;height:28px;border-radius:6px;background:linear-gradient(90deg,#37d5ff,#8b5cf6,#ff4fd8);background-size:200% 200%;color:#ffffff;border:1px solid rgba(255,255,255,.25);font-size:13px;font-weight:700;text-align:center;cursor:pointer;box-shadow:0 0 8px rgba(55,213,255,.5),0 0 12px rgba(139,92,246,.4);transition:.3s;">اخفاء الاعلانات بالنسبة لي</button>');
  return true;
}

function roomFxApplyNoAdsState() {
  var hidden = roomFxGet(roomFxKey(myroom, 'noads')) === '1';
  $('#d2').toggleClass('noads', hidden);
  $('#roomFxNoAdsBtn').text(hidden ? '✅ تم الإخفاء بالنسبة لي' : 'اخفاء الاعلانات بالنسبة لي');
}

function roomFxPlaceJoinBtn() {
  if ($('#roomFxJoinBtn').length || !$('#roomFxNoAdsBtn').length) return;
  $('#roomFxNoAdsBtn').after('<button id="roomFxJoinBtn" style="display:inline-block;width:190px;margin-top:4px;padding:1px 6px;height:28px;border-radius:6px;background:linear-gradient(90deg,#37d5ff,#8b5cf6,#ff4fd8);color:#fff;border:1px solid rgba(255,255,255,.25);font-size:13px;font-weight:700;">حجب الدخول والخروج بالنسبة لي</button>');
}

function roomFxApplyJoin() {
  var hidden = roomFxGet(roomFxKey(myroom, 'nojoin')) === '1';
  $('#d2').toggleClass('nojoin', hidden);
  $('#roomFxJoinBtn').text(hidden ? '✅ تم الحجب بالنسبة لي' : 'حجب الدخول والخروج بالنسبة لي');
}

function roomFxInitNoAdsBtn() {
  roomFxPlaceNoAdsBtnOnce();
  roomFxApplyNoAdsState();
  roomFxPlaceJoinBtn();
  roomFxApplyJoin();
}

/* ---------- 7) التبديل حسب الروم ---------- */

function toggleRoomFxStyles() {
  var cfg = ROOM_FX_MAP[myroom] || null;
  if (cfg) {
    if (roomFxActive !== cfg.cls) {
      roomFxActive = cfg.cls;
      roomFxResetAll();
      roomFxRemoveButtons();
    }
    roomFxInitBgBtn(cfg);
    roomFxInitNoAdsBtn();
  } else {
    roomFxActive = '';
    roomFxResetAll();
    roomFxRemoveButtons();
    roomFxSet(roomFxKey(myroom, 'noads'), '0');
    roomFxSet(roomFxKey(myroom, 'nojoin'), '0');
    roomFxInitPublicBgBtn();
  }
}

/* ---------- 8) أحداث الأزرار ---------- */

$(document).on('click', '#roomFxBgBtn', function () {
  var cfg = ROOM_FX_MAP[myroom];
  if (!cfg) { roomFxShowSubModal(); return; }
  var turnOn = !$(ROOM_FX_TARGETS).hasClass(cfg.cls);
  $(ROOM_FX_TARGETS).toggleClass(cfg.cls, turnOn);
  roomFxSetBgBtnIcon(cfg, turnOn);
  roomFxSet(roomFxKey(myroom, 'bg'), turnOn ? '1' : '0');
});

$(document).on('click', '#roomFxNoAdsBtn', function () {
  var hide = !$('#d2').hasClass('noads');
  roomFxSet(roomFxKey(myroom, 'noads'), hide ? '1' : '0');
  $('#d2').toggleClass('noads', hide);
  $('#roomFxNoAdsBtn').text(hide ? '✅ تم الإخفاء بالنسبة لي' : 'اخفاء الاعلانات بالنسبة لي');
});

$(document).on('click', '#roomFxJoinBtn', function () {
  var hide = !$('#d2').hasClass('nojoin');
  roomFxSet(roomFxKey(myroom, 'nojoin'), hide ? '1' : '0');
  roomFxApplyJoin();
});

/* ---------- 9) المراقبة التلقائية ---------- */

(function () {
  var timer = null;
  var busy = false;
  var WATCH = '#settings,#mic,#d2,#room,#rooms';
  var WATCH_ADDED = WATCH + ',#roomFxBgBtn,#roomFxNoAdsBtn,#roomFxJoinBtn';

  function refresh() {
    if (busy) return;
    busy = true;
    try {
      if (typeof myroom === 'undefined') return;
      if (myroom !== roomFxOld) {
        // انتقل المستخدم إلى روم آخر
        roomFxOld = myroom;
        roomFxResetAll();
        roomFxRemoveButtons();
        toggleRoomFxStyles();
      } else if (ROOM_FX_MAP[myroom]) {
        // نفس الروم المشترك: أعد ما اختفى
        if (!$('#roomFxBgBtn').length) roomFxInitBgBtn(ROOM_FX_MAP[myroom]);
        if ($('#settings').length && !$('#roomFxNoAdsBtn').length) {
          roomFxInitNoAdsBtn();
        } else {
          roomFxApplyNoAdsState();
          roomFxPlaceJoinBtn();
          roomFxApplyJoin();
        }
      } else {
        roomFxResetAll();
        roomFxRemoveButtons();
        if (!$('#roomFxBgBtn').length) roomFxInitPublicBgBtn();
      }
    } catch (err) {
      if (window.console) console.warn('roomFx observer error:', err);
    } finally {
      busy = false;
    }
  }

  // تأخير 50 مللي ثانية لتجميع التغييرات المتتالية
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(refresh, 50);
  }

  refresh();

  new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var target = mutations[i].target;
      if (target === document.body ||
          $(target).closest(WATCH).length ||
          $(mutations[i].addedNodes).filter(WATCH_ADDED).length ||
          $(mutations[i].addedNodes).find(WATCH_ADDED).length) {
        schedule();
        break;
      }
    }
  }).observe(document.body, { childList: true, subtree: true });

  window.roomFxRefresh = refresh;
}());
