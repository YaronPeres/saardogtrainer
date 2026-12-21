"use client";

import { useEffect } from "react";

interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextAPI {
  registerTool: (tool: ModelContextTool) => void;
  unregisterTool?: (name: string) => void;
}

declare global {
  interface Navigator {
    modelContext?: ModelContextAPI;
  }
}

const SERVICES_DATA = {
  mainServices: [
    {
      id: "home-training",
      title: "אילוף ביתי (תהליך יד ביד)",
      subtitle: "למי שרוצה לקחת חלק פעיל, לתרגל ביום-יום ולהוביל את הכלב בעצמו",
    },
    {
      id: "in-home-board-train",
      title: "פנסיון אילוף אצלכם בבית",
      subtitle:
        "תהליך אינטנסיבי שבו אני מגיע ועובד ישירות עם הכלב - בלי להוציא אותו מהסביבה הטבעית",
    },
    {
      id: "board-train",
      title: "אילוף בפנסיון (אצלי במושב מיטב)",
      subtitle: "פתרון אינטנסיבי וממוקד · כ-4 שבועות בממוצע (בהתאם לכלב ולמטרות)",
    },
    {
      id: "boutique-boarding",
      title: "פנסיון בוטיק לחופשה",
      subtitle: "פנסיון ביתי ומפוקח במושב מיטב · חצר גדולה ומגודרת",
    },
  ],
  secondaryServices: [
    {
      id: "puppy-education",
      title: "חינוך גורים",
      description:
        "בניית בסיס נכון כבר מההתחלה: גמילה מצרכים, נשכנות גורים, מניעת הרס בבית, לימוד רגיעה, הרגלה לכלוב אילוף/תיחום וחשיפה סביבתית מבוקרת שתמנע פחדים עתידיים.",
    },
    {
      id: "behavioral-rehab",
      title: "פתרון בעיות התנהגות",
      description:
        "טיפול בשורש הבעיה במצבים מורכבים כמו ריאקטיביות, נביחות על הדלת, משיכות ברצועה, קשיי היפרדות, רכושנות, פחדים ותוקפנות - בהתאמה אישית לכלב ולמשפחה.",
    },
    {
      id: "baby-prep",
      title: "הכנה ללידה (וליווי לאחר הלידה)",
      description:
        "ליווי אישי בבית הלקוח לקראת כניסת תינוק חדש - וגם לאחר שהלידה כבר קרתה והמציאות בבית השתנתה.",
    },
    {
      id: "family-matching",
      title: "התאמת כלב למשפחה",
      description:
        "ייעוץ מקצועי לפני אימוץ או רכישה, לבחירת הכלב שמתאים באמת לאופי, ליכולות ולאורח החיים שלכם.",
    },
  ],
  serviceAreas: [
    "מושב מיטב",
    "עפולה",
    "גלבוע",
    "עמק יזרעאל",
    "מגידו",
    "בית שאן",
    "יקנעם",
    "טבעון",
    "חיפה והמרכז (פנסיון בתיאום מראש)",
  ],
  contact: {
    phone: "052-8248872",
    email: "saardogtrainer@gmail.com",
    whatsapp: "https://wa.me/972528248872",
    address: "מושב מיטב 202, עמק יזרעאל / גלבוע",
    hours: "א׳–ש׳: 09:00–20:30",
  },
};

const DIAGNOSTIC_DATA: Record<
  string,
  { title: string; insight: string; recommendedService: string }
> = {
  pulling: {
    title: "הטיול הפך למלחמת כוחות ולא לחוויה מהנה?",
    insight:
      "משיכה ברצועה נובעת לרוב מעודף עוררות, חוסר תקשורת והיעדר הובלה ברורה מול גירויים ברחוב. במקום מאבק יומיומי, אני מלמד אתכם להוביל את הכלב ולהיות בעלים ברורים - כך שהכלב לומד ללכת ברפיון ובקשר עין רגוע מול כל גירוי.",
    recommendedService:
      "נקבע בהתאמה אישית באבחון (אילוף ביתי / פנסיון אילוף אצלכם בבית / פנסיון אילוף)",
  },
  puppy: {
    title: "בונים הרגלים נכונים מגיל צעיר - לפני שנוצרות בעיות",
    insight:
      "החודשים הראשונים הם חלון ההזדמנויות הקריטי ביותר בחיי הגור: גמילה מצרכים, נשכנות גורים, מניעת הרס בבית, לימוד רגיעה, הרגלה לכלוב אילוף או תיחום, וחשיפה סביבתית מבוקרת שתמנע פחדים עתידיים.",
    recommendedService: "ליווי בבית הלקוח - תוכנית חינוך גורים מהיסוד",
  },
  anxiety: {
    title: "הכלב לא מסוגל להישאר לבד ללא בכי, יבבות או כרסום?",
    insight:
      "לא כל בכי או כרסום לבד בבית הוא חרדת נטישה קיצונית - ברוב המקרים מדובר בתלותיות, חוסר מסגרת או קשיי היפרדות. התהליך כולל בניית ביטחון הדרגתית, שינוי טקסי עזיבה ולימוד שהייה רגועה לבד ובתיחום.",
    recommendedService:
      "נקבע בהתאמה אישית באבחון (אילוף ביתי / פנסיון אילוף אצלכם בבית / פנסיון אילוף)",
  },
  reactivity: {
    title: "נמנעים מטיולים או ממפגשים עם כלבים אחרים ברחוב?",
    insight:
      "כדי לפתור ריאקטיביות מהשורש, אני בוחן באבחון את מקור הבעיה - התנהלות הבעלים, אופי הכלב, התנהגות נרכשת או מטען גנטי. כך אני מפרק את הרגישות לטריגרים במרחב מבוקר ומלמד חלופות התנהגותיות רגועות.",
    recommendedService:
      "נקבע בהתאמה אישית באבחון (אילוף ביתי / פנסיון אילוף אצלכם בבית / פנסיון אילוף)",
  },
  barking: {
    title: "כל צלצול פעמון, שליח או רעש מבחוץ מקפיץ את כל הבית?",
    insight:
      "תסמונת הדוור ונביחות מוגזמות בבית נובעות לרוב מחוסר בגבולות ברורים, היעדר מסגרת והתנהלות לא נכונה בבית. באבחון מקור הבעיה ובניית תוכנית אישית עובדים על שליטה ורוגע מול צלצולים, רעשים ואורחים.",
    recommendedService:
      "נקבע בהתאמה אישית באבחון (אילוף ביתי / פנסיון אילוף אצלכם בבית / פנסיון אילוף)",
  },
  boarding: {
    title: "חופשה בראש שקט - לכלב ולך",
    insight:
      "פנסיון ביתי, בטוח ומפוקח במצלמות במושב מיטב - עם תיחום והפרדה מלאה בין כלבים (מרחב מנוחה ולמידה בטוח), חצר גדולה ומגודרת, תאים ממוזגים ומאווררים ופריקת אנרגיה מבוקרת. כולל עדכונים שוטפים בוואטסאפ.",
    recommendedService: "פנסיון בוטיק לחופשה במושב מיטב (מותנה באבחון התאמה)",
  },
  custom: {
    title: "הכלב שלכם הוא עולם ומלואו - וכל אתגר פתיר",
    insight:
      "רכושנות על אוכל וצעצועים, פחד מרעשים ונפצים, פחד מזרים, חרדה מנסיעות ברכב, או שילוב של כמה התנהגויות יחד? אני מגיע אליכם לפגישת אבחון יסודית למיפוי מקור הבעיה בביתכם ובונה תוכנית עבודה מותאמת אישית.",
    recommendedService: "פגישת אבחון התנהגותי מקיפה (שעה-שעה וחצי) ובניית תוכנית אישית",
  },
};

export default function WebMcpTools() {
  useEffect(() => {
    if (
      typeof navigator === "undefined" ||
      typeof navigator.modelContext?.registerTool !== "function"
    ) {
      return;
    }

    const mc = navigator.modelContext;
    const registeredNames: string[] = [];

    const tools: ModelContextTool[] = [
      {
        name: "get_services",
        description:
          "Return the full catalog of dog training and boutique boarding services offered by Saar Dog Trainer (סער אילוף כלבים), including service areas and contact details.",
        inputSchema: {
          type: "object",
          properties: {},
          additionalProperties: false,
        },
        execute: () => ({
          content: [
            {
              type: "text",
              text: JSON.stringify(SERVICES_DATA, null, 2),
            },
          ],
        }),
      },
      {
        name: "diagnose_dog_challenge",
        description:
          "Get an initial behavioral insight and recommended service for a specific dog training or boarding challenge.",
        inputSchema: {
          type: "object",
          properties: {
            challenge: {
              type: "string",
              enum: [
                "pulling",
                "puppy",
                "anxiety",
                "reactivity",
                "barking",
                "boarding",
                "custom",
              ],
              description: "The behavioral challenge category.",
            },
          },
          required: ["challenge"],
          additionalProperties: false,
        },
        execute: (args) => {
          const key =
            typeof args?.challenge === "string" ? args.challenge : "custom";
          const result = DIAGNOSTIC_DATA[key] ?? DIAGNOSTIC_DATA.custom;
          return {
            content: [
              {
                type: "text",
                text: JSON.stringify({ challenge: key, ...result }, null, 2),
              },
            ],
          };
        },
      },
      {
        name: "request_consultation",
        description:
          "Prepare a consultation request (שיחת התאמה) for Saar Dog Trainer and return a pre-filled WhatsApp booking URL plus direct phone/email details.",
        inputSchema: {
          type: "object",
          properties: {
            name: { type: "string", description: "Client full name." },
            phone: { type: "string", description: "Client phone number." },
            service: {
              type: "string",
              description: "Optional preferred service.",
            },
            note: {
              type: "string",
              description: "Optional note about the dog or challenge.",
            },
          },
          required: ["name", "phone"],
          additionalProperties: false,
        },
        execute: (args) => {
          const name = typeof args?.name === "string" ? args.name.trim() : "";
          const phone =
            typeof args?.phone === "string" ? args.phone.trim() : "";
          const service =
            typeof args?.service === "string" && args.service.trim()
              ? args.service.trim()
              : "שיחת התאמה — לא בטוחים";
          const note = typeof args?.note === "string" ? args.note.trim() : "";

          const message = [
            "שלום סער, אני פונה מהאתר:",
            `שם מלא: ${name}`,
            `טלפון: ${phone}`,
            `שירות מבוקש: ${service}`,
            note ? `הערות נוספות: ${note}` : "",
          ]
            .filter(Boolean)
            .join("\n");

          const whatsappUrl = `https://wa.me/972528248872?text=${encodeURIComponent(
            message
          )}`;

          return {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  {
                    status: "ready",
                    whatsappUrl,
                    phone: "052-8248872",
                    email: "saardogtrainer@gmail.com",
                    message,
                  },
                  null,
                  2
                ),
              },
            ],
          };
        },
      },
    ];

    for (const tool of tools) {
      try {
        mc.registerTool(tool);
        registeredNames.push(tool.name);
      } catch {
        // Ignore if tool already registered or rejected by the browser
      }
    }

    return () => {
      if (typeof mc.unregisterTool !== "function") return;
      for (const name of registeredNames) {
        try {
          mc.unregisterTool(name);
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  return null;
}
