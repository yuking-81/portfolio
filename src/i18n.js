import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "portfolio": "Yuki.Portfolio",
      "nav": {
        "about": "About",
        "experience": "Experience",
        "skills": "Skills",
        "contact": "Contact"
      },
      "hero": {
        "badge": "Available for new opportunities",
        "title1": "Strategic Vision.",
        "title2": "Flawless Execution.",
        "desc": "I specialize in building scalable web applications and driving digital transformation for forward-thinking enterprises. Bridging the gap between cutting-edge technology and business growth.",
        "btn_experience": "View Experience",
        "btn_contact": "Get in Touch"
      },
      "features": {
        "strategy": "Business Strategy",
        "strategy_desc": "Aligning technical architectures with business goals to drive measurable ROI and market expansion.",
        "engineering": "Modern Engineering",
        "engineering_desc": "Developing robust, scalable systems using modern frameworks, cloud infrastructure, and zero-trust security.",
        "innovation": "Digital Innovation",
        "innovation_desc": "Leveraging cutting-edge technologies like GenAI and Edge Computing to create competitive advantages."
      },
      "works": {
        "title": "Selected Works",
        "web": "Websites",
        "video": "Video Production",
        "items": {
          "itgunshi": { "name": "IT Gunshi", "desc": "Service Website / Full Process" },
          "xverse": { "name": "X-VERSE", "desc": "Service Website / Full Process" },
          "okuruma": { "name": "Okurumasama (Produce)", "desc": "Service Website" }
        },
        "video_empty": "Video production showcase coming soon."
      }
    }
  },
  ja: {
    translation: {
      "portfolio": "Yuki.Portfolio",
      "nav": {
        "about": "経歴",
        "experience": "実績",
        "skills": "スキル",
        "contact": "お問い合わせ"
      },
      "hero": {
        "badge": "新たな挑戦に向け活動中",
        "title1": "戦略的ビジョン。",
        "title2": "そして、確実な実行力。",
        "desc": "先進的な企業に向けたスケーラブルなWebアプリケーションの構築とデジタルトランスフォーメーションを推進します。最新技術とビジネス成長の架け橋となります。",
        "btn_experience": "実績を見る",
        "btn_contact": "お問い合わせ"
      },
      "features": {
        "strategy": "ビジネスへのコミット",
        "strategy_desc": "技術アーキテクチャをビジネス目標と合致させ、測定可能なROIと市場拡大を推進します。",
        "engineering": "モダンエンジニアリング",
        "engineering_desc": "最新のフレームワークやクラウドインフラを利用し、堅牢でスケーラブルなシステムを構築します。",
        "innovation": "デジタルイノベーション",
        "innovation_desc": "生成AIなどの最先端テクノロジーを活用し、圧倒的な競争優位性を生み出します。"
      },
      "works": {
        "title": "制作実績",
        "web": "HP制作",
        "video": "動画制作",
        "items": {
          "itgunshi": { "name": "IT軍師", "desc": "サービスサイト / 全肯定" },
          "xverse": { "name": "X-VERSE", "desc": "サービスサイト / 全肯定" },
          "okuruma": { "name": "お車価様", "desc": "プロデュース / サービスサイト" }
        },
        "video_empty": "動画実績は現在準備中です。"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
