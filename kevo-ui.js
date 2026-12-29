(function(){
var CSS="html[data-kv=admin][data-theme=light],html[data-kv=admin][data-theme=light] body{background:#f6f2e7;color:#1f1a0e}html[data-kv=admin][data-theme=light] .box{background:#fff;border-color:#dcc98f}html[data-kv=admin][data-theme=light] input{background:#fffdf7;color:#1f1a0e;border-color:#d8cba4}html[data-kv=admin][data-theme=light] .link,html[data-kv=admin][data-theme=light] h3{color:#7a5600}html[data-kv=admin][data-theme=light] .link{background:none}html[data-kv=admin][data-theme=light] button.off{color:#1f1a0e;border-color:#c9ad62}html[data-kv=admin][data-theme=light] small{color:#6b6350}html[data-kv=admin][data-theme=light] .issue{color:#a8320c}html[data-kv=admin][data-theme=light] .fine{color:#1c6b2a}html[data-kv=admin][dir=ltr] .tools input{direction:ltr}html[data-kv=cust][data-theme=light],html[data-kv=cust][data-theme=light] body{color:#1f1a0e;background-color:#f6f2e7}html[data-kv=cust][data-theme=light] body{background:radial-gradient(ellipse 80% 40% at 50% 100%,rgba(242,169,0,.18),transparent),linear-gradient(transparent,#f6f2e7) top/100% 640px no-repeat,repeating-conic-gradient(from 0deg at 50% 0,rgba(196,139,0,.11) 0 3deg,transparent 3deg 12deg) top/100% 640px no-repeat,#f6f2e7}html[data-kv=cust][data-theme=light] h1{color:#6b4a00}html[data-kv=cust][data-theme=light] p,html[data-kv=cust][data-theme=light] ol span,html[data-kv=cust][data-theme=light] .row small{color:#645c49}html[data-kv=cust][data-theme=light] .frame{background:rgba(255,255,255,.94);border-color:#dcc98f}html[data-kv=cust][data-theme=light] input,html[data-kv=cust][data-theme=light] ol li,html[data-kv=cust][data-theme=light] details,html[data-kv=cust][data-theme=light] .note{background:#fffdf7;color:#1f1a0e;border-color:#ddcfa6}html[data-kv=cust][data-theme=light] input{border-color:#d8cba4}html[data-kv=cust][data-theme=light] ol li,html[data-kv=cust][data-theme=light] details{border-color:#e6dabb}html[data-kv=cust][data-theme=light] ol li.on{border-color:#c48b00}html[data-kv=cust][data-theme=light] ol li:before,html[data-kv=cust][data-theme=light] button[aria-pressed=true]{background:#fff0c2;color:#6b4a00}html[data-kv=cust][data-theme=light] ol li.on:before{background:#f2a900;color:#140e00}html[data-kv=cust][data-theme=light] button,html[data-kv=cust][data-theme=light] a,html[data-kv=cust][data-theme=light] #code{color:#7a5600}html[data-kv=cust][data-theme=light] .main,html[data-kv=cust][data-theme=light] a.main{color:#140e00}html[data-kv=cust][data-theme=light] .row,html[data-kv=cust][data-theme=light] #acc{border-color:#e6dabb}html[data-kv=cust][data-theme=light] #msg{color:#1f1a0e}html[data-kv=cust][dir=ltr] h2,html[data-kv=cust][dir=ltr] .row,html[data-kv=cust][dir=ltr] ol,html[data-kv=cust][dir=ltr] details,html[data-kv=cust][dir=ltr] .note,html[data-kv=cust][dir=ltr] .row b{text-align:left}html[data-kv=cust][dir=ltr] .note{border-right:0;border-left:3px solid #ffcf4d}";
var D={
'ما فيه إيميلات غير مربوطة':'No unlinked emails','اربط الإيميل':'Link the email','انحفظ ✅':'Saved ✅',
'ما قدرت أوصل لقوقل درايف. اسمح للصفحة تستخدمه من الإعدادات وبعدين اضغط تحديث.':'Could not reach Google Drive. Allow the page to use it in settings, then press Refresh.','ما لقيت ملفات حسابات. تأكد إن قوقل درايف المربوط هو اللي فيه الملفات.':'No account files found. Make sure the connected Google Drive holds the files.','افتح الصفحة من داخل Claude وانت مسجل بحسابك عشان تقرأ الملفات.':'Open this page inside Claude, signed in, to read the files.',
'لحظة...':'One moment...','صار خلل، حدّث الصفحة.':'Something went wrong, refresh the page.','المتجر':'Store',
'استلام حسابك':'Get your account','اسم المستخدم وكلمة المرور وكود الدخول في مكان واحد.':'Username, password and login code in one place.','حساباتك':'Your accounts','رقم الجوال':'Mobile number','رقم الطلب':'Order number','رقم الجوال 05xxxxxxxx':'Mobile number 05xxxxxxxx','رقم أي طلب':'Any order number','عرض حساباتي':'Show my accounts','اختر الحساب:':'Choose the account:','اسم المستخدم':'Username','كلمة المرور':'Password','نسخ':'Copy','إظهار':'Show','إخفاء':'Hide','تم':'Done','تم النسخ':'Copied','انسخه يدوي':'Copy manually','انسخ يدويًا':'Copy manually',
'سجّل دخول في ستيم بهذي البيانات، وإذا طلب منك كود ارجع هنا واضغط الزر.':'Sign in to Steam with these details. If it asks for a code, come back and press the button.','اطلب كود الدخول':'Get login code','كيف تستلم حسابك؟':'How to get your account','ادخل ببيانات طلبك':'Enter your order details','رقم جوالك ورقم أي طلب من متجر KEVO.':'Your mobile number and any KEVO order number.','سجّل دخول في ستيم':'Sign in to Steam','انسخ اسم المستخدم وكلمة المرور، وإذا طلب ستيم كود اضغط "اطلب كود الدخول".':'Copy the username and password. If Steam asks for a code, press "Get login code".','الصق الكود':'Paste the code','اكتبه في ستيم خلال دقايق قبل ما ينتهي.':'Type it in Steam within a few minutes, before it expires.',
'أسئلة شائعة':'FAQ','ضغطت الزر وما طلع كود':'I pressed the button and got no code','سجّل دخول في ستيم أول، انتظر دقيقة، ثم اضغط الزر مرة ثانية.':'Sign in to Steam first, wait a minute, then press the button again.','خلصت أكوادي':'I used all my codes','تواصل مع الدعم ونعيد لك العدد.':'Contact support and we will reset your count.','حسابي ما طلع':'My account does not show','تأكد إن رقم الجوال هو اللي في الطلب، وإذا ما زبط تواصل مع الدعم.':'Make sure the mobile number matches the order. If it still fails, contact support.','ألعاب ثانية من KEVO':'More games from KEVO','تواصل مع الدعم واتساب':'Contact support on WhatsApp','زيارة المتجر':'Visit the store','غير متوفر':'Not available',
'اكتب رقم الجوال ورقم الطلب.':'Enter your mobile number and order number.','أكمل التحقق «أنا مو روبوت» ثم اضغط مرة ثانية.':'Complete the “I am not a robot” check, then press again.','تحقق «أنا مو روبوت»: الصق المفتاح السري من Cloudflare':'“I am not a robot” check: paste the Cloudflare secret key','المفتاح السري':'Secret key','فعّل التحقق':'Turn check on','إيقاف تحقق «أنا مو روبوت»':'Turn off “I am not a robot” check','انطفى تحقق «أنا مو روبوت».':'“I am not a robot” check is off.','اشتغل تحقق «أنا مو روبوت» ✅':'“I am not a robot” check is on ✅','المفتاح غلط. انسخ Secret Key من Cloudflare وجرّب مرة ثانية.':'Wrong key. Copy the Secret Key from Cloudflare and try again.','ما قدرت أتأكد من المفتاح، جرّب بعد شوي.':'Could not check the key, try again shortly.','وصلت حد الرموز لليوم، جرّب بكرة أو تواصل مع الدعم.':"You reached today's code limit. Try tomorrow or contact support.",'غير مسموح. ادخل بالإيميل الأساسي للمتجر.':'Not allowed. Sign in with the main store email.','طلب غير معروف.':'Unknown request.','حسابك تم استخدامه وانتهى وقت استلامه، تواصل مع الدعم.':'Your account was already used and its pickup period has ended. Contact support.','إرسال الرموز متوقف اليوم، تواصل مع الدعم واتساب.':'Codes cannot be sent any more today. Contact support on WhatsApp.','انتهت الجلسة، حدّث الصفحة وأدخل بياناتك من جديد.':'Session expired. Refresh the page and enter your details again.','حسابك لسا ما تفعّل له استلام الكود، تواصل مع الدعم.':'Code delivery is not enabled for this account yet, contact support.','خلصت أكوادك لهذا الحساب، تواصل مع الدعم.':'No codes left for this account, contact support.','سجّل دخول في ستيم من جديد، ثم اضغط بعد دقيقة.':'Sign in to Steam again, then press after a minute.','صار خلل، حاول بعد شوي أو تواصل مع الدعم.':'Something went wrong, try later or contact support.','ما لقينا طلب مدفوع بهذي البيانات.':'No paid order found with these details.','ما وصل كود جديد. سجّل دخول في ستيم، وانتظر دقيقة، ثم اضغط مرة ثانية.':'No new code yet. Sign in to Steam, wait a minute, then press again.','محاولات كثيرة، جرّب بعد ساعة.':'Too many attempts, try again in an hour.','صار خلل، حاول مرة ثانية.':'Something went wrong, try again.',
'سجّل دخولك بحساب المتجر':'Sign in with the store account','انتهت الجلسة، سجّل دخولك مرة ثانية':'Session expired, sign in again','أفحص كل الإيميلات، تاخذ أقل من دقيقة...':'Checking all emails, under a minute...','ما تم الفحص، اضغط «حدّث الكل» مرة ثانية.':'Check failed, press "Refresh all" again.','انفصل ربط الإيميل، أعد ربطه':'Email link is broken, link it again','ما قدرت أفحص الربط، حدّث مرة ثانية':'Could not check the link, refresh again','اسم المستخدم في الملف غير المحفوظ':'Username in the file differs from the saved one','كلمة المرور في الملف غير المحفوظة':'Password in the file differs from the saved one','ما انقرأ الملف، تأكد من اسم المستخدم وكلمة المرور فيه':'Could not read the file, check its username and password','ما له ملف، حط رابطه':'No file, add its link','ناقص اسم المستخدم أو كلمة المرور':'Username or password missing','ما تم، حاول مرة ثانية.':'Failed, try again.','حدّث الكل':'Refresh all','+ ربط إيميل جديد':'+ Link a new email','+ ربط إيميل':'+ Link email','ابحث باسم اللعبة أو الإيميل':'Search by game or email','بحث':'Search','الكل':'All','مشترك':'Shared','خاص':'Private','خروج':'Sign out','كل المربوطة تمام ✅':'All linked accounts are fine ✅','الإيميل':'Email','ما انضاف':'Not added','ما هو في جدول المنتجات':'Not in the products sheet','مطابق للملف ✅':'Matches the file ✅','أعد ربطه':'Link again','اعتمد اللي في الملف':'Use the file values','افتح الملف للتعديل':'Open file to edit','جرّب الكود':'Test code','حفظ':'Save','تغيير':'Change','رابط ملف الحساب':'Account file link',
'بيانات حسابات':'Account data','عرض المزيد':'Show more','المزيد':'More','جدول البيانات':'Data table','إظهار الألعاب':'Show games','تأكيد':'Confirm','رمز التحقق':'Verification code','رجوع':'Back','أرسلنا رمز التحقق على إيميلك، إذا ما لقيته تأكد من البريد المزعج.':'We emailed you a verification code. If you can’t find it, check your spam folder.','الرمز غلط.':'Wrong code.','رمز غلط 5 مرات، ارجع وأدخل بياناتك من جديد.':'Wrong code 5 times. Go back and enter your details again.','انتهى الرمز، ارجع وأدخل بياناتك من جديد.':'Code expired. Go back and enter your details again.','أرسلنا لك 3 رموز، جرّب بعد ساعة.':'We sent you 3 codes. Try again in an hour.','حسابك ما عليه إيميل، تواصل مع الدعم واتساب عشان نضيفه.':'Your account has no email. Contact support on WhatsApp to add one.','إخفاء الألعاب':'Hide games','الشروحات':'Tutorials','إغلاق':'Close','شغّل الشرح':'Play video','افتح في يوتيوب':'Open on YouTube','شرح الحساب الأونلاين':'Online account guide','شرح الحساب الأوفلاين':'Offline account guide','تحديث':'Refresh','كل الحسابات':'All accounts','غير مستخدم':'Unused','ابحث باسم اللعبة':'Search by game','لحظة، أقرأ ملفاتك...':'One moment, reading your files...','ما انقرأ':'Could not read','تعذرت قراءة الملف، اضغط تحديث':'Could not read the file, press Refresh','جاري القراءة...':'Reading...',
"+ منتج جديد":"+ New product","منتج جديد":"New product","إيميل الحساب":"Account email","اسم المنتج":"Product name","نوع الحساب":"Account type","السعر الأساسي":"Regular price","السعر بعد الخصم":"Sale price","عبّ كل الخانات، كلها إجبارية.":"Fill in every field, all are required.","سعر التكلفة":"Cost price","الألعاب المشمولة (كل لعبة بسطر)":"Included games (one per line)","صورة اللعبة":"Game image","ارفع صورة اللعبة.":"Upload the game image.","أحفظ... لا تقفل الصفحة":"Saving... keep this page open","افتح المنتج في سلة":"Open the product in Salla","افتح ملف الحساب":"Open the account file","ما وصلني رد. شيّك منتجات سلة قبل ما تعيد.":"No reply. Check Salla products before retrying."
};
var P=[[/^(.*): تم استخدام هذا الحساب$/,'$1: this account was already used'],[/^غير مربوط \((\d+)\)$/,'Unlinked ($1)'],[/^رقم (\d+)$/,'No. $1'],[/^ما قدرت أوصل لقوقل درايف\..*\(([^)]*)\)$/,'Could not reach Google Drive. Allow the page to use it in settings, then press Refresh. ($1)'],[/^يحتاج منك \((\d+)\)$/,'Needs you ($1)'],[/^تمام \((\d+)\)$/,'OK ($1)'],[/^المربوطة \((\d+)\)$/,'Linked ($1)'],[/^إيميلات ما انربطت \((\d+)\)$/,'Unlinked emails ($1)'],[/^اعتمد اللي في الملفات \((\d+)\)$/,'Use file values ($1)'],[/^إيميلات غير مستخدمة \((\d+)\)$/,'Unused emails ($1)'],[/^قرأت (\d+) من (\d+)\.\.\.$/,'Read $1 of $2...'],[/^(\d+) حساب: مشترك (\d+)، خاص (\d+)\. وغير مستخدم: (\d+)(?:\. فيه (\d+) يحتاج تشيّك عليه)?$/,function(m,a,s,p,u,b){return a+' accounts: '+s+' shared, '+p+' private. Unused: '+u+(b?'. '+b+' need checking':'')}],[/^الباقي لك لهذا الحساب: (\d+)$/,'Codes left for this account: $1'],[/^لكل حساب (\d+) أكواد، فلا تطلب الكود إلا وستيم ينتظره\.$/,'Each account has $1 codes, so only request one when Steam is waiting for it.']];
function tr(s){var k=s.trim();if(!k)return s;var o=D[k];if(o===undefined)for(var i=0;i<P.length;i++)if(P[i][0].test(k)){o=k.replace(P[i][0],P[i][1]);break}return o===undefined?s:s.replace(k,function(){return o})}
var lang='ar',theme='dark';
try{lang=localStorage.getItem('kevo-lang')||lang;theme=localStorage.getItem('kevo-theme')||theme}catch(e){}
function save(){try{localStorage.setItem('kevo-lang',lang);localStorage.setItem('kevo-theme',theme)}catch(e){}}
function set(n,key,cur,write){n.__k=n.__k||{};var m=n.__k[key];if(!m||m.out!==cur)m=n.__k[key]={src:cur};m.out=lang==='en'?tr(m.src):m.src;if(m.out!==cur)write(m.out)}
function node(n){
  if(n.nodeType===3){if(n.parentNode&&!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))set(n,'t',n.nodeValue,function(v){n.nodeValue=v});return}
  if(n.nodeType!==1||n.id==='kv-bar')return;
  ['placeholder','aria-label','alt'].forEach(function(a){if(n.hasAttribute(a))set(n,a,n.getAttribute(a),function(v){n.setAttribute(a,v)})});
  for(var c=n.firstChild;c;c=c.nextSibling)node(c);
}
function btn(t,f){var b=document.createElement(f?'button':'a');b.type='button';b.textContent=t;if(f)b.onclick=f;return b}
// الحركة الناعمة: لو الجهاز مفعّل تقليل الحركة تصير تلاشي خفيف بدون تكبير ولا تحريك
var EASE='cubic-bezier(.22,1,.36,1)';
function calm(){return !Element.prototype.animate}
function less(){return window.matchMedia('(prefers-reduced-motion: reduce)').matches}
function smooth(f){if(calm()||!document.startViewTransition)f();else document.startViewTransition(f)}
function motion(){
  // الأسئلة الشائعة تنفتح وتنقفل بالتدريج
  document.addEventListener('click',function(e){
    var s=e.target.closest&&e.target.closest('summary');if(!s||calm())return;
    var d=s.parentNode;
    e.preventDefault();
    var from=d.offsetHeight;if(d.kvA)d.kvA.cancel();
    var open=!d.open||d.kvC;d.style.boxSizing='border-box';d.open=open;var to=d.offsetHeight;d.open=true;d.kvC=!open;
    d.style.overflow='hidden';
    d.kvA=d.animate({height:[from+'px',to+'px']},{duration:320,easing:EASE});
    var p=s.nextElementSibling;if(p)p.animate(open?[{opacity:0},{opacity:1}]:[{opacity:1},{opacity:0}],{duration:320,easing:'ease'});
    d.kvA.onfinish=function(){d.open=open;d.kvC=false;d.kvA=null;d.style.overflow='';d.style.boxSizing=''};
  });
  // «عرض المزيد»: الألعاب الجديدة تطلع وحدة ورا الثانية
  document.addEventListener('click',function(e){
    if(calm()||!(e.target.closest&&e.target.closest('button')))return;
    var hid=[].filter.call(document.querySelectorAll('.games a'),function(a){return !a.offsetWidth});
    if(!hid.length)return;
    setTimeout(function(){hid.filter(function(a){return a.offsetWidth}).forEach(function(a,i){
      a.animate(less()?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'translateY(18px) scale(.95)'},{opacity:1,transform:'none'}],{duration:420,delay:i*55,easing:EASE,fill:'backwards'});
    })},0);
  },true);
}
// أي شي يظهر أو يتغير يطلع بنعومة (مع تقليل الحركة: تلاشي فقط)
function soft(kv){
  function into(e){if(calm()||!e.animate)return;e.animate(less()?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:340,easing:EASE})}
  window.kvIn=into;window.kvSmooth=smooth;
  // فتح وإغلاق قائمة بالتدريج
  window.kvToggle=function(e,show){
    var from=e.hidden?0:e.getBoundingClientRect().height;
    if(e.kvA){e.kvA.cancel();e.kvA=null}
    if(calm()){e.hidden=!show;return}
    e.hidden=false;var top=getComputedStyle(e).marginTop,to=show?e.getBoundingClientRect().height:0;
    e.style.overflow='hidden';
    // الفتح والإغلاق يتحرك حتى مع تقليل الحركة، مثل الأسئلة الشائعة
    var a=e.kvA=e.animate([{height:from+'px',marginTop:from?top:'0px',opacity:from?1:0},{height:to+'px',marginTop:show?top:'0px',opacity:show?1:0}],{duration:320,easing:EASE,fill:'forwards'});
    a.onfinish=function(){e.hidden=!show;a.cancel();e.kvA=null;e.style.overflow=''};
  };
  new MutationObserver(function(l){l.forEach(function(m){
    var t=m.target;
    if(m.type==='attributes'){if(m.oldValue!==null&&!t.hidden&&!t.kvA&&!(t.closest&&t.closest('.games')))into(t);return}
    if(kv!=='cust'||!m.addedNodes.length)return;
    if(t.id==='code'||t.id==='msg'){into(t);return}
    [].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&(t.id==='list'||n.id==='otp'||n.id==='bg'))into(n)});
  })}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden'],attributeOldValue:true});
}
// الشروحات: أي مقطع جديد ينضاف سطر هنا
var VIDEOS=[['bShLVTqCLlk','شرح الحساب الأوفلاين','2:04'],['wELy48kQdlE','شرح الحساب الأونلاين','2:15']];
var VCSS='#kv-tut{position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.82);overflow:auto;padding:20px 12px;box-sizing:border-box;font-family:Tajawal,system-ui,sans-serif}#kv-tut .in{max-width:760px;margin:0 auto;background:#0d0b07;color:#f4ecd8;border:1px solid #6b5220;border-radius:18px 4px;padding:16px}#kv-tut header{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}#kv-tut h2{margin:0;font-size:22px;color:#ffcf4d}#kv-tut .list{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}#kv-tut article{border:1px solid #3d3118;border-radius:12px;overflow:hidden;text-align:center}#kv-tut .frame{position:relative;aspect-ratio:16/9;background:#000}#kv-tut .frame>*{position:absolute;inset:0;width:100%;height:100%;border:0}#kv-tut .play{cursor:pointer;background:#1a150a center/cover;padding:0}#kv-tut .play span{display:inline-block;width:58px;height:58px;line-height:58px;border-radius:50%;background:linear-gradient(135deg,#ffe08a,#f2a900);color:#140e00;font-size:22px}#kv-tut .play small{position:absolute;bottom:6px;left:6px;background:#000;color:#fff;border-radius:6px;padding:2px 6px;font-size:12px}#kv-tut h3{margin:10px 8px 8px;font-size:16px}#kv-tut .yt,#kv-tut .x{display:inline-block;font:600 14px/1 Tajawal,system-ui,sans-serif;padding:9px 14px;border-radius:999px;border:1px solid #6b5220;background:none;color:#ffcf4d;text-decoration:none;cursor:pointer}#kv-tut .yt{margin-bottom:12px}html[data-theme=light] #kv-tut .in{background:#fff;color:#1f1a0e;border-color:#dcc98f}html[data-theme=light] #kv-tut h2,html[data-theme=light] #kv-tut .yt,html[data-theme=light] #kv-tut .x{color:#6b4a00}html[data-theme=light] #kv-tut article{border-color:#e8dcb4}';
function make(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
function tutorials(from){
  if(document.getElementById('kv-tut'))return;
  var st=make('style');st.textContent=VCSS;
  var box=make('div');box.id='kv-tut';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','الشروحات');
  var inner=make('div','in'),head=make('header'),x=make('button','x','إغلاق'),list=make('div','list');
  x.type='button';head.appendChild(make('h2','','الشروحات'));head.appendChild(x);inner.appendChild(head);inner.appendChild(list);box.appendChild(inner);
  VIDEOS.forEach(function(v){
    var card=make('article'),frame=make('div','frame'),play=make('button','play');
    play.type='button';play.setAttribute('aria-label','شغّل الشرح');play.style.backgroundImage='url(https://i.ytimg.com/vi/'+v[0]+'/hqdefault.jpg)';
    play.appendChild(make('span','','▶'));play.appendChild(make('small','',v[2]));
    play.onclick=function(){
      // مقطع واحد يشتغل بالمرة
      [].forEach.call(list.querySelectorAll('iframe'),function(f){f.parentNode.replaceChild(f.kvPlay,f)});
      var f=make('iframe');f.kvPlay=play;f.title=v[1];f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
      f.src='https://www.youtube-nocookie.com/embed/'+v[0]+'?autoplay=1&playsinline=1&rel=0';frame.replaceChild(f,play);
    };
    var yt=make('a','yt','افتح في يوتيوب');yt.href='https://www.youtube.com/watch?v='+v[0];yt.target='_blank';yt.rel='noopener';
    frame.appendChild(play);card.appendChild(frame);card.appendChild(make('h3','',v[1]));card.appendChild(yt);list.appendChild(card);
  });
  var closing=false;
  // تكبر من مكان الزر وترجع له
  function play(back){
    var a=from.getBoundingClientRect(),b=inner.getBoundingClientRect();
    inner.style.transformOrigin=(a.left+a.width/2-b.left)+'px '+(a.top+a.height/2-b.top)+'px';
    var k=less()?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'scale(.35)'},{opacity:1,transform:'none'}],o={duration:back?260:420,easing:EASE,direction:back?'reverse':'normal',fill:'both'};
    box.animate([{opacity:0},{opacity:1}],o);
    return inner.animate(k,o);
  }
  function done(){box.remove();st.remove();document.body.style.overflow='';from.focus()}
  function close(){
    if(closing)return;closing=true;document.removeEventListener('keydown',key);
    if(calm()){done();return}
    [].forEach.call(list.querySelectorAll('iframe'),function(f){f.parentNode.replaceChild(f.kvPlay,f)});
    play(true).onfinish=done;
  }
  function key(e){if(e.key==='Escape')close()}
  x.onclick=close;box.onclick=function(e){if(e.target===box)close()};document.addEventListener('keydown',key);
  document.head.appendChild(st);document.body.appendChild(box);document.body.style.overflow='hidden';if(!calm())play(false);x.focus();
}
function boot(){
  var st=document.createElement('style');
  st.textContent='#kv-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;width:100%;box-sizing:border-box;padding:12px 12px 0;direction:ltr}#kv-bar>*{unicode-bidi:plaintext;text-align:center;box-sizing:border-box}#kv-bar>#kv-shop{min-width:122px}#kv-bar>#kv-vid{min-width:108px}#kv-bar>#kv-th,#kv-bar>#kv-lg{min-width:86px}#kv-bar>#kv-wa{box-sizing:border-box;width:44px!important;min-width:44px!important;height:36px!important;padding:0!important;border:0!important;border-radius:999px!important;font-size:0!important;background:#25D366 url(data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27%23fff%27%3E%3Cpath%20d%3D%27M17.472%2014.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94%201.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198%200-.52.074-.792.372-.272.297-1.04%201.016-1.04%202.479%200%201.462%201.065%202.875%201.213%203.074.149.198%202.096%203.2%205.077%204.487.709.306%201.262.489%201.694.625.712.227%201.36.195%201.871.118.571-.085%201.758-.719%202.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421%207.403h-.004a9.87%209.87%200%2001-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86%209.86%200%2001-1.51-5.26c.001-5.45%204.436-9.884%209.888-9.884%202.64%200%205.122%201.03%206.988%202.898a9.825%209.825%200%20012.893%206.994c-.003%205.45-4.437%209.884-9.885%209.884m8.413-18.297A11.815%2011.815%200%200012.05%200C5.495%200%20.16%205.335.157%2011.892c0%202.096.547%204.142%201.588%205.945L.057%2024l6.305-1.654a11.882%2011.882%200%20005.683%201.448h.005c6.554%200%2011.89-5.335%2011.893-11.893a11.821%2011.821%200%2000-3.48-8.413Z%27%2F%3E%3C%2Fsvg%3E) center/21px 21px no-repeat!important}#kv-bar>#kv-wa>*{display:none!important}#kv-bar>#kv-shop{order:1}#kv-bar>#kv-vid{order:2}#kv-bar>#kv-wa{order:3}#kv-bar>#kv-th{order:4;margin-inline-start:auto}#kv-bar>#kv-lg{order:5}@media(max-width:420px){#kv-bar>#kv-shop,#kv-bar>#kv-vid,#kv-bar>#kv-th,#kv-bar>#kv-lg{font-size:13px;padding:9px 10px}}@media(max-width:480px){html[data-kv] #kv-bar::after{content:"";order:4;flex-basis:100%}html[data-kv] #kv-bar>#kv-wa{order:2}html[data-kv] #kv-bar>#kv-th{order:3}html[data-kv] #kv-bar>#kv-vid{order:5}html[data-kv] #kv-bar>#kv-lg{order:6;margin-inline-start:auto}}#kv-bar>*{font:600 14px/1 Tajawal,system-ui,sans-serif;padding:10px 14px;border-radius:999px;border:1px solid #6b5220;background:#0d0b07;color:#ffcf4d;cursor:pointer;text-decoration:none}#kv-bar>a{background:linear-gradient(135deg,#ffe08a,#f2a900);color:#140e00;border-color:transparent}html[data-theme=light] #kv-bar>button{background:#fff;color:#6b4a00;border-color:#dcc98f}#kv-bar>:focus-visible{outline:2px solid #f2a900;outline-offset:2px}#kv-bar>*{transition:transform .22s cubic-bezier(.22,1,.36,1),filter .22s,background-color .35s,color .35s,border-color .35s}#kv-bar>*:hover{transform:translateY(-2px);filter:brightness(1.12)}#kv-bar>*:active{transform:scale(.93)}::view-transition-old(root),::view-transition-new(root){animation-duration:.45s}@media(prefers-reduced-motion:reduce){#kv-bar>*:hover,#kv-bar>*:active{transform:none}}';
  var kv=document.getElementById('steps')?'cust':document.getElementById('g')?'admin':'';if(kv){document.documentElement.setAttribute('data-kv',kv);st.textContent+=CSS}
  document.head.appendChild(st);
  var bar=document.createElement('div');bar.id='kv-bar';
  var th=btn('',function(){theme=theme==='dark'?'light':'dark';save();smooth(apply)});
  var lg=btn('',function(){lang=lang==='ar'?'en':'ar';save();smooth(apply)});
  var shop=btn('');shop.href='https://kevoplus.com';shop.target='_blank';shop.rel='noopener';
  th.id='kv-th';lg.id='kv-lg';shop.id='kv-shop';
  var vid=kv?btn('',function(){tutorials(vid)}):null;if(vid)vid.id='kv-vid';
  // صفحة العميل تضيف زر الواتساب بنفسها
  var wa=kv==='admin'?btn(''):null;if(wa){wa.id='kv-wa';wa.href='https://wa.me/966538194527';wa.target='_blank';wa.rel='noopener'}
  [shop,vid,wa,th,lg].forEach(function(e){if(e)bar.appendChild(e)});
  document.body.insertBefore(bar,document.body.firstChild);
  function apply(){
    var h=document.documentElement,dir=lang==='en'?'ltr':'rtl';
    h.lang=lang;h.dir=dir;h.setAttribute('data-theme',theme);
    [].forEach.call(document.querySelectorAll('main[dir]'),function(m){m.dir=dir});
    th.textContent=theme==='dark'?(lang==='en'?'☀ Light':'☀ فاتح'):(lang==='en'?'☾ Dark':'☾ داكن');
    lg.textContent=lang==='ar'?'English':'العربية';
    shop.textContent=lang==='en'?'Go to store':'الذهاب للمتجر';
    if(vid)vid.textContent=lang==='en'?'▶ Tutorials':'▶ الشروحات';
    if(wa)wa.setAttribute('aria-label',lang==='en'?'WhatsApp':'واتساب');
    node(document.body);
  }
  apply();
  motion();
  soft(kv);
  new MutationObserver(function(l){l.forEach(function(m){if(m.type==='childList')[].forEach.call(m.addedNodes,node);else node(m.target)})}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder']});
  window.kevoT=function(s){return lang==='en'?tr(s):s};
}
if(document.body)boot();else document.addEventListener('DOMContentLoaded',boot);
})();

// شعار المتجر أيقونة للصفحة (الصفحات المحمّلة من السكربت تفقد وسوم الرأس)
(function(){if(document.querySelector('link[rel="apple-touch-icon"]'))return;
[['icon','https://cdn.files.salla.network/theme/3549500/95fe896e-9de7-429f-a80e-daf849dd3dd8-original.png'],['apple-touch-icon','https://cdn.files.salla.network/theme/3549500/ff63c267-c9d9-4698-9fc1-509610f45602-original.png']].forEach(function(x){var l=document.createElement('link');l.rel=x[0];l.href=x[1];(document.head||document.documentElement).appendChild(l)})})();
