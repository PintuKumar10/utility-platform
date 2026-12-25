import { useState } from 'react';

const CATEGORIES: Record<string, string[]> = {
  'Smileys': ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '😉', '😍', '🥰', '😘', '😗', '😙', '😚', '🤗', '🤩', '🤔', '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮', '🥵', '🥶', '😵', '🤯', '🤠', '🥳', '😎', '🤓', '🧐', '😕', '😟', '🙁', '😮', '😯', '😲', '😳', '🥺', '😦', '😧', '😨', '😰', '😥', '😢', '😭', '😱', '😖', '😣', '😞', '😓', '😩', '😫', '🥱', '😤', '😡', '😠', '🤬', '😈', '👿', '💀', '💩'],
  'Gestures': ['👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '👇', '☝️', '👋', '🤚', '🖐️', '✋', '🖖', '👏', '🙌', '👐', '🤲', '🙏', '✍️', '💪', '🦾', '🖕', '🤝'],
  'Hearts': ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟'],
  'Animals': ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞', '🐜', '🦗', '🕷️'],
  'Food': ['🍎', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍒', '🍑', '🥝', '🍅', '🥥', '🥑', '🍆', '🥔', '🥕', '🌽', '🌶️', '🥒', '🥬', '🍔', '🍟', '🍕', '🌭', '🥪', '🌮', '🌯', '🥙', '🍜', '🍝', '🍣', '🍱', '🍤', '🍚', '🍛', '☕', '🍵', '🍺', '🍷', '🍰', '🎂', '🍪', '🍫', '🍩', '🍦'],
  'Objects': ['⌚', '📱', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '💾', '💿', '📀', '📷', '📹', '🎥', '📺', '📻', '🎙️', '⏰', '⌛', '📡', '🔋', '🔌', '💡', '🔍', '📖', '📚', '📝', '✏️', '✒️', '🖊️', '📌', '📎', '🔒', '🔓', '🔑', '🔨', '🪓', '⛏️', '🛠️', '⚙️', '🔧', '🔩', '💰', '💳', '💎', '🎁'],
  'Nature': ['🌍', '🌎', '🌏', '🌕', '🌙', '⭐', '🌟', '✨', '⚡', '🔥', '💧', '🌊', '🌈', '☀️', '⛅', '☁️', '🌧️', '⛈️', '❄️', '🌪️', '🌫️', '🌲', '🌳', '🌴', '🌱', '🌿', '☘️', '🍀', '🍁', '🍂', '🍃', '🌺', '🌻', '🌹', '🌷', '🌸'],
};

export default function EmojiPicker() {
  const [cat, setCat] = useState('Smileys');
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (emoji: string) => {
    try { await navigator.clipboard.writeText(emoji); setCopied(emoji); setTimeout(() => setCopied(null), 1200); } catch {}
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {Object.keys(CATEGORIES).map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-3 py-1.5 rounded-lg text-sm ${cat === c ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-8 sm:grid-cols-12 lg:grid-cols-16 gap-1">
        {CATEGORIES[cat].map((emoji, i) => (
          <button key={i} onClick={() => copy(emoji)}
            className="p-2 text-2xl rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">
            {emoji}
          </button>
        ))}
      </div>
      {copied && (
        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-sm text-center">
          Copied "{copied}" to clipboard
        </div>
      )}
    </div>
  );
}
