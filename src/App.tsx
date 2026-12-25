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
