import ReactMarkdown from 'react-markdown';

interface MarkdownMessageProps {
  content: string;
}

export default function MarkdownMessage({ content }: MarkdownMessageProps) {
  return (
    <ReactMarkdown
      className="prose prose-sm max-w-none break-words"
      components={{
        // Custom code block styling
        code({ node, inline, className, children, ...props }: any) {
          const match = /language-(\w+)/.exec(className || '');
          const language = match ? match[1] : '';

          if (!inline) {
            return (
              <div className="relative my-2">
                {language && (
                  <div className="absolute top-0 right-0 px-2 py-1 text-xs bg-muted rounded-bl text-muted-foreground">
                    {language}
                  </div>
                )}
                <pre className="bg-muted p-3 rounded-lg overflow-x-auto">
                  <code className={className} {...props}>
                    {children}
                  </code>
                </pre>
              </div>
            );
          }

          return (
            <code className="bg-muted px-1.5 py-0.5 rounded text-sm" {...props}>
              {children}
            </code>
          );
        },
        // Custom link styling
        a({ node, children, ...props }: any) {
          return (
            <a
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
              {...props}
            >
              {children}
            </a>
          );
        },
        // Custom list styling
        ul({ node, children, ...props }: any) {
          return (
            <ul className="list-disc list-inside my-2 space-y-1" {...props}>
              {children}
            </ul>
          );
        },
        ol({ node, children, ...props }: any) {
          return (
            <ol className="list-decimal list-inside my-2 space-y-1" {...props}>
              {children}
            </ol>
          );
        },
        // Custom heading styling
        h1({ node, children, ...props }: any) {
          return (
            <h1 className="text-2xl font-bold mt-4 mb-2" {...props}>
              {children}
            </h1>
          );
        },
        h2({ node, children, ...props }: any) {
          return (
            <h2 className="text-xl font-bold mt-3 mb-2" {...props}>
              {children}
            </h2>
          );
        },
        h3({ node, children, ...props }: any) {
          return (
            <h3 className="text-lg font-bold mt-2 mb-1" {...props}>
              {children}
            </h3>
          );
        },
        // Custom blockquote styling
        blockquote({ node, children, ...props }: any) {
          return (
            <blockquote className="border-l-4 border-primary/30 pl-4 my-2 italic" {...props}>
              {children}
            </blockquote>
          );
        },
        // Custom paragraph styling
        p({ node, children, ...props }: any) {
          return (
            <p className="mb-2 last:mb-0" {...props}>
              {children}
            </p>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
