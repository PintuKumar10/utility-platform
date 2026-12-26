import { useState } from 'react';

const QUOTES = [
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: 'Innovation distinguishes between a leader and a follower.', author: 'Steve Jobs' },
  { text: 'Life is what happens when you\'re busy making other plans.', author: 'John Lennon' },
  { text: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
  { text: 'It is during our darkest moments that we must focus to see the light.', author: 'Aristotle' },
  { text: 'Do not go where the path may lead, go instead where there is no path and leave a trail.', author: 'Ralph Waldo Emerson' },
  { text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', author: 'Winston Churchill' },
  { text: 'In the middle of difficulty lies opportunity.', author: 'Albert Einstein' },
  { text: 'The only impossible journey is the one you never begin.', author: 'Tony Robbins' },
  { text: 'What we think, we become.', author: 'Buddha' },
  { text: 'It always seems impossible until it\'s done.', author: 'Nelson Mandela' },
  { text: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt' },
  { text: 'Your time is limited, so don\'t waste it living someone else\'s life.', author: 'Steve Jobs' },
  { text: 'The way to get started is to quit talking and begin doing.', author: 'Walt Disney' },
  { text: 'Don\'t watch the clock; do what it does. Keep going.', author: 'Sam Levenson' },
  { text: 'The best and most beautiful things in the world cannot be seen or even touched — they must be felt with the heart.', author: 'Helen Keller' },
  { text: 'Whether you think you can or you think you can\'t, you\'re right.', author: 'Henry Ford' },
  { text: 'The journey of a thousand miles begins with one step.', author: 'Lao Tzu' },
  { text: 'That which does not kill us makes us stronger.', author: 'Friedrich Nietzsche' },
  { text: 'Live as if you were to die tomorrow. Learn as if you were to live forever.', author: 'Mahatma Gandhi' },
];

export default function RandomQuote() {
  const [quote, setQuote] = useState<{ text: string; author: string } | null>(null);

  const pick = () => {
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  };
  const [copied, setCopied] = useState(false);
  const copy = async () => { if (quote) { try { await navigator.clipboard.writeText(`"${quote.text}" — ${quote.author}`); setCopied(true); setTimeout(()=>setCopied(false),1500); } catch {} } };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={pick} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Random quote</button>
        {quote && <button onClick={copy} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">{copied ? '✓ Copied' : 'Copy'}</button>}
      </div>
      {quote && (
        <blockquote className="p-6 rounded-lg bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500">
          <p className="text-lg italic leading-relaxed">"{quote.text}"</p>
          <footer className="mt-3 text-sm text-slate-600 dark:text-slate-400">— {quote.author}</footer>
        </blockquote>
      )}
    </div>
  );
}
