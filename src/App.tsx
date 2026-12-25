import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import SearchPage from './pages/SearchPage';
import NotFound from './pages/NotFound';
import AudiencePage from './pages/AudiencePage';
import TypePage from './pages/TypePage';
import ToolLayout from './components/ToolLayout';
import { getTool } from './registry/tools';
import ImageResizer from './tools/image/ImageResizer';
import ImageCompressor from './tools/image/ImageCompressor';
import ImageRotator from './tools/image/ImageRotator';
import JpgToPng from './tools/image/JpgToPng';
import PdfMerger from './tools/pdf/PdfMerger';
import ImageToPdf from './tools/pdf/ImageToPdf';
import JsonFormatter from './tools/developer/JsonFormatter';
import Base64Tool from './tools/developer/Base64Tool';
import HashGenerator from './tools/developer/HashGenerator';
import UuidGenerator from './tools/developer/UuidGenerator';
import PasswordGenerator from './tools/developer/PasswordGenerator';
import EmiCalculator from './tools/calculators/EmiCalculator';
import WordCounter from './tools/text/WordCounter';
import CaseConverter from './tools/text/CaseConverter';
import QrGenerator from './tools/qr/QrGenerator';
import ImageFlipper from './tools/image/ImageFlipper';
import ImageBorder from './tools/image/ImageBorder';
import ImageColorExtractor from './tools/image/ImageColorExtractor';
import ImageSplitter from './tools/image/ImageSplitter';
import ImagePixelator from './tools/image/ImagePixelator';
import PdfSplitter from './tools/pdf/PdfSplitter';
import PdfPageExtractor from './tools/pdf/PdfPageExtractor';
import PdfPageRotator from './tools/pdf/PdfPageRotator';
import PdfMetadataViewer from './tools/pdf/PdfMetadataViewer';
import UrlEncoder from './tools/developer/UrlEncoder';
import HtmlEntityTool from './tools/developer/HtmlEntityTool';
import JwtDecoder from './tools/developer/JwtDecoder';
import RegexTester from './tools/developer/RegexTester';
import UnixTimestampConverter from './tools/developer/UnixTimestampConverter';
import ColorCodeConverter from './tools/developer/ColorCodeConverter';
import CsvToJson from './tools/developer/CsvToJson';
import JsonToCsv from './tools/developer/JsonToCsv';
import RandomNumberGenerator from './tools/developer/RandomNumberGenerator';
import CompoundInterest from './tools/calculators/CompoundInterest';
import PercentageCalculator from './tools/calculators/PercentageCalculator';
import AgeCalculator from './tools/calculators/AgeCalculator';
import DateDifference from './tools/calculators/DateDifference';
import TemperatureConverter from './tools/calculators/TemperatureConverter';
import TextSorter from './tools/text/TextSorter';
import DuplicateLineRemover from './tools/text/DuplicateLineRemover';
import TextReverser from './tools/text/TextReverser';
import LoremIpsum from './tools/text/LoremIpsum';
import ImageStretcher from './tools/image/ImageStretcher';
import CollageMaker from './tools/image/CollageMaker';
import FaviconGenerator from './tools/image/FaviconGenerator';
import ImageWatermark from './tools/image/ImageWatermark';
import ImageFormatConverter from './tools/image/ImageFormatConverter';
import ImageComparison from './tools/image/ImageComparison';
import PdfWatermark from './tools/pdf/PdfWatermark';
import PdfPageNumbering from './tools/pdf/PdfPageNumbering';
import JsonDiff from './tools/developer/JsonDiff';
import XmlFormatter from './tools/developer/XmlFormatter';
import SqlFormatter from './tools/developer/SqlFormatter';
import MarkdownEditor from './tools/developer/MarkdownEditor';
import TextDiff from './tools/developer/TextDiff';
import CronGenerator from './tools/developer/CronGenerator';
import SvgPreviewer from './tools/developer/SvgPreviewer';
import HtmlFormatter from './tools/developer/HtmlFormatter';
import HtmlLivePreview from './tools/developer/HtmlLivePreview';
import LoanCalculator from './tools/calculators/LoanCalculator';
import SimpleInterest from './tools/calculators/SimpleInterest';
import GstCalculator from './tools/calculators/GstCalculator';
import DiscountCalculator from './tools/calculators/DiscountCalculator';
import ProfitLoss from './tools/calculators/ProfitLoss';
import UnitConverter from './tools/calculators/UnitConverter';
import WorkingDays from './tools/calculators/WorkingDays';
import NumberToWords from './tools/text/NumberToWords';
import RandomNameGenerator from './tools/text/RandomNameGenerator';
import Stopwatch from './tools/text/Stopwatch';
import ImageCropper from './tools/image/ImageCropper';
import ImageStitcher from './tools/image/ImageStitcher';
import ImageMetadataViewer from './tools/image/ImageMetadataViewer';
import ImageToBase64 from './tools/image/ImageToBase64';
import GradientGenerator from './tools/image/GradientGenerator';
import PdfPageReorder from './tools/pdf/PdfPageReorder';
import PdfPageDelete from './tools/pdf/PdfPageDelete';
import PdfInsertBlankPage from './tools/pdf/PdfInsertBlankPage';
import JsonSchemaGenerator from './tools/developer/JsonSchemaGenerator';
import UrlParser from './tools/developer/UrlParser';
import CssFormatter from './tools/developer/CssFormatter';
import CssMinifier from './tools/developer/CssMinifier';
import ApiRequestBuilder from './tools/developer/ApiRequestBuilder';
import CsvViewer from './tools/developer/CsvViewer';
import SalaryCalculator from './tools/calculators/SalaryCalculator';
import IncomeTaxCalculator from './tools/calculators/IncomeTaxCalculator';
import TimeZoneConverter from './tools/calculators/TimeZoneConverter';
import CountdownTimer from './tools/calculators/CountdownTimer';
import WorldClock from './tools/calculators/WorldClock';
import YouTubeThumbnailMaker from './tools/image/YouTubeThumbnailMaker';
import InstagramPostResizer from './tools/image/InstagramPostResizer';
import InstagramStoryResizer from './tools/image/InstagramStoryResizer';
import InstagramGridSplitter from './tools/image/InstagramGridSplitter';
import SrtToVtt from './tools/text/SrtToVtt';
import ColorPicker from './tools/text/ColorPicker';
import YamlFormatter from './tools/developer/YamlFormatter';
import YamlToJson from './tools/developer/YamlToJson';
import JsonToYaml from './tools/developer/JsonToYaml';
import ExcelToCsv from './tools/developer/ExcelToCsv';
import CsvToExcel from './tools/developer/CsvToExcel';
import JsonToExcel from './tools/developer/JsonToExcel';
import CsvEditor from './tools/developer/CsvEditor';
import CsvMerger from './tools/developer/CsvMerger';
import CsvCleaner from './tools/developer/CsvCleaner';
import HtmlToMarkdown from './tools/developer/HtmlToMarkdown';
import JsonSchemaValidator from './tools/developer/JsonSchemaValidator';
import PdfSignature from './tools/pdf/PdfSignature';
import BarcodeGenerator from './tools/qr/BarcodeGenerator';
import VttToSrt from './tools/text/VttToSrt';
import SubtitleEditor from './tools/text/SubtitleEditor';
import TextToImageQuote from './tools/text/TextToImageQuote';
import LineCounter from './tools/text/LineCounter';
import MorseCode from './tools/text/MorseCode';
import BinaryText from './tools/text/BinaryText';
import SlugGenerator from './tools/text/SlugGenerator';
import ImageAnnotation from './tools/image/ImageAnnotation';
import BmiCalculator from './tools/calculators/BmiCalculator';
import GpaCalculator from './tools/calculators/GpaCalculator';
import PercentageChange from './tools/calculators/PercentageChange';
import ImageToAvif from './tools/image/ImageToAvif';
import FaviconToIco from './tools/image/FaviconToIco';
import ImageGrayscale from './tools/image/ImageGrayscale';
import ImageSepia from './tools/image/ImageSepia';
import ImageBlur from './tools/image/ImageBlur';
import PdfToImage from './tools/pdf/PdfToImage';
import PdfThumbnail from './tools/pdf/PdfThumbnail';
import JsonToTypescript from './tools/developer/JsonToTypescript';
import Base32 from './tools/developer/Base32';
import HexText from './tools/developer/HexText';
import CidrCalculator from './tools/developer/CidrCalculator';
import TextEncrypt from './tools/text/TextEncrypt';
import WordFrequency from './tools/text/WordFrequency';
import LevenshteinDistance from './tools/text/Levenshtein';
import TextToSpeech from './tools/text/TextToSpeech';
import SpeechToText from './tools/text/SpeechToText';
import RomanNumerals from './tools/text/RomanNumerals';
import TipCalculator from './tools/calculators/TipCalculator';
import FuelCost from './tools/calculators/FuelCost';
import TimeDuration from './tools/calculators/TimeDuration';
import ElectricityBill from './tools/calculators/ElectricityBill';
import RandomColor from './tools/text/RandomColor';
import CreditCardValidator from './tools/text/CreditCardValidator';
import IsbnValidator from './tools/text/IsbnValidator';

import ImageInvert from './tools/image/ImageInvert';
import ImageBrightnessContrast from './tools/image/ImageBrightnessContrast';
import ImageSharpen from './tools/image/ImageSharpen';
import PassportPhotoMaker from './tools/image/PassportPhotoMaker';
import OcrExtractor from './tools/image/OcrExtractor';
import PdfToText from './tools/pdf/PdfToText';
import PdfInsertImage from './tools/pdf/PdfInsertImage';
import XmlToJson from './tools/developer/XmlToJson';
import JsonToXml from './tools/developer/JsonToXml';
import Base85 from './tools/developer/Base85';
import JsonTreeViewer from './tools/developer/JsonTreeViewer';
import CsvSplitter from './tools/developer/CsvSplitter';
import CsvSorter from './tools/developer/CsvSorter';
import SearchReplace from './tools/text/SearchReplace';
import TextJoiner from './tools/text/TextJoiner';
import UnicodeLookup from './tools/text/UnicodeLookup';
import LineNumberer from './tools/text/LineNumberer';
import DiceRoller from './tools/text/DiceRoller';
import CoinFlipper from './tools/text/CoinFlipper';
import RandomPicker from './tools/text/RandomPicker';
import CalorieTdee from './tools/calculators/CalorieTdee';
import RetirementPlanner from './tools/calculators/RetirementPlanner';
import SavingsGoal from './tools/calculators/SavingsGoal';
import ShoeSizeConverter from './tools/calculators/ShoeSizeConverter';

import ImageToAscii from './tools/image/ImageToAscii';
import ImageEdgeDetect from './tools/image/ImageEdgeDetect';
import ImageMedianFilter from './tools/image/ImageMedianFilter';
import ImagePosterize from './tools/image/ImagePosterize';
import PdfInsertText from './tools/pdf/PdfInsertText';
import CssSpecificity from './tools/developer/CssSpecificity';
import JsonPath from './tools/developer/JsonPath';
import CsvToSql from './tools/developer/CsvToSql';
import UuidV7 from './tools/developer/UuidV7';
import HtmlPrintPreview from './tools/developer/HtmlPrintPreview';
import Rot13 from './tools/text/Rot13';
import NatoPhonetic from './tools/text/NatoPhonetic';
import PigLatin from './tools/text/PigLatin';
import WordScramble from './tools/text/WordScramble';
import PasswordStrength from './tools/text/PasswordStrength';
import AspectRatio from './tools/calculators/AspectRatio';
import PregnancyDueDate from './tools/calculators/PregnancyDueDate';
import BloodTypeCompatibility from './tools/calculators/BloodTypeCompatibility';
import DateAddSubtract from './tools/calculators/DateAddSubtract';
import TeamGenerator from './tools/text/TeamGenerator';
import BingoCard from './tools/text/BingoCard';
import NumberBaseConverter from './tools/text/NumberBaseConverter';
import EmojiPicker from './tools/text/EmojiPicker';
import RandomQuote from './tools/text/RandomQuote';

const toolComponents: Record<string, React.ComponentType> = {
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

function ToolPage() {
  const { toolId } = useParams();
  const meta = getTool(toolId || '');
  const Comp = toolComponents[toolId || ''];
  if (!meta || !Comp) return <NotFound />;
  return <ToolLayout meta={meta}><Comp /></ToolLayout>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:categoryId" element={<CategoryPage />} />
        <Route path="/for/:audienceId" element={<AudiencePage />} />
        <Route path="/type/:typeId" element={<TypePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/tools/:toolId" element={<ToolPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
