import type { CategoryId } from './categories';

export type ToolIconName =
  | 'FileStack'
  | 'Scissors'
  | 'Minimize2'
  | 'Images'
  | 'FileImage'
  | 'RotateCw'
  | 'FileMinus'
  | 'ListOrdered'
  | 'Stamp'
  | 'Lock'
  | 'Unlock'
  | 'FileSpreadsheet'
  | 'Eraser'
  | 'ImageDown'
  | 'Scaling'
  | 'Crop'
  | 'ScanText'
  | 'RefreshCw'
  | 'Image'
  | 'UserSquare2'
  | 'BadgeCheck'
  | 'Pipette'
  | 'EyeOff'
  | 'FileCode2'
  | 'Hash'
  | 'CaseSensitive'
  | 'Volume2'
  | 'Mic'
  | 'ListFilter'
  | 'GitCompare'
  | 'Type'
  | 'Pilcrow'
  | 'Replace'
  | 'AlignLeft'
  | 'Cake'
  | 'Landmark'
  | 'TrendingUp'
  | 'Receipt'
  | 'Percent'
  | 'Tag'
  | 'Activity'
  | 'CalendarDays'
  | 'PiggyBank'
  | 'Ruler'
  | 'QrCode'
  | 'KeyRound'
  | 'Youtube'
  | 'Braces'
  | 'Binary'
  | 'Timer';

export interface ToolEditorialBlock {
  heading: string;
  body: string;
  visualCaption: string;
  visualKind: 'workflow' | 'privacy' | 'precision';
}

export interface ToolDefinition {
  id: number;
  slug: string;
  name: string;
  shortDesc: string;
  category: CategoryId;
  icon: ToolIconName;
  popular?: boolean;
  inputHint: string;
  outputHint: string;
  keywords: string[];
  editorialBlocks: ToolEditorialBlock[];
}

function createEditorialBlocks(
  name: string,
  categoryLabel: string,
  inputHint: string,
  outputHint: string,
): ToolEditorialBlock[] {
  return [
    {
      heading: `How ${name} works right inside your browser`,
      body: `${name} opens instantly with zero login screens or wait queues. Select or enter your ${inputHint.toLowerCase()}, adjust your preferred options inside the workspace above, and generate ${outputHint.toLowerCase()} in seconds. Every control is built to feel fast and predictable on both desktop and mobile screens.`,
      visualCaption: `${categoryLabel} interactive workflow layout`,
      visualKind: 'workflow',
    },
    {
      heading: '100% client-side privacy—files never leave your device',
      body: `Every utility on Tveezal Sutra is designed to process data locally inside your browser memory. Personal documents, ID photos, text drafts, and financial figures are never sent to external servers just to complete a routine conversion or calculation. Close the tab whenever you finish and your working data clears immediately.`,
      visualCaption: 'Local device boundary & zero-upload architecture',
      visualKind: 'privacy',
    },
    {
      heading: 'Reliable formatting ready for immediate use',
      body: `Whether you are preparing paperwork, resizing images for a portal, or checking numbers on the move, ${name} focuses on clean defaults and accurate outputs. Your resulting ${outputHint.toLowerCase()} stays crisp, watermark-free, and ready to save or share anywhere.`,
      visualCaption: 'Clean output format & quality specification',
      visualKind: 'precision',
    },
  ];
}

export const TOOLS: ToolDefinition[] = [
  // =========================================================================
  // 1. PDF TOOLS (12 tools) — Crimson Red (#E53935)
  // =========================================================================
  {
    id: 1,
    slug: 'merge-pdf',
    name: 'Merge PDF',
    shortDesc: 'Combine multiple PDF documents into a single ordered file instantly.',
    category: 'pdf',
    icon: 'FileStack',
    popular: true,
    inputHint: 'Multiple PDF files (.pdf)',
    outputHint: 'Single merged PDF document',
    keywords: ['merge', 'combine', 'join', 'bind', 'pdf'],
    editorialBlocks: createEditorialBlocks('Merge PDF', 'PDF Tools', 'Multiple PDF files', 'A single combined PDF'),
  },
  {
    id: 2,
    slug: 'split-pdf',
    name: 'Split PDF',
    shortDesc: 'Extract specific page ranges or divide one PDF into separate files.',
    category: 'pdf',
    icon: 'Scissors',
    inputHint: 'Multi-page PDF file',
    outputHint: 'Extracted or split PDF files',
    keywords: ['split', 'extract', 'separate', 'pages', 'pdf'],
    editorialBlocks: createEditorialBlocks('Split PDF', 'PDF Tools', 'Source PDF pages', 'Separated PDF files'),
  },
  {
    id: 3,
    slug: 'compress-pdf',
    name: 'Compress PDF',
    shortDesc: 'Shrink PDF file size locally while preserving sharp text and layout.',
    category: 'pdf',
    icon: 'Minimize2',
    popular: true,
    inputHint: 'Large PDF document',
    outputHint: 'Optimized lightweight PDF',
    keywords: ['compress', 'shrink', 'reduce size', 'optimize', 'pdf'],
    editorialBlocks: createEditorialBlocks('Compress PDF', 'PDF Tools', 'Oversized PDF file', 'Compact optimized PDF'),
  },
  {
    id: 4,
    slug: 'jpg-to-pdf',
    name: 'JPG to PDF',
    shortDesc: 'Convert photos and scanned JPG images into a neatly formatted PDF.',
    category: 'pdf',
    icon: 'Images',
    inputHint: 'JPG or JPEG image files',
    outputHint: 'Formatted multi-page PDF',
    keywords: ['jpg', 'jpeg', 'images', 'scan', 'pdf'],
    editorialBlocks: createEditorialBlocks('JPG to PDF', 'PDF Tools', 'Selected JPG photos', 'Clean multi-page PDF'),
  },
  {
    id: 5,
    slug: 'pdf-to-jpg',
    name: 'PDF to JPG',
    shortDesc: 'Export every page of a PDF as crisp, high-resolution JPG images.',
    category: 'pdf',
    icon: 'FileImage',
    inputHint: 'PDF document pages',
    outputHint: 'High-resolution JPG image pack',
    keywords: ['pdf to jpg', 'convert', 'export', 'pages', 'image'],
    editorialBlocks: createEditorialBlocks('PDF to JPG', 'PDF Tools', 'PDF document pages', 'Crisp JPG images'),
  },
  {
    id: 6,
    slug: 'rotate-pdf',
    name: 'Rotate PDF',
    shortDesc: 'Rotate sideways or upside-down PDF pages individually or in bulk.',
    category: 'pdf',
    icon: 'RotateCw',
    inputHint: 'PDF with rotated pages',
    outputHint: 'Properly oriented PDF',
    keywords: ['rotate', 'orientation', 'turn', 'landscape', 'pdf'],
    editorialBlocks: createEditorialBlocks('Rotate PDF', 'PDF Tools', 'Source PDF pages', 'Correctly oriented PDF'),
  },
  {
    id: 7,
    slug: 'delete-pdf-pages',
    name: 'Delete PDF Pages',
    shortDesc: 'Remove blank or unwanted pages from any PDF document cleanly.',
    category: 'pdf',
    icon: 'FileMinus',
    inputHint: 'PDF document',
    outputHint: 'Trimmed PDF document',
    keywords: ['delete', 'remove', 'cut', 'trim', 'pages', 'pdf'],
    editorialBlocks: createEditorialBlocks('Delete PDF Pages', 'PDF Tools', 'Source PDF document', 'Trimmed PDF document'),
  },
  {
    id: 8,
    slug: 'add-page-numbers-to-pdf',
    name: 'Add Page Numbers to PDF',
    shortDesc: 'Insert clean, customizable page numbers in headers or footers.',
    category: 'pdf',
    icon: 'ListOrdered',
    inputHint: 'PDF file & numbering position',
    outputHint: 'Numbered PDF document',
    keywords: ['page numbers', 'numbering', 'footer', 'header', 'pdf'],
    editorialBlocks: createEditorialBlocks('Add Page Numbers to PDF', 'PDF Tools', 'PDF document and layout position', 'Cleanly numbered PDF'),
  },
  {
    id: 9,
    slug: 'add-watermark-to-pdf',
    name: 'Add Watermark to PDF',
    shortDesc: 'Stamp custom text or logo watermarks across selected PDF pages.',
    category: 'pdf',
    icon: 'Stamp',
    inputHint: 'PDF & watermark text or mark',
    outputHint: 'Watermarked PDF document',
    keywords: ['watermark', 'stamp', 'draft', 'confidential', 'pdf'],
    editorialBlocks: createEditorialBlocks('Add Watermark to PDF', 'PDF Tools', 'PDF and watermark overlay', 'Stamped PDF document'),
  },
  {
    id: 10,
    slug: 'protect-pdf',
    name: 'Protect PDF',
    shortDesc: 'Lock sensitive PDF files with password encryption right in your tab.',
    category: 'pdf',
    icon: 'Lock',
    inputHint: 'PDF & encryption passphrase',
    outputHint: 'Password-protected PDF',
    keywords: ['protect', 'encrypt', 'password', 'lock', 'security', 'pdf'],
    editorialBlocks: createEditorialBlocks('Protect PDF', 'PDF Tools', 'PDF and chosen password', 'Password-protected PDF'),
  },
  {
    id: 11,
    slug: 'unlock-pdf',
    name: 'Unlock PDF',
    shortDesc: 'Remove password restrictions from authorized PDF files locally.',
    category: 'pdf',
    icon: 'Unlock',
    inputHint: 'Authorized locked PDF',
    outputHint: 'Unlocked PDF document',
    keywords: ['unlock', 'decrypt', 'remove password', 'open', 'pdf'],
    editorialBlocks: createEditorialBlocks('Unlock PDF', 'PDF Tools', 'Authorized protected PDF', 'Unlocked editable PDF'),
  },
  {
    id: 12,
    slug: 'pdf-metadata-viewer-editor',
    name: 'PDF Metadata Viewer & Editor',
    shortDesc: 'Inspect and update PDF title, author, subject, and keyword tags.',
    category: 'pdf',
    icon: 'FileSpreadsheet',
    inputHint: 'PDF document properties',
    outputHint: 'PDF with updated metadata',
    keywords: ['metadata', 'properties', 'author', 'title', 'exif', 'pdf'],
    editorialBlocks: createEditorialBlocks('PDF Metadata Viewer & Editor', 'PDF Tools', 'PDF document properties', 'Cleanly updated PDF metadata'),
  },

  // =========================================================================
  // 2. IMAGE & AI VISION TOOLS (12 tools) — Warm Amber (#FFB300)
  // =========================================================================
  {
    id: 13,
    slug: 'ai-background-remover',
    name: 'AI Background Remover',
    shortDesc: 'Isolate subjects and erase photo backgrounds with transparent output.',
    category: 'image',
    icon: 'Eraser',
    popular: true,
    inputHint: 'Portrait, product, or object photo',
    outputHint: 'Transparent PNG cutout',
    keywords: ['background remover', 'remove bg', 'transparent', 'cutout', 'ai'],
    editorialBlocks: createEditorialBlocks('AI Background Remover', 'Image & AI Vision', 'Subject photograph', 'Clean transparent PNG cutout'),
  },
  {
    id: 14,
    slug: 'image-compressor',
    name: 'Image Compressor',
    shortDesc: 'Reduce JPG, PNG, and WebP file sizes with live quality control.',
    category: 'image',
    icon: 'ImageDown',
    popular: true,
    inputHint: 'JPG, PNG, or WebP images',
    outputHint: 'Lightweight compressed images',
    keywords: ['compress', 'optimize', 'shrink', 'jpg', 'png', 'webp'],
    editorialBlocks: createEditorialBlocks('Image Compressor', 'Image & AI Vision', 'Original image files', 'Compact web-ready images'),
  },
  {
    id: 15,
    slug: 'image-resizer',
    name: 'Image Resizer',
    shortDesc: 'Resize photos by exact pixel dimensions, percentage, or presets.',
    category: 'image',
    icon: 'Scaling',
    inputHint: 'Image & target width/height',
    outputHint: 'Exact-dimension resized image',
    keywords: ['resize', 'scale', 'pixels', 'dimensions', 'photo'],
    editorialBlocks: createEditorialBlocks('Image Resizer', 'Image & AI Vision', 'Source photo and target size', 'Exact-dimension resized image'),
  },
  {
    id: 16,
    slug: 'image-cropper',
    name: 'Image Cropper',
    shortDesc: 'Crop images cleanly with aspect-ratio locks and pixel precision.',
    category: 'image',
    icon: 'Crop',
    inputHint: 'Photo or screenshot',
    outputHint: 'Cropped image frame',
    keywords: ['crop', 'trim', 'aspect ratio', 'square', 'frame'],
    editorialBlocks: createEditorialBlocks('Image Cropper', 'Image & AI Vision', 'Source image', 'Precisely framed cropped image'),
  },
  {
    id: 17,
    slug: 'image-to-text-ocr',
    name: 'Image to Text (OCR)',
    shortDesc: 'Extract selectable, editable text from screenshots and scanned photos.',
    category: 'image',
    icon: 'ScanText',
    inputHint: 'Screenshot, note, or scanned page',
    outputHint: 'Copyable plain text',
    keywords: ['ocr', 'extract text', 'scan', 'read image', 'vision'],
    editorialBlocks: createEditorialBlocks('Image to Text (OCR)', 'Image & AI Vision', 'Scanned image or screenshot', 'Editable plain text'),
  },
  {
    id: 18,
    slug: 'webp-to-jpg-png-converter',
    name: 'WebP to JPG / PNG Converter',
    shortDesc: 'Convert modern WebP images into universal JPG or transparent PNGs.',
    category: 'image',
    icon: 'RefreshCw',
    inputHint: 'WebP image files (.webp)',
    outputHint: 'Standard JPG or PNG files',
    keywords: ['webp', 'jpg', 'png', 'convert', 'format'],
    editorialBlocks: createEditorialBlocks('WebP to JPG / PNG Converter', 'Image & AI Vision', 'WebP source images', 'Compatible JPG or PNG files'),
  },
  {
    id: 19,
    slug: 'png-to-jpg-converter',
    name: 'PNG to JPG Converter',
    shortDesc: 'Turn heavy PNG graphics into lightweight JPG files with custom fill.',
    category: 'image',
    icon: 'Image',
    inputHint: 'PNG image files (.png)',
    outputHint: 'Lightweight JPG images',
    keywords: ['png to jpg', 'convert', 'jpeg', 'image'],
    editorialBlocks: createEditorialBlocks('PNG to JPG Converter', 'Image & AI Vision', 'PNG graphic or screenshot', 'Compact JPG image'),
  },
  {
    id: 20,
    slug: 'passport-size-photo-maker',
    name: 'Passport Size Photo Maker',
    shortDesc: 'Format ID and passport photos to official country dimensions cleanly.',
    category: 'image',
    icon: 'UserSquare2',
    inputHint: 'Portrait photo & size preset',
    outputHint: 'Print-ready passport photo sheet',
    keywords: ['passport', 'visa', 'id photo', 'size', 'print'],
    editorialBlocks: createEditorialBlocks('Passport Size Photo Maker', 'Image & AI Vision', 'Portrait photograph', 'Standardized passport photo output'),
  },
  {
    id: 21,
    slug: 'image-watermark-adder',
    name: 'Image Watermark Adder',
    shortDesc: 'Place subtle text or logo watermarks onto images with custom opacity.',
    category: 'image',
    icon: 'BadgeCheck',
    inputHint: 'Base image & watermark mark',
    outputHint: 'Branded watermarked image',
    keywords: ['watermark', 'copyright', 'brand', 'logo', 'stamp'],
    editorialBlocks: createEditorialBlocks('Image Watermark Adder', 'Image & AI Vision', 'Source photo and watermark mark', 'Protected branded image'),
  },
  {
    id: 22,
    slug: 'image-color-picker',
    name: 'Image Color Picker',
    shortDesc: 'Sample exact HEX, RGB, and HSL color values from any uploaded image.',
    category: 'image',
    icon: 'Pipette',
    inputHint: 'Photo, UI mockup, or artwork',
    outputHint: 'HEX, RGB, and HSL color codes',
    keywords: ['color picker', 'eyedropper', 'hex', 'rgb', 'palette'],
    editorialBlocks: createEditorialBlocks('Image Color Picker', 'Image & AI Vision', 'Reference image', 'Exact HEX, RGB, and HSL values'),
  },
  {
    id: 23,
    slug: 'image-blur-censor-tool',
    name: 'Image Blur & Censor Tool',
    shortDesc: 'Blur or pixelate faces, license plates, and private data effortlessly.',
    category: 'image',
    icon: 'EyeOff',
    inputHint: 'Screenshot or photograph',
    outputHint: 'Privacy-redacted image',
    keywords: ['blur', 'censor', 'pixelate', 'redact', 'hide', 'privacy'],
    editorialBlocks: createEditorialBlocks('Image Blur & Censor Tool', 'Image & AI Vision', 'Image with private details', 'Cleanly censored image'),
  },
  {
    id: 24,
    slug: 'svg-to-png-converter',
    name: 'SVG to PNG Converter',
    shortDesc: 'Render crisp vector SVG files into high-DPI transparent PNG assets.',
    category: 'image',
    icon: 'FileCode2',
    inputHint: 'SVG vector file or markup',
    outputHint: 'High-DPI transparent PNG',
    keywords: ['svg', 'png', 'vector', 'rasterize', 'icon'],
    editorialBlocks: createEditorialBlocks('SVG to PNG Converter', 'Image & AI Vision', 'SVG vector file', 'Sharp transparent PNG export'),
  },

  // =========================================================================
  // 3. SMART AI & TEXT TOOLS (10 tools) — Royal Blue (#1E88E5)
  // =========================================================================
  {
    id: 25,
    slug: 'word-character-counter',
    name: 'Word & Character Counter',
    shortDesc: 'Count words, characters, sentences, paragraphs, and reading time live.',
    category: 'text',
    icon: 'Hash',
    popular: true,
    inputHint: 'Any pasted article or draft',
    outputHint: 'Live word and reading metrics',
    keywords: ['word count', 'characters', 'reading time', 'sentences', 'text'],
    editorialBlocks: createEditorialBlocks('Word & Character Counter', 'Smart AI & Text', 'Draft text or document', 'Real-time writing statistics'),
  },
  {
    id: 26,
    slug: 'case-converter',
    name: 'Case Converter',
    shortDesc: 'Transform text between UPPERCASE, lowercase, Title Case, and camelCase.',
    category: 'text',
    icon: 'CaseSensitive',
    inputHint: 'Raw text or heading',
    outputHint: 'Converted text casing',
    keywords: ['uppercase', 'lowercase', 'title case', 'camelcase', 'sentence case'],
    editorialBlocks: createEditorialBlocks('Case Converter', 'Smart AI & Text', 'Raw text snippet', 'Cleanly converted casing'),
  },
  {
    id: 27,
    slug: 'text-to-speech',
    name: 'Text to Speech',
    shortDesc: 'Listen to written text aloud using built-in browser speech voices.',
    category: 'text',
    icon: 'Volume2',
    inputHint: 'Written passage or study notes',
    outputHint: 'Adjustable spoken voice playback',
    keywords: ['tts', 'text to speech', 'read aloud', 'voice', 'audio'],
    editorialBlocks: createEditorialBlocks('Text to Speech', 'Smart AI & Text', 'Written passage', 'Clear spoken browser playback'),
  },
  {
    id: 28,
    slug: 'speech-to-text',
    name: 'Speech to Text',
    shortDesc: 'Dictate notes and transcribe live microphone speech right in the tab.',
    category: 'text',
    icon: 'Mic',
    inputHint: 'Live microphone dictation',
    outputHint: 'Editable text transcript',
    keywords: ['speech to text', 'dictation', 'voice typing', 'transcribe', 'mic'],
    editorialBlocks: createEditorialBlocks('Speech to Text', 'Smart AI & Text', 'Spoken voice input', 'Clean editable text transcript'),
  },
  {
    id: 29,
    slug: 'duplicate-line-remover',
    name: 'Duplicate Line Remover',
    shortDesc: 'Clean lists by removing duplicate lines, blank rows, and extra spaces.',
    category: 'text',
    icon: 'ListFilter',
    inputHint: 'Multi-line list or dataset',
    outputHint: 'Unique deduplicated lines',
    keywords: ['duplicate', 'dedupe', 'unique', 'clean list', 'lines'],
    editorialBlocks: createEditorialBlocks('Duplicate Line Remover', 'Smart AI & Text', 'Multi-line text list', 'Clean unique line list'),
  },
  {
    id: 30,
    slug: 'text-diff-checker',
    name: 'Text Diff Checker',
    shortDesc: 'Compare two text drafts side by side with clear addition/removal cues.',
    category: 'text',
    icon: 'GitCompare',
    inputHint: 'Original and revised text',
    outputHint: 'Highlighted side-by-side diff',
    keywords: ['diff', 'compare', 'changes', 'versions', 'text'],
    editorialBlocks: createEditorialBlocks('Text Diff Checker', 'Smart AI & Text', 'Two text versions', 'Highlighted line-by-line comparison'),
  },
  {
    id: 31,
    slug: 'fancy-font-generator',
    name: 'Fancy Font Generator',
    shortDesc: 'Style headings and bios with copyable Unicode serif, script, and bold sets.',
    category: 'text',
    icon: 'Type',
    inputHint: 'Plain name or short phrase',
    outputHint: 'Copyable Unicode styled text',
    keywords: ['fancy fonts', 'unicode', 'stylish text', 'bio', 'social'],
    editorialBlocks: createEditorialBlocks('Fancy Font Generator', 'Smart AI & Text', 'Plain text phrase', 'Copy-ready Unicode font styles'),
  },
  {
    id: 32,
    slug: 'lorem-ipsum-generator',
    name: 'Lorem Ipsum Generator',
    shortDesc: 'Generate clean placeholder paragraphs, sentences, and lists for mockups.',
    category: 'text',
    icon: 'Pilcrow',
    inputHint: 'Desired paragraph or word count',
    outputHint: 'Structured placeholder copy',
    keywords: ['lorem ipsum', 'dummy text', 'placeholder', 'design', 'mockup'],
    editorialBlocks: createEditorialBlocks('Lorem Ipsum Generator', 'Smart AI & Text', 'Paragraph and length selection', 'Formatted placeholder copy'),
  },
  {
    id: 33,
    slug: 'find-replace-text',
    name: 'Find & Replace Text',
    shortDesc: 'Batch replace words or regex patterns across large text blocks fast.',
    category: 'text',
    icon: 'Replace',
    inputHint: 'Source text & search pattern',
    outputHint: 'Batch-updated text output',
    keywords: ['find', 'replace', 'regex', 'substitute', 'batch'],
    editorialBlocks: createEditorialBlocks('Find & Replace Text', 'Smart AI & Text', 'Source text and match rules', 'Cleanly updated text'),
  },
  {
    id: 34,
    slug: 'ai-text-summarizer',
    name: 'AI Text Summarizer',
    shortDesc: 'Condense lengthy articles and study notes into clear, scannable bullets.',
    category: 'text',
    icon: 'AlignLeft',
    inputHint: 'Long article, report, or notes',
    outputHint: 'Concise key-point summary',
    keywords: ['summarize', 'ai', 'tldr', 'condense', 'key points'],
    editorialBlocks: createEditorialBlocks('AI Text Summarizer', 'Smart AI & Text', 'Long-form text', 'Concise key-point summary'),
  },

  // =========================================================================
  // 4. FINANCE & CALCULATORS (10 tools) — Emerald Green (#43A047)
  // =========================================================================
  {
    id: 35,
    slug: 'age-calculator',
    name: 'Age Calculator',
    shortDesc: 'Find exact age in years, months, days, and upcoming birthday countdown.',
    category: 'finance',
    icon: 'Cake',
    inputHint: 'Date of birth & target date',
    outputHint: 'Exact chronological age breakdown',
    keywords: ['age', 'birthday', 'dob', 'years', 'days'],
    editorialBlocks: createEditorialBlocks('Age Calculator', 'Finance & Calculators', 'Birth date and reference date', 'Exact years, months, and days'),
  },
  {
    id: 36,
    slug: 'home-car-loan-emi-calculator',
    name: 'Home / Car Loan EMI Calculator',
    shortDesc: 'Calculate monthly EMI, total interest payable, and payoff schedule.',
    category: 'finance',
    icon: 'Landmark',
    popular: true,
    inputHint: 'Loan amount, interest rate, tenure',
    outputHint: 'Monthly EMI & interest breakdown',
    keywords: ['emi', 'home loan', 'car loan', 'mortgage', 'interest'],
    editorialBlocks: createEditorialBlocks('Home / Car Loan EMI Calculator', 'Finance & Calculators', 'Loan principal, rate, and tenure', 'Monthly EMI and payoff summary'),
  },
  {
    id: 37,
    slug: 'sip-mutual-fund-calculator',
    name: 'SIP & Mutual Fund Calculator',
    shortDesc: 'Project systematic monthly investment returns and total wealth corpus.',
    category: 'finance',
    icon: 'TrendingUp',
    inputHint: 'Monthly SIP, expected rate, years',
    outputHint: 'Projected value & estimated gains',
    keywords: ['sip', 'mutual fund', 'investing', 'returns', 'compounding'],
    editorialBlocks: createEditorialBlocks('SIP & Mutual Fund Calculator', 'Finance & Calculators', 'Monthly SIP amount and return rate', 'Projected investment corpus'),
  },
  {
    id: 38,
    slug: 'gst-calculator',
    name: 'GST Calculator',
    shortDesc: 'Add or remove GST tax slabs instantly with clear net and gross totals.',
    category: 'finance',
    icon: 'Receipt',
    inputHint: 'Base amount & GST rate (%)',
    outputHint: 'Net price, CGST/SGST, and gross total',
    keywords: ['gst', 'tax', 'invoice', 'cgst', 'sgst', 'billing'],
    editorialBlocks: createEditorialBlocks('GST Calculator', 'Finance & Calculators', 'Invoice amount and GST slab', 'Net, tax, and gross breakdown'),
  },
  {
    id: 39,
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    shortDesc: 'Solve percentage changes, shares, ratios, and quick everyday math.',
    category: 'finance',
    icon: 'Percent',
    inputHint: 'Source numbers & percentages',
    outputHint: 'Exact percentage results',
    keywords: ['percentage', 'percent', 'increase', 'decrease', 'ratio'],
    editorialBlocks: createEditorialBlocks('Percentage Calculator', 'Finance & Calculators', 'Numeric inputs', 'Accurate percentage results'),
  },
  {
    id: 40,
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    shortDesc: 'Compute final sale price and total savings across stacked discounts.',
    category: 'finance',
    icon: 'Tag',
    inputHint: 'Original price & discount (%)',
    outputHint: 'Final price & total amount saved',
    keywords: ['discount', 'sale', 'savings', 'price', 'offer'],
    editorialBlocks: createEditorialBlocks('Discount Calculator', 'Finance & Calculators', 'List price and discount rate', 'Net payable price and savings'),
  },
  {
    id: 41,
    slug: 'bmi-ideal-weight-calculator',
    name: 'BMI & Ideal Weight Calculator',
    shortDesc: 'Check Body Mass Index and healthy weight ranges in metric or imperial.',
    category: 'finance',
    icon: 'Activity',
    inputHint: 'Height, weight, and unit preference',
    outputHint: 'BMI score & healthy weight range',
    keywords: ['bmi', 'ideal weight', 'health', 'fitness', 'body mass'],
    editorialBlocks: createEditorialBlocks('BMI & Ideal Weight Calculator', 'Finance & Calculators', 'Height and weight metrics', 'BMI score and range guidance'),
  },
  {
    id: 42,
    slug: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    shortDesc: 'Measure exact days, weeks, months, and workdays between two dates.',
    category: 'finance',
    icon: 'CalendarDays',
    inputHint: 'Start date and end date',
    outputHint: 'Exact duration in days & months',
    keywords: ['date difference', 'days between', 'duration', 'calendar', 'workdays'],
    editorialBlocks: createEditorialBlocks('Date Difference Calculator', 'Finance & Calculators', 'Two calendar dates', 'Exact time span breakdown'),
  },
  {
    id: 43,
    slug: 'fd-rd-interest-calculator',
    name: 'FD / RD Interest Calculator',
    shortDesc: 'Estimate Fixed and Recurring Deposit maturity value and interest earned.',
    category: 'finance',
    icon: 'PiggyBank',
    inputHint: 'Deposit amount, rate, tenure',
    outputHint: 'Maturity amount & interest earned',
    keywords: ['fd', 'rd', 'fixed deposit', 'recurring deposit', 'interest', 'savings'],
    editorialBlocks: createEditorialBlocks('FD / RD Interest Calculator', 'Finance & Calculators', 'Deposit details and tenure', 'Maturity value and interest earned'),
  },
  {
    id: 44,
    slug: 'unit-converter',
    name: 'Unit Converter',
    shortDesc: 'Convert length, weight, temperature, area, speed, and digital storage.',
    category: 'finance',
    icon: 'Ruler',
    inputHint: 'Numeric value & source unit',
    outputHint: 'Instant multi-unit conversions',
    keywords: ['unit converter', 'metric', 'imperial', 'length', 'weight', 'temperature'],
    editorialBlocks: createEditorialBlocks('Unit Converter', 'Finance & Calculators', 'Value and measurement unit', 'Accurate converted measurements'),
  },

  // =========================================================================
  // 5. DAILY UTILITY & DEVELOPER TOOLS (6 tools) — Deep Purple (#8E24AA)
  // =========================================================================
  {
    id: 45,
    slug: 'custom-qr-code-generator',
    name: 'Custom QR Code Generator',
    shortDesc: 'Design scannable QR codes for URLs, Wi-Fi, and text in SVG or PNG.',
    category: 'utility',
    icon: 'QrCode',
    popular: true,
    inputHint: 'URL, Wi-Fi info, or custom text',
    outputHint: 'Downloadable SVG or PNG QR code',
    keywords: ['qr code', 'barcode', 'wifi', 'link', 'generator'],
    editorialBlocks: createEditorialBlocks('Custom QR Code Generator', 'Daily Utility & Dev', 'Link or text payload', 'High-contrast scannable QR image'),
  },
  {
    id: 46,
    slug: 'strong-password-generator',
    name: 'Strong Password Generator',
    shortDesc: 'Create high-entropy random passwords with customizable symbol rules.',
    category: 'utility',
    icon: 'KeyRound',
    inputHint: 'Length & character set rules',
    outputHint: 'Cryptographically random password',
    keywords: ['password', 'passphrase', 'security', 'random', 'strong'],
    editorialBlocks: createEditorialBlocks('Strong Password Generator', 'Daily Utility & Dev', 'Length and character options', 'High-entropy generated password'),
  },
  {
    id: 47,
    slug: 'youtube-thumbnail-downloader',
    name: 'YouTube Thumbnail Downloader',
    shortDesc: 'Preview and save HD and Max-Res thumbnail artwork from any video URL.',
    category: 'utility',
    icon: 'Youtube',
    inputHint: 'YouTube video URL or ID',
    outputHint: 'HD & Max-Res thumbnail images',
    keywords: ['youtube', 'thumbnail', 'cover', 'video', 'download'],
    editorialBlocks: createEditorialBlocks('YouTube Thumbnail Downloader', 'Daily Utility & Dev', 'YouTube video link', 'High-resolution thumbnail previews'),
  },
  {
    id: 48,
    slug: 'json-formatter-validator',
    name: 'JSON Formatter & Validator',
    shortDesc: 'Beautify, minify, and syntax-check nested JSON payloads instantaneously.',
    category: 'utility',
    icon: 'Braces',
    popular: true,
    inputHint: 'Raw or minified JSON payload',
    outputHint: 'Indented, validated JSON',
    keywords: ['json', 'format', 'validate', 'prettify', 'minify', 'developer'],
    editorialBlocks: createEditorialBlocks('JSON Formatter & Validator', 'Daily Utility & Dev', 'Raw JSON payload', 'Cleanly formatted valid JSON'),
  },
  {
    id: 49,
    slug: 'base64-encoder-decoder',
    name: 'Base64 Encoder / Decoder',
    shortDesc: 'Encode or decode Base64 strings and file data URIs safely offline.',
    category: 'utility',
    icon: 'Binary',
    inputHint: 'Plain text, file, or Base64 string',
    outputHint: 'Encoded or decoded output',
    keywords: ['base64', 'encode', 'decode', 'data uri', 'developer'],
    editorialBlocks: createEditorialBlocks('Base64 Encoder / Decoder', 'Daily Utility & Dev', 'Text or Base64 input', 'Cleanly encoded or decoded output'),
  },
  {
    id: 50,
    slug: 'stopwatch-pomodoro-timer',
    name: 'Stopwatch & Pomodoro Timer',
    shortDesc: 'Track elapsed laps or run structured focus and break intervals.',
    category: 'utility',
    icon: 'Timer',
    inputHint: 'Focus interval or stopwatch start',
    outputHint: 'Live session & lap tracking',
    keywords: ['stopwatch', 'pomodoro', 'timer', 'focus', 'productivity'],
    editorialBlocks: createEditorialBlocks('Stopwatch & Pomodoro Timer', 'Daily Utility & Dev', 'Timer mode and duration', 'Focused interval & lap sessions'),
  },
];

export const TOOLS_BY_SLUG: Record<string, ToolDefinition> = TOOLS.reduce(
  (acc, tool) => {
    acc[tool.slug] = tool;
    return acc;
  },
  {} as Record<string, ToolDefinition>,
);

export const POPULAR_TOOLS: ToolDefinition[] = TOOLS.filter((t) => t.popular);

export function getToolsByCategory(categoryId: CategoryId): ToolDefinition[] {
  return TOOLS.filter((tool) => tool.category === categoryId);
}
