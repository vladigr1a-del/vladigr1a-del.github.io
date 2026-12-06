// Многоезичност: откриване на езика на телефона и достъп до преводите.

// Добавя уроците от нива A2, B1 и B2 към езиковия пакет.






import { BGUI } from './i18n/bgui.js';

const FALLBACK = 'en';
const PACKS = {};
const LOADED = {};
async function loadPack(code) {
  if (PACKS[code]) return PACKS[code];
  if (!LOADED[code]) LOADED[code] = import('./i18n/pack/' + code + '.js').then((m) => {
    PACKS[code] = m.default;
    applyUi(code);
    return m.default;
  });
  return LOADED[code];
}
// Зарежда само нужния език (и английския като резервен).
export async function ensureLang(code) {
  await Promise.all([loadPack(FALLBACK), SUPPORTED.includes(code) ? loadPack(code) : null]);
}
function applyUi(l) {
  const P = PACKS[l];
  if (BGUI[l]) Object.assign(P.ui, { qHowSayBg: BGUI[l].q, whoLearnsBg: BGUI[l].who, trialNoteBg: BGUI[l].note });
  if (JAUI[l]) Object.assign(P.ui, { qHowSayJa: JAUI[l].q, whoLearnsJa: JAUI[l].who, trialNoteJa: JAUI[l].note });
  if (ESUI[l]) Object.assign(P.ui, { qHowSayEs: ESUI[l].q, whoLearnsEs: ESUI[l].who, trialNoteEs: ESUI[l].note });
  if (FRUI[l]) Object.assign(P.ui, { qHowSayFr: FRUI[l].q, whoLearnsFr: FRUI[l].who, trialNoteFr: FRUI[l].note });
}
export const SUPPORTED = ["bg","en","ru","ur","ps","prs","hi","vi","lv","lt","pl","es","pt","ro","tr","ar","zh","ja","uk","fr","bn","fi"];
// Тексти за курса по японски във всички езици на интерфейса.
const JAUI = {
  ja: {"name": "日本語", "q": "「{tr}」は日本語で何と言いますか？", "who": "誰が日本語を学びますか？あとで変更できます。", "note": "これは試用版です。日本語の文章はまだ先生に確認されていません。進み具合はこの端末にのみ保存されます。"},
  bg: {"name": "Японски", "q": "Как се казва „{tr}“ на японски?", "who": "Кой ще учи японски? Можеш да го смениш по-късно.", "note": "Това е пробна версия. Японските текстове още не са проверени от учител. Напредъкът се пази само на това устройство."},
  en: {"name": "Japanese", "q": "How do you say “{tr}” in Japanese?", "who": "Who will be learning Japanese? You can change this later.", "note": "This is a trial version. The Japanese texts have not been checked by a teacher yet. Progress is kept only on this device."},
  ru: {"name": "Японский", "q": "Как будет «{tr}» по-японски?", "who": "Кто будет учить японский? Это можно изменить позже.", "note": "Это пробная версия. Японские тексты ещё не проверены учителем. Прогресс хранится только на этом устройстве."},
  uk: {"name": "Японська", "q": "Як буде «{tr}» японською?", "who": "Хто вивчатиме японську? Це можна змінити пізніше.", "note": "Це пробна версія. Японські тексти ще не перевірені вчителем. Прогрес зберігається лише на цьому пристрої."},
  fi: {"name": "Japani", "q": "Miten sanotaan ”{tr}” japaniksi?", "who": "Kuka opiskelee japania? Voit vaihtaa tämän myöhemmin.", "note": "Tämä on kokeiluversio. Opettaja ei ole vielä tarkistanut japaninkielisiä tekstejä. Edistyminen tallentuu vain tälle laitteelle."},
  ur: {"name": "جاپانی", "q": "«{tr}» کو جاپانی میں کیسے کہتے ہیں؟", "who": "جاپانی کون سیکھے گا؟ آپ اسے بعد میں بدل سکتے ہیں۔", "note": "یہ آزمائشی ورژن ہے۔ جاپانی متن کو ابھی کسی استاد نے نہیں جانچا۔ پیش رفت صرف اسی آلے پر محفوظ رہتی ہے۔"},
  ps: {"name": "جاپاني", "q": "«{tr}» په جاپاني کې څنګه وايي؟", "who": "جاپاني څوک زده کوي؟ تاسو کولی شئ وروسته یې بدل کړئ.", "note": "دا آزموینه نسخه ده. جاپاني متنونه تر اوسه د ښوونکي له خوا نه دي کتل شوي. پرمختګ یوازې پر همدې وسیله ساتل کیږي."},
  prs: {"name": "جاپانی", "q": "«{tr}» به جاپانی چه می‌شود؟", "who": "چه کسی جاپانی یاد می‌گیرد؟ بعداً می‌توانید آن را تغییر دهید.", "note": "این نسخهٔ آزمایشی است. متن‌های جاپانی هنوز توسط معلم بررسی نشده‌اند. پیشرفت فقط روی همین دستگاه ذخیره می‌شود."},
  hi: {"name": "जापानी", "q": "«{tr}» को जापानी में कैसे कहते हैं?", "who": "जापानी कौन सीखेगा? आप इसे बाद में बदल सकते हैं।", "note": "यह परीक्षण संस्करण है। जापानी पाठ अभी किसी शिक्षक ने जाँचे नहीं हैं। प्रगति केवल इसी डिवाइस पर रहती है।"},
  vi: {"name": "Tiếng Nhật", "q": "“{tr}” nói thế nào bằng tiếng Nhật?", "who": "Ai sẽ học tiếng Nhật? Bạn có thể đổi lại sau.", "note": "Đây là bản dùng thử. Các văn bản tiếng Nhật chưa được giáo viên kiểm tra. Tiến độ chỉ được lưu trên thiết bị này."},
  lv: {"name": "Japāņu valoda", "q": "Kā japāņu valodā sakāms “{tr}”?", "who": "Kas mācīsies japāņu valodu? To var mainīt vēlāk.", "note": "Šī ir izmēģinājuma versija. Japāņu tekstus skolotājs vēl nav pārbaudījis. Progress tiek saglabāts tikai šajā ierīcē."},
  lt: {"name": "Japonų kalba", "q": "Kaip japoniškai pasakyti „{tr}“?", "who": "Kas mokysis japonų kalbos? Tai galima pakeisti vėliau.", "note": "Tai bandomoji versija. Japoniškų tekstų mokytojas dar nepatikrino. Pažanga saugoma tik šiame įrenginyje."},
  pl: {"name": "Japoński", "q": "Jak powiedzieć „{tr}” po japońsku?", "who": "Kto będzie się uczyć japońskiego? Możesz to zmienić później.", "note": "To wersja próbna. Teksty japońskie nie zostały jeszcze sprawdzone przez nauczyciela. Postępy są zapisywane tylko na tym urządzeniu."},
  es: {"name": "Japonés", "q": "¿Cómo se dice «{tr}» en japonés?", "who": "¿Quién va a aprender japonés? Puedes cambiarlo más tarde.", "note": "Esta es una versión de prueba. Los textos en japonés aún no los ha revisado un profesor. El progreso se guarda solo en este dispositivo."},
  pt: {"name": "Japonês", "q": "Como se diz «{tr}» em japonês?", "who": "Quem vai aprender japonês? Você pode mudar isso depois.", "note": "Esta é uma versão de teste. Os textos em japonês ainda não foram revisados por um professor. O progresso é guardado apenas neste dispositivo."},
  ro: {"name": "Japoneză", "q": "Cum se spune „{tr}” în japoneză?", "who": "Cine va învăța japoneza? Poți schimba mai târziu.", "note": "Aceasta este o versiune de probă. Textele în japoneză nu au fost încă verificate de un profesor. Progresul este păstrat doar pe acest dispozitiv."},
  tr: {"name": "Japonca", "q": "“{tr}” Japoncada nasıl denir?", "who": "Japonca’yı kim öğrenecek? Bunu sonra değiştirebilirsiniz.", "note": "Bu bir deneme sürümüdür. Japonca metinler henüz bir öğretmen tarafından kontrol edilmedi. İlerleme yalnızca bu cihazda saklanır."},
  ar: {"name": "اليابانية", "q": "كيف تقول «{tr}» بالياباني؟", "who": "من سيتعلم اليابانية؟ يمكنك تغيير ذلك لاحقًا.", "note": "هذه نسخة تجريبية. لم يراجع معلم النصوص اليابانية بعد. يُحفظ التقدّم على هذا الجهاز فقط."},
  zh: {"name": "日语", "q": "“{tr}”用日语怎么说？", "who": "谁来学日语？以后可以更改。", "note": "这是试用版。日语文本尚未经过老师检查。学习进度仅保存在此设备上。"},
  fr: {"name": "Japonais", "q": "Comment dit-on « {tr} » en japonais ?", "who": "Qui va apprendre le japonais ? Vous pourrez le changer plus tard.", "note": "Ceci est une version d’essai. Les textes japonais n’ont pas encore été vérifiés par un enseignant. La progression est enregistrée uniquement sur cet appareil."},
  bn: {"name": "জাপানি", "q": "“{tr}” জাপানি ভাষায় কীভাবে বলে?", "who": "কে জাপানি শিখবে? আপনি পরে এটি বদলাতে পারবেন।", "note": "এটি পরীক্ষামূলক সংস্করণ। জাপানি লেখাগুলো এখনও কোনো শিক্ষক যাচাই করেননি। অগ্রগতি শুধু এই ডিভাইসে সংরক্ষিত থাকে।"},
};
// Тексти за курса по испански във всички езици на интерфейса.
const ESUI = {
  ja: {"name": "スペイン語", "q": "「{tr}」はスペイン語で何と言いますか？", "who": "誰がスペイン語を学びますか？あとで変更できます。", "note": "これは試用版です。スペイン語の文章はまだ先生に確認されていません。進み具合はこの端末にのみ保存されます。"},
  bg: {"name": "Испански", "q": "Как се казва „{tr}“ на испански?", "who": "Кой ще учи испански? Можеш да го смениш по-късно.", "note": "Това е пробна версия. Испанските текстове още не са проверени от учител. Напредъкът се пази само на това устройство."},
  en: {"name": "Spanish", "q": "How do you say “{tr}” in Spanish?", "who": "Who will be learning Spanish? You can change this later.", "note": "This is a trial version. The Spanish texts have not been checked by a teacher yet. Progress is kept only on this device."},
  ru: {"name": "Испанский", "q": "Как будет «{tr}» по-испански?", "who": "Кто будет учить испанский? Это можно изменить позже.", "note": "Это пробная версия. Испанские тексты ещё не проверены учителем. Прогресс хранится только на этом устройстве."},
  uk: {"name": "Іспанська", "q": "Як буде «{tr}» іспанською?", "who": "Хто вивчатиме іспанську? Це можна змінити пізніше.", "note": "Це пробна версія. Іспанські тексти ще не перевірені вчителем. Прогрес зберігається лише на цьому пристрої."},
  fi: {"name": "Espanja", "q": "Miten sanotaan ”{tr}” espanjaksi?", "who": "Kuka opiskelee espanjaa? Voit vaihtaa tämän myöhemmin.", "note": "Tämä on kokeiluversio. Opettaja ei ole vielä tarkistanut espanjankielisiä tekstejä. Edistyminen tallentuu vain tälle laitteelle."},
  ur: {"name": "ہسپانوی", "q": "«{tr}» کو ہسپانوی میں کیسے کہتے ہیں؟", "who": "ہسپانوی کون سیکھے گا؟ آپ اسے بعد میں بدل سکتے ہیں۔", "note": "یہ آزمائشی ورژن ہے۔ ہسپانوی متن کو ابھی کسی استاد نے نہیں جانچا۔ پیش رفت صرف اسی آلے پر محفوظ رہتی ہے۔"},
  ps: {"name": "هسپانوي", "q": "«{tr}» په هسپانوي کې څنګه وايي؟", "who": "هسپانوي څوک زده کوي؟ تاسو کولی شئ وروسته یې بدل کړئ.", "note": "دا آزموینه نسخه ده. هسپانوي متنونه تر اوسه د ښوونکي له خوا نه دي کتل شوي. پرمختګ یوازې پر همدې وسیله ساتل کیږي."},
  prs: {"name": "اسپانیایی", "q": "«{tr}» به اسپانیایی چه می‌شود؟", "who": "چه کسی اسپانیایی یاد می‌گیرد؟ بعداً می‌توانید آن را تغییر دهید.", "note": "این نسخهٔ آزمایشی است. متن‌های اسپانیایی هنوز توسط معلم بررسی نشده‌اند. پیشرفت فقط روی همین دستگاه ذخیره می‌شود."},
  hi: {"name": "स्पेनिश", "q": "«{tr}» को स्पेनिश में कैसे कहते हैं?", "who": "स्पेनिश कौन सीखेगा? आप इसे बाद में बदल सकते हैं।", "note": "यह परीक्षण संस्करण है। स्पेनिश पाठ अभी किसी शिक्षक ने जाँचे नहीं हैं। प्रगति केवल इसी डिवाइस पर रहती है।"},
  vi: {"name": "Tiếng Tây Ban Nha", "q": "“{tr}” nói thế nào bằng tiếng Tây Ban Nha?", "who": "Ai sẽ học tiếng Tây Ban Nha? Bạn có thể đổi lại sau.", "note": "Đây là bản dùng thử. Các văn bản tiếng Tây Ban Nha chưa được giáo viên kiểm tra. Tiến độ chỉ được lưu trên thiết bị này."},
  lv: {"name": "Spāņu valoda", "q": "Kā spāņu valodā sakāms “{tr}”?", "who": "Kas mācīsies spāņu valodu? To var mainīt vēlāk.", "note": "Šī ir izmēģinājuma versija. Spāņu tekstus skolotājs vēl nav pārbaudījis. Progress tiek saglabāts tikai šajā ierīcē."},
  lt: {"name": "Ispanų kalba", "q": "Kaip ispaniškai pasakyti „{tr}“?", "who": "Kas mokysis ispanų kalbos? Tai galima pakeisti vėliau.", "note": "Tai bandomoji versija. Ispaniškų tekstų mokytojas dar nepatikrino. Pažanga saugoma tik šiame įrenginyje."},
  pl: {"name": "Hiszpański", "q": "Jak powiedzieć „{tr}” po hiszpańsku?", "who": "Kto będzie się uczyć hiszpańskiego? Możesz to zmienić później.", "note": "To wersja próbna. Teksty hiszpańskie nie zostały jeszcze sprawdzone przez nauczyciela. Postępy są zapisywane tylko na tym urządzeniu."},
  es: {"name": "Español", "q": "¿Cómo se dice «{tr}» en español?", "who": "¿Quién va a aprender español? Puedes cambiarlo más tarde.", "note": "Esta es una versión de prueba. Los textos en español aún no los ha revisado un profesor. El progreso se guarda solo en este dispositivo."},
  pt: {"name": "Espanhol", "q": "Como se diz «{tr}» em espanhol?", "who": "Quem vai aprender espanhol? Você pode mudar isso depois.", "note": "Esta é uma versão de teste. Os textos em espanhol ainda não foram revisados por um professor. O progresso é guardado apenas neste dispositivo."},
  ro: {"name": "Spaniolă", "q": "Cum se spune „{tr}” în spaniolă?", "who": "Cine va învăța spaniola? Poți schimba mai târziu.", "note": "Aceasta este o versiune de probă. Textele în spaniolă nu au fost încă verificate de un profesor. Progresul este păstrat doar pe acest dispozitiv."},
  tr: {"name": "İspanyolca", "q": "“{tr}” İspanyolcada nasıl denir?", "who": "İspanyolca’yı kim öğrenecek? Bunu sonra değiştirebilirsiniz.", "note": "Bu bir deneme sürümüdür. İspanyolca metinler henüz bir öğretmen tarafından kontrol edilmedi. İlerleme yalnızca bu cihazda saklanır."},
  ar: {"name": "الإسبانية", "q": "كيف تقول «{tr}» بالإسبانية؟", "who": "من سيتعلم الإسبانية؟ يمكنك تغيير ذلك لاحقًا.", "note": "هذه نسخة تجريبية. لم يراجع معلم النصوص الإسبانية بعد. يُحفظ التقدّم على هذا الجهاز فقط."},
  zh: {"name": "西班牙语", "q": "“{tr}”用西班牙语怎么说？", "who": "谁来学西班牙语？以后可以更改。", "note": "这是试用版。西班牙语文本尚未经过老师检查。学习进度仅保存在此设备上。"},
  fr: {"name": "Espagnol", "q": "Comment dit-on « {tr} » en espagnol ?", "who": "Qui va apprendre l’espagnol ? Vous pourrez le changer plus tard.", "note": "Ceci est une version d’essai. Les textes espagnols n’ont pas encore été vérifiés par un enseignant. La progression est enregistrée uniquement sur cet appareil."},
  bn: {"name": "স্প্যানিশ", "q": "“{tr}” স্প্যানিশ ভাষায় কীভাবে বলে?", "who": "কে স্প্যানিশ শিখবে? আপনি পরে এটি বদলাতে পারবেন।", "note": "এটি পরীক্ষামূলক সংস্করণ। স্প্যানিশ লেখাগুলো এখনও কোনো শিক্ষক যাচাই করেননি। অগ্রগতি শুধু এই ডিভাইসে সংরক্ষিত থাকে।"},
};
// Тексти за курса по френски във всички езици на интерфейса.
const FRUI = {
  ja: {"name": "フランス語", "q": "「{tr}」はフランス語で何と言いますか？", "who": "誰がフランス語を学びますか？あとで変更できます。", "note": "これは試用版です。フランス語の文章はまだ先生に確認されていません。進み具合はこの端末にのみ保存されます。"},
  bg: {"name": "Френски", "q": "Как се казва „{tr}“ на френски?", "who": "Кой ще учи френски? Можеш да го смениш по-късно.", "note": "Това е пробна версия. Френските текстове още не са проверени от учител. Напредъкът се пази само на това устройство."},
  en: {"name": "French", "q": "How do you say “{tr}” in French?", "who": "Who will be learning French? You can change this later.", "note": "This is a trial version. The French texts have not been checked by a teacher yet. Progress is kept only on this device."},
  ru: {"name": "Французский", "q": "Как будет «{tr}» по-французски?", "who": "Кто будет учить французский? Это можно изменить позже.", "note": "Это пробная версия. Французские тексты ещё не проверены учителем. Прогресс хранится только на этом устройстве."},
  uk: {"name": "Французька", "q": "Як буде «{tr}» французькою?", "who": "Хто вивчатиме французьку? Це можна змінити пізніше.", "note": "Це пробна версія. Французькі тексти ще не перевірені вчителем. Прогрес зберігається лише на цьому пристрої."},
  fi: {"name": "Ranska", "q": "Miten sanotaan ”{tr}” ranskaksi?", "who": "Kuka opiskelee ranskaa? Voit vaihtaa tämän myöhemmin.", "note": "Tämä on kokeiluversio. Opettaja ei ole vielä tarkistanut ranskankielisiä tekstejä. Edistyminen tallentuu vain tälle laitteelle."},
  ur: {"name": "فرانسیسی", "q": "«{tr}» کو فرانسیسی میں کیسے کہتے ہیں؟", "who": "فرانسیسی کون سیکھے گا؟ آپ اسے بعد میں بدل سکتے ہیں۔", "note": "یہ آزمائشی ورژن ہے۔ فرانسیسی متن کو ابھی کسی استاد نے نہیں جانچا۔ پیش رفت صرف اسی آلے پر محفوظ رہتی ہے۔"},
  ps: {"name": "فرانسوي", "q": "«{tr}» په فرانسوي کې څنګه وايي؟", "who": "فرانسوي څوک زده کوي؟ تاسو کولی شئ وروسته یې بدل کړئ.", "note": "دا آزموینه نسخه ده. فرانسوي متنونه تر اوسه د ښوونکي له خوا نه دي کتل شوي. پرمختګ یوازې پر همدې وسیله ساتل کیږي."},
  prs: {"name": "فرانسوی", "q": "«{tr}» به فرانسوی چه می‌شود؟", "who": "چه کسی فرانسوی یاد می‌گیرد؟ بعداً می‌توانید آن را تغییر دهید.", "note": "این نسخهٔ آزمایشی است. متن‌های فرانسوی هنوز توسط معلم بررسی نشده‌اند. پیشرفت فقط روی همین دستگاه ذخیره می‌شود."},
  hi: {"name": "फ़्रेंच", "q": "«{tr}» को फ़्रेंच में कैसे कहते हैं?", "who": "फ़्रेंच कौन सीखेगा? आप इसे बाद में बदल सकते हैं।", "note": "यह परीक्षण संस्करण है। फ़्रेंच पाठ अभी किसी शिक्षक ने जाँचे नहीं हैं। प्रगति केवल इसी डिवाइस पर रहती है।"},
  vi: {"name": "Tiếng Pháp", "q": "“{tr}” nói thế nào bằng tiếng Pháp?", "who": "Ai sẽ học tiếng Pháp? Bạn có thể đổi lại sau.", "note": "Đây là bản dùng thử. Các văn bản tiếng Pháp chưa được giáo viên kiểm tra. Tiến độ chỉ được lưu trên thiết bị này."},
  lv: {"name": "Franču valoda", "q": "Kā franču valodā sakāms “{tr}”?", "who": "Kas mācīsies franču valodu? To var mainīt vēlāk.", "note": "Šī ir izmēģinājuma versija. Franču tekstus skolotājs vēl nav pārbaudījis. Progress tiek saglabāts tikai šajā ierīcē."},
  lt: {"name": "Prancūzų kalba", "q": "Kaip prancūziškai pasakyti „{tr}“?", "who": "Kas mokysis prancūzų kalbos? Tai galima pakeisti vėliau.", "note": "Tai bandomoji versija. Prancūziškų tekstų mokytojas dar nepatikrino. Pažanga saugoma tik šiame įrenginyje."},
  pl: {"name": "Francuski", "q": "Jak powiedzieć „{tr}” po francusku?", "who": "Kto będzie się uczyć francuskiego? Możesz to zmienić później.", "note": "To wersja próbna. Teksty francuskie nie zostały jeszcze sprawdzone przez nauczyciela. Postępy są zapisywane tylko na tym urządzeniu."},
  es: {"name": "Francés", "q": "¿Cómo se dice «{tr}» en francés?", "who": "¿Quién va a aprender francés? Puedes cambiarlo más tarde.", "note": "Esta es una versión de prueba. Los textos en francés aún no los ha revisado un profesor. El progreso se guarda solo en este dispositivo."},
  pt: {"name": "Francês", "q": "Como se diz «{tr}» em francês?", "who": "Quem vai aprender francês? Você pode mudar isso depois.", "note": "Esta é uma versão de teste. Os textos em francês ainda não foram revisados por um professor. O progresso é guardado apenas neste dispositivo."},
  ro: {"name": "Franceză", "q": "Cum se spune „{tr}” în franceză?", "who": "Cine va învăța franceza? Poți schimba mai târziu.", "note": "Aceasta este o versiune de probă. Textele în franceză nu au fost încă verificate de un profesor. Progresul este păstrat doar pe acest dispozitiv."},
  tr: {"name": "Fransızca", "q": "“{tr}” Fransızcada nasıl denir?", "who": "Fransızca’yı kim öğrenecek? Bunu sonra değiştirebilirsiniz.", "note": "Bu bir deneme sürümüdür. Fransızca metinler henüz bir öğretmen tarafından kontrol edilmedi. İlerleme yalnızca bu cihazda saklanır."},
  ar: {"name": "الفرنسية", "q": "كيف تقول «{tr}» بالفرنسية؟", "who": "من سيتعلم الفرنسية؟ يمكنك تغيير ذلك لاحقًا.", "note": "هذه نسخة تجريبية. لم يراجع معلم النصوص الفرنسية بعد. يُحفظ التقدّم على هذا الجهاز فقط."},
  zh: {"name": "法语", "q": "“{tr}”用法语怎么说？", "who": "谁来学法语？以后可以更改。", "note": "这是试用版。法语文本尚未经过老师检查。学习进度仅保存在此设备上。"},
  fr: {"name": "Français", "q": "Comment dit-on « {tr} » en français ?", "who": "Qui va apprendre le français ? Vous pourrez le changer plus tard.", "note": "Ceci est une version d’essai. Les textes français n’ont pas encore été vérifiés par un enseignant. La progression est enregistrée uniquement sur cet appareil."},
  bn: {"name": "ফরাসি", "q": "“{tr}” ফরাসি ভাষায় কীভাবে বলে?", "who": "কে ফরাসি শিখবে? আপনি পরে এটি বদলাতে পারবেন।", "note": "এটি পরীক্ষামূলক সংস্করণ। ফরাসি লেখাগুলো এখনও কোনো শিক্ষক যাচাই করেননি। অগ্রগতি শুধু এই ডিভাইসে সংরক্ষিত থাকে।"},
};


// Как се казва „английски“ на всеки език (за заглавието на курса).
const EN_NAME = { bg: 'Английски', ru: 'Английский', ur: 'انگریزی', ps: 'انګلیسي', prs: 'انگلیسی', hi: 'अंग्रेज़ी', vi: 'Tiếng Anh', lv: 'Angļu valoda', lt: 'Anglų kalba', pl: 'Angielski', es: 'Inglés', pt: 'Inglês', ro: 'Engleză', tr: 'İngilizce', ar: 'الإنجليزية', zh: '英语', ja: '英語', en: 'English', uk: 'Англійська', fi: 'Englanti', fr: 'Anglais', bn: 'ইংরেজি' };
export function courseTitle(course, level) { return (course === 'en' ? EN_NAME[current] || EN_NAME.en : course === 'bg' ? (BGUI[current] || BGUI.en).name : course === 'ja' ? (JAUI[current] || JAUI.en).name : course === 'es' ? (ESUI[current] || ESUI.en).name : course === 'fr' ? (FRUI[current] || FRUI.en).name : '') + ', ' + level; }

// Име на езика на самия език; посока на писане; код за html lang.
// Латинско (английско) име – показва се до името на езика само за езиците, които не се пишат с латиница.
export const LANG_LATIN = { bg: 'Bulgarian', ru: 'Russian', uk: 'Ukrainian', ur: 'Urdu', ps: 'Pashto', prs: 'Dari', hi: 'Hindi', ar: 'Arabic', zh: 'Chinese', ja: 'Japanese', bn: 'Bengali' };
export const LANG_NAMES = {
  bg: 'Български', en: 'English', ru: 'Русский',
  ur: 'اردو', ps: 'پښتو', prs: 'دری', hi: 'हिन्दी', vi: 'Tiếng Việt',
  lv: 'Latviešu', lt: 'Lietuvių', pl: 'Polski', es: 'Español', pt: 'Português', ro: 'Română', tr: 'Türkçe', ar: 'العربية', zh: '简体中文', ja: '日本語', uk: 'Українська', fi: 'Suomi', fr: 'Français', bn: 'বাংলা',
};
const META = {
  ur: { dir: 'rtl', html: 'ur' },
  ps: { dir: 'rtl', html: 'ps' },
  prs: { dir: 'rtl', html: 'fa-AF' },
  ar: { dir: 'rtl', html: 'ar' },
};
// Български е единственият превод, който авторът може да провери сам. Всички останали са „бета“.
const VERIFIED = new Set(['bg','ru','uk','pl','es','fr','pt','ro','lv','lt','tr','vi','fi','hi','ar','prs']);

// Докато украинският превод не е пълен, липсващото се показва на руски (най-близкият език), после на английски.
const ALT = {};
let current = FALLBACK;

export function isBeta(code) { return !VERIFIED.has(code); }

// Първият поддържан език от списъка на телефона; иначе английски.
// Персийски (fa) се обслужва от дари; пущунски е ps; урду е ur.
export function detect() {
  const list = (typeof navigator !== 'undefined' && (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language])) || [];
  for (const l of list) {
    const code = String(l || '').toLowerCase().split('-')[0];
    if (code === 'fa' || code === 'prs') return 'prs';
    if (SUPPORTED.includes(code)) return code;
  }
  return FALLBACK;
}

export function isRtl() { return (META[current] || {}).dir === 'rtl'; }

export function setLang(code) {
  current = SUPPORTED.includes(code) && PACKS[code] ? code : FALLBACK;
  if (typeof document !== 'undefined') {
    const m = META[current] || {};
    document.documentElement.lang = m.html || current;
    document.documentElement.dir = m.dir || 'ltr';
    document.title = 'Bliso Speak';
  }
}

export function getLang() { return current; }

// Зарежда езика и го включва.
export async function useLang(code) {
  const c = SUPPORTED.includes(code) ? code : FALLBACK;
  await ensureLang(c);
  setLang(c);
}

function fill(s, vars) {
  if (!vars) return s;
  let out = s;
  for (const k of Object.keys(vars)) out = out.split('{' + k + '}').join(String(vars[k]));
  return out;
}

export function t(key, vars) {
  const s = PACKS[current].ui[key] ?? (PACKS[ALT[current]] || PACKS[FALLBACK]).ui[key] ?? PACKS[FALLBACK].ui[key] ?? key;
  return fill(s, vars);
}

// Изолира вмъкнат текст (напр. финландска дума в арабски текст), за да не се разбърква посоката.
// В езиците отляво надясно не променя нищо.
export function iso(s) { return isRtl() ? '⁨' + s + '⁩' : String(s); }

export function wordMeaning(group, idx) {
  const own = PACKS[current].words[group];
  if (own && own[idx] !== undefined) return own[idx];
  const alt = PACKS[ALT[current]] && PACKS[ALT[current]].words[group];
  if (alt && alt[idx] !== undefined) return alt[idx];
  const fb = PACKS[FALLBACK].words[group];
  return fb ? fb[idx] : '';
}

export function pathTitle(id) {
  return PACKS[current].path[id] ?? (PACKS[ALT[current]] || {path: {}}).path[id] ?? PACKS[FALLBACK].path[id] ?? id;
}

// Превод на изречение от тест за напредък.
export function testSentenceTr(id, idx) {
  const own = PACKS[current].tests[id];
  if (own && own[idx] !== undefined) return own[idx];
  const alt = PACKS[ALT[current]] && PACKS[ALT[current]].tests[id];
  if (alt && alt[idx] !== undefined) return alt[idx];
  const fb = PACKS[FALLBACK].tests[id];
  return fb ? fb[idx] : '';
}

export function missionText(id) {
  return PACKS[current].missions[id] ?? (PACKS[ALT[current]] || {missions: {}}).missions[id] ?? PACKS[FALLBACK].missions[id];
}

// Примерна държава за изречението „Откъде си“, различна за всеки език.
export function exampleFrom() { return PACKS[current].ex.from; }
export function exampleCountry() { return PACKS[current].ex.country; }

export function fillCountry(s) { return String(s).split('{country}').join(exampleCountry()); }
export function fillFrom(s) { return String(s).split('{from}').join(exampleFrom()); }

export const _packs = PACKS;
