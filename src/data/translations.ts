export interface TranslationDict {
  hero: {
    title: string;
    description: string;
    exploreBtn: string;
    specimenTitle: string;
    specimenEra: string;
    length: string;
    height: string;
    viewDetails: string;
    scrollToExplore: string;
  };
  navigation: {
    visit: string;
    exhibitions: string;
    discover: string;
    learn: string;
    about: string;
    natura: string;
    history: string;
    museum: string;
    desc: string;
  };
  explore: {
    sectionNum: string;
    title: string;
    heading: string;
    pills: {
      dinosaurs: string;
      ancientLife: string;
      minerals: string;
      fossils: string;
      learnMore: string;
    };
    footerTag: string;
    footerYear: string;
  };
  collection: {
    heading: string;
    tagline: string;
    taglineSub: string;
    educational: string;
    authentic: string;
    inspiring: string;
    chapter: string;
    chapters: string[];
    digging: string;
  };
  lab: {
    title: string;
    subtitle: string;
    selectSpecimen: string;
    analyzerControls: string;
    scanDepth: string;
    scanFrequency: string;
    hotspotsTitle: string;
    quizTitle: string;
    quizIntro: string;
    startQuiz: string;
    enterName: string;
    namePlaceholder: string;
    question: string;
    next: string;
    restart: string;
    congrats: string;
    certText: string;
    certBadge: string;
    printSimulation: string;
    specimens: {
      trex: {
        name: string;
        desc: string;
        hotspots: string[];
      };
      trilobite: {
        name: string;
        desc: string;
        hotspots: string[];
      };
      mammoth: {
        name: string;
        desc: string;
        hotspots: string[];
      };
    };
    questions: {
      q: string;
      options: string[];
      answer: number;
      explanation: string;
    }[];
  };
}

export const translations: Record<"en" | "ar", TranslationDict> = {
  en: {
    hero: {
      title: "TIMELESS WONDERS",
      description: "Step into the natural world and discover the stories written millions of years ago.",
      exploreBtn: "Explore Now",
      specimenTitle: "Tyrannosaurus Rex",
      specimenEra: "Late Cretaceous period • 68-66 million years ago",
      length: "Length",
      height: "Height",
      viewDetails: "View Details",
      scrollToExplore: "Scroll to explore",
    },
    navigation: {
      visit: "Visit",
      exhibitions: "Exhibitions",
      discover: "Discover",
      learn: "Learn",
      about: "About",
      natura: "Natura",
      history: "History",
      museum: "Museum",
      desc: "Exploring the story of life on earth through science, discovery and wonder.",
    },
    explore: {
      sectionNum: "[ 02 ]",
      title: "Explore Our World",
      heading: "Unearth the stories of our planet's past through fossils, minerals, and ancient wonders.",
      pills: {
        dinosaurs: "Dinosaurs",
        ancientLife: "Ancient Life",
        minerals: "Minerals",
        fossils: "Fossils",
        learnMore: "Learn More",
      },
      footerTag: "WE DON'T JUST TELL STORIES.",
      footerYear: "PALEONTOLOGY (C) 2026",
    },
    collection: {
      heading: "Curated from millions of years of wonder & discovery.",
      tagline: "WE DON'T JUST DISPLAY FOSSILS",
      taglineSub: "WE SHARE EARTH'S STORY",
      educational: "Educational",
      authentic: "Authentic",
      inspiring: "Inspiring",
      chapter: "CHAPTER",
      chapters: [
        "Age of Dinosaurs",
        "Fossils of Ancient Life",
        "Reptiles of the Mesozoic",
        "Marine Fossil Gallery",
        "Prehistoric Giants"
      ],
      digging: "DIGGING INTO OUR PLANET'S PAST",
    },
    lab: {
      title: "Interactive Discovery Lab",
      subtitle: "Experience advanced radiological analysis, morphological scans, and test your curatorial expertise.",
      selectSpecimen: "Select Specimen",
      analyzerControls: "Imaging Controls",
      scanDepth: "X-Ray Penetration Density",
      scanFrequency: "Scan Frequency (kHz)",
      hotspotsTitle: "Morphological Scan Highlights",
      quizTitle: "Curator Certification Quiz",
      quizIntro: "Demonstrate your mastery of earth's deep timeline to generate your Official Junior Museum Curator Certificate.",
      startQuiz: "Commence Examination",
      enterName: "Enter Candidate's Full Name",
      namePlaceholder: "e.g., Prof. Sarah Watson",
      question: "Question",
      next: "Submit & Proceed",
      restart: "Attempt Exam Again",
      congrats: "Official Certification Awarded",
      certText: "This document officially certifies that the candidate has successfully completed with honors the rigorous testing criteria of academic curatorial science.",
      certBadge: "CERTIFIED CURATOR",
      printSimulation: "Save & Export Certificate",
      specimens: {
        trex: {
          name: "Tyrannosaurus Rex Skull",
          desc: "Specimen NHM-982. Shows distinct binocular visual orbits and massive mechanical stress indicators along the jawline.",
          hotspots: [
            "Orbital Cavity: Highly developed forward perception.",
            "Mandibular Joints: Specialized 12,000 lbs crush mechanics.",
            "Nasal Cavity: Scent detection capacity larger than modern avians."
          ]
        },
        trilobite: {
          name: "Phacopid Trilobite Fossil",
          desc: "Specimen NHM-412 from the Devonian Era (390 Ma). Famous for complex calcified compound eyes.",
          hotspots: [
            "Schizochroal Eyes: Double lenses made of pure optical calcite.",
            "Thorax Segments: Articulated ribs enabling flexible rolling protection.",
            "Cephalon: Reinforced head shield composed of hard calcium carbonate."
          ]
        },
        mammoth: {
          name: "Woolly Mammoth Tusk",
          desc: "Specimen NHM-104 from the Pleistocene Epoch. Highly curved ivory showing rhythmic growth layers summarizing ancient seasonal variations.",
          hotspots: [
            "Dentine Rings: Annual growth bands revealing thermal shifts.",
            "Tusk Curvature: Adapted for clearing snow and ice off grasslands.",
            "Pulp Core: Ancient cellular remnants offering genetic insights."
          ]
        }
      },
      questions: [
        {
          q: "What geological era is known as the 'Age of Dinosaurs' containing the Triassic, Jurassic, and Cretaceous periods?",
          options: ["Mesozoic Era", "Paleozoic Era", "Cenozoic Era", "Neoproterozoic Era"],
          answer: 0,
          explanation: "The Mesozoic Era lasted from about 252 to 66 million years ago. It is divided into the Triassic, Jurassic, and Cretaceous."
        },
        {
          q: "What mineral compound primarily comprises the fossilized compound eyes of Phacopid trilobites?",
          options: ["Quartz (Silica)", "Fluorite", "Calcite (Calcium Carbonate)", "Apatite (Calcium Phosphate)"],
          answer: 2,
          explanation: "Trilobites have unique eyes with lenses made from pure crystalline calcite, allowing precise underwater polarization."
        },
        {
          q: "The KT Boundary extinction event (66 million years ago) is majorly attributed to which cosmological factor?",
          options: ["Solar Flare Surge", "Chicxulub Asteroid Impact", "Milankovitch Ice Cycle", "Gamma-ray Burst"],
          answer: 1,
          explanation: "The massive Chicxulub asteroid impact in Yucatan, Mexico triggered severe climate shifts, ending the Mesozoic Era."
        }
      ]
    }
  },
  ar: {
    hero: {
      title: "عجائب الزمن الغابر",
      description: "اخطُ داخل العالم الطبيعي واكتشف القصص المكتوبة قبل ملايين السنين.",
      exploreBtn: "استكشف الآن",
      specimenTitle: "تيرانوصور ركس (T-Rex)",
      specimenEra: "العصر الطبشوري المتأخر • قبل 68-66 مليون سنة",
      length: "الطول كلي",
      height: "الارتفاع كلي",
      viewDetails: "عرض التفاصيل",
      scrollToExplore: "مرر لأسفل للاستكشاف",
    },
    navigation: {
      visit: "أوقات الزيارة",
      exhibitions: "المعارض",
      discover: "الاستكشاف",
      learn: "تعلم معنا",
      about: "عن المتحف",
      natura: "الطبيعة",
      history: "التاريخ",
      museum: "المتحف",
      desc: "استكشاف دراما وقصة الحياة على كوكب الأرض عبر العلم، الاكتشاف الفضولي، والدهشة العميقة.",
    },
    explore: {
      sectionNum: "[ ٠٢ ]",
      title: "استكشف عالمنا القديم",
      heading: "انفض الغبار عن أسرار كوكبنا الماضية عبر الأحافير والمستحاثات الحية، والمعادن الخلابة.",
      pills: {
        dinosaurs: "الديناصورات",
        ancientLife: "الحياة الغابرة",
        minerals: "المعادن والبلورات",
        fossils: "المستحاثات",
        learnMore: "تعلم المزيد",
      },
      footerTag: "نحن لا نروي قصصاً فقط، بل نوثق حضارة كوكب.",
      footerYear: "قسم الحفريات الجيولوجية (C) ٢٠٢٦",
    },
    collection: {
      heading: "مجموعة منسقة ومصقولة بعناية من ملايين السنين من الدهشة والاستكشاف العلمي.",
      tagline: "نحن لا نقوم فقط بعرض العظام والأحافير القديمة",
      taglineSub: "نحن نروي تاريخ وسيرة كوكب الأرض ونبضه",
      educational: "تعليمي أكاديمي",
      authentic: "أصلي وموثّق",
      inspiring: "مُلهم للابتكار",
      chapter: "الفصل الجيولوجي",
      chapters: [
        "عصر الديناصورات الفتية",
        "مستحاثات الحياة الغابرة",
        "زواحف الحقبة الوسطى",
        "معرض الحفريات البحرية العملاقة",
        "العمالقة العظماء ما قبل التاريخ"
      ],
      digging: "التنقيب في أروقة وسراديب كوكبنا الماضي المعقد",
    },
    lab: {
      title: "مختبر الاستكشاف التفاعلي والتحليل العلمي",
      subtitle: "عِش تجربة التحليل الإشعاعي المتقدم، المسح الهيكلي الدقيق واختبر معلوماتك الأكاديمية للفوز بشهادة قيّم المعرض.",
      selectSpecimen: "اختر العينة الجيولوجية",
      analyzerControls: "أدوات ومؤشرات التحليل الإشعاعي وبدائل الضوء",
      scanDepth: "كثافة عمق مسح الأشعة السينية (X-Ray)",
      scanFrequency: "رد تردد ذبذبة الرنين (كيلو هرتز)",
      hotspotsTitle: "النقاط المحورية والتشريحية لسطح العينة",
      quizTitle: "اختبار الجدارة للحصول على شهادة قيّمة المعرض",
      quizIntro: "برهن على سعة علمك وفهمك للتسلسل الزمني العميق للحياة لتوليد وطباعة شهادتك الأكاديمية كقيّم فني معتمد للمتحف.",
      startQuiz: "ابدأ الاختبار الأكاديمي",
      enterName: "يرجى كتابة الاسم الثلاثي للمرشح(ة)",
      namePlaceholder: "مثال: أ.د. يوسف المنصوري",
      question: "السؤال",
      next: "إرسال الإجابة والمتابعة",
      restart: "إعادة المحاولة مجدداً",
      congrats: "مبارك! تم اعتماد الشهادة الرسمية بنجاح",
      certText: "تشهد إدارة المتحف الوطني للتاريخ الطبيعي بأن المرشح قد اجتاز بنجاح وتفوق المعايير الصارمة لاختبار التنقيب الأكاديمي وعلم المتاحف والجيولوجيا.",
      certBadge: "قيّم معتمد",
      printSimulation: "عرض وطباعة رخصة الاعتماد للتحميل",
      specimens: {
        trex: {
          name: "جمجمة التيرانوصور ركس (T-Rex Skull)",
          desc: "العينة NHM-982. تُعرف بقدراتها الاستباقية المدهشة وعظام فك مرعبة تمنحها كفاءة ميكانيكية فائقة لامتصاص الضغوط.",
          hotspots: [
            "التجويف البصري: رؤية ثنائية متقدمة للغاية وتدعم المنظور البعيد.",
            "عضلات الفك السفلي: ميكانيكية سحق هيدروليكية تعادل قوة ١٢ ألف رطل.",
            "التجويف الأنفي: مستشعرات شم تفوق بجمالها الطيور والنسور المعاصرة."
          ]
        },
        trilobite: {
          name: "مستحاثة ثلاثية الفصوص (Trilobite)",
          desc: "العينة NHM-412 من العصر الديفوني (٣٩٠ مليون سنة). غنية بالعدسات البصرية الطبيعية والتدريع الكلسي البديع.",
          hotspots: [
            "العيون المركبة: عدسات فريدة مصنوعة من الكالسيت البلوري الصافي والبلور النقي.",
            "حلقات الصدر: صفائح متمفصلة تمنح الكائن مرونة في الالتفاف للحماية الذاتية.",
            "الرأس الواقي (Cephalon): درع معزز مكون من كربونات الكالسيوم لحمايته من طمي البحار."
          ]
        },
        mammoth: {
          name: "ناب الماموث الصوفي (Mammoth Tusk)",
          desc: "العينة NHM-104 من حقبة البليستوسين. ناب عاجي متقوس يُلخص طبقات النمو فيه التغيرات الموسمية والمناخية للقدماء.",
          hotspots: [
            "حلقات العاج الداخلي: خطوط نمو تكشف الفصول الدافئة والباردة القديمة.",
            "تقوس الناب الخارجي: تكيّف مثالي لإزاحة الثلوج والجليد فوق السهول العشبية الباردة.",
            "تجويف اللب المركزي: بقايا خلوية عتيقة تقدم مفاتيح مدهشة للشيفرة الوراثية وتوليفها."
          ]
        }
      },
      questions: [
        {
          q: "أي العصور الجيولوجية التالية يُعرف باسم 'عصر الديناصورات الذهبي' ويضم العصور الثلاثة (الترياسي، الجوراسي، والطبشوري)؟",
          options: ["حقبة الحياة الوسطى (Mesozoic)", "حقبة الحياة القديمة (Paleozoic)", "حقبة الحياة الحديثة (Cenozoic)", "حقبة البروتيروزي الحديث"],
          answer: 0,
          explanation: "امتدت حقبة الحياة الوسطى (Mesozoic) من ٢٥٢ إلى ٦٦ مليون سنة مضت، واحتضنت ذروة سيادة وتنوع الديناصورات."
        },
        {
          q: "ما هو المركب المعدني الأساسي الذي تتكون منه عدسات العيون المركبة لمستحاثات ثلاثية الفصوص؟",
          options: ["الكوارتز (السيليكا)", "الفلوريت العاتم", "الكالسيت (كربونات الكالسيوم)", "الأباتيت الفوسفاتي"],
          answer: 2,
          explanation: "تمتاز ثلاثيات الفصوص بأعين مركبة مصنوعة من بلورات الكالسيت الصافية تماماً، والتي تعمل كعدسات بصرية فائقة تحت الماء."
        },
        {
          q: "حدث الانقراض الشهير قبل 66 مليون سنة (K-T Boundary) يُعزى في المقام الأول إلى أي من الأسباب التالية؟",
          options: ["عاصفة شمسية وحرارية قصوى", "ارتطام كويكب تشيكشولوب (Chicxulub)", "دورة ميلانكوفيتش لتجمد الكوكب كاملاً", "انفجار أشعة غاما الكونية"],
          answer: 1,
          explanation: "تسبب ارتطام كويكب تشيكشولوب بمقاطعة يوكاتان المكسيكية في حجب الشمس وتغير شامل في المناخ، مما أنهى العصر الديناصوري."
        }
      ]
    }
  }
};
