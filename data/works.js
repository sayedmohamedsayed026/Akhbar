export const works = [
  { slug: "salt-road", type: "documentary", lang: "en", title: "The Salt Road", gloss: "طريق الملح", year: 2024, duration: 1632, poster: "/media/doc-salt-road.jpg",
    desc: { en: "A caravan route that once carried salt across the western desert now carries almost nothing. Three drivers, one road, and the last season before the tarmac.", ar: "طريق كانت تحمله القوافل بالملح عبر الصحراء الغربية، لم يبق منه إلا الاسم. ثلاثة سائقين، طريق واحد، وآخر موسم قبل الأسفلت." },
    credits: [{ role: "director", name: "Omar Selim" }, { role: "camera", name: "Layla Haddad" }, { role: "editing", name: "Youssef Kamal" }, { role: "writing", name: "Omar Selim" }], published: true, featured: true },
  { slug: "voice-of-stone", type: "documentary", lang: "ar", title: "صوت الحجر", gloss: "The Voice of the Stone", year: 2023, duration: 1338, poster: "/media/doc-voice-of-stone.jpg",
    desc: { ar: "في محجرٍ يعمل منذ أربعين عامًا، يبقى الحجر هو الشاهد الوحيد. ثلاثة عمّال يحكون ما لم يُكتب عن مهنة تختفي بصمت.", en: "In a quarry that has run for forty years, the stone is the only witness. Three workers describe a trade that is disappearing quietly." },
    credits: [{ role: "director", name: "نور عبد الرحمن" }, { role: "camera", name: "أحمد فتحي" }, { role: "editing", name: "يوسف كمال" }, { role: "writing", name: "نور عبد الرحمن" }], published: true },
  { slug: "nine-winters", type: "documentary", lang: "en", title: "Nine Winters", gloss: "تسعة شتاءات", year: 2025, duration: 2490, poster: "/media/doc-nine-winters.jpg",
    desc: { en: "A mountain village keeps one road open through nine winters. Shot over three years, the film follows the men who shovel it and the families who wait at the end of it.", ar: "قرية جبلية تُبقي طريقاً واحداً مفتوحاً تسعة شتاءات. صُوّر الفيلم على ثلاث سنوات، ويتابع من يجرّفون الثلج ومن ينتظرون في نهاية الطريق." },
    credits: [{ role: "director", name: "Layla Haddad" }, { role: "camera", name: "Layla Haddad" }, { role: "editing", name: "Mariam Fouad" }, { role: "writing", name: "Layla Haddad" }], published: true, featured: true },
  { slug: "city-no-shadow", type: "documentary", lang: "ar", title: "مدينة بلا ظل", gloss: "City Without Shadow", year: 2024, duration: 2030, poster: "/media/doc-city-no-shadow.jpg",
    desc: { ar: "حيٌّ كامل بُني في ثلاث سنوات، ثم تُرك نصفه فارغًا. سكانه الأوائل يتحدثون عن الوعد الذي جاء معهم ولم يعد.", en: "A whole district built in three years, then left half empty. Its first residents talk about the promise that arrived with them and has since left." },
    credits: [{ role: "director", name: "سلمى منصور" }, { role: "camera", name: "أحمد فتحي" }, { role: "editing", name: "يوسف كمال" }, { role: "writing", name: "سلمى منصور" }], published: true },
  { slug: "last-broadcast", type: "documentary", lang: "en", title: "The Last Broadcast", gloss: "آخر بث", year: 2022, duration: 1124, poster: "/media/doc-last-broadcast.jpg",
    desc: { en: "The house band of a radio station plays its final set at 3am. A film about a room, a frequency, and the people who stayed up for both.", ar: "فرقة إذاعة تعزف آخر حفلاتها في الثالثة صباحاً. فيلم عن غرفة، وتردد، ومن سهِروا من أجل الاثنين." },
    credits: [{ role: "director", name: "Youssef Kamal" }, { role: "camera", name: "Nour Abdelrahman" }, { role: "editing", name: "Mariam Fouad" }, { role: "writing", name: "Youssef Kamal" }], published: true },
  { slug: "low-tide", type: "documentary", lang: "en", title: "Low Tide", gloss: "الجزر", year: 2025, duration: 1445, poster: "/media/doc-low-tide.jpg",
    desc: { en: "Every summer the beach moves thirty metres. The families who rent umbrellas there have been measuring it for eleven years, and this year they stopped.", ar: "كل صيف يتقدّم الشاطئ ثلاثين متراً. العائلات التي تؤجّر الشماسي هناك تقيس ذلك منذ أحد عشر عاماً، وتوقفت هذا العام." },
    credits: [{ role: "director", name: "Mariam Fouad" }, { role: "camera", name: "Layla Haddad" }, { role: "editing", name: "Youssef Kamal" }, { role: "writing", name: "Mariam Fouad" }], published: true },

  { slug: "quiet-frequency", type: "podcast", lang: "en", title: "The Quiet Frequency", gloss: "التردد الهادئ", show: "Field Notes", season: 1, episode: 1, year: 2025, duration: 2280, poster: "/media/pod-quiet-frequency.jpg",
    desc: { en: "What a room sounds like when the microphone is the only listener. A conversation with three sound recordists about the parts of a place nobody films.", ar: "كيف تبدو الغرفة حين يكون الميكروفون هو المستمع الوحيد. حوار مع ثلاثة مهندسي صوت عن الأجزاء التي لا يصوّرها أحد." },
    topics: [{ at: 0, label: { ar: "شارع في الرابعة صباحاً", en: "A street at 4am" } }, { at: 96, label: { ar: "لماذا يجب تسجيل الصمت", en: "Why silence has to be recorded" } }, { at: 421, label: { ar: "الميكروفون كشاهد", en: "The microphone as a witness" } }, { at: 1180, label: { ar: "تقليص الغرفة إلى صوت واحد", en: "Cutting a room down to one sound" } }, { at: 1960, label: { ar: "ما توقفنا عن تسجيله", en: "What we stopped recording" } }],
    credits: [{ role: "director", name: "Nour Abdelrahman" }, { role: "editing", name: "Nour Abdelrahman" }, { role: "writing", name: "Nour Abdelrahman" }], published: true },
  { slug: "what-the-water-kept", type: "podcast", lang: "en", title: "What the Water Kept", gloss: "ما احتفظ به الماء", show: "Field Notes", season: 1, episode: 2, year: 2025, duration: 2640, poster: "/media/pod-what-water-kept.jpg",
    desc: { en: "A fishing harbour, a drowned village, and a family archive that survived both. Recorded on the coast over two nights.", ar: "ميناء صيد، قرية غرقَت، وأرشيف عائلي نجا من الاثنين. سُجّلت الحلقة على الساحل في ليلتين." },
    topics: [{ at: 0, label: { ar: "الميناء قبل الشروق", en: "The harbour before sunrise" } }, { at: 240, label: { ar: "قرية صارت عمقاً", en: "A village that is now a depth" } }, { at: 900, label: { ar: "قراءة الأرشيف بصوت عالٍ", en: "Reading the archive aloud" } }, { at: 1740, label: { ar: "آخر قارب له اسم", en: "The last boat with a name" } }],
    credits: [{ role: "director", name: "Nour Abdelrahman" }, { role: "editing", name: "Mariam Fouad" }, { role: "writing", name: "Nour Abdelrahman" }], published: true },
  { slug: "room-one-camera", type: "podcast", lang: "en", title: "A Room of One Camera", gloss: "غرفة وكاميرا واحدة", show: "Field Notes", season: 1, episode: 3, year: 2025, duration: 3060, poster: "/media/pod-room-one-camera.jpg",
    desc: { en: "Six students, one camera, eleven days. A conversation about the constraints that made the work better.", ar: "ستة طلاب، كاميرا واحدة، أحد عشر يوماً. حوار عن القيود التي جعلت العمل أفضل." },
    topics: [{ at: 0, label: { ar: "أحد عشر يوماً وعدسة واحدة", en: "Eleven days, one lens" } }, { at: 380, label: { ar: "ما لم نستطع تصويره", en: "What we could not shoot" } }, { at: 1250, label: { ar: "المونتاج كسيناريو ثانٍ", en: "Editing as a second script" } }, { at: 2400, label: { ar: "المشهد الذي ما زلنا نختلف عليه", en: "The shot we still argue about" } }],
    credits: [{ role: "director", name: "Omar Selim" }, { role: "editing", name: "Nour Abdelrahman" }, { role: "writing", name: "Omar Selim" }], published: true },
  { slug: "last-layer", type: "podcast", lang: "ar", title: "الطبقة الأخيرة", gloss: "The Last Layer", show: "حبر وضوء", season: 1, episode: 1, year: 2025, duration: 1740, poster: "/media/pod-last-layer.jpg",
    desc: { ar: "عن الطبقة التي تُضاف في آخر يوم من المونتاج، وعن الفرق بين الفيلم الذي تشعر به والفيلم الذي تراه.", en: "On the layer added on the last day of editing, and the difference between the film you feel and the film you see." },
    topics: [{ at: 0, label: { ar: "مقدمة: يوم واحد", en: "Intro: one day" } }, { at: 210, label: { ar: "الصوت قبل الصورة", en: "Sound before picture" } }, { at: 720, label: { ar: "لماذا نحذف المشهد الأفضل", en: "Why we cut the best scene" } }, { at: 1380, label: { ar: "ما يبقى بعد الطبقة الأخيرة", en: "What remains after the last layer" } }],
    credits: [{ role: "director", name: "سلمى منصور" }, { role: "editing", name: "يوسف كمال" }, { role: "writing", name: "سلمى منصور" }], published: true },

  { slug: "understudy", type: "sketch", lang: "en", title: "The Understudy", gloss: "البديل", series: "Short Cuts", orientation: "landscape", year: 2025, duration: 252, poster: "/media/sk-understudy.jpg",
    desc: { en: "A stagehand learns every line of a play nobody will let him perform. Four minutes, one corridor.", ar: "عامل مسرح يحفظ كل كلمات مسرحية لا يسمح له أحد بأدائها. أربع دقائق في ممر واحد." },
    credits: [{ role: "director", name: "Mariam Fouad" }, { role: "camera", name: "Nour Abdelrahman" }, { role: "writing", name: "Mariam Fouad" }], published: true },
  { slug: "coffee-road", type: "sketch", lang: "ar", title: "قهوة على الطريق", gloss: "Coffee on the Road", series: "Loose Ends", orientation: "portrait", year: 2025, duration: 160, poster: "/media/sk-coffee-road.jpg",
    desc: { ar: "موظف يقرر أن يشرب قهوته في المكان الخطأ، في يوم لا يحتمل أي خطأ. عمودي، دقيقتان وأربعون ثانية.", en: "An office worker decides to drink his coffee in the wrong place, on a day that allows no mistakes. Vertical, two minutes forty." },
    credits: [{ role: "director", name: "سلمى منصور" }, { role: "camera", name: "أحمد فتحي" }, { role: "writing", name: "سلمى منصور" }], published: true },
  { slug: "two-minutes-late", type: "sketch", lang: "en", title: "Two Minutes Late", gloss: "دقيقتان متأخراً", series: "Short Cuts", orientation: "landscape", year: 2024, duration: 198, poster: "/media/sk-two-minutes-late.jpg",
    desc: { en: "Two people miss each other by exactly the time it takes to buy a newspaper. Shot in one take on a real street.", ar: "شخصان يفوت أحدهما الآخر بالوقت الذي يستغرقه شراء صحيفة. صُوّر في لقطة واحدة في شارع حقيقي." },
    credits: [{ role: "director", name: "Youssef Kamal" }, { role: "camera", name: "Layla Haddad" }, { role: "writing", name: "Youssef Kamal" }], published: true },
  { slug: "the-key", type: "sketch", lang: "ar", title: "المفتاح", gloss: "The Key", series: "Loose Ends", orientation: "portrait", year: 2024, duration: 125, poster: "/media/sk-the-key.jpg",
    desc: { ar: "امرأة تعود إلى شقة أُغلق بابها قبل عشر سنوات، وتجد أن المفتاح ما زال يعمل.", en: "A woman returns to a flat locked ten years ago and finds the key still works." },
    credits: [{ role: "director", name: "نور عبد الرحمن" }, { role: "camera", name: "أحمد فتحي" }, { role: "writing", name: "نور عبد الرحمن" }], published: true },
  { slug: "signal", type: "sketch", lang: "en", title: "Signal", gloss: "إشارة", series: "Short Cuts", orientation: "landscape", year: 2025, duration: 302, poster: "/media/sk-signal.jpg",
    desc: { en: "A driver follows a radio signal out of the city and finds the station has been closed for years. Five minutes of night road.", ar: "سائق يتبع إشارة راديو خارج المدينة ليكتشف أن المحطة مغلقة منذ سنوات. خمس دقائق من طريق ليلي." },
    credits: [{ role: "director", name: "Omar Selim" }, { role: "camera", name: "Layla Haddad" }, { role: "writing", name: "Omar Selim" }], published: true },
];

export const team = [
  { name: { ar: "ليلى حداد", en: "Layla Haddad" }, role: { ar: "رئيسة قسم الأفلام الوثائقية", en: "Head of documentary" }, photo: "/media/team-layla.jpg" },
  { name: { ar: "نور عبد الرحمن", en: "Nour Abdelrahman" }, role: { ar: "الصوت والبودكاست", en: "Sound and podcast" }, photo: "/media/team-nour.jpg" },
  { name: { ar: "مريم فؤاد", en: "Mariam Fouad" }, role: { ar: "مونتيرة", en: "Editor" }, photo: "/media/team-mariam.jpg" },
  { name: { ar: "سلمى فتحي", en: "Salma Fathy" }, role: { ar: "الإنتاج والتنسيق", en: "Production" }, photo: "/media/team-salma.jpg" },
];

export const published = () => works.filter((w) => w.published);
export const byType = (t) => published().filter((w) => w.type === t);
export const bySlug = (s) => works.find((w) => w.slug === s);
export const showSlug = (n) => (n === "Field Notes" ? "field-notes" : "ink-and-light");
export const hrefFor = (i) =>
  i.type === "documentary" ? `/documentaries/${i.slug}` : i.type === "podcast" ? `/podcasts/${showSlug(i.show)}/${i.slug}` : `/sketches/${i.slug}`;
