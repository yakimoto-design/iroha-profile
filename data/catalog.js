// Public service catalog.
window.IROHA_CATALOG = {
  "site": {
    "name": "irohaコンサルティング",
    "contactUrl": "contact.html",
    "paymentsEnabled": false
  },
  "categories": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "consulting",
      "label": "経営相談・AI活用"
    },
    {
      "id": "training",
      "label": "AI研修・講座"
    },
    {
      "id": "tools",
      "label": "LINE・電話"
    },
    {
      "id": "marketing",
      "label": "集客・広告"
    },
    {
      "id": "operations",
      "label": "BPO・業務改善"
    },
    {
      "id": "creation",
      "label": "Web・動画制作"
    }
  ],
  "services": [
    {
      "id": "sales-support",
      "name": "リモート経営コンサルティング",
      "category": "consulting",
      "categoryLabel": "経営相談・AI活用",
      "tagline": "戦略から実行まで、AIで一気通貫に。",
      "summary": "初回相談は無料。月額30,000円（税別・税込33,000円）。オンラインMTGは月2回まで、チャット相談は回数無制限。経営・業務改善・AI活用をリモートで継続支援します。実行支援は別途お見積もりします。",
      "image": "assets/images/services-anime.png",
      "imageAlt": "経営相談・AI活用の活用場面のイラスト",
      "imageTile": 0,
      "tone": "mint",
      "href": "",
      "status": "published",
      "audience": [
        "戦略から実行まで継続して相談できる相手がほしい",
        "AIを活用して、自社の経営課題や業務を改善したい"
      ],
      "scope": [
        "初回相談無料（課題・支援内容の確認）",
        "月額30,000円（税別）／33,000円（税込）",
        "オンラインMTG：月2回まで",
        "チャット相談：回数無制限",
        "経営課題・優先順位と戦略の整理",
        "AI導入・研修・制作・運用などの実行支援は別途お見積もり"
      ],
      "relatedServiceIds": [
        "line-account",
        "ads-management"
      ],
      "source": "https://irohacs.com/",
      "terms": "初回相談は課題・支援内容を確認するための相談です。継続支援は有料です。相談時間帯・返信目安・契約期間は事前にご案内します。AI導入・研修・制作・運用などの実行支援は基本料金に含まれず、対応範囲と費用を事前にお見積もりします。",
      "payment": {
        "enabled": false,
        "url": ""
      }
    },
    {
      "id": "ai-training",
      "name": "AI研修・講座",
      "category": "training",
      "categoryLabel": "AI研修・講座",
      "tagline": "学んで終わらず、仕事で使えるAIへ。",
      "summary": "生成AIの基礎から、実務で使う指示の出し方まで。社員向け研修や講座を、参加者の経験と業務に合わせて設計します。",
      "image": "assets/images/services-anime.png",
      "imageAlt": "AI研修・講座の活用場面のイラスト",
      "imageTile": 8,
      "tone": "mint",
      "href": "ai-training.html",
      "status": "published",
      "audience": [
        "社員がAIを使うきっかけをつくりたい",
        "実際の仕事に沿ってAIの使い方を学びたい"
      ],
      "scope": [
        "目的・対象者に合わせた研修内容の設計",
        "生成AIの基本と指示の出し方の講座",
        "メールの下書き・会議の要点整理・資料準備の実践演習",
        "機密情報の扱い・出力の確認など利用時の注意点"
      ],
      "relatedServiceIds": [
        "line-account",
        "ads-management"
      ],
      "source": "https://irohacs.com/",
      "terms": "対応範囲・費用・納期は、ご相談内容に合わせて事前に確認します。",
      "payment": {
        "enabled": false,
        "url": ""
      }
    },
    {
      "id": "line-account",
      "name": "LINE公式アカウント作成",
      "category": "tools",
      "categoryLabel": "LINE・電話",
      "tagline": "お客様との接点を、LINEに。",
      "summary": "アカウントの開設からプロフィール、リッチメニュー、あいさつメッセージまで。問い合わせや予約につながる導線を整えます。",
      "image": "assets/images/services-anime.png",
      "imageAlt": "LINE公式アカウント作成の活用場面のイラスト",
      "imageTile": 1,
      "tone": "mint",
      "href": "",
      "status": "published",
      "audience": [
        "お店や会社のLINE公式アカウントを始めたい",
        "問い合わせや予約への案内を整理したい"
      ],
      "scope": [
        "アカウント開設・初期設定の支援",
        "プロフィール・あいさつメッセージの設定",
        "リッチメニューの制作・設定",
        "問い合わせ・予約への導線整理"
      ],
      "relatedServiceIds": [
        "sales-support",
        "ai-training"
      ],
      "source": "https://irohacs.com/",
      "terms": "対応範囲・費用・納期は、ご相談内容に合わせて事前に確認します。",
      "payment": {
        "enabled": false,
        "url": ""
      }
    },
    {
      "id": "zoom-phone",
      "name": "Zoom Phone",
      "category": "tools",
      "categoryLabel": "LINE・電話",
      "tagline": "会社の電話を、もっと使いやすく。",
      "summary": "会社の電話をPCやスマートフォンで受けられる環境へ。現在の利用状況を確認し、Zoom Phoneの導入・運用を支援します。",
      "image": "assets/images/services-anime.png",
      "imageAlt": "Zoom Phoneの活用場面のイラスト",
      "imageTile": 2,
      "tone": "mint",
      "href": "zoom-phone/",
      "status": "published",
      "audience": [
        "外出先や在宅でも会社の電話を受けたい",
        "電話の運用を見直したい"
      ],
      "scope": [
        "現在の電話環境・必要機能の確認",
        "導入プラン・番号の利用条件の確認",
        "初期設定・運用ルールの整理"
      ],
      "relatedServiceIds": [
        "sales-support",
        "ai-training"
      ],
      "source": "https://irohacs.com/",
      "terms": "対応範囲・費用・納期は、ご相談内容に合わせて事前に確認します。",
      "payment": {
        "enabled": false,
        "url": ""
      }
    },
    {
      "id": "ads-management",
      "name": "広告運用代行",
      "category": "marketing",
      "categoryLabel": "集客・広告",
      "tagline": "届けたいお客様に、広告を届ける。",
      "summary": "Google・Metaなどの広告を、目的と予算に合わせて設計。配信準備から運用、結果の確認と改善まで支援します。",
      "image": "assets/images/services-anime.png",
      "imageAlt": "広告運用代行の活用場面のイラスト",
      "imageTile": 3,
      "tone": "mint",
      "href": "",
      "status": "published",
      "audience": [
        "広告を始めたいが運用する人がいない",
        "配信結果を見ながら集客を改善したい"
      ],
      "scope": [
        "目的・ターゲット・予算の整理",
        "広告アカウント・配信設定の支援",
        "広告文・クリエイティブの制作相談",
        "配信状況の確認・レポート・改善提案"
      ],
      "relatedServiceIds": [
        "sales-support",
        "ai-training"
      ],
      "source": "https://irohacs.com/",
      "terms": "対応範囲・費用・納期は、ご相談内容に合わせて事前に確認します。",
      "payment": {
        "enabled": false,
        "url": ""
      }
    },
    {
      "id": "bpo",
      "category": "operations",
      "categoryLabel": "BPO・業務改善",
      "name": "BPO・業務整理",
      "tagline": "抱えている仕事を、整理する。",
      "summary": "経理・営業事務・人事総務など、日々の事務を任せられるところから。業務の棚卸しから運用・改善の相談まで対応します。",
      "image": "assets/images/services-anime.png",
      "imageAlt": "BPO・業務整理の作業風景のイラスト",
      "tone": "blue",
      "href": "bpo/",
      "status": "published",
      "audience": [
        "日々の業務で手が足りない",
        "任せられる業務を整理したい"
      ],
      "scope": [
        "業務の棚卸し・役割の整理",
        "提携先と連携した運用の相談"
      ],
      "relatedServiceIds": [
        "sales-support",
        "ai-training"
      ],
      "source": "https://irohacs.com/bpo/",
      "terms": "対応範囲・費用・納期は、ご相談内容に合わせて事前に確認します。",
      "payment": {
        "enabled": false,
        "url": ""
      },
      "imageTile": 4
    },
    {
      "id": "web-lp",
      "category": "creation",
      "categoryLabel": "Web・動画制作",
      "name": "Webサイト・LP制作",
      "tagline": "伝える先まで、つくる。",
      "summary": "サービス紹介や集客の目的に合わせて、Webサイト・LPの制作と改善を支援します。",
      "image": "assets/images/services-anime.png",
      "imageAlt": "Webサイト・LP制作の作業風景のイラスト",
      "tone": "cyan",
      "href": "",
      "status": "published",
      "audience": [
        "サービスを紹介するページが必要",
        "制作と集客をつなげたい"
      ],
      "scope": [
        "Webサイト・LPの制作相談",
        "掲載情報と導線の整理"
      ],
      "relatedServiceIds": [
        "sales-support",
        "ai-training"
      ],
      "source": "https://irohacs.com/",
      "terms": "対応範囲・費用・納期は、ご相談内容に合わせて事前に確認します。",
      "payment": {
        "enabled": false,
        "url": ""
      },
      "imageTile": 5
    },
    {
      "id": "service-video",
      "category": "creation",
      "categoryLabel": "Web・動画制作",
      "name": "動画制作",
      "tagline": "資料から、伝わる動画に。",
      "summary": "商品紹介、機能説明、導入レクチャー。手元の資料から、説明を動画に変えます。",
      "image": "assets/images/services-anime.png",
      "imageAlt": "動画制作の作業風景のイラスト",
      "tone": "peach",
      "href": "video/",
      "status": "published",
      "audience": [
        "サービスの説明をわかりやすくしたい",
        "何度も繰り返す案内を動画に任せたい"
      ],
      "scope": [
        "構成・台本・動画編集",
        "AIナレーション・BGM",
        "MP4形式での納品"
      ],
      "relatedServiceIds": [
        "sales-support",
        "ai-training"
      ],
      "source": "https://irohacs.com/video/",
      "terms": "対応範囲・費用・納期は、ご相談内容に合わせて事前に確認します。",
      "payment": {
        "enabled": false,
        "url": ""
      },
      "imageTile": 6
    }
  ],
  "contents": [
    {
      "id": "sales-support-guide",
      "title": "リモートで、経営の相談相手に。",
      "summary": "チャットで回数無制限に相談。課題を整理し、戦略からAI導入・制作・実行へつなげます。",
      "typeLabel": "サービス案内",
      "status": "published",
      "href": "service.html?service=sales-support",
      "serviceIds": [
        "sales-support"
      ],
      "sections": []
    },
    {
      "id": "ai-training-guide",
      "title": "社員向けのAI研修・講座",
      "summary": "生成AIの基礎と、日々の仕事に沿った実践を組み合わせます。",
      "typeLabel": "サービス案内",
      "status": "published",
      "href": "ai-training.html",
      "serviceIds": [
        "ai-training"
      ],
      "sections": []
    },
    {
      "id": "line-account-guide",
      "title": "課題に合わせて、実行まで支援",
      "summary": "LINE公式アカウント作成や広告運用など、相談から見えてきた課題に応じた支援をご案内します。",
      "typeLabel": "支援メニュー",
      "status": "published",
      "href": "index.html#services",
      "serviceIds": [
        "line-account",
        "ads-management"
      ],
      "sections": []
    },
    {
      "id": "video-samples",
      "title": "動画の完成イメージを見る",
      "type": "sample",
      "typeLabel": "サンプル",
      "summary": "図解や人物写真、動きの違いを、実際のサンプル動画で比較できます。",
      "serviceIds": [
        "service-video"
      ],
      "href": "video/#samples",
      "status": "published",
      "source": "https://irohacs.com/video/#samples"
    },
    {
      "id": "sales-guide",
      "title": "売上アップに向けて、頼めること",
      "type": "guide",
      "typeLabel": "サービス案内",
      "summary": "営業の計画から実行まで。既存の営業支援ページで対応内容をご覧いただけます。",
      "serviceIds": [
        "sales-support",
        "web-lp"
      ],
      "href": "https://irohacs.com/sales/",
      "status": "published",
      "source": "https://irohacs.com/sales/"
    },
    {
      "id": "cost-guide",
      "title": "コストを見直すときの相談先",
      "type": "guide",
      "typeLabel": "サービス案内",
      "summary": "電話・通信や業務負担など、見直しの対象を既存の案内ページで確認できます。",
      "serviceIds": [
        "zoom-phone",
        "bpo"
      ],
      "href": "https://irohacs.com/cost/",
      "status": "published",
      "source": "https://irohacs.com/cost/"
    },
    {
      "id": "zoom-phone-pbx-comparison",
      "title": "クラウドPBX13サービス比較｜特徴・料金の見方・失敗しない選び方",
      "type": "article",
      "typeLabel": "note記事",
      "summary": "Zoom Phoneを含む13サービスの特徴と、用途に合わせた比較の軸、料金を比べるときの確認点をまとめています。",
      "serviceIds": [
        "zoom-phone"
      ],
      "href": "https://note.com/iroha_project/n/nfde495572695",
      "status": "published",
      "source": "https://note.com/iroha_project/n/nfde495572695"
    },
    {
      "id": "zoom-phone-review-checklist",
      "title": "会社の電話を見直す前に、整理しておきたい5つのこと",
      "type": "article",
      "typeLabel": "note記事",
      "summary": "電話番号、利用者と端末、費用、必要な機能、切替の段取り。見積もり相談の前に整理したい5項目を確認できます。",
      "serviceIds": [
        "zoom-phone"
      ],
      "href": "https://note.com/iroha_project/n/nbea06ba97646",
      "status": "published",
      "source": "https://note.com/iroha_project/n/nbea06ba97646"
    },
    {
      "id": "zoom-phone-cost-simulation",
      "title": "コスト削減するなら、まずは電話の見直しから！Zoom Phoneのメリット・競合比較・費用シミュレーション",
      "type": "article",
      "typeLabel": "note記事",
      "summary": "Zoom Phoneの特徴や競合との違いを紹介。100名規模の仮定に基づく試算と、社用携帯を残す場合の費用の考え方を解説します。",
      "serviceIds": [
        "zoom-phone"
      ],
      "href": "https://note.com/iroha_project/n/n7781488e137f",
      "status": "published",
      "source": "https://note.com/iroha_project/n/n7781488e137f"
    }
  ]
};
