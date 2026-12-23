import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";

interface MarkdownRendererProps {
  content: string;
}

const components: Components = {
  h1: ({ children }) => (
    <h1 className="mb-4 mt-6 text-xl font-bold tracking-tight text-slate-900 first:mt-0">
      {children}
    </h1>
  ),

  h2: ({ children }) => (
    <h2 className="mb-3 mt-6 text-lg font-semibold tracking-tight text-slate-900 first:mt-0">
      {children}
    </h2>
  ),

  h3: ({ children }) => (
    <h3 className="mb-2 mt-5 text-base font-semibold text-slate-800 first:mt-0">
      {children}
    </h3>
  ),

  p: ({ children }) => (
    <p className="mb-3 text-[13px] leading-7 text-slate-700 last:mb-0 sm:text-sm">
      {children}
    </p>
  ),

  strong: ({ children }) => (
    <strong className="font-semibold text-slate-900">{children}</strong>
  ),

  em: ({ children }) => <em className="italic text-slate-700">{children}</em>,

  ul: ({ children }) => (
    <ul className="mb-4 ml-5 list-disc space-y-2 text-[13px] leading-7 text-slate-700 sm:text-sm">
      {children}
    </ul>
  ),

  ol: ({ children }) => (
    <ol className="mb-4 ml-5 list-decimal space-y-2 text-[13px] leading-7 text-slate-700 sm:text-sm">
      {children}
    </ol>
  ),

  li: ({ children }) => <li className="pl-1">{children}</li>,

  blockquote: ({ children }) => (
    <blockquote className="my-4 border-l-4 border-blue-300 bg-blue-50/60 px-4 py-3 text-[13px] leading-7 text-slate-600 sm:text-sm">
      {children}
    </blockquote>
  ),

  hr: () => <hr className="my-5 border-slate-200" />,

  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-blue-600 underline decoration-blue-300 underline-offset-4 hover:text-blue-700"
    >
      {children}
    </a>
  ),

  table: ({ children }) => (
    <div className="my-4 w-full overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full min-w-105 border-collapse text-left text-xs sm:text-sm">
        {children}
      </table>
    </div>
  ),

  thead: ({ children }) => (
    <thead className="bg-slate-100 text-slate-800">{children}</thead>
  ),

  tbody: ({ children }) => (
    <tbody className="divide-y divide-slate-200">{children}</tbody>
  ),

  tr: ({ children }) => (
    <tr className="divide-x divide-slate-200">{children}</tr>
  ),

  th: ({ children }) => (
    <th className="whitespace-nowrap px-4 py-3 font-semibold">{children}</th>
  ),

  td: ({ children }) => (
    <td className="px-4 py-3 align-top leading-6 text-slate-600">{children}</td>
  ),

  pre: ({ children }) => (
    <pre className="my-4 overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs leading-6 text-slate-100">
      {children}
    </pre>
  ),

  code: ({ className, children, ...props }) => {
    const isCodeBlock = Boolean(className);

    return (
      <code
        className={
          isCodeBlock
            ? "font-mono text-xs text-slate-100"
            : "rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-blue-700"
        }
        {...props}
      >
        {children}
      </code>
    );
  },
};

const MarkdownRenderer = ({ content }: MarkdownRendererProps) => {
  return (
    <div className="min-w-0 wrap-break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSanitize]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
