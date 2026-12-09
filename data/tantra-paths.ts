export interface SessionPhase {
  min: string;
  title: string;
  desc: string;
  image?: string;
}

export interface PathProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface TantraPathTheme {
  pageBg: string;
  heroGradient: string;
  orbTopLeft: string;
  orbBottomRight: string;
  orbCenter: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  titleGradient: string;
  headingText: string;
  bodyText: string;
  specBorder: string;
  specDivider: string;
  specOriginalPrice: string;
  specHighlight: string;
  specDiscountBg: string;
  specDiscountText: string;
  trustText: string;
  processBg: string;
  processBorder: string;
  processCardBg: string;
  processCardBorder: string;
  processStepGradient: string;
  processStepDesc: string;
  ctaGradient: string;
  ctaHoverText: string;
}

export interface TantraPath {
  slug: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  landingSummary: string;
  duration: string;
  durationMinutesText: string;
  type: string;
  originalPrice: string;
  price: string;
  discount: string;
  travel: string;
  link: string;
  icon: string;
  cardImage: string;
  accent: string;
  journeyTitle: string;
  journeySubtitle: string;
  timeline: SessionPhase[];
  quote?: string;
  benefits: string[];
  processSteps: PathProcessStep[];
  ctaHeadline: string;
  theme: TantraPathTheme;
}

export const TANTRA_PATHS: TantraPath[] = [
  {
    slug: "carya-tantra",
    id: "carya",
    title: "Kaya Tantra",
    subtitle: "Method Tantra",
    description:
      "Balances ritual practice with inner meditative stability through devotion and visualization.",
    landingSummary:
      "Harmonize outer discipline with inner stability. Kaya Tantra (Method Tantra) bridges structured action with deep meditative presence and visualization.",
    duration: "90 Mins",
    durationMinutesText: "90 Minutes",
    type: "In-Person Therapy",
    originalPrice: "₹45,000",
    price: "₹35,000",
    discount: "22% OFF",
    travel: "Coordinated Across India",
    link: "/carya-tantra",
    icon: "🧘",
    cardImage: "/images/Carya-Tantra.webp",
    accent: "#D4AF37",
    journeyTitle: "The Session Structure",
    journeySubtitle:
      "A carefully curated 90-minute session structure designed to transition you from the noise of the external world into a state of profound internal presence.",
    timeline: [
      {
        min: "2 MIN",
        title: "Talk Session & Orientation",
        image: "/images/phases/introduction.jpg",
        desc: "The session starts with a concise orientation in which the therapist outlines the approach, techniques, and structure of the session. This initial discussion is designed to create clarity, build trust, and ensure the client feels relaxed and well-informed about what to expect.",
      },
      {
        min: "30 MIN",
        title: "Welcome Hug (Standing Marma Touch)",
        image: "/images/phases/welcome-hug.jpg",
        desc: "In this phase, the healing process begins with dry, rhythmic touch techniques performed while the client remains in a standing position. The therapist gently works on specific marma points (vital energy centers) to stimulate energy flow and prepare the body for deeper healing. These precise, non-oiled touches help activate the nervous system and promote grounding.",
      },
      {
        min: "60 MIN",
        title: "Therapeutic Oil Therapy",
        image: "/images/Tantric-Oil-Therapy.jpg",
        desc: "The session begins with a 60-minute therapeutic oil-based bodywork, where the practitioner applies warm, flowing strokes across the entire body to release tension and awaken natural energy pathways. This phase also includes careful, respectful attention to the hips and intimate energy center, performed with sensitivity, precision, and professional boundaries.",
      },
    ],
    quote:
      '"The technique is designed to enhance circulation, promote profound relaxation, and cultivate heightened body awareness within a holistic healing framework."',
    benefits: [
      "Balance ritual structure with inner meditative stability",
      "Develop powerful energy visualization techniques",
      "Align internal energy channels through devotion and focus",
      "Practitioner travels directly to your preferred local venue",
    ],
    processSteps: [
      {
        step: "1",
        title: "Request a Discovery Call",
        desc: "Submit your request. We will contact you on WhatsApp to discuss your meditative background and city location.",
      },
      {
        step: "2",
        title: "Confirm Travel & Scheduling",
        desc: "We finalize logistics and fee structures. The practitioner arranges travel to conduct the therapy locally.",
      },
      {
        step: "3",
        title: "Conduct In-Person Therapy",
        desc: "The session is held physically in a private room. It balances meditative visualizations with physical mudras and rituals.",
      },
    ],
    ctaHeadline: "Connect Your Inner & Outer Practice",
    theme: {
      pageBg: "#080702",
      heroGradient:
        "linear-gradient(135deg, #100B00 0%, #1E1500 30%, #2D2000 60%, #100B00 100%)",
      orbTopLeft:
        "radial-gradient(circle, rgba(212,175,55,0.35) 0%, transparent 70%)",
      orbBottomRight:
        "radial-gradient(circle, rgba(212,175,55,0.2) 0%, transparent 70%)",
      orbCenter:
        "radial-gradient(circle, rgba(255,210,80,0.07) 0%, transparent 65%)",
      badgeBg: "rgba(212,175,55,0.18)",
      badgeBorder: "rgba(212,175,55,0.4)",
      badgeText: "#F5D060",
      titleGradient: "linear-gradient(90deg, #F5D060, #D4AF37, #FFD700)",
      headingText: "#FFFBF0",
      bodyText: "rgba(255,248,220,0.8)",
      specBorder: "rgba(212,175,55,0.2)",
      specDivider: "rgba(212,175,55,0.15)",
      specOriginalPrice: "rgba(255,248,220,0.35)",
      specHighlight: "#F5D060",
      specDiscountBg: "rgba(212,175,55,0.2)",
      specDiscountText: "#F5D060",
      trustText: "rgba(255,248,220,0.55)",
      processBg: "#0F0D02",
      processBorder: "rgba(212,175,55,0.15)",
      processCardBg: "rgba(212,175,55,0.07)",
      processCardBorder: "rgba(212,175,55,0.18)",
      processStepGradient: "linear-gradient(135deg, #D4AF37, #A88A20)",
      processStepDesc: "rgba(255,248,220,0.65)",
      ctaGradient:
        "linear-gradient(135deg, #C8A020 0%, #A88020 50%, #806010 100%)",
      ctaHoverText: "#A88020",
    },
  },
  {
    slug: "kriya-tantra",
    id: "kriya",
    title: "Energy Healing",
    subtitle: "Action Tantra",
    description:
      "Focuses on ritual actions, mantra practice, purification disciplines, and structured spiritual practice.",
    landingSummary:
      "Experience the foundational path of traditional Tantra. Energy Healing (Action Tantra) focuses on external ritual actions, mantra practice, and purification disciplines to align the physical and energetic body.",
    duration: "120 Mins",
    durationMinutesText: "120 Minutes",
    type: "In-Person Therapy",
    originalPrice: "₹70,000",
    price: "₹50,000",
    discount: "29% OFF",
    travel: "Coordinated Across India",
    link: "/kriya-tantra",
    icon: "🕉️",
    cardImage: "/images/Kriya-Tantra.webp",
    accent: "#E44426",
    journeyTitle: "The Session Structure",
    journeySubtitle:
      "A carefully curated 120-minute session structure designed for deep energetic alignment, physical tension release, and holistic internal healing.",
    timeline: [
      {
        min: "2 MIN",
        title: "Talk Session",
        image: "/images/phases/introduction.jpg",
        desc: "The session starts with a concise orientation in which the therapist outlines the approach, techniques, and structure of the session. This initial discussion is designed to create clarity, build trust, and ensure the client feels relaxed and well-informed.",
      },
      {
        min: "30 MIN",
        title: "Welcome Hug (Standing Marma Activation)",
        image: "/images/phases/welcome-hug.jpg",
        desc: "Healing begins with dry, rhythmic touch techniques in a standing position. The therapist gently works on specific marma points to stimulate energy flow and prepare the body for deeper healing, promoting grounding and a receptive state.",
      },
      {
        min: "30 MIN",
        title: "Breathing & Energy Alignment",
        image: "/images/phases/breathing-process.jpg",
        desc: "A bridge between physical sensations and subtle energy. Guided breathing techniques oxygenate the body, release stored tension, and calm the nervous system, priming the client for full energetic alignment.",
      },
      {
        min: "60 MIN",
        title: "Therapeutic Oil Therapy",
        image: "/images/Tantric-Oil-Therapy.jpg",
        desc: "A deep immersion featuring warm, flowing strokes across the entire body. This includes sensitive, professional attention to the hips and energy centers to enhance circulation, relaxation, and heightened body awareness.",
      },
    ],
    benefits: [
      "Clear deep physical and energetic blockages using sacred rituals",
      "Align energy flows through structured mantra chanting and mudras",
      "Grounded, professional, and completely confidential environment",
      "Practitioner coordinates travel to your preferred local venue",
    ],
    processSteps: [
      {
        step: "1",
        title: "Request a Discovery Call",
        desc: "Fill out our brief form above. We will contact you on WhatsApp to discuss your spiritual goals and preferred city location.",
      },
      {
        step: "2",
        title: "Confirm Travel & Location",
        desc: "We coordinate scheduling, travel logistics, and fees. The practitioner travels to your city and details are fully finalized.",
      },
      {
        step: "3",
        title: "Participate in In-Person Therapy",
        desc: "The session is held physically in a private, quiet space. It combines physical purification disciplines, mudras, and meditative rituals.",
      },
    ],
    ctaHeadline: "Begin Your Energy Healing Journey",
    theme: {
      pageBg: "#0D0504",
      heroGradient:
        "linear-gradient(135deg, #1a0602 0%, #2d0a05 30%, #3d1008 60%, #1a0602 100%)",
      orbTopLeft:
        "radial-gradient(circle, rgba(228,68,38,0.35) 0%, transparent 70%)",
      orbBottomRight:
        "radial-gradient(circle, rgba(228,68,38,0.2) 0%, transparent 70%)",
      orbCenter:
        "radial-gradient(circle, rgba(255,100,60,0.08) 0%, transparent 65%)",
      badgeBg: "rgba(228,68,38,0.18)",
      badgeBorder: "rgba(228,68,38,0.4)",
      badgeText: "#FF7A5A",
      titleGradient: "linear-gradient(90deg, #FF7A5A, #E44426, #FF4500)",
      headingText: "#FFF5F0",
      bodyText: "rgba(255,235,225,0.8)",
      specBorder: "rgba(228,68,38,0.2)",
      specDivider: "rgba(228,68,38,0.15)",
      specOriginalPrice: "rgba(255,235,225,0.35)",
      specHighlight: "#FF7A5A",
      specDiscountBg: "rgba(228,68,38,0.2)",
      specDiscountText: "#FF8060",
      trustText: "rgba(255,235,225,0.55)",
      processBg: "#120804",
      processBorder: "rgba(228,68,38,0.15)",
      processCardBg: "rgba(228,68,38,0.07)",
      processCardBorder: "rgba(228,68,38,0.18)",
      processStepGradient: "linear-gradient(135deg, #E44426, #C0321A)",
      processStepDesc: "rgba(255,235,225,0.65)",
      ctaGradient:
        "linear-gradient(135deg, #E44426 0%, #C0321A 50%, #9A1F0F 100%)",
      ctaHoverText: "#E44426",
    },
  },
  {
    slug: "yoga-tantra",
    id: "yoga",
    title: "Soul Tantra",
    subtitle: "Union Tantra",
    description:
      "Soul Tantra therapy is a therapeutic practice that integrates elements of touch and professional cuddling to create a deeply relaxing and healing experience designed to help individuals feel safe, cherished, and cared for, promoting wellbeing, confidence, and peace of mind.",
    landingSummary:
      "Achieve deep inner union. Soul Tantra (Union Tantra) shifts the focus from external actions to internal meditative transformation and intricate energy visualization practices.",
    duration: "180 Mins",
    durationMinutesText: "180 Minutes",
    type: "In-Person Therapy",
    originalPrice: "₹1,20,000",
    price: "₹80,000",
    discount: "33% OFF",
    travel: "Coordinated Across India",
    link: "/yoga-tantra",
    icon: "🕯️",
    cardImage: "/images/Yoga-Tantra.webp",
    accent: "#1D4ED8",
    journeyTitle: "The Session Structure",
    journeySubtitle:
      "Soul Tantra therapy is a therapeutic practice that integrates elements of touch and professional cuddling to create a deeply relaxing and healing experience. It is designed to help individuals feel safe, cherished, and cared for, promoting wellbeing, confidence, and peace of mind.",
    timeline: [
      {
        min: "2 MIN",
        title: "Introduction",
        image: "/images/phases/introduction.jpg",
        desc: "The session begins with a brief introduction where the therapist explains the techniques and methods used. This helps the client feel comfortable and aware of the session's flow.",
      },
      {
        min: "30 MIN",
        title: "Healing Shower Ritual",
        image: "/images/phases/healing-shower.jpg",
        desc: "In this tantra tradition, healing shower is a powerful cleansing and energy balancing ritual, which deliberately utilizes the natural forces of water, salt, rose petals, and herbal scrubs to renew the body and convert into positive energy. Water in tantra is not used as a medium of physical purification but is done throughout in the mind, the body, and the soul. In this treatment, warm/cold water is splashed on the entire body enriched with healing sea salt to get rid of negativity, fresh flower petals to attract positive energy, and natural scrubs made of natural ingredients in order to cleanse the skin and feel light and fresh.",
      },
      {
        min: "90 MIN",
        title: "Tantric Oil Therapy",
        image: "/images/Tantric-Oil-Therapy.jpg",
        desc: "This 90 minute tantric oil therapy session is designed for deep relaxation and energetic renewal. It begins with the application of our custom blended tantric oil, which nourishes the skin and stimulates circulation. The therapist then uses a series of full body strokes and relaxation techniques to calm your nervous system and release physical stress. Central to the session is the integration of mindful tantric touch. This process promotes emotional release, cleansing, and a deep sense of alignment between your body, mind, and spirit, leaving you feeling profoundly relaxed, rejuvenated, and connected to your inner essence.",
      },
      {
        min: "60 MIN",
        title: "Cuddle Session",
        image: "/images/phases/cuddle-session.jpg",
        desc: "The final phase of the session involves professional cuddling. This includes a variety of comforting actions such as hugging positions, hand holding, eye gazing, and different cuddle positions. The session is personalized to the client's comfort level, ensuring a warm and nurturing experience.",
      },
    ],
    benefits: [
      "Accelerate internal meditative transformation",
      "Master visualization of complex internal energy channels",
      "Integrate breath, visualization, and mudra for alignment",
      "Practitioner travels directly to your preferred local venue",
    ],
    processSteps: [
      {
        step: "1",
        title: "Request a Discovery Call",
        desc: "Submit your request. We will contact you on WhatsApp to discuss your energy alignment goals and preferred city location.",
      },
      {
        step: "2",
        title: "Confirm Travel Details",
        desc: "We discuss scheduling, travel arrangements, and fees. The practitioner travels to your city to finalize logistics.",
      },
      {
        step: "3",
        title: "Conduct In-Person Therapy",
        desc: "Held physically in a completely private and secure setting. The session guides you through internal meditations, visualization, and breathwork.",
      },
    ],
    ctaHeadline: "Deepen Your Inner Union",
    theme: {
      pageBg: "#020510",
      heroGradient:
        "linear-gradient(135deg, #030818 0%, #060D22 30%, #0A1535 60%, #030818 100%)",
      orbTopLeft:
        "radial-gradient(circle, rgba(29,78,216,0.4) 0%, transparent 70%)",
      orbBottomRight:
        "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)",
      orbCenter:
        "radial-gradient(circle, rgba(99,160,255,0.08) 0%, transparent 65%)",
      badgeBg: "rgba(29,78,216,0.2)",
      badgeBorder: "rgba(99,160,255,0.4)",
      badgeText: "#80B8FF",
      titleGradient: "linear-gradient(90deg, #80B8FF, #4D8EFF, #60A0FF)",
      headingText: "#F0F5FF",
      bodyText: "rgba(220,235,255,0.8)",
      specBorder: "rgba(99,160,255,0.2)",
      specDivider: "rgba(99,160,255,0.15)",
      specOriginalPrice: "rgba(220,235,255,0.35)",
      specHighlight: "#80B8FF",
      specDiscountBg: "rgba(29,78,216,0.25)",
      specDiscountText: "#80B8FF",
      trustText: "rgba(220,235,255,0.55)",
      processBg: "#040A18",
      processBorder: "rgba(29,78,216,0.2)",
      processCardBg: "rgba(29,78,216,0.08)",
      processCardBorder: "rgba(99,160,255,0.18)",
      processStepGradient: "linear-gradient(135deg, #1D4ED8, #1240B0)",
      processStepDesc: "rgba(220,235,255,0.65)",
      ctaGradient:
        "linear-gradient(135deg, #1D4ED8 0%, #1540B0 50%, #0E2D80 100%)",
      ctaHoverText: "#1D4ED8",
    },
  },
  {
    slug: "anuttarayoga-tantra",
    id: "anuttarayoga",
    title: "Divine Tantra",
    subtitle: "Highest Union Tantra",
    description:
      "Divine Tantra therapy is a luxurious, deeply immersive 4-hour session designed to unlock your body's natural ability to release stress and tension, providing physical, emotional, and mental rejuvenation.",
    landingSummary:
      "Divine Tantra therapy is a luxurious, deeply immersive 4-hour session designed to unlock your body's natural ability to release stress and tension, providing an extraordinary experience of physical, emotional, and mental rejuvenation.",
    duration: "240 Mins",
    durationMinutesText: "240 Minutes",
    type: "In-Person Therapy",
    originalPrice: "₹1,50,000",
    price: "₹1,00,000",
    discount: "33% OFF",
    travel: "Coordinated Across India",
    link: "/anuttarayoga-tantra",
    icon: "💕",
    cardImage: "/images/Anuttarayoga-Tantra.webp",
    accent: "#7C3AED",
    journeyTitle: "The Session Structure",
    journeySubtitle:
      "Divine Tantra therapy is a luxurious, deeply immersive 4-hour session. Designed to unlock your body's natural ability to release stress and tension, this therapy provides an excellent experience of physical, emotional, and mental rejuvenation.",
    timeline: [
      {
        min: "2 MIN",
        title: "Introduction",
        image: "/images/phases/introduction.jpg",
        desc: "The session begins with a brief introduction where the therapist explains the techniques and methods used. This helps the client feel comfortable and aware of the session's flow.",
      },
      {
        min: "20 MIN",
        title: "Welcome Hug",
        image: "/images/phases/welcome-hug.jpg",
        desc: "In this process the body is gently introduced to the healing process of tantra therapy through light, dry touch, which helps activate important energy points. It works like an energetic welcome. The session is done in a standing position, allowing the therapist to better understand body posture, pressure points, and energy flow, while slowly helping the nervous system relax and become calm.",
      },
      {
        min: "30 MIN",
        title: "Healing Shower",
        image: "/images/phases/healing-shower.jpg",
        desc: "In the tantra tradition, healing shower is a powerful cleansing ritual that utilizes the natural forces of water, salt, rose petals, and herbal-based scrubs to renew the body and convert into positive energy. In this treatment, a stream of warm water is splashed with sea salt to get rid of negativity, fresh flower petals to attract positive energy, and natural herbal scrubs.",
      },
      {
        min: "30 MIN",
        title: "Breathing Process",
        image: "/images/phases/breathing-process.jpg",
        desc: "In the tantric tradition, breathing is considered the bridge between body, mind, and spirit. Through conscious, rhythmic breathing, energy is directed along the body's subtle channels, helping to release tension and awaken inner vitality. These breathing techniques not only deepen relaxation but also support emotional balance and spiritual integration.",
      },
      {
        min: "60 MIN",
        title: "Tantric Oil Therapy",
        image: "/images/Tantric-Oil-Therapy.jpg",
        desc: "It begins with the application of our custom-blended tantric oil, which nourishes the skin. The therapist uses a series of full-body strokes and relaxation techniques to calm your nervous system and release physical stress. Central to the session is the integration of mindful tantric touch, including gentle palpation, which helps natural energy flow. This process promotes emotional release, cleansing, and a deep sense of alignment between body and mind, leaving you feeling profoundly relaxed and connected to your inner essence.",
      },
      {
        min: "10 MIN",
        title: "Snacks Time",
        image: "/images/phases/snacks-time.jpg",
        desc: "During this time, you will be served light snacks such as cashews, chips, and chocolates. This thoughtful pause enhances the overall experience, keeping you refreshed and balanced for the continuation of your calm.",
      },
      {
        min: "30 MIN",
        title: "Feathery Touches",
        image: "/images/phases/feathery-touches.jpg",
        desc: "Feathery touches refer to extremely light, delicate sensory stimulations that mimic the whisper-soft sensation of a feather brushing against the skin. This specific type of tactile contact triggers the parasympathetic nervous system, moving the body out of fight-or-flight and into a deeply relaxed, restorative state.",
      },
      {
        min: "60 MIN",
        title: "Cuddle Session",
        image: "/images/phases/cuddle-session.jpg",
        desc: "The final phase of the session involves professional cuddling. This includes a variety of comforting actions such as hugging, hand holding, eye gazing, and different cuddle positions. The session is personalized to the client's comfort level, ensuring a warm and good experience.",
      },
    ],
    benefits: [
      "Accelerated spiritual awakening and consciousness expansion",
      "Integrate non-dual wisdom and compassionate energies",
      "Deep emotional release and profound somatic healing",
      "Practitioner travels directly to your preferred local venue",
    ],
    processSteps: [
      {
        step: "1",
        title: "Request a Discovery Call",
        desc: "Submit your request. We will contact you on WhatsApp to discuss your spiritual evolution, readiness, and preferred city location.",
      },
      {
        step: "2",
        title: "Confirm Travel & Settings",
        desc: "We finalize scheduling, travel details, and fees. The practitioner travels directly to your location in India.",
      },
      {
        step: "3",
        title: "Conduct In-Person Therapy",
        desc: "Held physically in a completely private, safe space. The session guides you through advanced non-dual integration, breath cycles, and kundalini activation.",
      },
    ],
    ctaHeadline: "Awaken to Non-Dual Union",
    theme: {
      pageBg: "#060108",
      heroGradient:
        "linear-gradient(135deg, #0A0110 0%, #120218 30%, #1A0425 60%, #0A0110 100%)",
      orbTopLeft:
        "radial-gradient(circle, rgba(124,58,237,0.4) 0%, transparent 70%)",
      orbBottomRight:
        "radial-gradient(circle, rgba(167,139,250,0.25) 0%, transparent 70%)",
      orbCenter:
        "radial-gradient(circle, rgba(192,132,252,0.07) 0%, transparent 65%)",
      badgeBg: "rgba(124,58,237,0.2)",
      badgeBorder: "rgba(192,132,252,0.4)",
      badgeText: "#C084FC",
      titleGradient: "linear-gradient(90deg, #C084FC, #A855F7, #D090FF)",
      headingText: "#FAF0FF",
      bodyText: "rgba(240,220,255,0.8)",
      specBorder: "rgba(192,132,252,0.2)",
      specDivider: "rgba(192,132,252,0.15)",
      specOriginalPrice: "rgba(240,220,255,0.35)",
      specHighlight: "#C084FC",
      specDiscountBg: "rgba(124,58,237,0.25)",
      specDiscountText: "#C084FC",
      trustText: "rgba(240,220,255,0.55)",
      processBg: "#0C0215",
      processBorder: "rgba(124,58,237,0.2)",
      processCardBg: "rgba(124,58,237,0.08)",
      processCardBorder: "rgba(192,132,252,0.18)",
      processStepGradient: "linear-gradient(135deg, #7C3AED, #5B21B6)",
      processStepDesc: "rgba(240,220,255,0.65)",
      ctaGradient:
        "linear-gradient(135deg, #7C3AED 0%, #5B21B6 50%, #3B0E80 100%)",
      ctaHoverText: "#7C3AED",
    },
  },
];

export const TANTRA_PATH_TITLES = TANTRA_PATHS.map((p) => p.title);

export function getTantraPathBySlug(slug: string): TantraPath {
  const found = TANTRA_PATHS.find((p) => p.slug === slug);
  if (!found) {
    throw new Error(`Unknown tantra path slug: ${slug}`);
  }
  return found;
}
