import { lazy, ComponentType } from 'react';

const ImageResizer = lazy(() => import('../tools/image/ImageResizer'));
const ImageCompressor = lazy(() => import('../tools/image/ImageCompressor'));
const ImageRotator = lazy(() => import('../tools/image/ImageRotator'));
const JpgToPng = lazy(() => import('../tools/image/JpgToPng'));
const PdfMerger = lazy(() => import('../tools/pdf/PdfMerger'));
const ImageToPdf = lazy(() => import('../tools/pdf/ImageToPdf'));
const JsonFormatter = lazy(() => import('../tools/developer/JsonFormatter'));
const Base64Tool = lazy(() => import('../tools/developer/Base64Tool'));
const HashGenerator = lazy(() => import('../tools/developer/HashGenerator'));
const UuidGenerator = lazy(() => import('../tools/developer/UuidGenerator'));
const PasswordGenerator = lazy(() => import('../tools/developer/PasswordGenerator'));
const EmiCalculator = lazy(() => import('../tools/calculators/EmiCalculator'));
const WordCounter = lazy(() => import('../tools/text/WordCounter'));
const CaseConverter = lazy(() => import('../tools/text/CaseConverter'));
const QrGenerator = lazy(() => import('../tools/qr/QrGenerator'));
const ImageFlipper = lazy(() => import('../tools/image/ImageFlipper'));
const ImageBorder = lazy(() => import('../tools/image/ImageBorder'));
const ImageColorExtractor = lazy(() => import('../tools/image/ImageColorExtractor'));
const ImageSplitter = lazy(() => import('../tools/image/ImageSplitter'));
const ImagePixelator = lazy(() => import('../tools/image/ImagePixelator'));
const PdfSplitter = lazy(() => import('../tools/pdf/PdfSplitter'));
const PdfPageExtractor = lazy(() => import('../tools/pdf/PdfPageExtractor'));
const PdfPageRotator = lazy(() => import('../tools/pdf/PdfPageRotator'));
const PdfMetadataViewer = lazy(() => import('../tools/pdf/PdfMetadataViewer'));
const UrlEncoder = lazy(() => import('../tools/developer/UrlEncoder'));
const HtmlEntityTool = lazy(() => import('../tools/developer/HtmlEntityTool'));
const JwtDecoder = lazy(() => import('../tools/developer/JwtDecoder'));
const RegexTester = lazy(() => import('../tools/developer/RegexTester'));
const UnixTimestampConverter = lazy(() => import('../tools/developer/UnixTimestampConverter'));
const ColorCodeConverter = lazy(() => import('../tools/developer/ColorCodeConverter'));
const CsvToJson = lazy(() => import('../tools/developer/CsvToJson'));
const JsonToCsv = lazy(() => import('../tools/developer/JsonToCsv'));
const RandomNumberGenerator = lazy(() => import('../tools/developer/RandomNumberGenerator'));
const CompoundInterest = lazy(() => import('../tools/calculators/CompoundInterest'));
const PercentageCalculator = lazy(() => import('../tools/calculators/PercentageCalculator'));
const AgeCalculator = lazy(() => import('../tools/calculators/AgeCalculator'));
const DateDifference = lazy(() => import('../tools/calculators/DateDifference'));
const TemperatureConverter = lazy(() => import('../tools/calculators/TemperatureConverter'));
const TextSorter = lazy(() => import('../tools/text/TextSorter'));
const DuplicateLineRemover = lazy(() => import('../tools/text/DuplicateLineRemover'));
const TextReverser = lazy(() => import('../tools/text/TextReverser'));
const LoremIpsum = lazy(() => import('../tools/text/LoremIpsum'));
const ImageStretcher = lazy(() => import('../tools/image/ImageStretcher'));
const CollageMaker = lazy(() => import('../tools/image/CollageMaker'));
const FaviconGenerator = lazy(() => import('../tools/image/FaviconGenerator'));
const ImageWatermark = lazy(() => import('../tools/image/ImageWatermark'));
const ImageFormatConverter = lazy(() => import('../tools/image/ImageFormatConverter'));
const ImageComparison = lazy(() => import('../tools/image/ImageComparison'));
const PdfWatermark = lazy(() => import('../tools/pdf/PdfWatermark'));
const PdfPageNumbering = lazy(() => import('../tools/pdf/PdfPageNumbering'));
const JsonDiff = lazy(() => import('../tools/developer/JsonDiff'));
const XmlFormatter = lazy(() => import('../tools/developer/XmlFormatter'));
const SqlFormatter = lazy(() => import('../tools/developer/SqlFormatter'));
const MarkdownEditor = lazy(() => import('../tools/developer/MarkdownEditor'));
const TextDiff = lazy(() => import('../tools/developer/TextDiff'));
const CronGenerator = lazy(() => import('../tools/developer/CronGenerator'));
const SvgPreviewer = lazy(() => import('../tools/developer/SvgPreviewer'));
const HtmlFormatter = lazy(() => import('../tools/developer/HtmlFormatter'));
const HtmlLivePreview = lazy(() => import('../tools/developer/HtmlLivePreview'));
const LoanCalculator = lazy(() => import('../tools/calculators/LoanCalculator'));
const SimpleInterest = lazy(() => import('../tools/calculators/SimpleInterest'));
const GstCalculator = lazy(() => import('../tools/calculators/GstCalculator'));
const DiscountCalculator = lazy(() => import('../tools/calculators/DiscountCalculator'));
const ProfitLoss = lazy(() => import('../tools/calculators/ProfitLoss'));
const UnitConverter = lazy(() => import('../tools/calculators/UnitConverter'));
const WorkingDays = lazy(() => import('../tools/calculators/WorkingDays'));
const NumberToWords = lazy(() => import('../tools/text/NumberToWords'));
const RandomNameGenerator = lazy(() => import('../tools/text/RandomNameGenerator'));
const Stopwatch = lazy(() => import('../tools/text/Stopwatch'));
const ImageCropper = lazy(() => import('../tools/image/ImageCropper'));
const ImageStitcher = lazy(() => import('../tools/image/ImageStitcher'));
const ImageMetadataViewer = lazy(() => import('../tools/image/ImageMetadataViewer'));
const ImageToBase64 = lazy(() => import('../tools/image/ImageToBase64'));
const GradientGenerator = lazy(() => import('../tools/image/GradientGenerator'));
const PdfPageReorder = lazy(() => import('../tools/pdf/PdfPageReorder'));
const PdfPageDelete = lazy(() => import('../tools/pdf/PdfPageDelete'));
const PdfInsertBlankPage = lazy(() => import('../tools/pdf/PdfInsertBlankPage'));
const JsonSchemaGenerator = lazy(() => import('../tools/developer/JsonSchemaGenerator'));
const UrlParser = lazy(() => import('../tools/developer/UrlParser'));
const CssFormatter = lazy(() => import('../tools/developer/CssFormatter'));
const CssMinifier = lazy(() => import('../tools/developer/CssMinifier'));
const ApiRequestBuilder = lazy(() => import('../tools/developer/ApiRequestBuilder'));
const CsvViewer = lazy(() => import('../tools/developer/CsvViewer'));
const SalaryCalculator = lazy(() => import('../tools/calculators/SalaryCalculator'));
const IncomeTaxCalculator = lazy(() => import('../tools/calculators/IncomeTaxCalculator'));
const TimeZoneConverter = lazy(() => import('../tools/calculators/TimeZoneConverter'));
const CountdownTimer = lazy(() => import('../tools/calculators/CountdownTimer'));
const WorldClock = lazy(() => import('../tools/calculators/WorldClock'));
const YouTubeThumbnailMaker = lazy(() => import('../tools/image/YouTubeThumbnailMaker'));
const InstagramPostResizer = lazy(() => import('../tools/image/InstagramPostResizer'));
const InstagramStoryResizer = lazy(() => import('../tools/image/InstagramStoryResizer'));
const InstagramGridSplitter = lazy(() => import('../tools/image/InstagramGridSplitter'));
const SrtToVtt = lazy(() => import('../tools/text/SrtToVtt'));
const ColorPicker = lazy(() => import('../tools/text/ColorPicker'));
const YamlFormatter = lazy(() => import('../tools/developer/YamlFormatter'));
const YamlToJson = lazy(() => import('../tools/developer/YamlToJson'));
const JsonToYaml = lazy(() => import('../tools/developer/JsonToYaml'));
const ExcelToCsv = lazy(() => import('../tools/developer/ExcelToCsv'));
const CsvToExcel = lazy(() => import('../tools/developer/CsvToExcel'));
const JsonToExcel = lazy(() => import('../tools/developer/JsonToExcel'));
const CsvEditor = lazy(() => import('../tools/developer/CsvEditor'));
const CsvMerger = lazy(() => import('../tools/developer/CsvMerger'));
const CsvCleaner = lazy(() => import('../tools/developer/CsvCleaner'));
const HtmlToMarkdown = lazy(() => import('../tools/developer/HtmlToMarkdown'));
const JsonSchemaValidator = lazy(() => import('../tools/developer/JsonSchemaValidator'));
const PdfSignature = lazy(() => import('../tools/pdf/PdfSignature'));
const BarcodeGenerator = lazy(() => import('../tools/qr/BarcodeGenerator'));
const VttToSrt = lazy(() => import('../tools/text/VttToSrt'));
const SubtitleEditor = lazy(() => import('../tools/text/SubtitleEditor'));
const TextToImageQuote = lazy(() => import('../tools/text/TextToImageQuote'));
const LineCounter = lazy(() => import('../tools/text/LineCounter'));
const MorseCode = lazy(() => import('../tools/text/MorseCode'));
const BinaryText = lazy(() => import('../tools/text/BinaryText'));
const SlugGenerator = lazy(() => import('../tools/text/SlugGenerator'));
const ImageAnnotation = lazy(() => import('../tools/image/ImageAnnotation'));
const BmiCalculator = lazy(() => import('../tools/calculators/BmiCalculator'));
const GpaCalculator = lazy(() => import('../tools/calculators/GpaCalculator'));
const PercentageChange = lazy(() => import('../tools/calculators/PercentageChange'));
const ImageToAvif = lazy(() => import('../tools/image/ImageToAvif'));
const FaviconToIco = lazy(() => import('../tools/image/FaviconToIco'));
const ImageGrayscale = lazy(() => import('../tools/image/ImageGrayscale'));
const ImageSepia = lazy(() => import('../tools/image/ImageSepia'));
const ImageBlur = lazy(() => import('../tools/image/ImageBlur'));
const PdfToImage = lazy(() => import('../tools/pdf/PdfToImage'));
const PdfThumbnail = lazy(() => import('../tools/pdf/PdfThumbnail'));
const JsonToTypescript = lazy(() => import('../tools/developer/JsonToTypescript'));
const Base32 = lazy(() => import('../tools/developer/Base32'));
const HexText = lazy(() => import('../tools/developer/HexText'));
const CidrCalculator = lazy(() => import('../tools/developer/CidrCalculator'));
const TextEncrypt = lazy(() => import('../tools/text/TextEncrypt'));
const WordFrequency = lazy(() => import('../tools/text/WordFrequency'));
const LevenshteinDistance = lazy(() => import('../tools/text/Levenshtein'));
const TextToSpeech = lazy(() => import('../tools/text/TextToSpeech'));
const SpeechToText = lazy(() => import('../tools/text/SpeechToText'));
const RomanNumerals = lazy(() => import('../tools/text/RomanNumerals'));
const TipCalculator = lazy(() => import('../tools/calculators/TipCalculator'));
const FuelCost = lazy(() => import('../tools/calculators/FuelCost'));
const TimeDuration = lazy(() => import('../tools/calculators/TimeDuration'));
const ElectricityBill = lazy(() => import('../tools/calculators/ElectricityBill'));
const RandomColor = lazy(() => import('../tools/text/RandomColor'));
const CreditCardValidator = lazy(() => import('../tools/text/CreditCardValidator'));
const IsbnValidator = lazy(() => import('../tools/text/IsbnValidator'));
const ImageInvert = lazy(() => import('../tools/image/ImageInvert'));
const ImageBrightnessContrast = lazy(() => import('../tools/image/ImageBrightnessContrast'));
const ImageSharpen = lazy(() => import('../tools/image/ImageSharpen'));
const PassportPhotoMaker = lazy(() => import('../tools/image/PassportPhotoMaker'));
const OcrExtractor = lazy(() => import('../tools/image/OcrExtractor'));
const PdfToText = lazy(() => import('../tools/pdf/PdfToText'));
const PdfInsertImage = lazy(() => import('../tools/pdf/PdfInsertImage'));
const XmlToJson = lazy(() => import('../tools/developer/XmlToJson'));
const JsonToXml = lazy(() => import('../tools/developer/JsonToXml'));
const Base85 = lazy(() => import('../tools/developer/Base85'));
const JsonTreeViewer = lazy(() => import('../tools/developer/JsonTreeViewer'));
const CsvSplitter = lazy(() => import('../tools/developer/CsvSplitter'));
const CsvSorter = lazy(() => import('../tools/developer/CsvSorter'));
const SearchReplace = lazy(() => import('../tools/text/SearchReplace'));
const TextJoiner = lazy(() => import('../tools/text/TextJoiner'));
const UnicodeLookup = lazy(() => import('../tools/text/UnicodeLookup'));
const LineNumberer = lazy(() => import('../tools/text/LineNumberer'));
const DiceRoller = lazy(() => import('../tools/text/DiceRoller'));
const CoinFlipper = lazy(() => import('../tools/text/CoinFlipper'));
const RandomPicker = lazy(() => import('../tools/text/RandomPicker'));
const CalorieTdee = lazy(() => import('../tools/calculators/CalorieTdee'));
const RetirementPlanner = lazy(() => import('../tools/calculators/RetirementPlanner'));
const SavingsGoal = lazy(() => import('../tools/calculators/SavingsGoal'));
const ShoeSizeConverter = lazy(() => import('../tools/calculators/ShoeSizeConverter'));
const ImageToAscii = lazy(() => import('../tools/image/ImageToAscii'));
const ImageEdgeDetect = lazy(() => import('../tools/image/ImageEdgeDetect'));
const ImageMedianFilter = lazy(() => import('../tools/image/ImageMedianFilter'));
const ImagePosterize = lazy(() => import('../tools/image/ImagePosterize'));
const PdfInsertText = lazy(() => import('../tools/pdf/PdfInsertText'));
const CssSpecificity = lazy(() => import('../tools/developer/CssSpecificity'));
const JsonPath = lazy(() => import('../tools/developer/JsonPath'));
const CsvToSql = lazy(() => import('../tools/developer/CsvToSql'));
const UuidV7 = lazy(() => import('../tools/developer/UuidV7'));
const HtmlPrintPreview = lazy(() => import('../tools/developer/HtmlPrintPreview'));
const Rot13 = lazy(() => import('../tools/text/Rot13'));
const NatoPhonetic = lazy(() => import('../tools/text/NatoPhonetic'));
const PigLatin = lazy(() => import('../tools/text/PigLatin'));
const WordScramble = lazy(() => import('../tools/text/WordScramble'));
const PasswordStrength = lazy(() => import('../tools/text/PasswordStrength'));
const AspectRatio = lazy(() => import('../tools/calculators/AspectRatio'));
const PregnancyDueDate = lazy(() => import('../tools/calculators/PregnancyDueDate'));
const BloodTypeCompatibility = lazy(() => import('../tools/calculators/BloodTypeCompatibility'));
const DateAddSubtract = lazy(() => import('../tools/calculators/DateAddSubtract'));
const TeamGenerator = lazy(() => import('../tools/text/TeamGenerator'));
const BingoCard = lazy(() => import('../tools/text/BingoCard'));
const NumberBaseConverter = lazy(() => import('../tools/text/NumberBaseConverter'));
const EmojiPicker = lazy(() => import('../tools/text/EmojiPicker'));
const RandomQuote = lazy(() => import('../tools/text/RandomQuote'));

export const toolComponents: Record<string, ComponentType> = {
  'image-resizer': ImageResizer,
  'image-compressor': ImageCompressor,
  'image-rotator': ImageRotator,
  'jpg-to-png': JpgToPng,
  'pdf-merger': PdfMerger,
  'image-to-pdf': ImageToPdf,
  'json-formatter': JsonFormatter,
  'base64-tool': Base64Tool,
  'hash-generator': HashGenerator,
  'uuid-generator': UuidGenerator,
  'password-generator': PasswordGenerator,
  'emi-calculator': EmiCalculator,
  'word-counter': WordCounter,
  'case-converter': CaseConverter,
  'qr-generator': QrGenerator,
  'image-flipper': ImageFlipper,
  'image-border': ImageBorder,
  'image-color-extractor': ImageColorExtractor,
  'image-splitter': ImageSplitter,
  'image-pixelator': ImagePixelator,
  'pdf-splitter': PdfSplitter,
  'pdf-page-extractor': PdfPageExtractor,
  'pdf-page-rotator': PdfPageRotator,
  'pdf-metadata': PdfMetadataViewer,
  'url-encoder': UrlEncoder,
  'html-entity': HtmlEntityTool,
  'jwt-decoder': JwtDecoder,
  'regex-tester': RegexTester,
  'unix-timestamp': UnixTimestampConverter,
  'color-converter': ColorCodeConverter,
  'csv-to-json': CsvToJson,
  'json-to-csv': JsonToCsv,
  'random-number': RandomNumberGenerator,
  'compound-interest': CompoundInterest,
  'percentage-calculator': PercentageCalculator,
  'age-calculator': AgeCalculator,
  'date-difference': DateDifference,
  'temperature-converter': TemperatureConverter,
  'text-sorter': TextSorter,
  'duplicate-line-remover': DuplicateLineRemover,
  'text-reverser': TextReverser,
  'lorem-ipsum': LoremIpsum,
  'image-stretcher': ImageStretcher,
  'collage-maker': CollageMaker,
  'favicon-generator': FaviconGenerator,
  'image-watermark': ImageWatermark,
  'image-format-converter': ImageFormatConverter,
  'image-comparison': ImageComparison,
  'pdf-watermark': PdfWatermark,
  'pdf-page-numbering': PdfPageNumbering,
  'json-diff': JsonDiff,
  'xml-formatter': XmlFormatter,
  'sql-formatter': SqlFormatter,
  'markdown-editor': MarkdownEditor,
  'text-diff': TextDiff,
  'cron-generator': CronGenerator,
  'svg-previewer': SvgPreviewer,
  'html-formatter': HtmlFormatter,
  'html-live-preview': HtmlLivePreview,
  'loan-calculator': LoanCalculator,
  'simple-interest': SimpleInterest,
  'gst-calculator': GstCalculator,
  'discount-calculator': DiscountCalculator,
  'profit-loss': ProfitLoss,
  'unit-converter': UnitConverter,
  'working-days': WorkingDays,
  'number-to-words': NumberToWords,
  'random-name': RandomNameGenerator,
  'stopwatch': Stopwatch,
  'image-cropper': ImageCropper,
  'image-stitcher': ImageStitcher,
  'image-metadata': ImageMetadataViewer,
  'image-to-base64': ImageToBase64,
  'gradient-generator': GradientGenerator,
  'pdf-page-reorder': PdfPageReorder,
  'pdf-page-delete': PdfPageDelete,
  'pdf-insert-blank': PdfInsertBlankPage,
  'json-schema': JsonSchemaGenerator,
  'url-parser': UrlParser,
  'css-formatter': CssFormatter,
  'css-minifier': CssMinifier,
  'api-request-builder': ApiRequestBuilder,
  'csv-viewer': CsvViewer,
  'salary-calculator': SalaryCalculator,
  'income-tax': IncomeTaxCalculator,
  'timezone-converter': TimeZoneConverter,
  'countdown-timer': CountdownTimer,
  'world-clock': WorldClock,
  'youtube-thumbnail': YouTubeThumbnailMaker,
  'instagram-post-resizer': InstagramPostResizer,
  'instagram-story-resizer': InstagramStoryResizer,
  'instagram-grid-splitter': InstagramGridSplitter,
  'srt-to-vtt': SrtToVtt,
  'color-picker': ColorPicker,
  'yaml-formatter': YamlFormatter,
  'yaml-to-json': YamlToJson,
  'json-to-yaml': JsonToYaml,
  'excel-to-csv': ExcelToCsv,
  'csv-to-excel': CsvToExcel,
  'json-to-excel': JsonToExcel,
  'csv-editor': CsvEditor,
  'csv-merger': CsvMerger,
  'csv-cleaner': CsvCleaner,
  'html-to-markdown': HtmlToMarkdown,
  'json-schema-validator': JsonSchemaValidator,
  'pdf-signature': PdfSignature,
  'barcode-generator': BarcodeGenerator,
  'vtt-to-srt': VttToSrt,
  'subtitle-editor': SubtitleEditor,
  'text-to-image-quote': TextToImageQuote,
  'line-counter': LineCounter,
  'morse-code': MorseCode,
  'binary-text': BinaryText,
  'slug-generator': SlugGenerator,
  'image-annotation': ImageAnnotation,
  'bmi-calculator': BmiCalculator,
  'gpa-calculator': GpaCalculator,
  'percentage-change': PercentageChange,
  'image-to-avif': ImageToAvif,
  'favicon-to-ico': FaviconToIco,
  'image-grayscale': ImageGrayscale,
  'image-sepia': ImageSepia,
  'image-blur': ImageBlur,
  'pdf-to-image': PdfToImage,
  'pdf-thumbnail': PdfThumbnail,
  'json-to-typescript': JsonToTypescript,
  'base32': Base32,
  'hex-text': HexText,
  'cidr-calculator': CidrCalculator,
  'text-encrypt': TextEncrypt,
  'word-frequency': WordFrequency,
  'levenshtein': LevenshteinDistance,
  'text-to-speech': TextToSpeech,
  'speech-to-text': SpeechToText,
  'roman-numerals': RomanNumerals,
  'tip-calculator': TipCalculator,
  'fuel-cost': FuelCost,
  'time-duration': TimeDuration,
  'electricity-bill': ElectricityBill,
  'random-color': RandomColor,
  'credit-card-validator': CreditCardValidator,
  'isbn-validator': IsbnValidator,
  'image-invert': ImageInvert,
  'image-brightness': ImageBrightnessContrast,
  'image-sharpen': ImageSharpen,
  'passport-photo': PassportPhotoMaker,
  'ocr-extractor': OcrExtractor,
  'pdf-to-text': PdfToText,
  'pdf-insert-image': PdfInsertImage,
  'xml-to-json': XmlToJson,
  'json-to-xml': JsonToXml,
  'base85': Base85,
  'json-tree-viewer': JsonTreeViewer,
  'csv-splitter': CsvSplitter,
  'csv-sorter': CsvSorter,
  'search-replace': SearchReplace,
  'text-joiner': TextJoiner,
  'unicode-lookup': UnicodeLookup,
  'line-numberer': LineNumberer,
  'dice-roller': DiceRoller,
  'coin-flipper': CoinFlipper,
  'random-picker': RandomPicker,
  'calorie-tdee': CalorieTdee,
  'retirement-planner': RetirementPlanner,
  'savings-goal': SavingsGoal,
  'shoe-size': ShoeSizeConverter,
  'image-to-ascii': ImageToAscii,
  'image-edge-detect': ImageEdgeDetect,
  'image-median-filter': ImageMedianFilter,
  'image-posterize': ImagePosterize,
  'pdf-insert-text': PdfInsertText,
  'css-specificity': CssSpecificity,
  'json-path': JsonPath,
  'csv-to-sql': CsvToSql,
  'uuid-v7': UuidV7,
  'html-print-preview': HtmlPrintPreview,
  'rot13': Rot13,
  'nato-phonetic': NatoPhonetic,
  'pig-latin': PigLatin,
  'word-scramble': WordScramble,
  'password-strength': PasswordStrength,
  'aspect-ratio': AspectRatio,
  'pregnancy-due-date': PregnancyDueDate,
  'blood-type': BloodTypeCompatibility,
  'date-add-subtract': DateAddSubtract,
  'team-generator': TeamGenerator,
  'bingo-card': BingoCard,
  'number-base': NumberBaseConverter,
  'emoji-picker': EmojiPicker,
  'random-quote': RandomQuote,
};

const loaderById: Record<string, () => Promise<unknown>> = {
  'image-resizer': () => import('../tools/image/ImageResizer'),
  'image-compressor': () => import('../tools/image/ImageCompressor'),
  'image-rotator': () => import('../tools/image/ImageRotator'),
  'jpg-to-png': () => import('../tools/image/JpgToPng'),
  'pdf-merger': () => import('../tools/pdf/PdfMerger'),
  'image-to-pdf': () => import('../tools/pdf/ImageToPdf'),
  'json-formatter': () => import('../tools/developer/JsonFormatter'),
  'base64-tool': () => import('../tools/developer/Base64Tool'),
  'hash-generator': () => import('../tools/developer/HashGenerator'),
  'uuid-generator': () => import('../tools/developer/UuidGenerator'),
  'password-generator': () => import('../tools/developer/PasswordGenerator'),
  'emi-calculator': () => import('../tools/calculators/EmiCalculator'),
  'word-counter': () => import('../tools/text/WordCounter'),
  'case-converter': () => import('../tools/text/CaseConverter'),
  'qr-generator': () => import('../tools/qr/QrGenerator'),
  'image-flipper': () => import('../tools/image/ImageFlipper'),
  'image-border': () => import('../tools/image/ImageBorder'),
  'image-color-extractor': () => import('../tools/image/ImageColorExtractor'),
  'image-splitter': () => import('../tools/image/ImageSplitter'),
  'image-pixelator': () => import('../tools/image/ImagePixelator'),
  'pdf-splitter': () => import('../tools/pdf/PdfSplitter'),
  'pdf-page-extractor': () => import('../tools/pdf/PdfPageExtractor'),
  'pdf-page-rotator': () => import('../tools/pdf/PdfPageRotator'),
  'pdf-metadata': () => import('../tools/pdf/PdfMetadataViewer'),
  'url-encoder': () => import('../tools/developer/UrlEncoder'),
  'html-entity': () => import('../tools/developer/HtmlEntityTool'),
  'jwt-decoder': () => import('../tools/developer/JwtDecoder'),
  'regex-tester': () => import('../tools/developer/RegexTester'),
  'unix-timestamp': () => import('../tools/developer/UnixTimestampConverter'),
  'color-converter': () => import('../tools/developer/ColorCodeConverter'),
  'csv-to-json': () => import('../tools/developer/CsvToJson'),
  'json-to-csv': () => import('../tools/developer/JsonToCsv'),
  'random-number': () => import('../tools/developer/RandomNumberGenerator'),
  'compound-interest': () => import('../tools/calculators/CompoundInterest'),
  'percentage-calculator': () => import('../tools/calculators/PercentageCalculator'),
  'age-calculator': () => import('../tools/calculators/AgeCalculator'),
  'date-difference': () => import('../tools/calculators/DateDifference'),
  'temperature-converter': () => import('../tools/calculators/TemperatureConverter'),
  'text-sorter': () => import('../tools/text/TextSorter'),
  'duplicate-line-remover': () => import('../tools/text/DuplicateLineRemover'),
  'text-reverser': () => import('../tools/text/TextReverser'),
  'lorem-ipsum': () => import('../tools/text/LoremIpsum'),
  'image-stretcher': () => import('../tools/image/ImageStretcher'),
  'collage-maker': () => import('../tools/image/CollageMaker'),
  'favicon-generator': () => import('../tools/image/FaviconGenerator'),
  'image-watermark': () => import('../tools/image/ImageWatermark'),
  'image-format-converter': () => import('../tools/image/ImageFormatConverter'),
  'image-comparison': () => import('../tools/image/ImageComparison'),
  'pdf-watermark': () => import('../tools/pdf/PdfWatermark'),
  'pdf-page-numbering': () => import('../tools/pdf/PdfPageNumbering'),
  'json-diff': () => import('../tools/developer/JsonDiff'),
  'xml-formatter': () => import('../tools/developer/XmlFormatter'),
  'sql-formatter': () => import('../tools/developer/SqlFormatter'),
  'markdown-editor': () => import('../tools/developer/MarkdownEditor'),
  'text-diff': () => import('../tools/developer/TextDiff'),
  'cron-generator': () => import('../tools/developer/CronGenerator'),
  'svg-previewer': () => import('../tools/developer/SvgPreviewer'),
  'html-formatter': () => import('../tools/developer/HtmlFormatter'),
  'html-live-preview': () => import('../tools/developer/HtmlLivePreview'),
  'loan-calculator': () => import('../tools/calculators/LoanCalculator'),
  'simple-interest': () => import('../tools/calculators/SimpleInterest'),
  'gst-calculator': () => import('../tools/calculators/GstCalculator'),
  'discount-calculator': () => import('../tools/calculators/DiscountCalculator'),
  'profit-loss': () => import('../tools/calculators/ProfitLoss'),
  'unit-converter': () => import('../tools/calculators/UnitConverter'),
  'working-days': () => import('../tools/calculators/WorkingDays'),
  'number-to-words': () => import('../tools/text/NumberToWords'),
  'random-name': () => import('../tools/text/RandomNameGenerator'),
  'stopwatch': () => import('../tools/text/Stopwatch'),
  'image-cropper': () => import('../tools/image/ImageCropper'),
  'image-stitcher': () => import('../tools/image/ImageStitcher'),
  'image-metadata': () => import('../tools/image/ImageMetadataViewer'),
  'image-to-base64': () => import('../tools/image/ImageToBase64'),
  'gradient-generator': () => import('../tools/image/GradientGenerator'),
  'pdf-page-reorder': () => import('../tools/pdf/PdfPageReorder'),
  'pdf-page-delete': () => import('../tools/pdf/PdfPageDelete'),
  'pdf-insert-blank': () => import('../tools/pdf/PdfInsertBlankPage'),
  'json-schema': () => import('../tools/developer/JsonSchemaGenerator'),
  'url-parser': () => import('../tools/developer/UrlParser'),
  'css-formatter': () => import('../tools/developer/CssFormatter'),
  'css-minifier': () => import('../tools/developer/CssMinifier'),
  'api-request-builder': () => import('../tools/developer/ApiRequestBuilder'),
  'csv-viewer': () => import('../tools/developer/CsvViewer'),
  'salary-calculator': () => import('../tools/calculators/SalaryCalculator'),
  'income-tax': () => import('../tools/calculators/IncomeTaxCalculator'),
  'timezone-converter': () => import('../tools/calculators/TimeZoneConverter'),
  'countdown-timer': () => import('../tools/calculators/CountdownTimer'),
  'world-clock': () => import('../tools/calculators/WorldClock'),
  'youtube-thumbnail': () => import('../tools/image/YouTubeThumbnailMaker'),
  'instagram-post-resizer': () => import('../tools/image/InstagramPostResizer'),
  'instagram-story-resizer': () => import('../tools/image/InstagramStoryResizer'),
  'instagram-grid-splitter': () => import('../tools/image/InstagramGridSplitter'),
  'srt-to-vtt': () => import('../tools/text/SrtToVtt'),
  'color-picker': () => import('../tools/text/ColorPicker'),
  'yaml-formatter': () => import('../tools/developer/YamlFormatter'),
  'yaml-to-json': () => import('../tools/developer/YamlToJson'),
  'json-to-yaml': () => import('../tools/developer/JsonToYaml'),
  'excel-to-csv': () => import('../tools/developer/ExcelToCsv'),
  'csv-to-excel': () => import('../tools/developer/CsvToExcel'),
  'json-to-excel': () => import('../tools/developer/JsonToExcel'),
  'csv-editor': () => import('../tools/developer/CsvEditor'),
  'csv-merger': () => import('../tools/developer/CsvMerger'),
  'csv-cleaner': () => import('../tools/developer/CsvCleaner'),
  'html-to-markdown': () => import('../tools/developer/HtmlToMarkdown'),
  'json-schema-validator': () => import('../tools/developer/JsonSchemaValidator'),
  'pdf-signature': () => import('../tools/pdf/PdfSignature'),
  'barcode-generator': () => import('../tools/qr/BarcodeGenerator'),
  'vtt-to-srt': () => import('../tools/text/VttToSrt'),
  'subtitle-editor': () => import('../tools/text/SubtitleEditor'),
  'text-to-image-quote': () => import('../tools/text/TextToImageQuote'),
  'line-counter': () => import('../tools/text/LineCounter'),
  'morse-code': () => import('../tools/text/MorseCode'),
  'binary-text': () => import('../tools/text/BinaryText'),
  'slug-generator': () => import('../tools/text/SlugGenerator'),
  'image-annotation': () => import('../tools/image/ImageAnnotation'),
  'bmi-calculator': () => import('../tools/calculators/BmiCalculator'),
  'gpa-calculator': () => import('../tools/calculators/GpaCalculator'),
  'percentage-change': () => import('../tools/calculators/PercentageChange'),
  'image-to-avif': () => import('../tools/image/ImageToAvif'),
  'favicon-to-ico': () => import('../tools/image/FaviconToIco'),
  'image-grayscale': () => import('../tools/image/ImageGrayscale'),
  'image-sepia': () => import('../tools/image/ImageSepia'),
  'image-blur': () => import('../tools/image/ImageBlur'),
  'pdf-to-image': () => import('../tools/pdf/PdfToImage'),
  'pdf-thumbnail': () => import('../tools/pdf/PdfThumbnail'),
  'json-to-typescript': () => import('../tools/developer/JsonToTypescript'),
  'base32': () => import('../tools/developer/Base32'),
  'hex-text': () => import('../tools/developer/HexText'),
  'cidr-calculator': () => import('../tools/developer/CidrCalculator'),
  'text-encrypt': () => import('../tools/text/TextEncrypt'),
  'word-frequency': () => import('../tools/text/WordFrequency'),
  'levenshtein': () => import('../tools/text/Levenshtein'),
  'text-to-speech': () => import('../tools/text/TextToSpeech'),
  'speech-to-text': () => import('../tools/text/SpeechToText'),
  'roman-numerals': () => import('../tools/text/RomanNumerals'),
  'tip-calculator': () => import('../tools/calculators/TipCalculator'),
  'fuel-cost': () => import('../tools/calculators/FuelCost'),
  'time-duration': () => import('../tools/calculators/TimeDuration'),
  'electricity-bill': () => import('../tools/calculators/ElectricityBill'),
  'random-color': () => import('../tools/text/RandomColor'),
  'credit-card-validator': () => import('../tools/text/CreditCardValidator'),
  'isbn-validator': () => import('../tools/text/IsbnValidator'),
  'image-invert': () => import('../tools/image/ImageInvert'),
  'image-brightness': () => import('../tools/image/ImageBrightnessContrast'),
  'image-sharpen': () => import('../tools/image/ImageSharpen'),
  'passport-photo': () => import('../tools/image/PassportPhotoMaker'),
  'ocr-extractor': () => import('../tools/image/OcrExtractor'),
  'pdf-to-text': () => import('../tools/pdf/PdfToText'),
  'pdf-insert-image': () => import('../tools/pdf/PdfInsertImage'),
  'xml-to-json': () => import('../tools/developer/XmlToJson'),
  'json-to-xml': () => import('../tools/developer/JsonToXml'),
  'base85': () => import('../tools/developer/Base85'),
  'json-tree-viewer': () => import('../tools/developer/JsonTreeViewer'),
  'csv-splitter': () => import('../tools/developer/CsvSplitter'),
  'csv-sorter': () => import('../tools/developer/CsvSorter'),
  'search-replace': () => import('../tools/text/SearchReplace'),
  'text-joiner': () => import('../tools/text/TextJoiner'),
  'unicode-lookup': () => import('../tools/text/UnicodeLookup'),
  'line-numberer': () => import('../tools/text/LineNumberer'),
  'dice-roller': () => import('../tools/text/DiceRoller'),
  'coin-flipper': () => import('../tools/text/CoinFlipper'),
  'random-picker': () => import('../tools/text/RandomPicker'),
  'calorie-tdee': () => import('../tools/calculators/CalorieTdee'),
  'retirement-planner': () => import('../tools/calculators/RetirementPlanner'),
  'savings-goal': () => import('../tools/calculators/SavingsGoal'),
  'shoe-size': () => import('../tools/calculators/ShoeSizeConverter'),
  'image-to-ascii': () => import('../tools/image/ImageToAscii'),
  'image-edge-detect': () => import('../tools/image/ImageEdgeDetect'),
  'image-median-filter': () => import('../tools/image/ImageMedianFilter'),
  'image-posterize': () => import('../tools/image/ImagePosterize'),
  'pdf-insert-text': () => import('../tools/pdf/PdfInsertText'),
  'css-specificity': () => import('../tools/developer/CssSpecificity'),
  'json-path': () => import('../tools/developer/JsonPath'),
  'csv-to-sql': () => import('../tools/developer/CsvToSql'),
  'uuid-v7': () => import('../tools/developer/UuidV7'),
  'html-print-preview': () => import('../tools/developer/HtmlPrintPreview'),
  'rot13': () => import('../tools/text/Rot13'),
  'nato-phonetic': () => import('../tools/text/NatoPhonetic'),
  'pig-latin': () => import('../tools/text/PigLatin'),
  'word-scramble': () => import('../tools/text/WordScramble'),
  'password-strength': () => import('../tools/text/PasswordStrength'),
  'aspect-ratio': () => import('../tools/calculators/AspectRatio'),
  'pregnancy-due-date': () => import('../tools/calculators/PregnancyDueDate'),
  'blood-type': () => import('../tools/calculators/BloodTypeCompatibility'),
  'date-add-subtract': () => import('../tools/calculators/DateAddSubtract'),
  'team-generator': () => import('../tools/text/TeamGenerator'),
  'bingo-card': () => import('../tools/text/BingoCard'),
  'number-base': () => import('../tools/text/NumberBaseConverter'),
  'emoji-picker': () => import('../tools/text/EmojiPicker'),
  'random-quote': () => import('../tools/text/RandomQuote'),
};

export function prefetchTool(id: string) { loaderById[id]?.(); }
