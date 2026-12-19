const $=id=>document.getElementById(id)
const photo=$('photo'), review=$('review'), year=$('year')
let url='',file=null
function clearPhoto(){
 if(url)URL.revokeObjectURL(url)
 file=null;url='';photo.value='';$('thumb').removeAttribute('src')
 $('preview').hidden=true;$('pick').textContent='إضافة صورة القطعة';$('info').textContent=''
}
$('remove').onclick=clearPhoto
photo.onchange=()=>{
 const f=photo.files[0];clearPhoto()
 if(!f)return
 if(!f.type.startsWith('image/')||f.type==='image/svg+xml'||!f.size){$('info').textContent='اختَر ملف صورة صالح.';return}
 file=f;url=URL.createObjectURL(f)
 $('preview').hidden=false;$('pick').textContent='تغيير الصورة'
 $('filename').textContent=f.name
 $('thumb').hidden=false
 $('thumb').onerror=()=>{$('thumb').hidden=true;$('info').textContent='تم اختيار الملف، لكن المعاينة غير متاحة.'}
 $('thumb').src=url
 $('info').textContent='الصورة بتضلّ على جهازك لحدّ ما تشاركها.'
}
document.querySelector('.back').onclick=()=>review.close()
for(const id of ['make','model','part','year'])$(id).oninput=()=>$(id).setCustomValidity('')
$('request').onsubmit=e=>{
 e.preventDefault()
 const value=id=>$(id).value.trim()
 function fail(f,msg){f.setCustomValidity(msg);f.reportValidity()}
 for(const id of ['part','make','model'])if(!value(id))return fail($(id),'عبّي هالخانة لو سمحت')
 const date=value('year').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))
 if(!/^\d{4}$/.test(date)||+date<1886||+date>new Date().getFullYear()+1)return fail(year,'اكتب سنة الصنع بأربعة أرقام')
 const text=['مرحبا M-Naim Auto Parts، حابب استفسر عن قطعة.','القطعة: '+value('part'),'السيارة: '+value('make')+' '+value('model'),'سنة الصنع: '+date,value('number')&&'رقم القطعة: '+value('number'),'فيكن تخبروني إذا متوفّرة؟'].filter(Boolean).join('\n')
 $('message').textContent=text
 $('sendLink').href='https://wa.me/96171600748?text='+encodeURIComponent(text)
 const data=file?{files:[file],text}:null
 let supported=false
 try{supported=!!(data&&navigator.share&&navigator.canShare?.(data))}catch{}
 $('sharing').hidden=!supported
 $('hint').textContent=file?'رابط المحل بيفتح النص فقط. أرفق الصورة من داخل واتساب إذا استخدمت الرابط.':'اضغط إرسال داخل واتساب ليصل الاستفسار.'
 $('sendText').textContent=file?'فتح محادثة المحل بالنص فقط':'افتح واتساب المحل'
 $('share').onclick=async()=>{
  try{await navigator.share(data)}catch(err){if(err.name!=='AbortError')$('hint').textContent='تعذّرت المشاركة. افتح رابط المحل وأرفق الصورة داخل واتساب.'}
 }
 review.showModal()
}
