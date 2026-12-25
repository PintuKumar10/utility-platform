import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import SearchPage from './pages/SearchPage';
import NotFound from './pages/NotFound';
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
        <Route path="/search" element={<SearchPage />} />
        <Route path="/tools/:toolId" element={<ToolPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
