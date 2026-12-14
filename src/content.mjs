// The two languages share routes, technical names and contact destinations.
export const links = {
  linkedin: 'https://linkedin.com/in/sara-asiri',
  github: 'https://github.com/soso24101425-oss',
  repo: 'https://github.com/soso24101425-oss/AgriStressAI',
  tech: 'https://techraco.com/',
  email: 'soso24101425@gmail.com',
  cv: 'Sara-Abdullah-CV.pdf'
}

export const en = {
  lang: 'en', dir: 'ltr', name: 'Sara Abdullah',
  role: 'AI Engineer & Software Developer',
  intro: 'I specialize in machine learning and computer vision. My work ranges from detecting crop stress in leaf images to building bilingual websites.',
  description: 'Sara Abdullah is an AI engineer and software developer specializing in machine learning and computer vision. Explore AgriStressAI, Techraco and her technical experience.',
  nav: {home:'Home', projects:'Projects', about:'About', expertise:'Expertise', credentials:'Credentials', contact:'Contact'},
  navigation:'Main navigation', menu:'Menu', close:'Close menu', skip:'Skip to content',
  language:'العربية', explore:'Explore My Work', cv:'Download CV', contact:'Get in touch',
  pause:'Pause animation', play:'Play animation',
  work:'Featured Projects', read:'View case study', other:'Next project', source:'View on GitHub', visit:'Visit Techraco',
  leafAlt:'Illustration of a crop leaf with areas of interest marked for inspection',
  desktopAlt:'Techraco homepage on desktop', phoneAlt:'Techraco homepage on mobile',
  agriculture:{
    category:'Computer vision', type:'Graduation project', year:'2025–2026',
    lead:'A computer vision application that looks for early signs of environmental stress in crops from a leaf photograph.',
    summary:'For my graduation project at King Khalid University, I worked on the path from an uploaded leaf image to a stress prediction a grower can review.',
    tools:['Python','OpenCV','TensorFlow','PyTorch','Flask','Git','GitHub'],
    sections:[
      ['The problem','A change in leaf color or texture can be easy to miss. By the time stress is obvious across a crop, a grower may have lost valuable time. We wanted to make the first inspection as simple as uploading a photograph.'],
      ['Research','We looked at how leaf images could help distinguish drought, heat and nutrient stress. The model was trained mainly on tomato leaves. That matters when interpreting a prediction for another plant species.'],
      ['Architecture','I separated image preparation from model inference so I could check the input before passing it to the network. I built a lightweight Flask service for image ingestion and inference. In the public repository, an Express route accepts the upload and calls the Python prediction script.'],
      ['Implementation','I built an OpenCV pipeline to filter and normalize images, and used augmentation to vary the training examples. I trained and validated neural networks with TensorFlow and PyTorch and tracked changes with Git and GitHub.'],
      ['AI pipeline','The published inference code resizes the image to 300 × 300 pixels, converts the color channels into a tensor and normalizes each channel. A PyTorch EfficientNet-B3 model then predicts the stress category.'],
      ['Results','The application connects image upload, stress classification and a report in one workflow. A grower can review estimated severity, see suggested actions and save a PDF. Predictions for crops beyond the tomato training data need further validation.']
    ]
  },
  techraco:{
    category:'Web development', type:'Website design & development',
    lead:'A bilingual website I designed and developed for a technology services company, from service discovery to customer inquiries.',
    summary:'I designed and built Techraco’s public website. Visitors can explore technology services, understand how a project works and send a request in Arabic or English.',
    tools:['Responsive design','Arabic & English','RTL / LTR','Inquiry form'],
    sections:[
      ['The brief','A business owner looking for a new website has a different starting point from someone who needs ongoing support. The site needed to make both paths easy to find.'],
      ['Design process','I organized the site around the questions a prospective customer would ask. The navigation leads to the company, its services and the steps of a project. Visitors can also go straight to the contact form.'],
      ['Bilingual interface','I built Arabic and English versions with a language control in the header. The navigation order, text alignment and placement of the main illustration change with the reading direction.'],
      ['Responsive layout','On smaller screens, the header uses a second row for the section links. The service and contact actions stack so a visitor can reach either one without hunting through a menu.'],
      ['Customer inquiries','The form pairs a service selector with contact details and a space to describe the request. Visitors who prefer a conversation can reach the company directly on WhatsApp.'],
      ['Live website','The site brings the service catalog, project process and contact options together in a single responsive page. I handled both interface design and website development.']
    ]
  },
  demo:'Image preparation', demoNote:'Explore an illustrated example of image preprocessing. This preview runs in your browser and does not make predictions.',
  modes:['Original','Resize','Normalize'],
  modeNotes:['The sample image keeps its original proportions and colors.','The input is resampled to the 300 × 300 grid used by the model.','Each RGB channel is standardized using the model’s mean and standard deviation. The values are mapped back to visible colors for this preview.'],
  compare:'Explore the interface', compareNote:'Screenshots from the live Techraco website. Switch languages to compare the desktop and mobile layouts.', shots:['English','Arabic'],
  about:'About me', bio:'I’m Sara, a computer science graduate from King Khalid University. My focus is machine learning and computer vision, and I’m especially interested in how people use a model’s predictions.',
  philosophy:'That question guided my work on AgriStressAI, from preparing each image for the model to showing a grower what the result means.',
  education:'Education', university:'King Khalid University', degree:'Bachelor of Computer Science', track:'Artificial Intelligence Track', city:'Abha, Saudi Arabia',gpa:'GPA',
  expertise:'Technical expertise',
  skills:[
    ['Artificial intelligence','I work with images, predictive models and large language model applications.',['Machine Learning','Deep Learning','Computer Vision','Large Language Models','Scikit-learn','TensorFlow','PyTorch','OpenCV']],
    ['Programming & development','I use Python for data pipelines and web services, with Git to track each change.',['Python','Flask','Pandas','NumPy','Git','GitHub']],
    ['Data & business intelligence','I prepare data for analysis, query structured records and present the findings visually.',['SQL','Data Analysis','Data Visualization','Data Preprocessing','Database Management','Microsoft Excel']],
    ['IT & infrastructure','My systems background covers operating systems, servers and the networks that connect them.',['Windows Server Basics','Server Administration','Network Infrastructure','Operating System Installation']]
  ],
  credentials:'Certifications & training',
  nvidia:'Rapid Application Development with Large Language Models (LLMs)',competency:'Certificate of Competency',september:'September 2026',verify:'Verify certificate',identifier:'Certificate ID',
  training:[
    ['Artificial Intelligence in E-Commerce','King Saud University (THAKAA) & Zid','Panel discussion and workshop','August 2026'],
    ['Career Readiness in the Age of AI','King Saud University (THAKAA)','Beyond AI Initiative · 5 hours of training','May–July 2026']
  ],
  chat:'Have a project or a role in mind? I’d love to hear about it.', copy:'Copy email address', copied:'Email copied', manual:'Select the email address to copy it.',
  top:'Back to top', back:'All projects',roleLabel:'Role', output:'Live site', code:'Source code'
}

export const ar = {
  lang:'ar',dir:'rtl',name:'سارة عبدالله',role:'مهندسة ذكاء اصطناعي ومطوّرة برمجيات',
  intro:'أتخصص في تعلّم الآلة والرؤية الحاسوبية. تشمل أعمالي اكتشاف إجهاد المحاصيل من صور الأوراق وبناء مواقع بالعربية والإنجليزية.',
  description:'سارة عبدالله، مهندسة ذكاء اصطناعي ومطوّرة برمجيات متخصصة في تعلّم الآلة والرؤية الحاسوبية. تعرّف على مشاريعي وخبراتي التقنية.',
  nav:{home:'الرئيسية',projects:'المشاريع',about:'نبذة عني',expertise:'المهارات',credentials:'الشهادات',contact:'تواصل معي'},
  navigation:'التنقل الرئيسي',menu:'القائمة',close:'إغلاق القائمة',skip:'انتقل إلى المحتوى',
  language:'English',explore:'استكشف أعمالي',cv:'تحميل السيرة الذاتية',contact:'تواصل معي',pause:'إيقاف الحركة مؤقتًا',play:'تشغيل الحركة',
  work:'مشاريع مختارة',read:'دراسة المشروع',other:'المشروع التالي',source:'المشروع على GitHub',visit:'زيارة موقع Techraco',
  leafAlt:'صورة توضيحية لورقة نبات مع تحديد مناطق للفحص',desktopAlt:'الصفحة الرئيسية لموقع Techraco على الحاسوب',phoneAlt:'الصفحة الرئيسية لموقع Techraco على الجوال',
  agriculture:{
    category:'الرؤية الحاسوبية',type:'مشروع التخرج',year:'2025–2026',
    lead:'تطبيق يستخدم الرؤية الحاسوبية لرصد العلامات المبكرة للإجهاد البيئي في المحاصيل من صورة لورقة نبات.',
    summary:'في مشروع تخرجي بجامعة الملك خالد، عملت على المراحل التي تمر بها صورة الورقة منذ رفعها وحتى عرض نتيجة التحليل للمزارع.',
    tools:['Python','OpenCV','TensorFlow','PyTorch','Flask','Git','GitHub'],
    sections:[
      ['المشكلة','قد يصعب ملاحظة تغيّر طفيف في لون الورقة أو ملمسها. وحين تظهر العلامات بوضوح على المحصول، قد تتأخر فرصة التدخل. أردنا أن تبدأ عملية الفحص برفع صورة واحدة.'],
      ['البحث','درسنا كيف يمكن التمييز بين آثار الجفاف والحرارة ونقص العناصر الغذائية من صور الأوراق. اعتمد تدريب النموذج بشكل أساسي على أوراق الطماطم، وهو ما يؤثر في تفسير النتائج عند تحليل أنواع أخرى.'],
      ['بنية النظام','فصلتُ معالجة الصور عن مرحلة التنبؤ لأتمكن من فحص المدخلات قبل تمريرها إلى الشبكة العصبية. طوّرت خدمة خفيفة باستخدام Flask لاستقبال الصور وتشغيل النموذج. وفي النسخة المنشورة من المشروع، يستقبل مسار في Express الصورة ويشغّل برنامج التنبؤ المكتوب بلغة Python.'],
      ['التنفيذ','استخدمت OpenCV لترشيح الصور وتطبيع قيمها، ووسّعت تنوّع أمثلة التدريب بتحويل الصور. درّبت الشبكات العصبية وتحققت من نتائجها باستخدام TensorFlow وPyTorch، وتابعت التغييرات عبر Git وGitHub.'],
      ['مراحل التنبؤ','يضبط البرنامج المنشور أبعاد الصورة إلى 300 × 300 بكسل، ويحوّل قنوات الألوان إلى موتر ثم يطبّع قيم كل قناة. بعد ذلك يتنبأ نموذج EfficientNet-B3 المبني باستخدام PyTorch بفئة الإجهاد.'],
      ['النتائج','يجمع التطبيق بين رفع الصورة وتصنيف الإجهاد وإعداد التقرير. يستطيع المزارع مراجعة شدة الإجهاد المقدّرة والإجراءات المقترحة وحفظ التقرير بصيغة PDF. ولا تزال النتائج بحاجة إلى تحقق إضافي عند تحليل محاصيل أخرى غير الطماطم.']
    ]
  },
  techraco:{
    category:'تطوير الويب',type:'تصميم الموقع وتطويره',
    lead:'صممت وطوّرت موقعًا ثنائي اللغة لشركة خدمات تقنية، يتيح للزائر استكشاف الخدمات وإرسال طلبه.',
    summary:'صممت موقع Techraco وطوّرته ليتمكن العملاء من التعرّف على الخدمات التقنية وفهم آلية العمل وإرسال طلباتهم بالعربية أو الإنجليزية.',
    tools:['تصميم متجاوب','العربية والإنجليزية','دعم اتجاهي القراءة','نموذج طلب خدمة'],
    sections:[
      ['احتياجات العميل','يختلف هدف من يريد إنشاء موقع جديد عن هدف من يبحث عن دعم فني مستمر. لذلك كان من المهم أن يصل كل زائر إلى الخدمة المناسبة بسهولة.'],
      ['عملية التصميم','رتبت المحتوى وفق الأسئلة التي تدور في ذهن العميل المحتمل. يتيح شريط التنقل الوصول إلى نبذة عن الشركة وخدماتها وخطوات تنفيذ المشروع، مع إمكانية الانتقال مباشرة إلى نموذج التواصل.'],
      ['واجهة بلغتين','أنشأت نسختين عربية وإنجليزية مع زر لتبديل اللغة في أعلى الصفحة. يتغير ترتيب عناصر التنقل ومحاذاة النص ومكان الرسم الرئيسي مع اتجاه القراءة.'],
      ['تجربة الجوال','على الشاشات الصغيرة تنتقل روابط الأقسام إلى صف ثانٍ، ويظهر زر استكشاف الخدمات وزر التواصل أحدهما تحت الآخر ليصل إليهما الزائر بسهولة.'],
      ['طلبات العملاء','يجمع النموذج بين اختيار الخدمة وإدخال معلومات التواصل وشرح تفاصيل الطلب. ويمكن للزائر بدء محادثة مباشرة مع الشركة عبر واتساب.'],
      ['الموقع المنشور','يجمع الموقع الخدمات وخطوات تنفيذ المشروع ووسائل التواصل في صفحة متجاوبة. توليت تصميم الواجهة وتطوير الموقع.']
    ]
  },
  demo:'تجهيز الصورة',demoNote:'جرّب خطوات تجهيز صورة توضيحية داخل المتصفح. تعرض التجربة أثر المعالجة فقط دون إجراء تنبؤات.',
  modes:['الأصل','تغيير الحجم','التطبيع'],
  modeNotes:['تحتفظ الصورة التوضيحية بأبعادها وألوانها الأصلية.','تُضبط أبعاد الصورة إلى شبكة من 300 × 300 بكسل كما في مدخلات النموذج.','تُطبّع قيم كل قناة لونية باستخدام المتوسط والانحراف المعياري للنموذج، ثم تحوّل القيم إلى ألوان مرئية لتوضيح الأثر.'],
  compare:'استكشف الواجهة',compareNote:'لقطات من موقع Techraco المنشور. بدّل اللغة لمقارنة التخطيط على الحاسوب والجوال.',shots:['الإنجليزية','العربية'],
  about:'نبذة عني',bio:'أنا سارة، خريجة علوم الحاسب من جامعة الملك خالد. أتخصص في تعلّم الآلة والرؤية الحاسوبية، ويهمني كيف يستفيد الناس من توقعات النماذج في قراراتهم.',
  philosophy:'رافقني هذا السؤال خلال عملي على مشروع AgriStressAI، من تجهيز الصورة للنموذج حتى عرض النتيجة للمزارع بأسلوب واضح.',
  education:'التعليم',university:'جامعة الملك خالد',degree:'بكالوريوس علوم الحاسب',track:'مسار الذكاء الاصطناعي',city:'أبها، المملكة العربية السعودية',gpa:'المعدل',
  expertise:'المهارات التقنية',
  skills:[
    ['الذكاء الاصطناعي','أعمل على تحليل الصور والنماذج التنبؤية وتطبيقات النماذج اللغوية الكبيرة.',['تعلّم الآلة','التعلّم العميق','الرؤية الحاسوبية','النماذج اللغوية الكبيرة','Scikit-learn','TensorFlow','PyTorch','OpenCV']],
    ['البرمجة والتطوير','أستخدم Python لمعالجة البيانات وبناء خدمات الويب، وأتابع التعديلات باستخدام Git.',['Python','Flask','Pandas','NumPy','Git','GitHub']],
    ['البيانات وذكاء الأعمال','أجهّز البيانات للتحليل، وأستعلم عن السجلات المنظّمة وأعرض النتائج بصريًا.',['SQL','تحليل البيانات','تصوّر البيانات','المعالجة المسبقة للبيانات','إدارة قواعد البيانات','Microsoft Excel']],
    ['تقنية المعلومات والبنية التحتية','تشمل خبرتي أنظمة التشغيل والخوادم والشبكات التي تربط بينها.',['أساسيات Windows Server','إدارة الخوادم','البنية التحتية للشبكات','تثبيت أنظمة التشغيل']]
  ],
  credentials:'الشهادات والتدريب',nvidia:'التطوير السريع للتطبيقات باستخدام النماذج اللغوية الكبيرة',competency:'شهادة كفاءة',september:'سبتمبر 2026',verify:'التحقق من الشهادة',identifier:'معرّف الشهادة',
  training:[
    ['الذكاء الاصطناعي في التجارة الإلكترونية','جامعة الملك سعود (ذكاء) وزد','جلسة حوارية وورشة عمل','أغسطس 2026'],
    ['الجاهزية المهنية في عصر الذكاء الاصطناعي','جامعة الملك سعود (ذكاء)','مبادرة ما وراء الذكاء الاصطناعي · 5 ساعات تدريبية','مايو – يوليو 2026']
  ],
  chat:'لديك مشروع أو فرصة عمل؟ يسعدني أن أسمع منك.',copy:'نسخ البريد الإلكتروني',copied:'نُسخ البريد الإلكتروني',manual:'حدّد عنوان البريد الإلكتروني لنسخه.',
  top:'أعلى الصفحة',back:'جميع المشاريع',roleLabel:'دوري',output:'الموقع',code:'المستودع'
}

Object.assign(en, {
  intro:'I build machine learning and computer vision tools that turn images into practical insights.',
  headline:['Sara','Abdullah'], scroll:'Scroll to explore', theme:['Switch to light mode','Switch to dark mode'],
  forms:['Bloom','Knot','Wave'],choose:'Particle sculpture',contact:'Let’s talk',explore:'Explore my work',
  missing:'Page not found', lost:'This address doesn’t match a page in my portfolio.', home:'Return home',
  work:'Selected work', credentials:'Education & credentials', contactHeading:'Get in touch',
  nav:{home:'Home',about:'About',projects:'Projects',expertise:'Expertise',credentials:'Credentials',contact:'Contact'},
  aboutText:'What does a grower need to know after uploading a photo of a leaf?',
  techFocus:'In web development, I bring the same attention to the interface, especially when a site has to feel natural in both Arabic and English.',
  study:'Case study', mail:'Email',read:'View case study', trainingTitle:'Professional training',
  switchView:'Preview language',photoCaption:'Illustrative leaf image',process:'Model input',product:'Customer journey',
  agriPath:['Leaf image','Image preparation','Model inference','Stress report'],techPath:['Service','Project details','Inquiry','Contact']
})
Object.assign(ar, {
  intro:'أطوّر أدوات بتقنيات تعلّم الآلة والرؤية الحاسوبية لاستخلاص معلومات مفيدة من الصور.',
  headline:['سارة','عبدالله'],scroll:'مرّر للاستكشاف',theme:['التبديل إلى المظهر الفاتح','التبديل إلى المظهر الداكن'],
  forms:['زهرة','عقدة','موجة'],choose:'شكل المجسّم',contact:'لنتحدث',explore:'استكشف أعمالي',
  missing:'الصفحة غير موجودة',lost:'لا توجد صفحة بهذا العنوان ضمن موقعي.',home:'العودة إلى الرئيسية',
  work:'أعمال مختارة',credentials:'التعليم والشهادات',contactHeading:'تواصل معي',
  nav:{home:'الرئيسية',about:'نبذة عني',projects:'المشاريع',expertise:'المهارات',credentials:'الشهادات',contact:'تواصل معي'},
  aboutText:'ماذا يحتاج المزارع أن يعرف بعد رفع صورة لورقة نبات؟',
  techFocus:'وفي تطوير الويب، أولي الواجهة الاهتمام نفسه، خصوصًا عندما يتنقّل الزائر بين العربية والإنجليزية.',
  study:'دراسة المشروع',mail:'البريد الإلكتروني',read:'استكشف المشروع',trainingTitle:'التدريب المهني',
  switchView:'لغة المعاينة',photoCaption:'صورة توضيحية لورقة نبات',process:'تجهيز مدخلات النموذج',product:'رحلة العميل',
  agriPath:['صورة الورقة','معالجة الصورة','التنبؤ','تقرير الإجهاد'],techPath:['اختيار الخدمة','تفاصيل المشروع','طلب الخدمة','التواصل']
})
