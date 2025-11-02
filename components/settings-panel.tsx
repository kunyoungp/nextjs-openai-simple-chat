import { useState } from 'react';
import { useTheme } from './theme-provider';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  selectedModel: string;
  onModelChange: (model: string) => void;
  systemPrompt: string;
  onSystemPromptChange: (prompt: string) => void;
  onExportConversation: (format: 'json' | 'markdown' | 'txt') => void;
  onClearAllConversations: () => void;
}

const AVAILABLE_MODELS = [
  { id: 'gpt-4o', name: 'GPT-4o', description: 'Most capable, multimodal flagship model' },
  { id: 'gpt-4o-mini', name: 'GPT-4o Mini', description: 'Affordable, fast small model' },
  { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'Previous generation flagship' },
  { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: 'Fast, inexpensive model' },
];

export default function SettingsPanel({
  isOpen,
  onClose,
  selectedModel,
  onModelChange,
  systemPrompt,
  onSystemPromptChange,
  onExportConversation,
  onClearAllConversations,
}: SettingsPanelProps) {
  const { theme, toggleTheme } = useTheme();
  const [editedSystemPrompt, setEditedSystemPrompt] = useState(systemPrompt);

  if (!isOpen) return null;

  const handleSaveSystemPrompt = () => {
    onSystemPromptChange(editedSystemPrompt);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/50"
        onClick={onClose}
      />

      {/* Settings Panel */}
      <div className="fixed right-0 top-0 z-50 h-full w-96 bg-card border-l border-border overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Settings</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-accent transition-colors"
              aria-label="Close settings"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Theme Toggle */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-3">Appearance</h3>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {theme === 'dark' ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  )}
                </svg>
                <span className="text-sm font-medium">
                  {theme === 'dark' ? 'Dark' : 'Light'} Mode
                </span>
              </div>
              <button
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  theme === 'dark' ? 'bg-primary' : 'bg-muted-foreground/30'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Model Selection */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-3">Model</h3>
            <div className="space-y-2">
              {AVAILABLE_MODELS.map((model) => (
                <button
                  key={model.id}
                  onClick={() => onModelChange(model.id)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedModel === model.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted hover:bg-accent'
                  }`}
                >
                  <div className="font-medium">{model.name}</div>
                  <div className={`text-xs ${
                    selectedModel === model.id
                      ? 'text-primary-foreground/80'
                      : 'text-muted-foreground'
                  }`}>
                    {model.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* System Prompt */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-3">System Prompt</h3>
            <textarea
              value={editedSystemPrompt}
              onChange={(e) => setEditedSystemPrompt(e.target.value)}
              className="w-full p-3 bg-muted rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
              rows={4}
              placeholder="Enter custom system prompt..."
            />
            <button
              onClick={handleSaveSystemPrompt}
              className="mt-2 w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
            >
              Save System Prompt
            </button>
          </div>

          {/* Export Options */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-3">Export Conversation</h3>
            <div className="space-y-2">
              <button
                onClick={() => onExportConversation('json')}
                className="w-full px-4 py-2 bg-muted hover:bg-accent rounded-lg transition-colors text-sm font-medium text-left"
              >
                Export as JSON
              </button>
              <button
                onClick={() => onExportConversation('markdown')}
                className="w-full px-4 py-2 bg-muted hover:bg-accent rounded-lg transition-colors text-sm font-medium text-left"
              >
                Export as Markdown
              </button>
              <button
                onClick={() => onExportConversation('txt')}
                className="w-full px-4 py-2 bg-muted hover:bg-accent rounded-lg transition-colors text-sm font-medium text-left"
              >
                Export as Text
              </button>
            </div>
          </div>

          {/* Danger Zone */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-destructive">Danger Zone</h3>
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to clear all conversations? This cannot be undone.')) {
                  onClearAllConversations();
                }
              }}
              className="w-full px-4 py-2 bg-destructive/10 text-destructive hover:bg-destructive/20 rounded-lg transition-colors text-sm font-medium"
            >
              Clear All Conversations
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
