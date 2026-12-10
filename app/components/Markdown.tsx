import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";

type Props = {
  markdown: string;
  /** "owner/repo", used to resolve relative links and images */
  repoFullName: string;
  branch: string;
};

const ABSOLUTE = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

// Renders a GitHub README on the site. Raw HTML is allowed (READMEs use it
// for images) but sanitised. Relative paths are pointed back at GitHub, and
// the README's own H1 is demoted so the page keeps a single H1.
export function Markdown({ markdown, repoFullName, branch }: Props) {
  const urlTransform = (url: string, key: string): string => {
    if (!url || url.startsWith("#") || ABSOLUTE.test(url)) {
      return defaultUrlTransform(url);
    }
    const clean = url.replace(/^\.?\//, "");
    const base =
      key === "src"
        ? `https://raw.githubusercontent.com/${repoFullName}/${branch}/`
        : `https://github.com/${repoFullName}/blob/${branch}/`;
    return defaultUrlTransform(base + clean);
  };

  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none prose-img:rounded-lg prose-pre:text-sm prose-headings:font-bold">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize]}
        urlTransform={urlTransform}
        components={{
          h1: ({ node, ...props }) => <h2 {...props} />,
          a: ({ node, href, ...props }) => {
            const external = !!href && /^https?:/i.test(href);
            return (
              <a
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                {...props}
              />
            );
          },
          // eslint-disable-next-line @next/next/no-img-element
          img: ({ node, alt, ...props }) => (
            <img alt={alt ?? ""} loading="lazy" decoding="async" {...props} />
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
