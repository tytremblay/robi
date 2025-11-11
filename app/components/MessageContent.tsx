import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type MessageContentProps = {
  content: string;
  isUser?: boolean;
};

export const MessageContent = ({ content, isUser = false }: MessageContentProps) => {
  return (
    <div className={`prose prose-sm max-w-none ${isUser ? 'prose-invert' : ''}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Customize heading styles
          h1: ({ node, ...props }) => (
            <h1 className="text-xl font-bold mb-2 mt-4" {...props} />
          ),
          h2: ({ node, ...props }) => (
            <h2 className="text-lg font-bold mb-2 mt-3" {...props} />
          ),
          h3: ({ node, ...props }) => (
            <h3 className="text-base font-bold mb-1 mt-2" {...props} />
          ),
          // Customize paragraph styles
          p: ({ node, ...props }) => (
            <p className="mb-2 last:mb-0" {...props} />
          ),
          // Customize list styles
          ul: ({ node, ...props }) => (
            <ul className="list-disc list-inside mb-2 space-y-1" {...props} />
          ),
          ol: ({ node, ...props }) => (
            <ol className="list-decimal list-inside mb-2 space-y-1" {...props} />
          ),
          li: ({ node, ...props }) => (
            <li className="ml-2" {...props} />
          ),
          // Customize code styles
          code: ({ node, inline, className, children, ...props }: any) => {
            return inline ? (
              <code
                className={`px-1.5 py-0.5 rounded text-sm font-mono ${
                  isUser ? 'bg-indigo-700' : 'bg-gray-200'
                }`}
                {...props}
              >
                {children}
              </code>
            ) : (
              <code
                className={`block px-4 py-2 rounded-lg text-sm font-mono overflow-x-auto ${
                  isUser ? 'bg-indigo-700' : 'bg-gray-200'
                }`}
                {...props}
              >
                {children}
              </code>
            );
          },
          pre: ({ node, ...props }) => (
            <pre className="mb-2 overflow-x-auto" {...props} />
          ),
          // Customize link styles
          a: ({ node, ...props }) => (
            <a
              className={`underline ${isUser ? 'text-indigo-200' : 'text-indigo-600'} hover:opacity-80`}
              target="_blank"
              rel="noopener noreferrer"
              {...props}
            />
          ),
          // Customize blockquote styles
          blockquote: ({ node, ...props }) => (
            <blockquote
              className={`border-l-4 pl-4 italic my-2 ${
                isUser ? 'border-indigo-400' : 'border-gray-400'
              }`}
              {...props}
            />
          ),
          // Customize table styles
          table: ({ node, ...props }) => (
            <div className="overflow-x-auto mb-2">
              <table className="min-w-full border-collapse" {...props} />
            </div>
          ),
          th: ({ node, ...props }) => (
            <th
              className={`border px-3 py-2 font-bold ${
                isUser ? 'border-indigo-400 bg-indigo-700' : 'border-gray-300 bg-gray-100'
              }`}
              {...props}
            />
          ),
          td: ({ node, ...props }) => (
            <td
              className={`border px-3 py-2 ${
                isUser ? 'border-indigo-400' : 'border-gray-300'
              }`}
              {...props}
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

