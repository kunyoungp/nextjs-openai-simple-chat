import { useState, useRef, useEffect } from 'react';

export default function ChatInput({
  status,
  onSubmit,
  stop,
}: {
  status: string;
  onSubmit: (text: string) => void;
  stop?: () => void;
}) {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [text]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() === '' || status !== 'ready') return;
    onSubmit(text);
    setText('');
  };

  const isStreaming = status === 'streaming' || status === 'submitted';

  const charCount = text.length;
  const isNearLimit = charCount > 4000;
  const isAtLimit = charCount >= 5000;

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="relative flex items-end gap-2 p-3 border rounded-2xl bg-background shadow-lg focus-within:ring-2 focus-within:ring-primary/20">
        <textarea
          ref={textareaRef}
          className="flex-1 bg-transparent outline-none resize-none max-h-32 min-h-[24px] placeholder:text-muted-foreground"
          placeholder="Message..."
          disabled={status !== 'ready'}
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          rows={1}
          maxLength={5000}
        />

        {isStreaming && stop ? (
          <button
            type="button"
            onClick={stop}
            className="flex-shrink-0 p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
            aria-label="Stop generating"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <rect x="6" y="6" width="12" height="12" rx="1" />
            </svg>
          </button>
        ) : (
          <button
            type="submit"
            disabled={text.trim() === '' || status !== 'ready'}
            className="flex-shrink-0 p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Send message"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        )}
      </div>

      {/* Character Counter */}
      {text.length > 0 && (
        <div className="flex justify-end mt-1 px-2">
          <span
            className={`text-xs transition-colors ${
              isAtLimit ? 'text-destructive font-semibold' :
              isNearLimit ? 'text-yellow-600 dark:text-yellow-500' :
              'text-muted-foreground'
            }`}
            data-testid="character-counter"
          >
            {charCount.toLocaleString()} / 5,000 characters
          </span>
        </div>
      )}
    </form>
  );
}
