const form=document.querySelector('#lead-form');
const toast=document.querySelector('.toast');
const packageModal=document.querySelector('#package-modal');
const packageForm=document.querySelector('#package-form');
const leadEndpoint='https://script.google.com/macros/s/AKfycbw3IeBcPNJA79zKh6ldD8Fbn5ol4k3qYISO4clhj9a83AjEO7BfWlTDWsReg82Ghq-OBA/exec';
const leadTransport=document.createElement('iframe');
leadTransport.name='lead-sheet-transport';
leadTransport.hidden=true;
leadTransport.setAttribute('aria-hidden','true');
document.body.append(leadTransport);
const closePackageModal=()=>{packageModal.classList.remove('is-open');packageModal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');};
const showToast=()=>{toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),4500);};
const submitLead=form=>{
  const button=form.querySelector('button[type="submit"]');
  const initialText=button?.textContent;
  const data=Object.fromEntries(new FormData(form).entries());
  data.source='study.dia-consulting.com.ua';
  if(button){button.disabled=true;button.textContent='ВІДПРАВЛЯЄМО…';}
  try{
    const transport=document.createElement('form');
    transport.method='POST';
    transport.action=leadEndpoint;
    transport.target=leadTransport.name;
    Object.entries(data).forEach(([name,value])=>{
      const input=document.createElement('input');
      input.type='hidden';
      input.name=name;
      input.value=value;
      transport.append(input);
    });
    document.body.append(transport);
    transport.submit();
    transport.remove();
    form.reset();
    showToast();
    return true;
  }catch(error){
    console.error('Lead submission failed',error);
    window.alert('Не вдалося надіслати заявку. Спробуйте ще раз.');
    return false;
  }finally{
    if(button){button.disabled=false;button.textContent=initialText;}
  }
};
document.querySelectorAll('[data-plan]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();packageForm.plan.value=link.dataset.plan;packageModal.classList.add('is-open');packageModal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');setTimeout(()=>packageForm.elements.name.focus(),180);}));
document.querySelectorAll('[data-modal-close]').forEach(button=>button.addEventListener('click',closePackageModal));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&packageModal.classList.contains('is-open'))closePackageModal();});
form.addEventListener('submit',event=>{event.preventDefault();submitLead(form);});
packageForm.addEventListener('submit',event=>{event.preventDefault();if(submitLead(packageForm))closePackageModal();});

const modules=[
  {title:'Вступний урок',category:'СТАРТ',lessons:['Практика 1. Правила проходження Школи продажів.','Практика 2. Формування наміру на програму та постановка цілей.','Практика 3. Дії для підсилення ефективності продажів і показники для вимірювання динаміки програми.','Навчання → впровадження → зворотний зв’язок → корекція → результат.'],homework:'Чекліст: правила, практики та приклади дій.\n1. Прописати й оцифрувати ціль на програму.\n2. Сформувати 30 гіпотез для досягнення цілі — конкретних дій із відмітками виконання.\n3. Упровадити ключові випереджувальні та запізнілі показники для відстеження динаміки проходження курсу.'},
  {title:'Фундамент високих продажів',category:'ФУНДАМЕНТ',lessons:['Практика 1. Аналіз поточної системи: де втрачається час і клієнти, слабкі місця, точки зростання, стан продавця / експерта / керівника, оцінка відділу продажів.','Практика 2. Складові системи продажів. Детальний аудит відділу для фіксації ключових етапів і планування покращень: B2B та B2C.','Практика 3. Колесо балансу продажів і формування точки А.'],homework:'1. Очистити робочий простір: ноутбук і папки.\n2. Провести аудит системи продажів або зафіксувати ключові стартові дії.\n3. Упровадити звіти в систему продажів.'},
  {title:'Психологія сучасних продажів',category:'ПСИХОЛОГІЯ',lessons:['Урок 1. Психологія сучасного клієнта: чому люди купують або не купують, нові принципи продажів 2026, сервісні продажі та глибинні інтерв’ю.','Урок 2. Базові імперативи продажів і управління діалогом.'],homework:'Прописати: 10 фраз за системою «теза — доказ — питання»; 10 відкритих і 10 закритих запитань; 5 альтернативних і 5 спрямовувальних запитань.'},
  {title:'Ресурсний стан та структура продажів',category:'ОСОБИСТІСТЬ',lessons:['Урок 1. Енергія продавця: страхи в продажах, ресурсний стан, дисципліна, управління емоціями та впевненість.','Урок 2. Структура продажів товарів і послуг: B2C-товари — встановлення контакту, виявлення потреб, презентація, робота із запереченнями, резюме діалогу; B2B і B2C-послуги.'],homework:'1. Обрати одну дію для посилення стану в продажах.\n2. Прописати етапи продажів під вашу сферу.\n3. Надіслати діалог, переписку або зустріч для аналізу.\n4. Скласти 10 причин, чому клієнт має купити саме у вас.'},
  {title:'Архітектура шляху клієнта',category:'СИСТЕМА',lessons:['Урок 1. Архітектура продажу: шлях клієнта, етапи переговорів, логіка діалогу, сильна презентація та структура продажу.','Урок 2. Ефективні воронки продажів і їх посилення: вхідний запит, робота з базою, партнерства та холодні контакти.'],homework:'1. Прописати шлях клієнта під свій напрям.\n2. Визначити воронки, якими рухаються клієнти, і 3 дії для посилення кожної з них.'},
  {title:'Майстерність переговорів і взаємодія з клієнтами',category:'КОМУНІКАЦІЯ',lessons:['Урок 1. Типи клієнтів і правила взаємодії з ними.','Урок 2. Скрипти та план їх складання за етапами.','Урок 3. Допродажі: upsell, cross-sell, техніки, пакетні продажі та середній чек.','Урок 4. Дожими: як доводити клієнта до результату.'],homework:'1. Прописати скрипт продажів під свою комунікацію.\n2. Зафіксувати фішки для допродажів або отримання зворотного зв’язку.'},
  {title:'Цифри, які керують продажами',category:'АНАЛІТИКА',lessons:['Урок 1. Ймовірність продажу та способи впливу на неї.','Урок 2. Інструменти, які посилюють довіру й продажі.','Урок 3. Показники ефективності та їх використання.'],homework:'1. Упровадити систему вимірювання якості продажів: розібрати 3–5 діалогів.\n2. Виміряти динаміку та визначити ключові цифри для аналітики своїх дій.'},
  {title:'Техніки продажів для збільшення грошового потоку',category:'ЗРОСТАННЯ',lessons:['Урок 1. Робота з клієнтом у довгу: LTV, повторні продажі та рекомендації — як заробляти більше без реклами.','Урок 2. Техніка Getting Naked для послуг і наставництв.','Урок 3. Кейси та довіра до продукту / послуги.','Урок 4. Дії, які системно виводять у масштаб. Захист навчання для пакетів «Старт» і «Про»: точка А — точка Б, зміни та план дій.'],homework:'Підготувати план дій для масштабування та презентувати результати переходу з точки А в точку Б.'},
  {title:'Архітектура системи продажів',category:'СИСТЕМА',lessons:['Урок 1. Із чого складається система продажів: покроковий план побудови відділу продажів під свій напрям.','Урок 2. Взаємодія «маркетинг — продажі — продукт»: як вибудувати й аналізувати кожен елемент.','Урок 3. Автоматизація: CRM, AI, регламенти та контроль. Посилення системи автоматизації відділу.'],homework:'Розробити покроковий план побудови або посилення власної системи продажів.'},
  {title:'Системний керівник продажів',category:'УПРАВЛІННЯ',lessons:['Урок 1. Функції керівника відділу продажів: щомісячні, щотижневі та щоденні.','Урок 2. Принципи роботи й взаємодія з командою.','Урок 3. Як перейти від «сам продаю» до «делегую та управляю».'],homework:'Чекліст і аудіорозбір: сформувати щоденні, щотижневі та щомісячні функції керівника відділу продажів.'},
  {title:'Побудова сильної команди',category:'КОМАНДА',lessons:['Урок 1. Ефективна система підбору менеджерів з продажу та проведення співбесід.','Урок 2. Потужна адаптація менеджера й доведення до результату.','Урок 3. Розробка системи матеріальної мотивації менеджерів на результат: нематеріальна мотивація, культура, залученість і утримання.'],homework:'Підготувати план підбору, адаптації та мотивації менеджерів для вашої команди.'},
  {title:'Регулярний менеджмент і масштабування',category:'МАСШТАБУВАННЯ',lessons:['Урок 1. Основи ефективного делегування й управління відділом: що робити, якщо менеджер не виконує показники; випробувальний термін і коректне звільнення.','Урок 2. Регулярний менеджмент: планерки, one-to-one та постановка завдань.','Посилення курсу: системний підхід, активності й енергія, вдячність, упевненість і управління грошима.'],homework:'Сформувати план розвитку відділу продажів та календар регулярного менеджменту.'}
];
const introModule=modules.shift();
modules[10]={title:'Регулярний менеджмент',category:'УПРАВЛІННЯ',lessons:['Урок 1. Основи ефективного делегування й управління відділом: що робити, якщо менеджер не виконує показники; випробувальний термін і коректне звільнення.','Урок 2. Регулярний менеджмент: планерки, one-to-one та постановка завдань.'],homework:'Сформувати календар регулярного менеджменту та правила делегування для свого відділу.'};
modules.push({title:'Масштабування та план розвитку відділу продажів',category:'МАСШТАБУВАННЯ',lessons:['Посилення курсу 1. Урок для впровадження системного підходу.','Посилення курсу 2. Активності та енергія.','Посилення курсу 3. Вдячність: як розвивати впевненість у собі.','Посилення курсу 4. Гроші та підходи до управління грошима.'],homework:'Сформувати план масштабування та розвитку відділу продажів.'});
const moduleTabs=document.querySelectorAll('.module-tabs button');
const introTab=document.querySelector('[data-intro]');
const moduleFolder=document.querySelector('.module-folder');
const moduleTitle=document.querySelector('#module-title');
const moduleResult=document.querySelector('#module-result');
const moduleLessons=document.querySelector('#module-lessons');
const moduleNumber=document.querySelector('.module-number');
const moduleCategory=document.querySelector('.module-copy>p');
function renderModule(item,number,label){
  moduleTitle.textContent=item.title;
  moduleResult.textContent=item.homework;
  moduleLessons.replaceChildren(...item.lessons.map(lesson=>{const li=document.createElement('li');li.textContent=lesson;return li;}));
  moduleCategory.textContent=`${label} · ${item.category}`;
  moduleNumber.textContent=String(number).padStart(2,'0');
}
renderModule(introModule,0,'ВСТУПНИЙ БЛОК');
introTab.addEventListener('click',()=>{
  moduleTabs.forEach(button=>button.classList.remove('is-active'));
  introTab.classList.add('is-active');
  renderModule(introModule,0,'ВСТУПНИЙ БЛОК');
  moduleFolder.style.animation='none';
  requestAnimationFrame(()=>{moduleFolder.style.animation='folder-in .36s ease';});
});
moduleTabs.forEach(tab=>tab.addEventListener('click',()=>{
  const index=Number(tab.dataset.module)-1;
  moduleTabs.forEach(button=>button.classList.toggle('is-active',button===tab));
  introTab.classList.remove('is-active');
  renderModule(modules[index],index+1,`МОДУЛЬ ${index+1}`);
  moduleFolder.style.animation='none';
  requestAnimationFrame(()=>{moduleFolder.style.animation='folder-in .36s ease';});
}));

const pricingPackages={Start:{old:'€500',windows:['€350','€400','€450','€500'],cta:'ОБРАТИ START'},Pro:{old:'€1000',windows:['€700','€800','€900','€1000'],cta:'ОБРАТИ PRO'},VIP:{old:'€2400',windows:['€1680','€1920','€2160','€2400'],cta:'ОБРАТИ VIP'}};
const pricePlanTabs=document.querySelectorAll('[data-price-plan]');
if(pricePlanTabs.length){const planLabel=document.querySelector('#pricing-plan'),oldPrice=document.querySelector('#pricing-old'),currentPrice=document.querySelector('#pricing-current'),cta=document.querySelector('#pricing-cta'),windowPrices=document.querySelectorAll('[data-window-price]');const updatePricing=planName=>{const plan=pricingPackages[planName];planLabel.textContent=planName.toUpperCase();oldPrice.textContent=plan.old;currentPrice.textContent=plan.windows[0];cta.dataset.plan=planName;cta.textContent=plan.cta;windowPrices.forEach((node,index)=>node.textContent=plan.windows[index]);pricePlanTabs.forEach(tab=>tab.classList.toggle('is-active',tab.dataset.pricePlan===planName))};pricePlanTabs.forEach(tab=>tab.addEventListener('click',()=>updatePricing(tab.dataset.pricePlan)));updatePricing('Start')}
