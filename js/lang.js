/* ==========================================================
   lang.js – translates the whole page when the visitor picks a language
   in the existing language selector of the menu (js/social.js).
   Languages: English (default), Deutsch, Français, Español, Italiano,
   Português, नेपाली, हिन्दी, 中文, العربية  (Arabic switches to right-to-left)
   - Works on every page, no change to the HTML markup is needed.
   - Menu, social icons and footer are handled by js/social.js (untouched).
   - Text that is not in the dictionary below stays in English; add it to D.
   ========================================================== */
(function () {
  'use strict';
  var ORDER = ['de', 'fr', 'es', 'it', 'ne', 'hi', 'zh', 'ar', 'pt'];

  /* English text -> [de, fr, es, it, ne, hi, zh, ar, pt] */
  var D = {
    'Highlights': ['Auf einen Blick'],
    'Published research paper': ['Veröffentlichte Forschungsarbeit'],
    'Engineering degrees': ['Ingenieurabschlüsse'],
    'Website languages': ['Sprachen der Website'],
    'Featured Publication': ['Ausgewählte Publikation'],
    'Focus Areas': ['Schwerpunkte'],
    'Learning Materials': ['Lernmaterialien'],
    'Materials coming soon.': ['Materialien folgen in Kürze.'],
    'Account': ['Konto'],
    'Password': ['Passwort'],
    'Mobile number': ['Mobilnummer'],
    'Code': ['Code'],
    'Log in': ['Anmelden'],
    'Sign up': ['Registrieren'],
    'Send SMS code': ['SMS-Code senden'],
    'Verify code': ['Code bestätigen'],
    'Forgot password': ['Passwort vergessen'],
    'Save new password': ['Neues Passwort speichern'],
    'Log out': ['Abmelden'],
    'Your materials': ['Deine Materialien'],
    'Sign in for MFA, language, quality, regulatory and professional development materials.': ['Melde dich an für Materialien zu MFA, Sprachen, Qualität, Regulatorik und Weiterbildung.'],
    'PLM & SC Quality Manager | Educator | AI Enthusiast': [
      'PLM- & SC-Qualitätsmanager | Dozent | KI-Enthusiast',
      "Responsable Qualité PLM & SC | Formateur | Passionné d'IA",
      'Gerente de Calidad PLM y SC | Educador | Entusiasta de la IA',
      'PLM & SC Quality Manager | Formatore | Appassionato di IA',
      'PLM र SC गुणस्तर प्रबन्धक | शिक्षक | एआई उत्साही',
      'PLM और SC क्वालिटी मैनेजर | शिक्षक | एआई प्रेमी',
      'PLM 与供应链质量经理 | 教育工作者 | 人工智能爱好者',
      'مدير جودة PLM وسلسلة التوريد | معلّم | شغوف بالذكاء الاصطناعي',
      'Gerente de Qualidade PLM e SC | Educador | Entusiasta de IA'],
    'Making AI simple and practical, helping professionals master Microsoft Copilot, and guiding careers in the age of cloud and AI.': [
      'Ich mache KI einfach und praxisnah, helfe Fachkräften, Microsoft Copilot zu beherrschen, und begleite Karrieren im Zeitalter von Cloud und KI.',
      "Rendre l'IA simple et pratique, aider les professionnels à maîtriser Microsoft Copilot et accompagner les carrières à l'ère du cloud et de l'IA.",
      'Hago que la IA sea simple y práctica, ayudo a los profesionales a dominar Microsoft Copilot y oriento carreras en la era de la nube y la IA.',
      "Rendo l'IA semplice e pratica, aiuto i professionisti a padroneggiare Microsoft Copilot e guido le carriere nell'era del cloud e dell'IA.",
      'एआईलाई सरल र व्यावहारिक बनाउँदै, पेशेवरहरूलाई Microsoft Copilot मा दक्ष बनाउँदै, र क्लाउड तथा एआईको युगमा करियरको मार्गदर्शन गर्दै।',
      'एआई को सरल और व्यावहारिक बनाना, पेशेवरों को Microsoft Copilot में निपुण बनाना, और क्लाउड व एआई के युग में करियर का मार्गदर्शन करना।',
      '让人工智能简单实用，帮助专业人士掌握 Microsoft Copilot，并在云与 AI 时代指引职业发展。',
      'أجعل الذكاء الاصطناعي بسيطًا وعمليًا، وأساعد المهنيين على إتقان Microsoft Copilot، وأوجّه المسارات المهنية في عصر السحابة والذكاء الاصطناعي.',
      'Tornar a IA simples e prática, ajudar profissionais a dominar o Microsoft Copilot e orientar carreiras na era da nuvem e da IA.'],
    'Connect With Me': ['Kontakt aufnehmen', 'Me contacter', 'Conecta conmigo', 'Contattami', 'मसँग जोडिनुहोस्', 'मुझसे जुड़ें', '联系我', 'تواصل معي', 'Fale comigo'],
    'Learn More': ['Mehr erfahren', 'En savoir plus', 'Más información', 'Scopri di più', 'थप जान्नुहोस्', 'और जानें', '了解更多', 'اعرف المزيد', 'Saiba mais'],
    'About Me': ['Über mich', 'À propos de moi', 'Sobre mí', 'Chi sono', 'मेरो बारेमा', 'मेरे बारे में', '关于我', 'نبذة عني', 'Sobre mim'],
    'Passionate about empowering people through technology and education.': [
      'Leidenschaftlich dabei, Menschen durch Technologie und Bildung zu stärken.',
      "Passionné par l'autonomisation des personnes grâce à la technologie et à l'éducation.",
      'Apasionado por empoderar a las personas mediante la tecnología y la educación.',
      "Appassionato di dare potere alle persone attraverso la tecnologia e l'istruzione.",
      'प्रविधि र शिक्षामार्फत मानिसहरूलाई सशक्त बनाउन उत्साहित।',
      'प्रौद्योगिकी और शिक्षा के माध्यम से लोगों को सशक्त बनाने के लिए समर्पित।',
      '致力于通过技术与教育赋能每一个人。',
      'شغوف بتمكين الناس من خلال التكنولوجيا والتعليم.',
      'Apaixonado por capacitar pessoas por meio da tecnologia e da educação.'],
    "I am an educator, technology professional and AI enthusiast with a Master's degree in Biomedical Engineering (Universität zu Lübeck). I work as PLM & SC Quality Manager at Medentika and help students, professionals and organisations use modern technology for productivity and innovation.": [
      'Ich bin Dozent, Technologie-Profi und KI-Enthusiast mit einem Master in Biomedizinischer Technik (Universität zu Lübeck). Als PLM- & SC-Qualitätsmanager bei Medentika unterstütze ich Studierende, Fachkräfte und Organisationen dabei, moderne Technologie für Produktivität und Innovation zu nutzen.',
      "Je suis formateur, professionnel des technologies et passionné d'IA, titulaire d'un master en génie biomédical (Universität zu Lübeck). Je travaille comme responsable qualité PLM & SC chez Medentika et j'aide étudiants, professionnels et organisations à utiliser les technologies modernes pour la productivité et l'innovation.",
      'Soy educador, profesional de la tecnología y entusiasta de la IA, con un máster en Ingeniería Biomédica (Universität zu Lübeck). Trabajo como Gerente de Calidad PLM y SC en Medentika y ayudo a estudiantes, profesionales y organizaciones a usar la tecnología moderna para la productividad y la innovación.',
      "Sono formatore, professionista della tecnologia e appassionato di IA, con un master in Ingegneria Biomedica (Universität zu Lübeck). Lavoro come PLM & SC Quality Manager presso Medentika e aiuto studenti, professionisti e organizzazioni a usare la tecnologia moderna per produttività e innovazione.",
      'म एक शिक्षक, प्रविधि पेशेवर र एआई उत्साही हुँ, बायोमेडिकल इन्जिनियरिङमा मास्टर्स डिग्री (Universität zu Lübeck) सहित। म Medentika मा PLM र SC गुणस्तर प्रबन्धकको रूपमा काम गर्छु र विद्यार्थी, पेशेवर तथा संस्थाहरूलाई उत्पादकता र नवप्रवर्तनका लागि आधुनिक प्रविधि प्रयोग गर्न मद्दत गर्छु।',
      'मैं एक शिक्षक, प्रौद्योगिकी पेशेवर और एआई प्रेमी हूँ, जिसने बायोमेडिकल इंजीनियरिंग में मास्टर डिग्री (Universität zu Lübeck) प्राप्त की है। मैं Medentika में PLM और SC क्वालिटी मैनेजर के रूप में काम करता हूँ और छात्रों, पेशेवरों तथा संगठनों को उत्पादकता और नवाचार के लिए आधुनिक तकनीक का उपयोग करने में मदद करता हूँ।',
      '我是一名教育工作者、技术专业人士和人工智能爱好者，拥有生物医学工程硕士学位（吕贝克大学）。我在 Medentika 担任 PLM 与供应链质量经理，帮助学生、专业人士和组织利用现代技术提升效率、推动创新。',
      'أنا معلّم ومتخصص في التكنولوجيا وشغوف بالذكاء الاصطناعي، وأحمل درجة الماجستير في الهندسة الطبية الحيوية (جامعة لوبيك). أعمل مدير جودة PLM وسلسلة التوريد في Medentika، وأساعد الطلاب والمهنيين والمؤسسات على استخدام التكنولوجيا الحديثة لتحقيق الإنتاجية والابتكار.',
      'Sou educador, profissional de tecnologia e entusiasta de IA, com mestrado em Engenharia Biomédica (Universität zu Lübeck). Trabalho como Gerente de Qualidade PLM e SC na Medentika e ajudo estudantes, profissionais e organizações a usar a tecnologia moderna para produtividade e inovação.'],
    'Read more': ['Weiterlesen', 'Lire la suite', 'Leer más', 'Leggi di più', 'थप पढ्नुहोस्', 'और पढ़ें', '阅读更多', 'اقرأ المزيد', 'Ler mais'],
    'Areas of Expertise': ['Fachgebiete', "Domaines d'expertise", 'Áreas de especialización', 'Aree di competenza', 'विशेषज्ञताका क्षेत्रहरू', 'विशेषज्ञता के क्षेत्र', '专业领域', 'مجالات الخبرة', 'Áreas de especialização'],
    'Where I share knowledge and practical insights.': [
      'Hier teile ich Wissen und praktische Einblicke.', 'Là où je partage connaissances et expériences pratiques.',
      'Donde comparto conocimientos y experiencias prácticas.', 'Dove condivido conoscenze e spunti pratici.',
      'जहाँ म ज्ञान र व्यावहारिक अन्तर्दृष्टि बाँड्छु।', 'जहाँ मैं ज्ञान और व्यावहारिक अनुभव साझा करता हूँ।',
      '我在此分享知识与实用见解。', 'حيث أشارك المعرفة والرؤى العملية.', 'Onde compartilho conhecimento e insights práticos.'],
    'Artificial Intelligence': ['Künstliche Intelligenz', 'Intelligence artificielle', 'Inteligencia artificial', 'Intelligenza artificiale', 'कृत्रिम बुद्धिमत्ता', 'कृत्रिम बुद्धिमत्ता', '人工智能', 'الذكاء الاصطناعي', 'Inteligência Artificial'],
    'AI fundamentals, machine learning, generative AI and prompt engineering.': [
      'KI-Grundlagen, maschinelles Lernen, generative KI und Prompt Engineering.',
      "Fondamentaux de l'IA, apprentissage automatique, IA générative et prompt engineering.",
      'Fundamentos de IA, aprendizaje automático, IA generativa e ingeniería de prompts.',
      'Fondamenti di IA, machine learning, IA generativa e prompt engineering.',
      'एआईका आधारभूत कुरा, मेसिन लर्निङ, जेनेरेटिभ एआई र प्रम्प्ट इन्जिनियरिङ।',
      'एआई की बुनियादी बातें, मशीन लर्निंग, जनरेटिव एआई और प्रॉम्प्ट इंजीनियरिंग।',
      'AI 基础、机器学习、生成式 AI 与提示工程。',
      'أساسيات الذكاء الاصطناعي والتعلّم الآلي والذكاء الاصطناعي التوليدي وهندسة الأوامر.',
      'Fundamentos de IA, aprendizado de máquina, IA generativa e engenharia de prompts.'],
    'Microsoft Copilot': ['Microsoft Copilot', 'Microsoft Copilot', 'Microsoft Copilot', 'Microsoft Copilot', 'Microsoft Copilot', 'Microsoft Copilot', 'Microsoft Copilot', 'Microsoft Copilot', 'Microsoft Copilot'],
    'AI-driven workflows and smarter workplaces.': [
      'KI-gestützte Arbeitsabläufe und intelligentere Arbeitsplätze.', 'Flux de travail pilotés par l’IA et lieux de travail plus intelligents.',
      'Flujos de trabajo con IA y lugares de trabajo más inteligentes.', 'Flussi di lavoro basati sull’IA e luoghi di lavoro più intelligenti.',
      'एआई-सञ्चालित कार्यप्रवाह र स्मार्ट कार्यस्थल।', 'एआई-संचालित वर्कफ़्लो और स्मार्ट कार्यस्थल।',
      'AI 驱动的工作流程与更智能的工作场所。', 'سير عمل مدعوم بالذكاء الاصطناعي وأماكن عمل أكثر ذكاءً.',
      'Fluxos de trabalho com IA e ambientes de trabalho mais inteligentes.'],
    'Cloud Computing': ['Cloud Computing', 'Cloud computing', 'Computación en la nube', 'Cloud computing', 'क्लाउड कम्प्युटिङ', 'क्लाउड कंप्यूटिंग', '云计算', 'الحوسبة السحابية', 'Computação em nuvem'],
    'Azure, cloud architecture, automation and digital transformation.': [
      'Azure, Cloud-Architektur, Automatisierung und digitale Transformation.', 'Azure, architecture cloud, automatisation et transformation numérique.',
      'Azure, arquitectura en la nube, automatización y transformación digital.', 'Azure, architettura cloud, automazione e trasformazione digitale.',
      'Azure, क्लाउड आर्किटेक्चर, अटोमेसन र डिजिटल रूपान्तरण।', 'Azure, क्लाउड आर्किटेक्चर, ऑटोमेशन और डिजिटल परिवर्तन।',
      'Azure、云架构、自动化与数字化转型。', 'Azure والبنية السحابية والأتمتة والتحول الرقمي.',
      'Azure, arquitetura em nuvem, automação e transformação digital.'],
    'Career Growth': ['Karriereentwicklung', 'Évolution de carrière', 'Crecimiento profesional', 'Crescita professionale', 'करियर विकास', 'करियर विकास', '职业发展', 'التطور المهني', 'Crescimento de carreira'],
    'Skills, certifications and personal branding.': [
      'Fähigkeiten, Zertifizierungen und Personal Branding.', 'Compétences, certifications et personal branding.',
      'Habilidades, certificaciones y marca personal.', 'Competenze, certificazioni e personal branding.',
      'सीप, प्रमाणपत्र र व्यक्तिगत ब्रान्डिङ।', 'कौशल, प्रमाणपत्र और पर्सनल ब्रांडिंग।',
      '技能、认证与个人品牌。', 'المهارات والشهادات والعلامة الشخصية.', 'Habilidades, certificações e marca pessoal.'],
    'Latest Articles': ['Neueste Artikel', 'Derniers articles', 'Últimos artículos', 'Ultimi articoli', 'पछिल्ला लेखहरू', 'नवीनतम लेख', '最新文章', 'أحدث المقالات', 'Artigos recentes'],
    'Knowledge sharing for a technology-driven world.': [
      'Wissensaustausch für eine technologiegetriebene Welt.', 'Partage de connaissances pour un monde guidé par la technologie.',
      'Intercambio de conocimientos para un mundo impulsado por la tecnología.', 'Condivisione di conoscenze per un mondo guidato dalla tecnologia.',
      'प्रविधिले सञ्चालित संसारका लागि ज्ञान साझेदारी।', 'प्रौद्योगिकी-संचालित दुनिया के लिए ज्ञान साझा करना।',
      '为技术驱动的世界分享知识。', 'مشاركة المعرفة لعالم تقوده التكنولوجيا.', 'Compartilhamento de conhecimento para um mundo orientado pela tecnologia.'],
    'Getting Started with AI': ['Einstieg in die KI', "Débuter avec l'IA", 'Primeros pasos con la IA', "Iniziare con l'IA", 'एआईसँग सुरु गर्दै', 'एआई के साथ शुरुआत', 'AI 入门', 'البدء مع الذكاء الاصطناعي', 'Primeiros passos com IA'],
    'Fundamentals of AI, machine learning and generative technologies.': [
      'Grundlagen von KI, maschinellem Lernen und generativen Technologien.', "Fondamentaux de l'IA, de l'apprentissage automatique et des technologies génératives.",
      'Fundamentos de la IA, el aprendizaje automático y las tecnologías generativas.', "Fondamenti di IA, machine learning e tecnologie generative.",
      'एआई, मेसिन लर्निङ र जेनेरेटिभ प्रविधिका आधारभूत कुरा।', 'एआई, मशीन लर्निंग और जनरेटिव तकनीकों की बुनियादी बातें।',
      'AI、机器学习与生成式技术的基础知识。', 'أساسيات الذكاء الاصطناعي والتعلّم الآلي والتقنيات التوليدية.', 'Fundamentos de IA, aprendizado de máquina e tecnologias generativas.'],
    'Microsoft Copilot for Productivity': ['Microsoft Copilot für mehr Produktivität', 'Microsoft Copilot pour la productivité', 'Microsoft Copilot para la productividad', 'Microsoft Copilot per la produttività', 'उत्पादकताका लागि Microsoft Copilot', 'उत्पादकता के लिए Microsoft Copilot', '用 Microsoft Copilot 提升效率', 'Microsoft Copilot لزيادة الإنتاجية', 'Microsoft Copilot para produtividade'],
    'Automate daily tasks and improve collaboration.': [
      'Alltägliche Aufgaben automatisieren und die Zusammenarbeit verbessern.', 'Automatisez les tâches quotidiennes et améliorez la collaboration.',
      'Automatiza tareas diarias y mejora la colaboración.', 'Automatizza le attività quotidiane e migliora la collaborazione.',
      'दैनिक कार्यहरू स्वचालित गर्नुहोस् र सहकार्य सुधार्नुहोस्।', 'रोज़मर्रा के कार्यों को स्वचालित करें और सहयोग बेहतर बनाएँ।',
      '自动化日常任务，提升协作效率。', 'أتمتة المهام اليومية وتحسين التعاون.', 'Automatize tarefas diárias e melhore a colaboração.'],
    'Career Growth in the AI Era': ['Karriereentwicklung im KI-Zeitalter', "Évolution de carrière à l'ère de l'IA", 'Crecimiento profesional en la era de la IA', "Crescita professionale nell'era dell'IA", 'एआई युगमा करियर विकास', 'एआई युग में करियर विकास', 'AI 时代的职业发展', 'التطور المهني في عصر الذكاء الاصطناعي', 'Crescimento de carreira na era da IA'],
    'Skills, learning strategies and certifications that matter.': [
      'Fähigkeiten, Lernstrategien und Zertifizierungen, auf die es ankommt.', 'Compétences, stratégies d’apprentissage et certifications qui comptent.',
      'Habilidades, estrategias de aprendizaje y certificaciones que importan.', 'Competenze, strategie di apprendimento e certificazioni che contano.',
      'महत्त्वपूर्ण सीप, सिकाइ रणनीति र प्रमाणपत्रहरू।', 'महत्वपूर्ण कौशल, सीखने की रणनीतियाँ और प्रमाणपत्र।',
      '真正重要的技能、学习策略与认证。', 'المهارات واستراتيجيات التعلّم والشهادات المهمة.', 'Habilidades, estratégias de aprendizado e certificações que importam.'],
    'Follow me on X': ['Folge mir auf X', 'Suivez-moi sur X', 'Sígueme en X', 'Seguimi su X', 'X मा मलाई फलो गर्नुहोस्', 'X पर मुझे फ़ॉलो करें', '在 X 上关注我', 'تابعني على X', 'Siga-me no X'],
    'Global Network': ['Globales Netzwerk', 'Réseau mondial', 'Red global', 'Rete globale', 'विश्वव्यापी सञ्जाल', 'वैश्विक नेटवर्क', '全球网络', 'شبكة عالمية', 'Rede global'],
    'Working across borders: Germany, Nepal and beyond.': [
      'Grenzübergreifend tätig: Deutschland, Nepal und darüber hinaus.', 'Un travail au-delà des frontières : Allemagne, Népal et au-delà.',
      'Trabajando sin fronteras: Alemania, Nepal y más allá.', 'Lavorare oltre i confini: Germania, Nepal e oltre.',
      'सीमा पारि काम: जर्मनी, नेपाल र त्यसभन्दा पर।', 'सीमाओं के पार काम: जर्मनी, नेपाल और उससे आगे।',
      '跨越国界的工作：德国、尼泊尔及更远的地方。', 'العمل عبر الحدود: ألمانيا ونيبال وما بعدهما.', 'Trabalhando além-fronteiras: Alemanha, Nepal e mais.'],
    /* common navigation / page words (used on the other pages too) */
    'Home': ['Startseite', 'Accueil', 'Inicio', 'Home', 'गृहपृष्ठ', 'होम', '首页', 'الرئيسية', 'Início'],
    'About': ['Über mich', 'À propos', 'Acerca de', 'Chi sono', 'बारेमा', 'परिचय', '关于', 'نبذة', 'Sobre'],
    'Experience': ['Erfahrung', 'Expérience', 'Experiencia', 'Esperienza', 'अनुभव', 'अनुभव', '经历', 'الخبرة', 'Experiência'],
    'Publications': ['Veröffentlichungen', 'Publications', 'Publicaciones', 'Pubblicazioni', 'प्रकाशनहरू', 'प्रकाशन', '出版物', 'المنشورات', 'Publicações'],
    'Blog': ['Blog', 'Blog', 'Blog', 'Blog', 'ब्लग', 'ब्लॉग', '博客', 'المدونة', 'Blog'],
    'Contact': ['Kontakt', 'Contact', 'Contacto', 'Contatti', 'सम्पर्क', 'संपर्क', '联系', 'اتصل', 'Contato'],
    'Education': ['Ausbildung', 'Formation', 'Educación', 'Istruzione', 'शिक्षा', 'शिक्षा', '教育', 'التعليم', 'Educação'],
    'Language': ['Sprache', 'Langue', 'Idioma', 'Lingua', 'भाषा', 'भाषा', '语言', 'اللغة', 'Idioma'],
    'Languages': ['Sprachen', 'Langues', 'Idiomas', 'Lingue', 'भाषाहरू', 'भाषाएँ', '语言', 'اللغات', 'Idiomas'],
    'Send': ['Senden', 'Envoyer', 'Enviar', 'Invia', 'पठाउनुहोस्', 'भेजें', '发送', 'إرسال', 'Enviar'],
    'Name': ['Name', 'Nom', 'Nombre', 'Nome', 'नाम', 'नाम', '姓名', 'الاسم', 'Nome'],
    'Email': ['E-Mail', 'E-mail', 'Correo electrónico', 'E-mail', 'इमेल', 'ईमेल', '电子邮件', 'البريد الإلكتروني', 'E-mail'],
    'Message': ['Nachricht', 'Message', 'Mensaje', 'Messaggio', 'सन्देश', 'संदेश', '留言', 'الرسالة', 'Mensagem']
  };

  Object.assign(D, {
    'Biography, mission and education.': ['Biografie, Mission und Ausbildung.', 'Biographie, mission et formation.', 'Biografía, misión y formación.', 'Biografia, missione e formazione.', 'जीवनी, उद्देश्य र शिक्षा।', 'जीवनी, उद्देश्य और शिक्षा।', '简介、使命与教育背景。', 'السيرة الذاتية والرسالة والتعليم.', 'Biografia, missão e formação.'],
    'Biography': ['Biografie', 'Biographie', 'Biografía', 'Biografia', 'जीवनी', 'जीवनी', '个人简介', 'السيرة الذاتية', 'Biografia'],
    "I hold a Master's degree in Biomedical Engineering and work as PLM & SC Quality Manager at Medentika in Germany. My background covers supplier quality, medical device regulation (ISO 13485, MDR, FDA), warranty and product quality at Dräger, and machine learning research at Fraunhofer IMTE. I am also co-founder of Mehta Brand in Nepal.": [
      'Ich habe einen Master in Biomedizinischer Technik und arbeite als PLM- & SC-Qualitätsmanager bei Medentika in Deutschland. Mein Hintergrund umfasst Lieferantenqualität, Medizinprodukte-Regularien (ISO 13485, MDR, FDA), Gewährleistung und Produktqualität bei Dräger sowie Forschung zu maschinellem Lernen am Fraunhofer IMTE. Außerdem bin ich Mitgründer von Mehta Brand in Nepal.',
      "Titulaire d'un master en génie biomédical, je travaille comme responsable qualité PLM & SC chez Medentika en Allemagne. Mon parcours couvre la qualité fournisseurs, la réglementation des dispositifs médicaux (ISO 13485, MDR, FDA), la garantie et la qualité produit chez Dräger ainsi que la recherche en apprentissage automatique au Fraunhofer IMTE. Je suis également cofondateur de Mehta Brand au Népal.",
      'Tengo un máster en Ingeniería Biomédica y trabajo como Gerente de Calidad PLM y SC en Medentika, en Alemania. Mi experiencia abarca calidad de proveedores, regulación de productos sanitarios (ISO 13485, MDR, FDA), garantía y calidad de producto en Dräger e investigación en aprendizaje automático en Fraunhofer IMTE. También soy cofundador de Mehta Brand en Nepal.',
      'Ho un master in Ingegneria Biomedica e lavoro come PLM & SC Quality Manager presso Medentika in Germania. La mia esperienza comprende qualità dei fornitori, normativa sui dispositivi medici (ISO 13485, MDR, FDA), garanzia e qualità del prodotto presso Dräger e ricerca sul machine learning al Fraunhofer IMTE. Sono anche cofondatore di Mehta Brand in Nepal.',
      'मसँग बायोमेडिकल इन्जिनियरिङमा मास्टर्स डिग्री छ र म जर्मनीको Medentika मा PLM र SC गुणस्तर प्रबन्धकको रूपमा काम गर्छु। मेरो अनुभवमा आपूर्तिकर्ता गुणस्तर, मेडिकल उपकरण नियमन (ISO 13485, MDR, FDA), Dräger मा वारेन्टी र उत्पादन गुणस्तर, र Fraunhofer IMTE मा मेसिन लर्निङ अनुसन्धान समावेश छन्। म नेपालको Mehta Brand को सह-संस्थापक पनि हुँ।',
      'मेरे पास बायोमेडिकल इंजीनियरिंग में मास्टर डिग्री है और मैं जर्मनी में Medentika में PLM और SC क्वालिटी मैनेजर के रूप में काम करता हूँ। मेरे अनुभव में सप्लायर क्वालिटी, मेडिकल डिवाइस विनियमन (ISO 13485, MDR, FDA), Dräger में वारंटी और उत्पाद गुणवत्ता, तथा Fraunhofer IMTE में मशीन लर्निंग शोध शामिल हैं। मैं नेपाल में Mehta Brand का सह-संस्थापक भी हूँ।',
      '我拥有生物医学工程硕士学位，目前在德国 Medentika 担任 PLM 与供应链质量经理。我的经验涵盖供应商质量、医疗器械法规（ISO 13485、MDR、FDA）、在 Dräger 的保修与产品质量工作，以及在 Fraunhofer IMTE 的机器学习研究。我也是尼泊尔 Mehta Brand 的联合创始人。',
      'أحمل درجة الماجستير في الهندسة الطبية الحيوية وأعمل مدير جودة PLM وسلسلة التوريد في Medentika بألمانيا. تشمل خبرتي جودة الموردين وتنظيم الأجهزة الطبية (ISO 13485 وMDR وFDA) والضمان وجودة المنتج في Dräger والبحث في التعلّم الآلي في Fraunhofer IMTE. وأنا أيضًا شريك مؤسس لشركة Mehta Brand في نيبال.',
      'Tenho mestrado em Engenharia Biomédica e trabalho como Gerente de Qualidade PLM e SC na Medentika, na Alemanha. Minha experiência abrange qualidade de fornecedores, regulamentação de dispositivos médicos (ISO 13485, MDR, FDA), garantia e qualidade de produto na Dräger e pesquisa em aprendizado de máquina no Fraunhofer IMTE. Também sou cofundador da Mehta Brand no Nepal.'],
    'Mission': ['Mission', 'Mission', 'Misión', 'Missione', 'उद्देश्य', 'उद्देश्य', '使命', 'الرسالة', 'Missão'],
    'To bridge the gap between technology and people by making complex concepts easy to understand and apply in real-world scenarios.': [
      'Die Lücke zwischen Technologie und Menschen zu schließen, indem komplexe Konzepte leicht verständlich und in der Praxis anwendbar werden.',
      "Combler le fossé entre la technologie et les personnes en rendant les concepts complexes faciles à comprendre et à appliquer dans des situations réelles.",
      'Acortar la distancia entre la tecnología y las personas haciendo que los conceptos complejos sean fáciles de entender y aplicar en situaciones reales.',
      'Colmare il divario tra tecnologia e persone rendendo i concetti complessi facili da capire e da applicare in scenari reali.',
      'जटिल अवधारणाहरूलाई सजिलै बुझ्न र वास्तविक परिस्थितिमा लागू गर्न सकिने बनाएर प्रविधि र मानिसबीचको खाडल पुल्नु।',
      'जटिल अवधारणाओं को आसानी से समझने और वास्तविक परिस्थितियों में लागू करने योग्य बनाकर तकनीक और लोगों के बीच की दूरी को पाटना।',
      '让复杂的概念易于理解并能应用于真实场景，从而拉近技术与人的距离。',
      'سدّ الفجوة بين التكنولوجيا والناس بجعل المفاهيم المعقدة سهلة الفهم والتطبيق في الواقع.',
      'Aproximar tecnologia e pessoas, tornando conceitos complexos fáceis de entender e aplicar em situações reais.'],
    'Download CV (PDF)': ['Lebenslauf herunterladen (PDF)', 'Télécharger le CV (PDF)', 'Descargar CV (PDF)', 'Scarica il CV (PDF)', 'सीभी डाउनलोड (PDF)', 'सीवी डाउनलोड करें (PDF)', '下载简历 (PDF)', 'تنزيل السيرة الذاتية (PDF)', 'Baixar CV (PDF)'],
    'Save page as PDF': ['Seite als PDF speichern', 'Enregistrer la page en PDF', 'Guardar página como PDF', 'Salva la pagina come PDF', 'पृष्ठ PDF को रूपमा सुरक्षित गर्नुहोस्', 'पेज को PDF के रूप में सहेजें', '将页面保存为 PDF', 'حفظ الصفحة كملف PDF', 'Salvar página como PDF'],
    'Certifications': ['Zertifizierungen', 'Certifications', 'Certificaciones', 'Certificazioni', 'प्रमाणपत्रहरू', 'प्रमाणपत्र', '认证', 'الشهادات', 'Certificações'],
    'Skills': ['Fähigkeiten', 'Compétences', 'Habilidades', 'Competenze', 'सीपहरू', 'कौशल', '技能', 'المهارات', 'Competências'],
    'Strengths I use every day.': ['Stärken, die ich täglich einsetze.', 'Des atouts que j’utilise chaque jour.', 'Fortalezas que uso cada día.', 'Punti di forza che uso ogni giorno.', 'म हरेक दिन प्रयोग गर्ने क्षमताहरू।', 'वे ताकतें जिनका मैं हर दिन उपयोग करता हूँ।', '我每天都在运用的优势。', 'نقاط القوة التي أستخدمها كل يوم.', 'Pontos fortes que uso todos os dias.'],
    "Master's, Biomedical/Medical Engineering": ['Master, Biomedizinische Technik / Medizintechnik', 'Master, Génie biomédical / Ingénierie médicale', 'Máster, Ingeniería Biomédica / Médica', 'Master, Ingegneria Biomedica / Medica', 'मास्टर्स, बायोमेडिकल/मेडिकल इन्जिनियरिङ', 'मास्टर्स, बायोमेडिकल/मेडिकल इंजीनियरिंग', '硕士，生物医学/医学工程', 'ماجستير، الهندسة الطبية الحيوية', 'Mestrado, Engenharia Biomédica/Médica'],
    "Bachelor's, Biomedical/Medical Engineering": ['Bachelor, Biomedizinische Technik / Medizintechnik', 'Licence, Génie biomédical / Ingénierie médicale', 'Grado, Ingeniería Biomédica / Médica', 'Laurea triennale, Ingegneria Biomedica / Medica', 'ब्याचलर्स, बायोमेडिकल/मेडिकल इन्जिनियरिङ', 'बैचलर्स, बायोमेडिकल/मेडिकल इंजीनियरिंग', '学士，生物医学/医学工程', 'بكالوريوس، الهندسة الطبية الحيوية', 'Bacharelado, Engenharia Biomédica/Médica'],
    'Medical device law (MDR, IVDR), ISO 13485, ISO 14971': ['Medizinprodukterecht (MDR, IVDR), ISO 13485, ISO 14971', 'Droit des dispositifs médicaux (MDR, IVDR), ISO 13485, ISO 14971', 'Legislación de productos sanitarios (MDR, IVDR), ISO 13485, ISO 14971', 'Normativa sui dispositivi medici (MDR, IVDR), ISO 13485, ISO 14971', 'मेडिकल उपकरण कानून (MDR, IVDR), ISO 13485, ISO 14971', 'मेडिकल डिवाइस कानून (MDR, IVDR), ISO 13485, ISO 14971', '医疗器械法规（MDR、IVDR）、ISO 13485、ISO 14971', 'قانون الأجهزة الطبية (MDR وIVDR) وISO 13485 وISO 14971', 'Legislação de dispositivos médicos (MDR, IVDR), ISO 13485, ISO 14971'],
    'Quality management: Kanban, Lean, Poka-Yoke, QMS': ['Qualitätsmanagement: Kanban, Lean, Poka-Yoke, QMS', 'Management de la qualité : Kanban, Lean, Poka-Yoke, SMQ', 'Gestión de calidad: Kanban, Lean, Poka-Yoke, SGC', 'Gestione della qualità: Kanban, Lean, Poka-Yoke, SGQ', 'गुणस्तर व्यवस्थापन: Kanban, Lean, Poka-Yoke, QMS', 'गुणवत्ता प्रबंधन: Kanban, Lean, Poka-Yoke, QMS', '质量管理：看板、精益、防错、QMS', 'إدارة الجودة: كانبان، لين، بوكا-يوكي، نظام إدارة الجودة', 'Gestão da qualidade: Kanban, Lean, Poka-Yoke, SGQ'],
    'Studienkolleg, Natural Sciences': ['Studienkolleg, Naturwissenschaften', 'Studienkolleg, sciences naturelles', 'Studienkolleg, ciencias naturales', 'Studienkolleg, scienze naturali', 'Studienkolleg, प्राकृतिक विज्ञान', 'Studienkolleg, प्राकृतिक विज्ञान', 'Studienkolleg（预科），自然科学', 'Studienkolleg، العلوم الطبيعية', 'Studienkolleg, Ciências Naturais'],
    'Hamburg; German C1': ['Hamburg; Deutsch C1', 'Hambourg ; allemand C1', 'Hamburgo; alemán C1', 'Amburgo; tedesco C1', 'ह्याम्बर्ग; जर्मन C1', 'हैम्बर्ग; जर्मन C1', '汉堡；德语 C1', 'هامبورغ؛ الألمانية C1', 'Hamburgo; alemão C1'],
    '+2 Science': ['+2 Naturwissenschaften', '+2 Sciences', '+2 Ciencias', '+2 Scienze', '+२ विज्ञान', '+2 विज्ञान', '+2 理科', '+2 علوم', '+2 Ciências'],
    'Regulatory Affairs Manager': ['Regulatory Affairs Manager', 'Responsable affaires réglementaires', 'Gerente de Asuntos Regulatorios', 'Regulatory Affairs Manager', 'नियामक मामिला प्रबन्धक', 'रेगुलेटरी अफेयर्स मैनेजर', '法规事务经理', 'مدير الشؤون التنظيمية', 'Gerente de Assuntos Regulatórios'],
    'Business Process Management': ['Geschäftsprozessmanagement', 'Gestion des processus métier', 'Gestión de procesos de negocio', 'Gestione dei processi aziendali', 'व्यवसाय प्रक्रिया व्यवस्थापन', 'बिज़नेस प्रोसेस मैनेजमेंट', '业务流程管理', 'إدارة العمليات التجارية', 'Gestão de Processos de Negócio'],
    'Cloud Computing / Azure': ['Cloud Computing / Azure', 'Cloud computing / Azure', 'Computación en la nube / Azure', 'Cloud computing / Azure', 'क्लाउड कम्प्युटिङ / Azure', 'क्लाउड कंप्यूटिंग / Azure', '云计算 / Azure', 'الحوسبة السحابية / Azure', 'Computação em nuvem / Azure'],
    'Teaching & Training': ['Lehre & Training', 'Enseignement et formation', 'Enseñanza y formación', 'Insegnamento e formazione', 'शिक्षण र तालिम', 'शिक्षण और प्रशिक्षण', '教学与培训', 'التدريس والتدريب', 'Ensino e treinamento'],
    'Career Coaching': ['Karrierecoaching', 'Coaching de carrière', 'Coaching profesional', 'Career coaching', 'करियर कोचिङ', 'करियर कोचिंग', '职业辅导', 'التوجيه المهني', 'Coaching de carreira'],
    'Digital Transformation': ['Digitale Transformation', 'Transformation numérique', 'Transformación digital', 'Trasformazione digitale', 'डिजिटल रूपान्तरण', 'डिजिटल परिवर्तन', '数字化转型', 'التحول الرقمي', 'Transformação digital'],
    'My career journey.': ['Mein beruflicher Werdegang.', 'Mon parcours professionnel.', 'Mi trayectoria profesional.', 'Il mio percorso professionale.', 'मेरो करियर यात्रा।', 'मेरी करियर यात्रा।', '我的职业历程。', 'مسيرتي المهنية.', 'Minha trajetória profissional.'],
    'PLM & SC Quality Manager': ['PLM- & SC-Qualitätsmanager', 'Responsable Qualité PLM & SC', 'Gerente de Calidad PLM y SC', 'PLM & SC Quality Manager', 'PLM र SC गुणस्तर प्रबन्धक', 'PLM और SC क्वालिटी मैनेजर', 'PLM 与供应链质量经理', 'مدير جودة PLM وسلسلة التوريد', 'Gerente de Qualidade PLM e SC'],
    'Co-Founder': ['Mitgründer', 'Cofondateur', 'Cofundador', 'Cofondatore', 'सह-संस्थापक', 'सह-संस्थापक', '联合创始人', 'شريك مؤسس', 'Cofundador'],
    'Master Thesis': ['Masterarbeit', 'Mémoire de master', 'Trabajo de fin de máster', 'Tesi di master', 'मास्टर्स थेसिस', 'मास्टर थीसिस', '硕士论文', 'رسالة الماجستير', 'Dissertação de mestrado'],
    'Warranty and Product Quality Management': ['Gewährleistungs- und Produktqualitätsmanagement', 'Gestion de la garantie et de la qualité produit', 'Gestión de garantía y calidad de producto', 'Gestione di garanzia e qualità del prodotto', 'वारेन्टी तथा उत्पादन गुणस्तर व्यवस्थापन', 'वारंटी और उत्पाद गुणवत्ता प्रबंधन', '保修与产品质量管理', 'إدارة الضمان وجودة المنتج', 'Gestão de garantia e qualidade do produto'],
    "Master's Internship": ['Master-Praktikum', 'Stage de master', 'Prácticas de máster', 'Tirocinio di master', 'मास्टर्स इन्टर्नसिप', 'मास्टर इंटर्नशिप', '硕士实习', 'تدريب الماجستير', 'Estágio de mestrado'],
    'Bachelor Thesis': ['Bachelorarbeit', 'Mémoire de licence', 'Trabajo de fin de grado', 'Tesi di laurea triennale', 'ब्याचलर्स थेसिस', 'बैचलर थीसिस', '学士论文', 'رسالة البكالوريوس', 'Trabalho de conclusão de curso'],
    'Event Specialist': ['Eventspezialist', 'Spécialiste événementiel', 'Especialista en eventos', 'Specialista eventi', 'कार्यक्रम विशेषज्ञ', 'इवेंट स्पेशलिस्ट', '活动专员', 'أخصائي فعاليات', 'Especialista em eventos'],
    'Medical Imaging Specialist (Intern)': ['Spezialist für medizinische Bildgebung (Praktikant)', "Spécialiste en imagerie médicale (stagiaire)", 'Especialista en imagen médica (prácticas)', 'Specialista in imaging medicale (tirocinante)', 'मेडिकल इमेजिङ विशेषज्ञ (इन्टर्न)', 'मेडिकल इमेजिंग विशेषज्ञ (इंटर्न)', '医学影像专员（实习）', 'أخصائي التصوير الطبي (متدرب)', 'Especialista em imagem médica (estagiário)'],
    'Corona Tester': ['Corona-Tester', 'Testeur Covid', 'Realizador de pruebas de COVID', 'Operatore test Covid', 'कोरोना परीक्षक', 'कोरोना टेस्टर', '新冠检测员', 'فاحص كورونا', 'Testador de COVID'],
    'Supplier qualification and auditing (ISO 13485, MDR, FDA)': ['Lieferantenqualifizierung und -audits (ISO 13485, MDR, FDA)', 'Qualification et audit des fournisseurs (ISO 13485, MDR, FDA)', 'Calificación y auditoría de proveedores (ISO 13485, MDR, FDA)', 'Qualifica e audit dei fornitori (ISO 13485, MDR, FDA)', 'आपूर्तिकर्ता योग्यता र अडिट (ISO 13485, MDR, FDA)', 'सप्लायर योग्यता और ऑडिट (ISO 13485, MDR, FDA)', '供应商资质评定与审核（ISO 13485、MDR、FDA）', 'تأهيل الموردين وتدقيقهم (ISO 13485 وMDR وFDA)', 'Qualificação e auditoria de fornecedores (ISO 13485, MDR, FDA)'],
    'On-site and remote supplier audits': ['Lieferantenaudits vor Ort und aus der Ferne', 'Audits fournisseurs sur site et à distance', 'Auditorías de proveedores presenciales y remotas', 'Audit dei fornitori in sede e da remoto', 'स्थलगत र टाढाबाट आपूर्तिकर्ता अडिट', 'ऑन-साइट और रिमोट सप्लायर ऑडिट', '现场与远程供应商审核', 'تدقيق الموردين في الموقع وعن بُعد', 'Auditorias de fornecedores presenciais e remotas'],
    'Supplier performance evaluation and quality improvement measures': ['Lieferantenbewertung und Qualitätsverbesserungsmaßnahmen', 'Évaluation des performances fournisseurs et mesures d’amélioration de la qualité', 'Evaluación del desempeño de proveedores y medidas de mejora de la calidad', 'Valutazione delle prestazioni dei fornitori e misure di miglioramento della qualità', 'आपूर्तिकर्ता कार्यसम्पादन मूल्याङ्कन र गुणस्तर सुधार उपाय', 'सप्लायर प्रदर्शन मूल्यांकन और गुणवत्ता सुधार उपाय', '供应商绩效评估与质量改进措施', 'تقييم أداء الموردين وإجراءات تحسين الجودة', 'Avaliação de desempenho de fornecedores e medidas de melhoria da qualidade'],
    'Supplier master data; Supply Chain Quality and Product Life Cycle Management': ['Lieferantenstammdaten; Supply-Chain-Qualität und Produktlebenszyklusmanagement', 'Données de base fournisseurs ; qualité de la chaîne logistique et gestion du cycle de vie produit', 'Datos maestros de proveedores; calidad de la cadena de suministro y gestión del ciclo de vida del producto', 'Anagrafica fornitori; qualità della supply chain e gestione del ciclo di vita del prodotto', 'आपूर्तिकर्ता मास्टर डाटा; आपूर्ति शृङ्खला गुणस्तर र उत्पादन जीवनचक्र व्यवस्थापन', 'सप्लायर मास्टर डेटा; सप्लाई चेन क्वालिटी और प्रोडक्ट लाइफ साइकिल मैनेजमेंट', '供应商主数据；供应链质量与产品生命周期管理', 'البيانات الرئيسية للموردين؛ جودة سلسلة التوريد وإدارة دورة حياة المنتج', 'Dados mestres de fornecedores; qualidade da cadeia de suprimentos e gestão do ciclo de vida do produto'],
    'Approach to systematically monitor long-term product data for preventive quality work': ['Ansatz zur systematischen Überwachung von Langzeit-Produktdaten für die präventive Qualitätsarbeit', 'Approche pour surveiller systématiquement les données produit à long terme en vue d’un travail qualité préventif', 'Enfoque para supervisar sistemáticamente datos de producto a largo plazo para el trabajo preventivo de calidad', 'Approccio per monitorare sistematicamente i dati di prodotto a lungo termine per il lavoro preventivo sulla qualità', 'निवारक गुणस्तर कार्यका लागि दीर्घकालीन उत्पादन डाटा व्यवस्थित रूपमा अनुगमन गर्ने दृष्टिकोण', 'निवारक गुणवत्ता कार्य के लिए दीर्घकालिक उत्पाद डेटा की व्यवस्थित निगरानी का तरीका', '为预防性质量工作系统监控长期产品数据的方法', 'منهج لمراقبة بيانات المنتج طويلة الأمد بشكل منهجي للعمل الوقائي في الجودة', 'Abordagem para monitorar sistematicamente dados de produto de longo prazo para o trabalho preventivo de qualidade'],
    'Logistical and technical complaints in the warranty process': ['Logistische und technische Reklamationen im Gewährleistungsprozess', 'Réclamations logistiques et techniques dans le processus de garantie', 'Reclamaciones logísticas y técnicas en el proceso de garantía', 'Reclami logistici e tecnici nel processo di garanzia', 'वारेन्टी प्रक्रियामा लजिस्टिक र प्राविधिक गुनासाहरू', 'वारंटी प्रक्रिया में लॉजिस्टिक और तकनीकी शिकायतें', '保修流程中的物流与技术投诉', 'الشكاوى اللوجستية والفنية في عملية الضمان', 'Reclamações logísticas e técnicas no processo de garantia'],
    'Claim handling in Product Quality Management': ['Reklamationsbearbeitung im Produktqualitätsmanagement', 'Traitement des réclamations dans la gestion de la qualité produit', 'Gestión de reclamaciones en la gestión de calidad de producto', 'Gestione dei reclami nella gestione della qualità del prodotto', 'उत्पादन गुणस्तर व्यवस्थापनमा दाबी सम्हाल्ने काम', 'उत्पाद गुणवत्ता प्रबंधन में दावों का निपटान', '产品质量管理中的索赔处理', 'معالجة المطالبات في إدارة جودة المنتج', 'Tratamento de reclamações na gestão da qualidade do produto'],
    'Patient–ventilator interaction analysis with a neural network (machine learning)': ['Analyse der Patient-Beatmungsgerät-Interaktion mit einem neuronalen Netz (maschinelles Lernen)', 'Analyse de l’interaction patient-ventilateur avec un réseau de neurones (apprentissage automatique)', 'Análisis de la interacción paciente-ventilador con una red neuronal (aprendizaje automático)', 'Analisi dell’interazione paziente-ventilatore con una rete neurale (machine learning)', 'न्युरल नेटवर्क (मेसिन लर्निङ) द्वारा बिरामी–भेन्टिलेटर अन्तर्क्रिया विश्लेषण', 'न्यूरल नेटवर्क (मशीन लर्निंग) से रोगी–वेंटिलेटर अंतःक्रिया का विश्लेषण', '利用神经网络（机器学习）分析患者与呼吸机的交互', 'تحليل التفاعل بين المريض وجهاز التنفس الاصطناعي باستخدام شبكة عصبية (تعلّم آلي)', 'Análise da interação paciente–ventilador com rede neural (aprendizado de máquina)'],
    'Fast digitalization and DAQ system for analog benchtop NMR signals': ['Schnelle Digitalisierung und Messdatenerfassung für analoge Tisch-NMR-Signale', 'Numérisation rapide et système d’acquisition pour signaux RMN analogiques de paillasse', 'Digitalización rápida y sistema de adquisición para señales analógicas de RMN de sobremesa', 'Digitalizzazione rapida e sistema di acquisizione per segnali NMR analogici da banco', 'एनालग बेन्चटप NMR सङ्केतका लागि द्रुत डिजिटाइजेसन र DAQ प्रणाली', 'एनालॉग बेंचटॉप NMR सिग्नल के लिए तेज़ डिजिटलीकरण और DAQ प्रणाली', '模拟台式核磁共振信号的快速数字化与数据采集系统', 'رقمنة سريعة ونظام اكتساب بيانات لإشارات الرنين المغناطيسي النووي المكتبي التناظرية', 'Digitalização rápida e sistema de aquisição de dados para sinais analógicos de RMN de bancada'],
    'Database management': ['Datenbankverwaltung', 'Gestion de bases de données', 'Gestión de bases de datos', 'Gestione di database', 'डाटाबेस व्यवस्थापन', 'डेटाबेस प्रबंधन', '数据库管理', 'إدارة قواعد البيانات', 'Gerenciamento de banco de dados'],
    'Drag to rotate in 3D': ['Zum Drehen in 3D ziehen', 'Faites glisser pour pivoter en 3D', 'Arrastra para girar en 3D', 'Trascina per ruotare in 3D', '३D मा घुमाउन तान्नुहोस्', '3D में घुमाने के लिए खींचें', '拖动即可 3D 旋转', 'اسحب للتدوير ثلاثي الأبعاد', 'Arraste para girar em 3D'],
    'Academic path and professional certifications.': ['Akademischer Werdegang und berufliche Zertifizierungen.', 'Parcours académique et certifications professionnelles.', 'Trayectoria académica y certificaciones profesionales.', 'Percorso accademico e certificazioni professionali.', 'शैक्षिक यात्रा र व्यावसायिक प्रमाणपत्रहरू।', 'शैक्षणिक यात्रा और पेशेवर प्रमाणपत्र।', '学术经历与专业认证。', 'المسار الأكاديمي والشهادات المهنية.', 'Trajetória acadêmica e certificações profissionais.'],
    'Continuous learning in regulatory affairs, process management and machine learning.': ['Kontinuierliches Lernen in Regulatory Affairs, Prozessmanagement und maschinellem Lernen.', 'Apprentissage continu en affaires réglementaires, gestion des processus et apprentissage automatique.', 'Aprendizaje continuo en asuntos regulatorios, gestión de procesos y aprendizaje automático.', 'Apprendimento continuo in affari regolatori, gestione dei processi e machine learning.', 'नियामक मामिला, प्रक्रिया व्यवस्थापन र मेसिन लर्निङमा निरन्तर सिकाइ।', 'रेगुलेटरी अफेयर्स, प्रोसेस मैनेजमेंट और मशीन लर्निंग में निरंतर सीखना।', '在法规事务、流程管理和机器学习领域持续学习。', 'تعلّم مستمر في الشؤون التنظيمية وإدارة العمليات والتعلّم الآلي.', 'Aprendizado contínuo em assuntos regulatórios, gestão de processos e aprendizado de máquina.'],
    'Research papers and formal publications.': ['Forschungsarbeiten und formale Veröffentlichungen.', 'Articles de recherche et publications officielles.', 'Artículos de investigación y publicaciones formales.', 'Articoli di ricerca e pubblicazioni formali.', 'अनुसन्धान पत्र र औपचारिक प्रकाशनहरू।', 'शोध पत्र और औपचारिक प्रकाशन।', '研究论文与正式出版物。', 'الأوراق البحثية والمنشورات الرسمية.', 'Artigos de pesquisa e publicações formais.'],
    'Published research paper (SCP 2025)': ['Veröffentlichte Forschungsarbeit (SCP 2025)', 'Article de recherche publié (SCP 2025)', 'Artículo de investigación publicado (SCP 2025)', 'Articolo di ricerca pubblicato (SCP 2025)', 'प्रकाशित अनुसन्धान पत्र (SCP 2025)', 'प्रकाशित शोध पत्र (SCP 2025)', '已发表的研究论文 (SCP 2025)', 'ورقة بحثية منشورة (SCP 2025)', 'Artigo de pesquisa publicado (SCP 2025)'],
    'Open DOI': ['DOI öffnen', 'Ouvrir le DOI', 'Abrir DOI', 'Apri DOI', 'DOI खोल्नुहोस्', 'DOI खोलें', '打开 DOI', 'فتح DOI', 'Abrir DOI'],
    'Open PDF': ['PDF öffnen', 'Ouvrir le PDF', 'Abrir PDF', 'Apri PDF', 'PDF खोल्नुहोस्', 'PDF खोलें', '打开 PDF', 'فتح PDF', 'Abrir PDF'],
    'Medical professionals (MFA)': ['Medizinische Fachangestellte (MFA)', 'Professionnels médicaux (MFA)', 'Profesionales médicos (MFA)', 'Professionisti medici (MFA)', 'चिकित्सा पेशेवरहरू (MFA)', 'चिकित्सा पेशेवर (MFA)', '医疗专业人员 (MFA)', 'المهنيون الطبيون (MFA)', 'Profissionais médicos (MFA)'],
    'Arbeitsvertrag & Tarifvertrag – Practice Exam': ['Arbeitsvertrag & Tarifvertrag – Probeprüfung', 'Arbeitsvertrag & Tarifvertrag – examen blanc', 'Arbeitsvertrag & Tarifvertrag – examen de práctica', 'Arbeitsvertrag & Tarifvertrag – esame di prova', 'Arbeitsvertrag & Tarifvertrag – अभ्यास परीक्षा', 'Arbeitsvertrag & Tarifvertrag – अभ्यास परीक्षा', 'Arbeitsvertrag & Tarifvertrag – 模拟考试', 'Arbeitsvertrag & Tarifvertrag – اختبار تدريبي', 'Arbeitsvertrag & Tarifvertrag – simulado'],
    'Haut & Wundversorgung – Practice Exam': ['Haut & Wundversorgung – Probeprüfung', 'Haut & Wundversorgung – examen blanc', 'Haut & Wundversorgung – examen de práctica', 'Haut & Wundversorgung – esame di prova', 'Haut & Wundversorgung – अभ्यास परीक्षा', 'Haut & Wundversorgung – अभ्यास परीक्षा', 'Haut & Wundversorgung – 模拟考试', 'Haut & Wundversorgung – اختبار تدريبي', 'Haut & Wundversorgung – simulado'],
    'Hauterkrankungen & Verbrennungen – Practice Exam': ['Hauterkrankungen & Verbrennungen – Probeprüfung', 'Hauterkrankungen & Verbrennungen – examen blanc', 'Hauterkrankungen & Verbrennungen – examen de práctica', 'Hauterkrankungen & Verbrennungen – esame di prova', 'Hauterkrankungen & Verbrennungen – अभ्यास परीक्षा', 'Hauterkrankungen & Verbrennungen – अभ्यास परीक्षा', 'Hauterkrankungen & Verbrennungen – 模拟考试', 'Hauterkrankungen & Verbrennungen – اختبار تدريبي', 'Hauterkrankungen & Verbrennungen – simulado'],
    'Practice exam for Wirtschafts- und Sozialprozesse with 100 multiple-choice questions and 22 open questions, including a full answer key. Topics: employment contract, Nachweisgesetz, fixed-term contracts, probation period, Arbeitszeitgesetz and the collective agreement on company pension schemes for medical assistants (MFA).': [
      'Probeprüfung zu Wirtschafts- und Sozialprozessen mit 100 Multiple-Choice-Fragen und 22 offenen Fragen, inklusive vollständigem Lösungsschlüssel. Themen: Arbeitsvertrag, Nachweisgesetz, befristete Verträge, Probezeit, Arbeitszeitgesetz und der Tarifvertrag zur betrieblichen Altersversorgung für Medizinische Fachangestellte (MFA).',
      "Examen blanc de Wirtschafts- und Sozialprozesse avec 100 QCM et 22 questions ouvertes, corrigé complet inclus. Thèmes : contrat de travail, Nachweisgesetz, contrats à durée déterminée, période d'essai, Arbeitszeitgesetz et convention collective sur la retraite d'entreprise pour les assistants médicaux (MFA).",
      'Examen de práctica de Wirtschafts- und Sozialprozesse con 100 preguntas de opción múltiple y 22 preguntas abiertas, con solucionario completo. Temas: contrato de trabajo, Nachweisgesetz, contratos temporales, período de prueba, Arbeitszeitgesetz y el convenio colectivo de planes de pensiones de empresa para asistentes médicos (MFA).',
      'Esame di prova per Wirtschafts- und Sozialprozesse con 100 domande a scelta multipla e 22 domande aperte, con soluzioni complete. Argomenti: contratto di lavoro, Nachweisgesetz, contratti a termine, periodo di prova, Arbeitszeitgesetz e contratto collettivo sulla previdenza aziendale per assistenti medici (MFA).',
      'Wirtschafts- und Sozialprozesse को अभ्यास परीक्षा: १०० बहुविकल्पीय र २२ खुला प्रश्न, पूर्ण उत्तरकुञ्जी सहित। विषय: रोजगार सम्झौता, Nachweisgesetz, निश्चित अवधिका सम्झौता, परीक्षण अवधि, Arbeitszeitgesetz र चिकित्सा सहायक (MFA) का लागि कम्पनी पेन्सन योजनाबारे सामूहिक सम्झौता।',
      'Wirtschafts- und Sozialprozesse की अभ्यास परीक्षा: 100 बहुविकल्पीय और 22 खुले प्रश्न, पूर्ण उत्तर कुंजी सहित। विषय: रोजगार अनुबंध, Nachweisgesetz, निश्चित अवधि के अनुबंध, परिवीक्षा अवधि, Arbeitszeitgesetz और चिकित्सा सहायकों (MFA) के लिए कंपनी पेंशन योजनाओं पर सामूहिक समझौता।',
      'Wirtschafts- und Sozialprozesse 模拟考试，含 100 道选择题和 22 道开放题，并附完整答案。主题：劳动合同、Nachweisgesetz、定期合同、试用期、Arbeitszeitgesetz，以及医疗助理 (MFA) 企业养老金集体协议。',
      'اختبار تدريبي في Wirtschafts- und Sozialprozesse يضم 100 سؤال اختيار من متعدد و22 سؤالًا مفتوحًا مع مفتاح إجابات كامل. المواضيع: عقد العمل وNachweisgesetz والعقود محددة المدة وفترة التجربة وArbeitszeitgesetz والاتفاقية الجماعية لخطط التقاعد المهنية للمساعدين الطبيين (MFA).',
      'Simulado de Wirtschafts- und Sozialprozesse com 100 questões de múltipla escolha e 22 questões abertas, incluindo gabarito completo. Temas: contrato de trabalho, Nachweisgesetz, contratos a termo, período de experiência, Arbeitszeitgesetz e acordo coletivo sobre previdência complementar para assistentes médicos (MFA).'],
    'Practice exam for Patientenbetreuung (Lernfeld 10) with 200 multiple-choice questions and 59 open questions, including a full answer key. Topics: structure and functions of the skin, sun protection, acne, sweating, skin infections, allergies, neurodermatitis, burns and skin tumours for medical assistants (MFA).': [
      'Probeprüfung zur Patientenbetreuung (Lernfeld 10) mit 200 Multiple-Choice-Fragen und 59 offenen Fragen, inklusive vollständigem Lösungsschlüssel. Themen: Aufbau und Funktion der Haut, Sonnenschutz, Akne, Schwitzen, Hautinfektionen, Allergien, Neurodermitis, Verbrennungen und Hauttumoren für Medizinische Fachangestellte (MFA).',
      "Examen blanc de Patientenbetreuung (Lernfeld 10) avec 200 QCM et 59 questions ouvertes, corrigé complet inclus. Thèmes : structure et fonctions de la peau, protection solaire, acné, transpiration, infections cutanées, allergies, dermatite atopique, brûlures et tumeurs cutanées pour les assistants médicaux (MFA).",
      'Examen de práctica de Patientenbetreuung (Lernfeld 10) con 200 preguntas de opción múltiple y 59 preguntas abiertas, con solucionario completo. Temas: estructura y funciones de la piel, protección solar, acné, sudoración, infecciones cutáneas, alergias, dermatitis atópica, quemaduras y tumores cutáneos para asistentes médicos (MFA).',
      'Esame di prova per Patientenbetreuung (Lernfeld 10) con 200 domande a scelta multipla e 59 domande aperte, con soluzioni complete. Argomenti: struttura e funzioni della pelle, protezione solare, acne, sudorazione, infezioni cutanee, allergie, dermatite atopica, ustioni e tumori cutanei per assistenti medici (MFA).',
      'Patientenbetreuung (Lernfeld 10) को अभ्यास परीक्षा: २०० बहुविकल्पीय र ५९ खुला प्रश्न, पूर्ण उत्तरकुञ्जी सहित। विषय: छालाको बनावट र कार्य, घाम सुरक्षा, एक्ने, पसिना, छालाका संक्रमण, एलर्जी, न्युरोडर्माटाइटिस, डढेको घाउ र छालाका ट्युमर (MFA का लागि)।',
      'Patientenbetreuung (Lernfeld 10) की अभ्यास परीक्षा: 200 बहुविकल्पीय और 59 खुले प्रश्न, पूर्ण उत्तर कुंजी सहित। विषय: त्वचा की संरचना और कार्य, सूर्य से सुरक्षा, मुँहासे, पसीना, त्वचा संक्रमण, एलर्जी, न्यूरोडर्माटाइटिस, जलना और त्वचा ट्यूमर (MFA के लिए)।',
      'Patientenbetreuung（学习领域 10）模拟考试，含 200 道选择题和 59 道开放题，并附完整答案。主题：皮肤结构与功能、防晒、痤疮、出汗、皮肤感染、过敏、神经性皮炎、烧伤与皮肤肿瘤（面向医疗助理 MFA）。',
      'اختبار تدريبي في Patientenbetreuung (Lernfeld 10) يضم 200 سؤال اختيار من متعدد و59 سؤالًا مفتوحًا مع مفتاح إجابات كامل. المواضيع: بنية الجلد ووظائفه والوقاية من الشمس وحب الشباب والتعرق والالتهابات الجلدية والحساسية والأكزيما العصبية والحروق وأورام الجلد للمساعدين الطبيين (MFA).',
      'Simulado de Patientenbetreuung (Lernfeld 10) com 200 questões de múltipla escolha e 59 questões abertas, incluindo gabarito completo. Temas: estrutura e funções da pele, proteção solar, acne, suor, infecções de pele, alergias, neurodermatite, queimaduras e tumores de pele para assistentes médicos (MFA).'],
    'Practice exam for Patientenbetreuung (Lernfeld 10) with 150 multiple-choice questions, many of them with images, including a full answer key. Topics: allergies (causes, course, diagnosis, prevention), neurodermatitis vs. psoriasis, benign and malignant skin tumours, and burns (classification, degrees of severity, rule of nines) for medical assistants (MFA).': [
      'Probeprüfung zur Patientenbetreuung (Lernfeld 10) mit 150 Multiple-Choice-Fragen, viele davon mit Bildern, inklusive vollständigem Lösungsschlüssel. Themen: Allergien (Ursachen, Verlauf, Diagnose, Vorbeugung), Neurodermitis vs. Psoriasis, gut- und bösartige Hauttumoren sowie Verbrennungen (Einteilung, Schweregrade, Neuner-Regel) für Medizinische Fachangestellte (MFA).',
      "Examen blanc de Patientenbetreuung (Lernfeld 10) avec 150 QCM, dont beaucoup avec images, corrigé complet inclus. Thèmes : allergies (causes, évolution, diagnostic, prévention), dermatite atopique et psoriasis, tumeurs cutanées bénignes et malignes, brûlures (classification, degrés de gravité, règle des neuf) pour les assistants médicaux (MFA).",
      'Examen de práctica de Patientenbetreuung (Lernfeld 10) con 150 preguntas de opción múltiple, muchas con imágenes, con solucionario completo. Temas: alergias (causas, evolución, diagnóstico, prevención), dermatitis atópica frente a psoriasis, tumores cutáneos benignos y malignos y quemaduras (clasificación, grados de gravedad, regla de los nueves) para asistentes médicos (MFA).',
      'Esame di prova per Patientenbetreuung (Lernfeld 10) con 150 domande a scelta multipla, molte con immagini, con soluzioni complete. Argomenti: allergie (cause, decorso, diagnosi, prevenzione), dermatite atopica e psoriasi, tumori cutanei benigni e maligni, ustioni (classificazione, gradi di gravità, regola del nove) per assistenti medici (MFA).',
      'Patientenbetreuung (Lernfeld 10) को अभ्यास परीक्षा: १५० बहुविकल्पीय प्रश्न, धेरैमा तस्बिरसहित, पूर्ण उत्तरकुञ्जी सहित। विषय: एलर्जी (कारण, क्रम, निदान, रोकथाम), न्युरोडर्माटाइटिस बनाम सोरायसिस, सामान्य र घातक छालाका ट्युमर, र डढेको घाउ (वर्गीकरण, गम्भीरताको तह, नौको नियम) (MFA का लागि)।',
      'Patientenbetreuung (Lernfeld 10) की अभ्यास परीक्षा: 150 बहुविकल्पीय प्रश्न, कई चित्रों सहित, पूर्ण उत्तर कुंजी सहित। विषय: एलर्जी (कारण, क्रम, निदान, रोकथाम), न्यूरोडर्माटाइटिस बनाम सोरायसिस, सौम्य और घातक त्वचा ट्यूमर, और जलना (वर्गीकरण, गंभीरता के स्तर, नौ का नियम) (MFA के लिए)।',
      'Patientenbetreuung（学习领域 10）模拟考试，含 150 道选择题（多数配图），并附完整答案。主题：过敏（病因、病程、诊断、预防）、神经性皮炎与银屑病、良性与恶性皮肤肿瘤，以及烧伤（分类、严重程度、九分法）（面向医疗助理 MFA）。',
      'اختبار تدريبي في Patientenbetreuung (Lernfeld 10) يضم 150 سؤال اختيار من متعدد، كثير منها بالصور، مع مفتاح إجابات كامل. المواضيع: الحساسية (الأسباب والمسار والتشخيص والوقاية) والأكزيما العصبية مقابل الصدفية وأورام الجلد الحميدة والخبيثة والحروق (التصنيف ودرجات الشدة وقاعدة التسعات) للمساعدين الطبيين (MFA).',
      'Simulado de Patientenbetreuung (Lernfeld 10) com 150 questões de múltipla escolha, muitas com imagens, incluindo gabarito completo. Temas: alergias (causas, evolução, diagnóstico, prevenção), neurodermatite vs. psoríase, tumores de pele benignos e malignos e queimaduras (classificação, graus de gravidade, regra dos nove) para assistentes médicos (MFA).'],
    'German Language': ['Deutsche Sprache', 'Langue allemande', 'Idioma alemán', 'Lingua tedesca', 'जर्मन भाषा', 'जर्मन भाषा', '德语', 'اللغة الألمانية', 'Língua alemã'],
    'German Redewendungen': ['Deutsche Redewendungen', 'Expressions idiomatiques allemandes', 'Modismos alemanes', 'Modi di dire tedeschi', 'जर्मन मुहावरे', 'जर्मन मुहावरे', '德语惯用语', 'التعابير الألمانية', 'Expressões idiomáticas alemãs'],
    'Discover commonly used German idioms and expressions with explanations and practical examples. This chapter helps learners improve their spoken and written German while understanding native-level expressions.': [
      'Entdecken Sie gebräuchliche deutsche Redewendungen und Ausdrücke mit Erklärungen und praktischen Beispielen. Dieses Kapitel hilft Lernenden, ihr gesprochenes und geschriebenes Deutsch zu verbessern und muttersprachliche Ausdrücke zu verstehen.',
      "Découvrez des expressions et idiomes allemands courants avec explications et exemples pratiques. Ce chapitre aide les apprenants à améliorer leur allemand oral et écrit tout en comprenant des expressions de niveau natif.",
      'Descubre modismos y expresiones alemanes de uso común con explicaciones y ejemplos prácticos. Este capítulo ayuda a mejorar el alemán hablado y escrito y a entender expresiones de nivel nativo.',
      'Scopri modi di dire ed espressioni tedesche di uso comune con spiegazioni ed esempi pratici. Questo capitolo aiuta a migliorare il tedesco parlato e scritto e a comprendere espressioni da madrelingua.',
      'व्याख्या र व्यावहारिक उदाहरणसहित प्रचलित जर्मन मुहावरा र अभिव्यक्तिहरू जान्नुहोस्। यो अध्यायले सिकारुलाई बोलचाल र लिखित जर्मन सुधार्न र मूल वक्ताका अभिव्यक्ति बुझ्न मद्दत गर्छ।',
      'व्याख्या और व्यावहारिक उदाहरणों के साथ आमतौर पर प्रयुक्त जर्मन मुहावरे और अभिव्यक्तियाँ जानें। यह अध्याय सीखने वालों को बोली और लिखी जर्मन सुधारने तथा मूल-भाषी स्तर की अभिव्यक्तियाँ समझने में मदद करता है।',
      '通过解释和实用示例，了解常用的德语习语和表达。本章帮助学习者提高德语口语和写作水平，并理解母语者水平的表达。',
      'اكتشف التعابير والأمثال الألمانية الشائعة مع الشرح وأمثلة عملية. يساعد هذا الفصل المتعلمين على تحسين لغتهم الألمانية المنطوقة والمكتوبة وفهم تعابير بمستوى الناطقين الأصليين.',
      'Descubra expressões idiomáticas alemãs comuns com explicações e exemplos práticos. Este capítulo ajuda os aprendizes a melhorar o alemão falado e escrito e a entender expressões de nível nativo.'],
    "Let's Connect": ['Lassen Sie uns vernetzen', 'Restons en contact', 'Conectemos', 'Connettiamoci', 'जोडिऔं', 'आइए जुड़ें', '保持联系', 'لنتواصل', 'Vamos nos conectar'],
    'Collaborations, consulting, corporate training, speaking engagements, educational initiatives and professional enquiries are welcome.': [
      'Kooperationen, Beratung, Firmenschulungen, Vorträge, Bildungsinitiativen und berufliche Anfragen sind willkommen.',
      'Collaborations, conseil, formations en entreprise, interventions, initiatives éducatives et demandes professionnelles sont les bienvenus.',
      'Colaboraciones, consultoría, formación corporativa, conferencias, iniciativas educativas y consultas profesionales son bienvenidas.',
      'Collaborazioni, consulenza, formazione aziendale, interventi pubblici, iniziative educative e richieste professionali sono benvenute.',
      'सहकार्य, परामर्श, कर्पोरेट तालिम, वक्तव्य, शैक्षिक पहल र व्यावसायिक जिज्ञासाहरूको स्वागत छ।',
      'सहयोग, परामर्श, कॉर्पोरेट प्रशिक्षण, व्याख्यान, शैक्षिक पहल और पेशेवर पूछताछ का स्वागत है।',
      '欢迎合作、咨询、企业培训、演讲邀约、教育项目及各类专业咨询。',
      'نرحّب بالتعاون والاستشارات والتدريب المؤسسي والمحاضرات والمبادرات التعليمية والاستفسارات المهنية.',
      'Colaborações, consultoria, treinamento corporativo, palestras, iniciativas educacionais e consultas profissionais são bem-vindas.'],
    'Full Name': ['Vollständiger Name', 'Nom complet', 'Nombre completo', 'Nome completo', 'पूरा नाम', 'पूरा नाम', '姓名', 'الاسم الكامل', 'Nome completo'],
    'Email Address': ['E-Mail-Adresse', 'Adresse e-mail', 'Correo electrónico', 'Indirizzo e-mail', 'इमेल ठेगाना', 'ईमेल पता', '电子邮箱', 'البريد الإلكتروني', 'Endereço de e-mail'],
    'Subject': ['Betreff', 'Objet', 'Asunto', 'Oggetto', 'विषय', 'विषय', '主题', 'الموضوع', 'Assunto'],
    'Enter your full name': ['Geben Sie Ihren vollständigen Namen ein', 'Saisissez votre nom complet', 'Introduce tu nombre completo', 'Inserisci il tuo nome completo', 'आफ्नो पूरा नाम लेख्नुहोस्', 'अपना पूरा नाम दर्ज करें', '请输入您的姓名', 'أدخل اسمك الكامل', 'Digite seu nome completo'],
    'Enter your email address': ['Geben Sie Ihre E-Mail-Adresse ein', 'Saisissez votre adresse e-mail', 'Introduce tu correo electrónico', 'Inserisci il tuo indirizzo e-mail', 'आफ्नो इमेल ठेगाना लेख्नुहोस्', 'अपना ईमेल पता दर्ज करें', '请输入您的电子邮箱', 'أدخل بريدك الإلكتروني', 'Digite seu e-mail'],
    'Write your message...': ['Schreiben Sie Ihre Nachricht...', 'Écrivez votre message...', 'Escribe tu mensaje...', 'Scrivi il tuo messaggio...', 'आफ्नो सन्देश लेख्नुहोस्...', 'अपना संदेश लिखें...', '请输入您的留言...', 'اكتب رسالتك...', 'Escreva sua mensagem...'],
    'Send Message': ['Nachricht senden', 'Envoyer le message', 'Enviar mensaje', 'Invia messaggio', 'सन्देश पठाउनुहोस्', 'संदेश भेजें', '发送留言', 'إرسال الرسالة', 'Enviar mensagem'],
    'Direct Contact': ['Direkter Kontakt', 'Contact direct', 'Contacto directo', 'Contatto diretto', 'प्रत्यक्ष सम्पर्क', 'सीधा संपर्क', '直接联系', 'اتصال مباشر', 'Contato direto'],
    'Email:': ['E-Mail:', 'E-mail :', 'Correo:', 'E-mail:', 'इमेल:', 'ईमेल:', '电子邮件：', 'البريد الإلكتروني:', 'E-mail:'],
    'Website:': ['Webseite:', 'Site web :', 'Sitio web:', 'Sito web:', 'वेबसाइट:', 'वेबसाइट:', '网站：', 'الموقع:', 'Site:'],
    "Knowledge sharing for today's technology-driven world.": ['Wissensaustausch für die heutige technologiegetriebene Welt.', "Partage de connaissances pour le monde technologique d'aujourd'hui.", 'Intercambio de conocimientos para el mundo actual impulsado por la tecnología.', 'Condivisione di conoscenze per il mondo di oggi guidato dalla tecnologia.', 'आजको प्रविधिले सञ्चालित संसारका लागि ज्ञान साझेदारी।', 'आज की प्रौद्योगिकी-संचालित दुनिया के लिए ज्ञान साझा करना।', '为当今技术驱动的世界分享知识。', 'مشاركة المعرفة لعالم اليوم الذي تقوده التكنولوجيا.', 'Compartilhamento de conhecimento para o mundo atual orientado pela tecnologia.'],
    'How organisations adopt cloud and automation.': ['Wie Organisationen Cloud und Automatisierung einführen.', 'Comment les organisations adoptent le cloud et l’automatisation.', 'Cómo las organizaciones adoptan la nube y la automatización.', 'Come le organizzazioni adottano cloud e automazione.', 'संस्थाहरूले क्लाउड र अटोमेसन कसरी अपनाउँछन्।', 'संगठन क्लाउड और ऑटोमेशन को कैसे अपनाते हैं।', '组织如何采用云与自动化。', 'كيف تعتمد المؤسسات السحابة والأتمتة.', 'Como as organizações adotam nuvem e automação.'],
    'Quality Management in MedTech': ['Qualitätsmanagement in der Medizintechnik', 'Management de la qualité en MedTech', 'Gestión de calidad en MedTech', 'Gestione della qualità nel MedTech', 'मेडटेकमा गुणस्तर व्यवस्थापन', 'मेडटेक में गुणवत्ता प्रबंधन', '医疗科技中的质量管理', 'إدارة الجودة في التقنية الطبية', 'Gestão da qualidade em MedTech'],
    'ISO 13485, MDR and supplier quality in practice.': ['ISO 13485, MDR und Lieferantenqualität in der Praxis.', 'ISO 13485, MDR et qualité fournisseurs en pratique.', 'ISO 13485, MDR y calidad de proveedores en la práctica.', 'ISO 13485, MDR e qualità dei fornitori nella pratica.', 'ISO 13485, MDR र आपूर्तिकर्ता गुणस्तर व्यवहारमा।', 'ISO 13485, MDR और सप्लायर क्वालिटी व्यवहार में।', 'ISO 13485、MDR 与供应商质量的实践。', 'ISO 13485 وMDR وجودة الموردين عمليًا.', 'ISO 13485, MDR e qualidade de fornecedores na prática.'],
    'Read article (EN/DE) →': ['Artikel lesen (EN/DE) →', "Lire l'article (EN/DE) →", 'Leer artículo (EN/DE) →', "Leggi l'articolo (EN/DE) →", 'लेख पढ्नुहोस् (EN/DE) →', 'लेख पढ़ें (EN/DE) →', '阅读文章 (EN/DE) →', 'اقرأ المقال (EN/DE) ←', 'Ler artigo (EN/DE) →'],
    'EuroTrack: Free Expense Tracker': ['EuroTrack: Kostenloser Ausgabentracker', 'EuroTrack : suivi de dépenses gratuit', 'EuroTrack: control de gastos gratuito', 'EuroTrack: tracker di spese gratuito', 'EuroTrack: निःशुल्क खर्च ट्र्याकर', 'EuroTrack: मुफ़्त खर्च ट्रैकर', 'EuroTrack：免费记账工具', 'EuroTrack: متتبّع مصروفات مجاني', 'EuroTrack: rastreador de despesas gratuito'],
    'Track your daily spending in Euro by category and get an automatic weekly summary. Sign up and start in under a minute.': ['Erfassen Sie Ihre täglichen Ausgaben in Euro nach Kategorie und erhalten Sie automatisch eine Wochenübersicht. Registrieren und in unter einer Minute starten.', 'Suivez vos dépenses quotidiennes en euros par catégorie et recevez un résumé hebdomadaire automatique. Inscrivez-vous et démarrez en moins d’une minute.', 'Registra tus gastos diarios en euros por categoría y recibe un resumen semanal automático. Regístrate y empieza en menos de un minuto.', 'Traccia le spese quotidiane in euro per categoria e ricevi un riepilogo settimanale automatico. Registrati e inizia in meno di un minuto.', 'दैनिक खर्च यूरोमा वर्गअनुसार ट्र्याक गर्नुहोस् र स्वचालित साप्ताहिक सारांश पाउनुहोस्। साइन अप गरी एक मिनेटभित्र सुरु गर्नुहोस्।', 'अपने दैनिक खर्च को यूरो में श्रेणी के अनुसार ट्रैक करें और स्वचालित साप्ताहिक सारांश पाएँ। साइन अप करें और एक मिनट से कम में शुरू करें।', '按类别以欧元记录每日开支，并自动获得每周汇总。注册后不到一分钟即可开始。', 'تتبّع إنفاقك اليومي باليورو حسب الفئة واحصل على ملخص أسبوعي تلقائي. سجّل وابدأ في أقل من دقيقة.', 'Acompanhe seus gastos diários em euros por categoria e receba um resumo semanal automático. Cadastre-se e comece em menos de um minuto.'],
    'Open the tool below ↓': ['Tool unten öffnen ↓', "Ouvrir l'outil ci-dessous ↓", 'Abrir la herramienta abajo ↓', 'Apri lo strumento qui sotto ↓', 'तलको उपकरण खोल्नुहोस् ↓', 'नीचे दिया गया टूल खोलें ↓', '打开下方工具 ↓', 'افتح الأداة أدناه ↓', 'Abrir a ferramenta abaixo ↓'],
    'Free expense tracker: sign up, log your spending in Euro, see it by category and get a weekly summary.': ['Kostenloser Ausgabentracker: registrieren, Ausgaben in Euro erfassen, nach Kategorie ansehen und eine Wochenübersicht erhalten.', 'Suivi de dépenses gratuit : inscrivez-vous, enregistrez vos dépenses en euros, consultez-les par catégorie et recevez un résumé hebdomadaire.', 'Control de gastos gratuito: regístrate, anota tus gastos en euros, míralos por categoría y recibe un resumen semanal.', 'Tracker di spese gratuito: registrati, annota le spese in euro, consultale per categoria e ricevi un riepilogo settimanale.', 'निःशुल्क खर्च ट्र्याकर: साइन अप गर्नुहोस्, यूरोमा खर्च दर्ता गर्नुहोस्, वर्गअनुसार हेर्नुहोस् र साप्ताहिक सारांश पाउनुहोस्।', 'मुफ़्त खर्च ट्रैकर: साइन अप करें, यूरो में खर्च दर्ज करें, श्रेणी के अनुसार देखें और साप्ताहिक सारांश पाएँ।', '免费记账工具：注册、以欧元记录开支、按类别查看并获取每周汇总。', 'متتبّع مصروفات مجاني: سجّل، وأدخل إنفاقك باليورو، واعرضه حسب الفئة واحصل على ملخص أسبوعي.', 'Rastreador de despesas gratuito: cadastre-se, registre gastos em euros, veja por categoria e receba um resumo semanal.']
  });

  Object.assign(D, {
    'Medentika, Germany': ['Medentika, Deutschland', 'Medentika, Allemagne', 'Medentika, Alemania', 'Medentika, Germania', 'Medentika, जर्मनी', 'Medentika, जर्मनी', 'Medentika，德国', 'Medentika، ألمانيا', 'Medentika, Alemanha'],
    'Mehta Brand, Biratnagar, Nepal': ['Mehta Brand, Biratnagar, Nepal', 'Mehta Brand, Biratnagar, Népal', 'Mehta Brand, Biratnagar, Nepal', 'Mehta Brand, Biratnagar, Nepal', 'Mehta Brand, विराटनगर, नेपाल', 'Mehta Brand, विराटनगर, नेपाल', 'Mehta Brand，尼泊尔比拉德讷格尔', 'Mehta Brand، بيراتناغار، نيبال', 'Mehta Brand, Biratnagar, Nepal']
  });
  /* months / "Present" in date lines such as "Sep 2025 – Present" */
  var MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var MX = {
    de: ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez','Heute'],
    fr: ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.','Présent'],
    es: ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic','Actualidad'],
    it: ['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic','Presente'],
    ne: ['जन','फेब्रु','मार्च','अप्रिल','मे','जुन','जुल','अग','सेप्ट','अक्टो','नोभे','डिसे','हाल'],
    hi: ['जन','फ़र','मार्च','अप्रैल','मई','जून','जुल','अग','सित','अक्टू','नव','दिस','वर्तमान'],
    zh: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月','至今'],
    ar: ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر','الحاضر'],
    pt: ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez','Presente']
  };
  var DATE = /^((Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|Present|\d{4}|[–\-])\s*)+$/;
  function dateLine(n, code) {
    if (!DATE.test(n) || !/[A-Za-z]/.test(n) || !MX[code]) return null;
    return n.replace(/Present|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec/g, function (m) {
      return m === 'Present' ? MX[code][12] : MX[code][MON.indexOf(m)];
    });
  }

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  var EMO = /^([☀-➿️‍\u{1F000}-\u{1FFFF}]+\s*)/u;
  var SKIP = 'nav,.soc,.socf,footer,#sm-skip,script,style,noscript,textarea,code';

  var orig = new WeakMap(), origAttr = new WeakMap();
  var cur = 'en', busy = false;

  function lookup(text, code) {
    var idx = ORDER.indexOf(code);
    if (idx < 0) return null;
    var n = norm(text), pre = '', m = n.match(EMO);
    if (m) { pre = m[1]; n = n.slice(pre.length); }
    var row = D[n];
    if (row && row[idx]) return pre + row[idx];
    return dateLine(n, code);
  }

  function walk(root, code) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      if (!orig.has(t)) orig.set(t, t.nodeValue);
      var o = orig.get(t), r = lookup(o, code);
      if (r) t.nodeValue = o.match(/^\s*/)[0] + r + o.match(/\s*$/)[0]; else t.nodeValue = o;
    });
    root.querySelectorAll('[placeholder],[alt],[title],[aria-label]').forEach(function (el) {
      if (el.closest(SKIP)) return;
      var st = origAttr.get(el) || {};
      ['placeholder', 'alt', 'title', 'aria-label'].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        if (!(a in st)) st[a] = el.getAttribute(a);
        el.setAttribute(a, lookup(st[a], code) || st[a]);
      });
      origAttr.set(el, st);
    });
  }

  var origTitle = document.title;
  function apply(code) {
    if (!code || !/^(en|de|fr|es|it|ne|hi|zh|ar|pt)$/.test(code)) code = 'en';
    cur = code; busy = true;
    document.documentElement.lang = code;
    var m = origTitle.match(/^(.*) - Shrawan Mehta/), t = null;
    if (m && code !== 'en') { var r = lookup(m[1], code); if (r) t = r + ' - Shrawan Mehta'; }
    document.title = t || origTitle;
    walk(document.body, code);
    busy = false;
  }

  function init() {
    apply(window.smLangCur || 'en');
    document.addEventListener('smlang', function (e) { apply(e.detail); });
    var tm;
    new MutationObserver(function () {
      if (busy || cur === 'en') return;
      clearTimeout(tm); tm = setTimeout(function () { apply(cur); }, 120);
    }).observe(document.body, { childList: true, subtree: true });
  }

  /* if the profile picture file is missing, fall back to a 2D avatar */
  function avatar() {
    var im = document.querySelector('img.ph');
    if (!im) return;
    function fb() { if (!/avatar-2d/.test(im.src)) { im.src = 'images/avatar-2d.svg'; } }
    im.addEventListener('error', fb);
    if (im.complete && im.naturalWidth === 0) fb();
  }

  window.smLang = { set: function (c) { var s = document.querySelector('select.ib'); if (s) { s.value = c; s.onchange && s.onchange(); } }, get: function () { return cur; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); avatar(); });
  else { init(); avatar(); }
})();
