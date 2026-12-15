import type { StandardStudyExpansion, StudyText } from "./ifrs-standard-study-expansions";

const text = (ar: string, en: string): StudyText => ({ ar, en });

/** Egyptian Accounting Standards counterparts, verified against the mapping table in Ahmed's Q&A Egyptian standards book. */
export const IFRS_EGYPTIAN_COUNTERPARTS: Partial<Record<string, StandardStudyExpansion>> = {
  "IAS 1": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 1 «عرض القوائم المالية» الصادر بـقرار 69 لسنة 2019، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 1 (\u0642\u0631\u0627\u0631 69 \u0644\u0633\u0646\u0629 2019), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 1: عرض القوائم المالية.", "Egyptian Standard No. 1.")],
      reference: "EAS 1; IAS 1",
    }],
    workedExamples: [],
  },
  "IAS 8": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 5 «السياسات المحاسبية والتغييرات في التقديرات والأخطاء» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 5 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 5: السياسات المحاسبية والتغييرات في التقديرات والأخطاء.", "Egyptian Standard No. 5.")],
      reference: "EAS 5; IAS 8",
    }],
    workedExamples: [],
  },
  "IAS 10": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 7 «الأحداث التي تقع بعد الفترة المالية» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 7 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 7: الأحداث التي تقع بعد الفترة المالية.", "Egyptian Standard No. 7.")],
      reference: "EAS 7; IAS 10",
    }],
    workedExamples: [],
  },
  "IAS 20": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 12 «المحاسبة عن المنح الحكومية والإفصاح عن المساعدات الحكومية» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 12 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 12: المحاسبة عن المنح الحكومية والإفصاح عن المساعدات الحكومية.", "Egyptian Standard No. 12.")],
      reference: "EAS 12; IAS 20",
    }],
    workedExamples: [],
  },
  "IAS 21": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 13 «آثار التغيرات في أسعار صرف العملات الأجنبية» الصادر بـقرار 636 لسنة 2024، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 13 (\u0642\u0631\u0627\u0631 636 \u0644\u0633\u0646\u0629 2024), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 13: آثار التغيرات في أسعار صرف العملات الأجنبية.", "Egyptian Standard No. 13.")],
      reference: "EAS 13; IAS 21",
    }],
    workedExamples: [],
  },
  "IAS 24": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 15 «الإفصاح عن الأطراف ذوي العلاقة» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 15 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 15: الإفصاح عن الأطراف ذوي العلاقة.", "Egyptian Standard No. 15.")],
      reference: "EAS 15; IAS 24",
    }],
    workedExamples: [],
  },
  "IAS 27": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 17 «القوائم المالية المستقلة» الصادر بـقرار 636 لسنة 2024، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 17 (\u0642\u0631\u0627\u0631 636 \u0644\u0633\u0646\u0629 2024), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 17: القوائم المالية المستقلة.", "Egyptian Standard No. 17.")],
      reference: "EAS 17; IAS 27",
    }],
    workedExamples: [],
  },
  "IAS 28": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 18 «الاستثمارات في شركات شقيقة» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 18 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 18: الاستثمارات في شركات شقيقة.", "Egyptian Standard No. 18.")],
      reference: "EAS 18; IAS 28",
    }],
    workedExamples: [],
  },
  "IAS 26": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 21 «المحاسبة والتقرير عن نظم مزايا التقاعد» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 21 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 21: المحاسبة والتقرير عن نظم مزايا التقاعد.", "Egyptian Standard No. 21.")],
      reference: "EAS 21; IAS 26",
    }],
    workedExamples: [],
  },
  "IAS 33": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 22 «نصيب السهم في الأرباح» الصادر بـقرار 69 لسنة 2019، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 22 (\u0642\u0631\u0627\u0631 69 \u0644\u0633\u0646\u0629 2019), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 22: نصيب السهم في الأرباح.", "Egyptian Standard No. 22.")],
      reference: "EAS 22; IAS 33",
    }],
    workedExamples: [],
  },
  "IAS 38": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 23 «الأصول غير الملموسة» الصادر بـقرار 883 لسنة 2023، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 23 (\u0642\u0631\u0627\u0631 883 \u0644\u0633\u0646\u0629 2023), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 23: الأصول غير الملموسة.", "Egyptian Standard No. 23.")],
      reference: "EAS 23; IAS 38",
    }],
    workedExamples: [],
  },
  "IAS 32": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 25 «الأدوات المالية: العرض» الصادر بـقرار 69 لسنة 2019، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 25 (\u0642\u0631\u0627\u0631 69 \u0644\u0633\u0646\u0629 2019), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 25: الأدوات المالية: العرض.", "Egyptian Standard No. 25.")],
      reference: "EAS 25; IAS 32",
    }],
    workedExamples: [],
  },
  "IFRS 3": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 29 «تجميع الأعمال» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 29 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 29: تجميع الأعمال.", "Egyptian Standard No. 29.")],
      reference: "EAS 29; IFRS 3",
    }],
    workedExamples: [],
  },
  "IAS 34": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 30 «القوائم المالية الدورية» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 30 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 30: القوائم المالية الدورية.", "Egyptian Standard No. 30.")],
      reference: "EAS 30; IAS 34",
    }],
    workedExamples: [],
  },
  "IFRS 5": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 32 «الأصول غير المتداولة المحتفظ بها بغرض البيع والعمليات غير المستمرة» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 32 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 32: الأصول غير المتداولة المحتفظ بها بغرض البيع والعمليات غير المستمرة.", "Egyptian Standard No. 32.")],
      reference: "EAS 32; IFRS 5",
    }],
    workedExamples: [],
  },
  "IAS 40": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 34 «الاستثمار العقاري» الصادر بـقرار 883 لسنة 2023، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 34 (\u0642\u0631\u0627\u0631 883 \u0644\u0633\u0646\u0629 2023), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 34: الاستثمار العقاري.", "Egyptian Standard No. 34.")],
      reference: "EAS 34; IAS 40",
    }],
    workedExamples: [],
  },
  "IAS 41": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 35 «الزراعة» الصادر بـقرار 883 لسنة 2023، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 35 (\u0642\u0631\u0627\u0631 883 \u0644\u0633\u0646\u0629 2023), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 35: الزراعة.", "Egyptian Standard No. 35.")],
      reference: "EAS 35; IAS 41",
    }],
    workedExamples: [],
  },
  "IFRS 6": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 36 «التنقيب عن وتقييم الموارد التعدينية» الصادر بـقرار 883 لسنة 2023، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 36 (\u0642\u0631\u0627\u0631 883 \u0644\u0633\u0646\u0629 2023), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 36: التنقيب عن وتقييم الموارد التعدينية.", "Egyptian Standard No. 36.")],
      reference: "EAS 36; IFRS 6",
    }],
    workedExamples: [],
  },
  "IFRS 2": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 39 «المدفوعات المبنية على أسهم» الصادر بـقرار 69 لسنة 2019، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 39 (\u0642\u0631\u0627\u0631 69 \u0644\u0633\u0646\u0629 2019), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 39: المدفوعات المبنية على أسهم.", "Egyptian Standard No. 39.")],
      reference: "EAS 39; IFRS 2",
    }],
    workedExamples: [],
  },
  "IFRS 7": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 40 «الأدوات المالية: الإفصاحات» الصادر بـقرار 69 لسنة 2019، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 40 (\u0642\u0631\u0627\u0631 69 \u0644\u0633\u0646\u0629 2019), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 40: الأدوات المالية: الإفصاحات.", "Egyptian Standard No. 40.")],
      reference: "EAS 40; IFRS 7",
    }],
    workedExamples: [],
  },
  "IFRS 8": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 41 «القطاعات التشغيلية» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 41 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 41: القطاعات التشغيلية.", "Egyptian Standard No. 41.")],
      reference: "EAS 41; IFRS 8",
    }],
    workedExamples: [],
  },
  "IFRS 10": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 42 «القوائم المالية المجمعة» الصادر بـقرار 69 لسنة 2019، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 42 (\u0642\u0631\u0627\u0631 69 \u0644\u0633\u0646\u0629 2019), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 42: القوائم المالية المجمعة.", "Egyptian Standard No. 42.")],
      reference: "EAS 42; IFRS 10",
    }],
    workedExamples: [],
  },
  "IFRS 11": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 43 «الترتيبات المشتركة» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 43 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 43: الترتيبات المشتركة.", "Egyptian Standard No. 43.")],
      reference: "EAS 43; IFRS 11",
    }],
    workedExamples: [],
  },
  "IFRS 12": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 44 «الإفصاح عن الحصص في المنشآت الأخرى» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 44 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 44: الإفصاح عن الحصص في المنشآت الأخرى.", "Egyptian Standard No. 44.")],
      reference: "EAS 44; IFRS 12",
    }],
    workedExamples: [],
  },
  "IFRS 17": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 50 «عقود التأمين» الصادر بـقرار 883 لسنة 2023، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 50 (\u0642\u0631\u0627\u0631 883 \u0644\u0633\u0646\u0629 2023), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 50: عقود التأمين.", "Egyptian Standard No. 50.")],
      reference: "EAS 50; IFRS 17",
    }],
    workedExamples: [],
  },
  "IFRS 1": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("لا يقابله معيار مصري مستقل في جدول المطابقة؛ التحول الأول لتطبيق المعايير المصرية تحكمه قرارات الإصدار والأحكام الانتقالية لكل معيار.", "No issued Egyptian counterpart appears in the verified mapping table; check the latest Egyptian Accounting Standards Board issuances before applying."),
      keyPoints: [text("تحقق من آخر إصدارات المعايير المصرية قبل التطبيق.", "Verify the latest Egyptian issuances before applying.")],
      reference: "IFRS 1",
    }],
    workedExamples: [],
  },
  "IFRS 14": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("لا يقابله معيار مصري في جدول المطابقة؛ الحسابات المؤجلة التنظيمية غير مغطاة بمعيار مصري مستقل.", "No issued Egyptian counterpart appears in the verified mapping table; check the latest Egyptian Accounting Standards Board issuances before applying."),
      keyPoints: [text("تحقق من آخر إصدارات المعايير المصرية قبل التطبيق.", "Verify the latest Egyptian issuances before applying.")],
      reference: "IFRS 14",
    }],
    workedExamples: [],
  },
  "IFRS 18": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("معيار دولي جديد للعرض والإفصاح في القوائم المالية، ولا يقابله معيار مصري صادر حتى تاريخ جدول المطابقة؛ العرض المصري الحالي يقابل IAS 1 بالمعيار رقم 1.", "No issued Egyptian counterpart appears in the verified mapping table; check the latest Egyptian Accounting Standards Board issuances before applying."),
      keyPoints: [text("تحقق من آخر إصدارات المعايير المصرية قبل التطبيق.", "Verify the latest Egyptian issuances before applying.")],
      reference: "IFRS 18",
    }],
    workedExamples: [],
  },
  "IFRS 19": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("معيار دولي جديد لإفصاحات الشركات التابعة دون مساءلة عامة، ولا يقابله معيار مصري صادر حتى تاريخ جدول المطابقة.", "No issued Egyptian counterpart appears in the verified mapping table; check the latest Egyptian Accounting Standards Board issuances before applying."),
      keyPoints: [text("تحقق من آخر إصدارات المعايير المصرية قبل التطبيق.", "Verify the latest Egyptian issuances before applying.")],
      reference: "IFRS 19",
    }],
    workedExamples: [],
  },
  "IFRS 20": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("لا يقابله معيار مصري في جدول المطابقة؛ راجع آخر إصدارات مجلس معايير المحاسبة المصرية قبل التطبيق.", "No issued Egyptian counterpart appears in the verified mapping table; check the latest Egyptian Accounting Standards Board issuances before applying."),
      keyPoints: [text("تحقق من آخر إصدارات المعايير المصرية قبل التطبيق.", "Verify the latest Egyptian issuances before applying.")],
      reference: "IFRS 20",
    }],
    workedExamples: [],
  },
  "IAS 29": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابله مشروع المعيار المصري رقم 51 «التقرير المالي في الاقتصاديات ذات التضخم الجامح» ولم يصدر بعد وفق جدول المطابقة.", "No issued Egyptian counterpart appears in the verified mapping table; check the latest Egyptian Accounting Standards Board issuances before applying."),
      keyPoints: [text("تحقق من آخر إصدارات المعايير المصرية قبل التطبيق.", "Verify the latest Egyptian issuances before applying.")],
      reference: "IAS 29",
    }],
    workedExamples: [],
  },
};
