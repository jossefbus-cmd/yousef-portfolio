const $=id=>document.getElementById(id)
const icons={
bag:'M4 7h16l1 14H3L4 7Zm4 3V6a4 4 0 018 0v4',
shop:'M4 12v9h16v-9M2 9l2-6h16l2 6a3.33 3.33 0 01-6.66 0 3.34 3.34 0 01-6.68 0A3.33 3.33 0 012 9ZM9 21v-6h6v6',
wa:'M4 17a9.5 9.5 0 1115-1 9.5 9.5 0 01-11 4L2 22Z M8 7q-2 2 2 6t6 2l1-1-3-2-1 1-3-3 1-1-2-3Z',
cup:'M3 9h14v5a6 6 0 01-6 6H9a6 6 0 01-6-6ZM17 10h2a3 3 0 010 6h-2M7 6l1-3m4 3 1-3',
reset:'M4 4v6h6M4 10a8.5 8.5 0 113 9',
play:'M6 3l14 9-14 9Z',stop:'M5 5h14v14H5Z',
down:'M6 9l6 6 6-6',check:'M5 12l5 5 9-10',cross:'M6 6l12 12M6 18L18 6',
clock:'M12 3a9 9 0 100 18 9 9 0 000-18Zm0 5v5l4 2',
card:'M2 5h20v14H2ZM2 10h20M6 15h3',lock:'M5 10h14v11H5ZM8 10V7a4 4 0 018 0v3',
shield:'M12 2l9 4q0 13-9 16Q3 19 3 6ZM8 12l3 3 5-6',
repeat:'M3 10V6h17l-3-3m3 3-3 3m4 5v4H4l3 3m-3-3 3-3'
}
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML='<span style="display:grid" class="'+el.className+'">'+icon(el.dataset.i)+'</span>')

const paths = {
  ok:['دفع ناجح','تصل رسالة تأكيد واحدة للعميل.','check'],
  fail:['رفض الدفع','لا يُخصم المبلغ ويمكن إعادة المحاولة.','cross'],
  cancel:['إلغاء الدفع','يعود العميل إلى طلبه دون خصم.','reset'],
  delay:['نجاح الدفع وتعطّل واتساب','يبقى الطلب مدفوعًا وتُعاد الرسالة وحدها.','clock']
}
let order=1048, qty=1, step=1, choice='ok', result='', repeats=0, delivered=false
let pending=false, automatic=false, timer, sentAt=''
const price=()=>qty*68
const amount=()=>price()+' ريال'
const paid=()=>result==='ok'||result==='delay'
const id=()=>'<bdi>#'+order+'</bdi>'
const clock=()=>new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})
const hand=$('finger')
let target=null
function positionHand(){
  if(!target)return
  const box=target.getBoundingClientRect()
  const x=box.left+Math.min(box.width/2,36)+window.scrollX
  const y=box.top+box.height/2+window.scrollY
  hand.style.transform='translate('+x+'px,'+y+'px)'
}
function pointAt(el){
  if(target)target.classList.remove('guided','pressed')
  target=el
  hand.className=el?(automatic?'visible':'visible hint'):''
  if(!el)return
  if(automatic){
    el.classList.add('guided')
    const box=el.getBoundingClientRect()
    if(box.bottom+50>window.innerHeight||box.top<80){
      el.scrollIntoView({block:'center',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
    }
  }
  positionHand()
}
window.addEventListener('resize',positionHand)
new ResizeObserver(positionHand).observe($('card'))
// Only run the local demo actions. The external WhatsApp link is never tapped.
function demonstrate(el,delay,perform){
  pointAt(el)
  timer=setTimeout(()=>{
    hand.classList.add('tap')
    el.classList.add('pressed')
    timer=setTimeout(()=>{
      el.classList.remove('guided','pressed')
      hand.classList.remove('tap')
      perform()
    },460)
  },delay)
}
function guide(){
  const next=$('actions').querySelector('.cta')
  if(pending)return pointAt(null)
  if(!automatic)return pointAt(next)
  if(step===1 && qty===1){
    const plus=$('plus')
    demonstrate(plus,1350,()=>{plus.onclick();guide()})
  }else if(step===2 && !choice){
    const success=document.querySelector('input[value="ok"]')
    demonstrate(success,1550,()=>{
      success.checked=true
      choice=success.value
      guide()
    })
  }else{
    demonstrate(next,[0,1450,1650,3450,3100][step],()=>{
      if(step===1)choice=''
      if(step===4)automatic=false
      next.onclick()
    })
  }
}
function progress(){
  document.body.classList.toggle('playing',automatic)
  const items=[
    ['السلة',step===1?'اختر كمية القهوة':qty+' × قهوة خولانية · '+amount()],
    ['الدفع',result?(paid()?'تم تحصيل '+amount():result==='fail'?'رُفض الدفع':'أُلغي الدفع'):pending?'جارٍ التحقق…':'اختر نتيجة عملية الدفع'],
    ['واتساب',delivered?'وصل تأكيد واحد':result?'لم يُرسل تأكيد':'شاهد ما يصل للعميل'],
    ['التاجر','راجع سجل الطلب واختبر التكرار']
  ]
  $('steps').innerHTML=items.map(([title,detail],i)=>{
    const n=i+1, current=n===step, past=n<step
    return '<li class="'+(current?'active':past?'complete':'')+'" '+(current?'aria-current="step"':'')+'><span class="circle">'+(past?icon('check'):n)+'</span><div><b>'+title+'</b><small>'+detail+'</small></div></li>'
  }).join('')
  $('card').style.setProperty('--progress',step*25+'%')
  $('label').textContent='الخطوة '+step+' من 4'
  $('ticket').textContent='#'+order
  $('auto').innerHTML=automatic?icon('stop')+'أوقف العرض':icon('play')+'عرض تلقائي'
  $('auto').disabled=pending&&!automatic
}
function action(text,fn,style='cta',glyph=''){
  const b=document.createElement('button')
  b.className=style+' center'
  b.innerHTML=(glyph?icon(glyph):'')+text
  b.disabled=pending||automatic
  b.onclick=fn
  $('actions').append(b)
}
function scene(title,hint,html,note){
  $('heading').textContent=title
  $('hint').textContent=hint
  $('stage').innerHTML=html
  $('actions').replaceChildren()
  $('note').innerHTML=icon('lock')+(automatic?'العرض يعمل تلقائيًا. أوقفه للتحكم بنفسك.':note)
}
function cart(){
  scene('اختر الكمية','غيّر عدد الأكياس أو اتركه كما هو، ثم انتقل للدفع.',
    '<img class="art" src="wasl/coffee.svg" alt="كيس قهوة سَنا"><div id="cart" class="split"><div><b class="item">قهوة خولانية</b><small>250 جم · 68 ريال للكيس</small></div><div class="qty row"><button id="plus" aria-label="زيادة الكمية">+</button><b id="quantity">'+qty+'</b><button id="minus" aria-label="تقليل الكمية">−</button></div></div><div class="sum split">إجمالي الطلب<b id="total" aria-live="polite">'+amount()+'</b></div>',
    'لن تحتاج إلى بطاقة أو رقم جوال.')
  action('انتقل إلى الدفع',()=>show(2),'cta','card')
  const change=delta=>{
    qty=Math.max(1,Math.min(9,qty+delta))
    $('quantity').textContent=qty
    $('total').textContent=amount()
    $('minus').disabled=automatic||qty===1
    $('plus').disabled=automatic||qty===9
  }
  $('plus').onclick=()=>change(1)
  $('minus').onclick=()=>change(-1)
  change(0)
}
function gateway(){
  const invoice='<div id="invoice" class="split"><span>قهوة خولانية × '+qty+'</span><b>'+amount()+'</b></div>'
  const options=Object.entries(paths).map(([key,[name,description,glyph]])=>
    '<label class="case"><input type="radio" name="case" value="'+key+'" '+(key===choice?'checked':'')+' '+(pending||automatic?'disabled':'')+'><span><b>'+name+'</b><small>'+description+'</small></span>'+icon(glyph)+'</label>').join('')
  scene('اختر نتيجة الدفع','جرّب الدفع الناجح أولًا، أو اختر حالة أخرى لترى كيف يتعامل معها المتجر.',invoice+options,'بوابة دفع تجريبية، لا تُخصم أموال.')
  document.querySelectorAll('input[name=case]').forEach(input=>input.onchange=()=>{choice=input.value;guide()})
  action(pending?'ننتظر ردّ البوابة…':'جرّب الدفع بمبلغ '+amount(),pay,'cta','card')
  action('تعديل السلة',()=>show(1),'ghost','bag')
}
function log(title,detail,warn=false){
  return '<div class="log row '+(warn?'warn':'')+'"><span class="badge center">'+icon(warn?'clock':'check')+'</span><div><b>'+title+'</b><small>'+detail+'</small></div></div>'
}
function chat(){
  let title,guide,content
  if(delivered){
    title=result==='delay'?'وصل التأكيد بعد إعادة الإرسال':'تم الدفع ووصل التأكيد'
    guide='هذه الرسالة كما يراها العميل. افتح لوحة التاجر لمراجعة ما سُجّل.'
    content='<div class="chat"><div class="chatHead split"><div class="row"><span class="avatar center">'+icon('cup')+'</span><div><b>محمصة سَنا</b><small>واتساب العميل · محاكاة</small></div></div>'+icon('wa')+'</div><div class="bubble"><b class="row">'+icon('check')+'تم تأكيد طلبك '+id()+'</b><p>شكرًا لطلبك من سَنا! نجهّز الآن قهوتك.</p><div class="receipt split"><span>قهوة خولانية × '+qty+'</span><b>'+amount()+'</b></div><time>'+sentAt+'</time></div></div>'
    if(!automatic)content+='<a id="share" class="center" target="_blank" rel="noopener noreferrer">'+icon('wa')+'جرّب فتح الرسالة في واتساب</a><div class="note">أنت تختار المستلم وتضغط إرسال بنفسك.</div>'
  }else{
    title=paid()?'تم الدفع وتعذّر إرسال الرسالة':result==='fail'?'رُفض الدفع':'أُلغي الدفع'
    guide=paid()?'الطلب مدفوع. افتح لوحة التاجر وأعد إرسال الرسالة دون تكرار الدفع.':'لم يصلك تأكيد على واتساب. جرّب الدفع مرة أخرى أو راجع سجل التاجر.'
    content='<div class="alert">'+(paid()?'تعطّل واتساب مؤقتًا. لا حاجة إلى دفع المبلغ مرة أخرى.':'لم تُحصَّل قيمة الطلب، لذلك لم يرسل المتجر رسالة تأكيد.')+'</div>'+log('طلب '+id(),'قهوة خولانية × '+qty)+log('المبلغ المحصّل',paid()?amount():'0 ريال',!paid())+log('رسائل التأكيد','0 رسائل',true)
  }
  scene(title,guide,content,'النتيجة مبنية على ردّ بوابة الدفع التجريبية.')
  if($('share'))$('share').href='https://wa.me/?text='+encodeURIComponent('محاكاة من محمصة سَنا — لا يوجد طلب فعلي\nتم تأكيد الطلب التجريبي #'+order+'\nقهوة خولانية × '+qty+'\nالمبلغ التجريبي '+amount()+'\nلم يتم خصم أي مبلغ.')
  if(!paid())action('إعادة محاولة الدفع',retry)
  action('افتح لوحة التاجر',()=>show(4),paid()?'cta':'ghost','shop')
}
function merchant(){
  const wait=paid()&&!delivered
  const stats='<div class="metrics"><div><b>'+(paid()?price():0)+'</b><small>ريال محصّل</small></div><div><b>'+Number(paid())+'</b><small>دفعات ناجحة</small></div><div><b>'+Number(delivered)+'</b><small>رسائل التأكيد</small></div></div>'
  const logs=log('إنشاء الطلب '+id(),'قهوة خولانية × '+qty+' · '+amount())+
    log(paid()?'تأكيد الدفع':result==='fail'?'رفض الدفع':'إلغاء الدفع',paid()?'سجّل المتجر دفعة واحدة.':'لم يُسجّل المتجر أي دفعة.',!paid())+
    log(delivered?'وصول تأكيد واتساب':wait?'تعذّر الإرسال':'لم تُرسل رسالة',delivered?(result==='delay'?'نجحت إعادة الإرسال دون خصم جديد.':'استلم العميل رسالة واحدة.'):wait?'بإمكانك إعادة إرسال التأكيد وحده.':'بانتظار نجاح الدفع.',!delivered)
  const outcome=repeats?'<div class="success" role="status"><b>تجاهل المتجر الإشعار المكرر ('+repeats+')</b><p>بقيت دفعة واحدة بقيمة '+amount()+' ورسالة تأكيد واحدة.</p></div>':''
  scene(wait?'أعد إرسال التأكيد فقط':repeats?'لم يتكرر الخصم أو التأكيد':'طلبك من جهة التاجر',wait?'المبلغ محفوظ. اضغط الزر لإرسال الرسالة من جديد.':repeats?'اكتملت التجربة. بإمكانك الآن تجربة رفض الدفع أو تعطّل واتساب.':paid()?'كرّر إشعار البوابة وراقب عدد الدفعات والرسائل.':'الطلب غير مدفوع. يمكنك إعادة المحاولة من نفس الطلب.',stats+logs+outcome,'كل الأرقام تخص هذا الطلب التجريبي فقط.')
  if(wait)action('أعد إرسال التأكيد دون خصم',resend,'cta','wa')
  else if(!paid())action('حاول الدفع مجددًا',retry)
  else if(!repeats)action('كرّر إشعار بوابة الدفع',duplicate,'cta','repeat')
  if(repeats)action('جرّب حالة أخرى',()=>reset(),'cta','reset')
  else action('طلب جديد',()=>reset(),'ghost')
  if(delivered)action('عرض رسالة العميل',()=>show(3),'ghost','wa')
}
function show(n,move=true){
  step=n
  progress()
  ;[cart,gateway,chat,merchant][step-1]()
  if(move){
    $('heading').focus({preventScroll:true})
    window.scrollTo({top:0,behavior:'instant'})
  }
  guide()
}
function pay(){
  if(pending||result||step!==2)return
  pending=true; show(2,false)
  timer=setTimeout(()=>{
    pending=false
    result=choice
    delivered=result==='ok'
    if(delivered)sentAt=clock()
    show(3)
  },900)
}
function retry(){result='';choice='ok';show(2)}
function duplicate(){if(!delivered)return;repeats++;show(4)}
function resend(){if(!paid()||delivered)return;delivered=true;sentAt=clock();show(3)}
function reset(play=false){
  clearTimeout(timer)
  order++;qty=1;pending=false;automatic=play;repeats=0;delivered=false;sentAt='';result='';choice='ok'
  show(1)
}
$('reset').onclick=()=>reset()
$('auto').onclick=()=>{
  if(!automatic){reset(true);return}
  if(!pending)clearTimeout(timer)
  if(!choice)choice='ok'
  automatic=false;show(step,false)
}
show(1,false)
