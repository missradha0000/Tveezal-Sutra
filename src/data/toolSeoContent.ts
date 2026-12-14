import { CATEGORY_MAP, type CategoryId } from './categories';
import { TOOLS, type ToolDefinition } from './tools';

export type FeatureIconId =
  | 'zap'
  | 'sparkles'
  | 'devices'
  | 'shield'
  | 'unlock'
  | 'sliders';

export interface ToolFeatureBlock {
  id: string;
  icon: FeatureIconId;
  title: string;
  description: string;
}

export interface ToolHowToStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ToolFaqItem {
  id: string;
  question: string;
  answer: string;
}

export type ArticleVisualVariant =
  | 'workflow'
  | 'privacy'
  | 'quality'
  | 'mobile'
  | 'checklist'
  | 'comparison';

export interface ToolArticleItem {
  slug: string;
  toolSlug: string;
  toolName: string;
  category: CategoryId;
  topicLabel: string;
  readTime: string;
  title: string;
  summary: string;
  visualVariant: ArticleVisualVariant;
  keyTakeaways: string[];
}

const CATEGORY_DISPLAY: Record<CategoryId, string> = {
  pdf: 'PDF Tools',
  image: 'Image & AI Vision',
  text: 'Smart AI & Text',
  finance: 'Finance & Calculators',
  utility: 'Daily Utility & Dev',
};

const CATEGORY_ACTION_VERB: Record<CategoryId, string> = {
  pdf: 'process your PDF documents',
  image: 'edit and convert your images',
  text: 'analyze and format your text',
  finance: 'run accurate financial calculations',
  utility: 'generate and validate developer outputs',
};

/**
 * Section A — 6 concise feature blocks (2-column grid) tailored to every tool.
 */
export function getToolFeatureBlocks(tool: ToolDefinition): ToolFeatureBlock[] {
  const inputLower = tool.inputHint.toLowerCase();
  const outputLower = tool.outputHint.toLowerCase();
  const catVerb = CATEGORY_ACTION_VERB[tool.category];

  return [
    {
      id: `${tool.slug}-speed`,
      icon: 'zap',
      title: 'Instant In-Browser Speed',
      description: `Open ${tool.name} and start working immediately without waiting on remote servers or file upload bars. Because processing happens directly in your local tab memory, turning ${inputLower} into ${outputLower} takes only a moment—even during busy workdays.`,
    },
    {
      id: `${tool.slug}-privacy`,
      icon: 'shield',
      title: '100% Client-Side Device Privacy',
      description: `Your files and inputs never leave your computer or phone. ${tool.name} is designed for pure browser-side execution with zero server storage, zero cloud copies, and zero tracking—close the tab when you finish and your working data clears automatically.`,
    },
    {
      id: `${tool.slug}-quality`,
      icon: 'sparkles',
      title: 'Clean, Watermark-Free Output',
      description: `Every result produced by ${tool.name} is built for crisp visual fidelity and reliable formatting. Export ${outputLower} with balanced defaults, zero intrusive branding watermarks, and ready-to-share clarity for work, study, or personal archives.`,
    },
    {
      id: `${tool.slug}-devices`,
      icon: 'devices',
      title: 'Works on Every Modern Device',
      description: `Use ${tool.name} smoothly across Windows, macOS, Linux, Android, and iOS directly inside Chrome, Safari, Edge, or Firefox. The responsive layout adapts cleanly from widescreen desktop monitors to one-handed mobile screens without installing software.`,
    },
    {
      id: `${tool.slug}-zero-login`,
      icon: 'unlock',
      title: 'Zero Login, Zero Paywalls',
      description: `Skip account creation screens, email verifications, and daily trial counters. Tveezal Sutra gives everyone unrestricted, instant access to ${tool.name} and all 50 browser utilities completely free, whenever a quick task comes up.`,
    },
    {
      id: `${tool.slug}-precision`,
      icon: 'sliders',
      title: 'Focused Controls Without Clutter',
      description: `Instead of burying essential options behind complex menus, ${tool.name} keeps the workspace calm and predictable so you can ${catVerb} with confidence. Select your input, review the clean settings, and save your finished result in seconds.`,
    },
  ];
}

/**
 * Section B — Numbered "How to Use [Tool Name]" steps tailored by category.
 */
export function getToolHowToSteps(tool: ToolDefinition): ToolHowToStep[] {
  const inputLower = tool.inputHint.toLowerCase();
  const outputLower = tool.outputHint.toLowerCase();

  if (tool.category === 'pdf') {
    return [
      {
        stepNumber: 1,
        title: `Select your ${inputLower}`,
        description: `Click inside the ${tool.name} workspace above to choose files directly from your device storage. Everything stays inside your local browser session.`,
      },
      {
        stepNumber: 2,
        title: 'Adjust page order or document options',
        description: `Review your selected PDF pages and set any layout, range, security, or compression preferences you need before generating the output.`,
      },
      {
        stepNumber: 3,
        title: `Generate your ${outputLower}`,
        description: `Run ${tool.name} right in your browser tab—no remote upload queue, no login prompt, and no server waiting time.`,
      },
      {
        stepNumber: 4,
        title: 'Save your finished file instantly',
        description: `Download the clean, watermark-free PDF result straight to your computer or mobile device and close the tab with complete privacy.`,
      },
    ];
  }

  if (tool.category === 'image') {
    return [
      {
        stepNumber: 1,
        title: `Load your ${inputLower}`,
        description: `Pick any supported photo, screenshot, or graphic from your device into the ${tool.name} workspace without uploading it to external servers.`,
      },
      {
        stepNumber: 2,
        title: 'Fine-tune dimensions, format, or visual settings',
        description: `Set exact pixel sizes, quality sliders, framing presets, or visual controls to match your exact web, print, or document requirements.`,
      },
      {
        stepNumber: 3,
        title: 'Preview the live browser result',
        description: `Inspect the crisp client-side preview immediately so you can confirm edges, sharpness, and output file weight before exporting.`,
      },
      {
        stepNumber: 4,
        title: `Export your ${outputLower}`,
        description: `Save the finished asset directly to your device—completely free, watermark-free, and ready for immediate publishing or sharing.`,
      },
    ];
  }

  if (tool.category === 'text') {
    return [
      {
        stepNumber: 1,
        title: `Paste or type your ${inputLower}`,
        description: `Enter your copy, draft, or notes directly into the ${tool.name} workspace above. Nothing you type is uploaded or stored on any server.`,
      },
      {
        stepNumber: 2,
        title: 'Choose your formatting or analysis mode',
        description: `Pick the exact transformation, comparison rule, voice playback speed, or summary format suited to your writing task.`,
      },
      {
        stepNumber: 3,
        title: `Review your ${outputLower}`,
        description: `See instant, live results directly inside the browser with clean typography and accurate counts or highlighted changes.`,
      },
      {
        stepNumber: 4,
        title: 'Copy or export with one click',
        description: `Copy the clean processed text to your clipboard or save it for your document, email, code editor, or study sheet.`,
      },
    ];
  }

  if (tool.category === 'finance') {
    return [
      {
        stepNumber: 1,
        title: `Enter your ${inputLower}`,
        description: `Type your numbers, rates, dates, or measurements into the clean input fields inside ${tool.name} with zero sign-in required.`,
      },
      {
        stepNumber: 2,
        title: 'Customize units, slabs, or compounding terms',
        description: `Adjust tenure, percentage slabs, metric/imperial units, or calculation modes to mirror your real-world scenario accurately.`,
      },
      {
        stepNumber: 3,
        title: `Inspect your ${outputLower}`,
        description: `View clearly structured totals, tabular breakdowns, and comparisons computed instantaneously in your browser.`,
      },
      {
        stepNumber: 4,
        title: 'Compare scenarios or reset anytime',
        description: `Tweak any figure on the fly to compare options side by side—your financial figures remain strictly private on your device.`,
      },
    ];
  }

  return [
    {
      stepNumber: 1,
      title: `Provide your ${inputLower}`,
      description: `Enter or paste your input directly into the ${tool.name} workspace. Everything runs offline-ready inside your browser tab.`,
    },
    {
      stepNumber: 2,
      title: 'Configure formatting or security rules',
      description: `Choose your preferred length, indentation, encoding format, or timer interval using clean, distraction-free controls.`,
    },
    {
      stepNumber: 3,
      title: `Generate your ${outputLower}`,
      description: `Produce instant, standards-compliant results with zero server latency and zero third-party data logging.`,
    },
    {
      stepNumber: 4,
      title: 'Copy or download immediately',
      description: `Copy your validated snippet or download your generated asset directly to your device and continue your workflow.`,
    },
  ];
}

/**
 * Section C — 5 tailored FAQs specific to each tool.
 */
export function getToolFaqs(tool: ToolDefinition): ToolFaqItem[] {
  const categoryName = CATEGORY_DISPLAY[tool.category];
  const inputLower = tool.inputHint.toLowerCase();
  const outputLower = tool.outputHint.toLowerCase();

  return [
    {
      id: `${tool.slug}-faq-1`,
      question: `Is ${tool.name} really free to use without creating an account?`,
      answer: `Yes. ${tool.name} is 100% free on Tveezal Sutra with strictly no login, signup wall, subscription tier, or hidden usage cap. Open the page and use it whenever you need it.`,
    },
    {
      id: `${tool.slug}-faq-2`,
      question: `Are my files or data uploaded to a server when using ${tool.name}?`,
      answer: `No. Every tool in our ${categoryName} suite is architected to process data locally inside your own browser tab. Your ${inputLower} stay strictly on your device and are never transmitted to or stored on external servers.`,
    },
    {
      id: `${tool.slug}-faq-3`,
      question: `What input and output formats does ${tool.name} support?`,
      answer: `${tool.name} is built around ${inputLower} as its primary input and produces ${outputLower} cleanly without watermarks or unnecessary file bloat.`,
    },
    {
      id: `${tool.slug}-faq-4`,
      question: `Can I use ${tool.name} on my mobile phone or tablet?`,
      answer: `Absolutely. ${tool.name} is fully responsive and works in modern mobile and desktop browsers including Chrome, Safari, Edge, and Firefox across Android, iOS, Windows, macOS, and Linux.`,
    },
    {
      id: `${tool.slug}-faq-5`,
      question: `Does ${tool.name} work cleanly for professional or everyday tasks?`,
      answer: `Yes. We design every Tveezal Sutra utility with crisp formatting defaults, dark and light theme readability, and zero clutter so your ${outputLower} is ready for immediate work, school, or personal use.`,
    },
  ];
}

/**
 * Section D — 9 tailored guide/article cards per tool (6 shown initially + 3 on "Show more articles").
 */
export function getToolArticles(tool: ToolDefinition): ToolArticleItem[] {
  const catLabel = CATEGORY_DISPLAY[tool.category];
  const inputLower = tool.inputHint.toLowerCase();
  const outputLower = tool.outputHint.toLowerCase();

  return [
    {
      slug: `${tool.slug}-complete-browser-guide`,
      toolSlug: tool.slug,
      toolName: tool.name,
      category: tool.category,
      topicLabel: `${catLabel} · Workflow Guide`,
      readTime: '4 min read',
      title: `How to Get the Best Results With ${tool.name} in Seconds`,
      summary: `A practical walkthrough for preparing ${inputLower}, choosing clean defaults, and exporting ${outputLower} smoothly without installing heavy desktop software.`,
      visualVariant: 'workflow',
      keyTakeaways: [
        `Start with clean ${inputLower} to keep output structure sharp and predictable.`,
        `Use ${tool.name} directly in your browser with zero account setup or queue delays.`,
        `Verify your resulting ${outputLower} immediately before sharing or archiving.`,
      ],
    },
    {
      slug: `${tool.slug}-client-side-privacy-explained`,
      toolSlug: tool.slug,
      toolName: tool.name,
      category: tool.category,
      topicLabel: `${catLabel} · Privacy`,
      readTime: '3 min read',
      title: `Why Local Browser Processing Matters for ${tool.name}`,
      summary: `Learn how client-side execution keeps sensitive files, documents, and numbers inside your own device memory instead of sending them to remote cloud servers.`,
      visualVariant: 'privacy',
      keyTakeaways: [
        'Local browser memory ensures files never leave your computer or phone.',
        'Zero server uploads mean zero third-party retention risk for confidential work.',
        'Closing your tab immediately clears working data from active memory.',
      ],
    },
    {
      slug: `${tool.slug}-quality-and-formatting-tips`,
      toolSlug: tool.slug,
      toolName: tool.name,
      category: tool.category,
      topicLabel: `${catLabel} · Best Practices`,
      readTime: '5 min read',
      title: `Avoiding Common Formatting Mistakes When Using ${tool.name}`,
      summary: `Quick checks to keep your ${outputLower} sharp, lightweight, and compatible across email clients, upload portals, and modern operating systems.`,
      visualVariant: 'quality',
      keyTakeaways: [
        'Double-check dimensions, page orientation, or input syntax before finalizing.',
        'Keep file sizes balanced so outputs remain crisp without unnecessary bulk.',
        'Test finished outputs on both desktop and mobile viewers when sharing externally.',
      ],
    },
    {
      slug: `${tool.slug}-mobile-productivity-workflow`,
      toolSlug: tool.slug,
      toolName: tool.name,
      category: tool.category,
      topicLabel: `${catLabel} · Mobile Tips`,
      readTime: '3 min read',
      title: `Using ${tool.name} Smoothly on Mobile Phones & Tablets`,
      summary: `Handle urgent tasks on Android or iOS right inside your mobile browser—no extra apps, no storage clutter, and clean touch-friendly controls.`,
      visualVariant: 'mobile',
      keyTakeaways: [
        'Access Tveezal Sutra directly in Safari or Chrome without app-store downloads.',
        'Bookmark frequently used tools to your home screen for one-tap access.',
        'Switch seamlessly between Light and Dark themes for comfortable reading anywhere.',
      ],
    },
    {
      slug: `${tool.slug}-pre-export-checklist`,
      toolSlug: tool.slug,
      toolName: tool.name,
      category: tool.category,
      topicLabel: `${catLabel} · Checklist`,
      readTime: '4 min read',
      title: `5-Point Quality Checklist Before Saving Your ${tool.name} Output`,
      summary: `Run through five fast verification steps to confirm clarity, naming, accuracy, and readiness before sending ${outputLower} to clients or teammates.`,
      visualVariant: 'checklist',
      keyTakeaways: [
        'Confirm every page, pixel, or calculation figure matches your original intent.',
        'Use descriptive, date-stamped filenames so archives stay effortless to search.',
        'Keep an untouched copy of your original source input for future edits.',
      ],
    },
    {
      slug: `${tool.slug}-desktop-vs-browser-comparison`,
      toolSlug: tool.slug,
      toolName: tool.name,
      category: tool.category,
      topicLabel: `${catLabel} · Insights`,
      readTime: '4 min read',
      title: `Browser-Based ${tool.name} vs. Traditional Desktop Software`,
      summary: `See when a lightweight, zero-login browser utility outperforms bulky desktop suites for everyday speed, cross-platform access, and zero setup friction.`,
      visualVariant: 'comparison',
      keyTakeaways: [
        'Zero installation time makes browser utilities ideal for quick daily tasks.',
        'Consistent web standards deliver the same workflow on Windows, Mac, and mobile.',
        'Combine multiple Tveezal Sutra tools in sequence without switching apps.',
      ],
    },
    // 3 extra guides revealed when user clicks "Show more articles"
    {
      slug: `${tool.slug}-keyboard-and-speed-habits`,
      toolSlug: tool.slug,
      toolName: tool.name,
      category: tool.category,
      topicLabel: `${catLabel} · Productivity`,
      readTime: '3 min read',
      title: `Faster Daily Workflows Pairing ${tool.name} With Other Suites`,
      summary: `Combine ${tool.name} with neighboring Tveezal Sutra utilities to finish multi-step document, image, text, or calculation tasks in half the time.`,
      visualVariant: 'workflow',
      keyTakeaways: [
        'Jump between all 50 tools instantly using the compact directory or "/" search.',
        'Chain complementary utilities—like compress after merge, or crop before resize.',
        'Keep your browser tabs clean since every tool starts fresh with zero logins.',
      ],
    },
    {
      slug: `${tool.slug}-file-size-and-compatibility`,
      toolSlug: tool.slug,
      toolName: tool.name,
      category: tool.category,
      topicLabel: `${catLabel} · Standards`,
      readTime: '4 min read',
      title: `Understanding Compatibility & Standards for ${tool.name}`,
      summary: `A plain-language reference to file standards, browser support, and keeping ${outputLower} readable across legacy and modern platforms.`,
      visualVariant: 'quality',
      keyTakeaways: [
        'Standardized output formats prevent broken previews in email and portals.',
        'Modern browser engines deliver fast, dependable local computation.',
        'Clear metadata and tidy structure improve long-term archive reliability.',
      ],
    },
    {
      slug: `${tool.slug}-zero-account-security-habits`,
      toolSlug: tool.slug,
      toolName: tool.name,
      category: tool.category,
      topicLabel: `${catLabel} · Security`,
      readTime: '3 min read',
      title: `Smart Security Habits When Working With ${tool.name} Online`,
      summary: `Practical browser hygiene tips for handling sensitive paperwork, photos, passwords, and financial inputs safely on shared or personal devices.`,
      visualVariant: 'privacy',
      keyTakeaways: [
        'Prefer client-side utilities that never ask you to upload private documents.',
        'Clear downloaded temporary files when working on a shared computer.',
        'Verify URLs and use HTTPS browser utilities without unnecessary extensions.',
      ],
    },
  ];
}

/**
 * Curated global blog catalog spanning all 5 categories and flagship tools for /blog.
 */
const BLOG_FLAGSHIP_SLUGS: string[] = [
  'merge-pdf',
  'compress-pdf',
  'pdf-to-jpg',
  'protect-pdf',
  'ai-background-remover',
  'image-compressor',
  'image-to-text-ocr',
  'passport-size-photo-maker',
  'word-character-counter',
  'ai-text-summarizer',
  'text-diff-checker',
  'case-converter',
  'home-car-loan-emi-calculator',
  'sip-mutual-fund-calculator',
  'gst-calculator',
  'unit-converter',
  'custom-qr-code-generator',
  'strong-password-generator',
  'json-formatter-validator',
  'stopwatch-pomodoro-timer',
];

export function getGlobalBlogArticles(): ToolArticleItem[] {
  const articles: ToolArticleItem[] = [];

  BLOG_FLAGSHIP_SLUGS.forEach((slug, index) => {
    const tool = TOOLS.find((item) => item.slug === slug);
    if (!tool) return;
    const toolArticles = getToolArticles(tool);
    // Pick 2 varied articles per flagship tool for a rich 40-article /blog library
    articles.push(toolArticles[index % 3]);
    articles.push(toolArticles[3 + (index % 3)]);
  });

  return articles;
}

export function getCategoryHex(categoryId: CategoryId): string {
  return CATEGORY_MAP[categoryId].hex;
}
