(() => {
  const language = () => ArchiveChrome.language;
  const localized = (value) => {
    if (typeof value === 'string' || typeof value === 'number') return String(value);
    const lang = language();
    return value?.[lang] || value?.zh || value?.en || '';
  };

  const COPY = {
    zh: {
      engineeringTitle: '工程、专利与能源成果',
      engineeringDescription: '本科履历中的工程项目、专利、能源竞赛与优秀营员证据。',
      achievementTitle: '竞赛、学习与公益成果',
      achievementDescription: '数学建模、英语与学习成果，以及公益服务和体育成长证据。'
    },
    'chinese-traditional': {
      engineeringTitle: '工程、專利與能源成果',
      engineeringDescription: '本科履歷中的工程專案、專利、能源競賽與優秀營員證據。',
      achievementTitle: '競賽、學習與公益成果',
      achievementDescription: '數學建模、英語與學習成果，以及公益服務和體育成長證據。'
    },
    en: {
      engineeringTitle: 'Engineering, Patents, and Energy',
      engineeringDescription: 'Evidence from engineering projects, patents, energy competitions, and the outstanding-camper recognition.',
      achievementTitle: 'Competitions, Learning, and Service',
      achievementDescription: 'Evidence from modeling, English and learning outcomes, public service, and physical growth.'
    }
  };

  const ENGINEERING_RECORDS = new Set([
    'antimony-clean-energy',
    'tungsten-recycling'
  ]);
  const ACHIEVEMENT_RECORDS = new Set([
    'str-forensic-modeling',
    'rocket-debris-modeling',
    'mcm-olympic-medals',
    'mathorcup-brfc',
    'yuan-ze-study-group',
    'english-reading-award',
    'question-mark-weekend',
    'sun-tree-hole',
    'forest-messenger',
    'sun-student-companion',
    'yuelu-mountain',
    'campus-growth',
    'wps-and-certifications',
    'yuan-ze-exchange'
  ]);

  function uniqueMedia(records, predicate) {
    const seen = new Set();
    const result = [];
    for (const record of records) {
      for (const media of record.media || []) {
        if (!predicate(record, media)) continue;
        const src = String(media.path || '').trim();
        if (!src || seen.has(src)) continue;
        seen.add(src);
        result.push({ src, caption: localized(media.alt) || localized(record.title) });
      }
    }
    return result;
  }

  window.loadPortfolioUpdateCollections = async () => {
    const response = await fetch('content/generated/records.json', { cache: 'no-cache' });
    if (!response.ok) return [];
    const records = (await response.json()).items || [];
    const copy = COPY[language()] || COPY.zh;

    const engineeringItems = uniqueMedia(records, (record, media) =>
      ENGINEERING_RECORDS.has(record.id) ||
      (record.id === 'imp-winter-camp' && String(media.path || '').includes('outstanding-camper'))
    );
    const achievementItems = uniqueMedia(records, (record) => ACHIEVEMENT_RECORDS.has(record.id));
    return [
      { id: 'engineering-evidence', title: copy.engineeringTitle, description: copy.engineeringDescription, items: engineeringItems },
      { id: 'achievement-evidence', title: copy.achievementTitle, description: copy.achievementDescription, items: achievementItems }
    ].filter((collection) => collection.items.length);
  };
})();
