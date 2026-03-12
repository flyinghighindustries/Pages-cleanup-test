import * as React from "react";
import type { RichTextNode, RichTextV2 } from "../types/yext";

const FORMAT = {
  BOLD: 1,
  ITALIC: 2,
  UNDERLINE: 4,
};

function hasFormat(node: RichTextNode, flag: number): boolean {
  return typeof node.format === "number" && (node.format & flag) === flag;
}

function getSafeUrl(url?: string): string | undefined {
  if (!url) return undefined;
  return url.startsWith("http") || url.startsWith("mailto:") || url.startsWith("tel:") ? url : `https://${url}`;
}

function renderChildren(children?: RichTextNode[]): React.ReactNode {
  return children?.map((child, index) => <React.Fragment key={index}>{renderNode(child)}</React.Fragment>) ?? null;
}

function renderNode(node: RichTextNode): React.ReactNode {
  const { type, tag, text, children } = node;

  if (type === "linebreak" || tag === "br") {
    return <br />;
  }

  if (type === "text") {
    let content: React.ReactNode = text ?? "";
    if (hasFormat(node, FORMAT.BOLD)) content = <strong>{content}</strong>;
    if (hasFormat(node, FORMAT.ITALIC)) content = <em>{content}</em>;
    if (hasFormat(node, FORMAT.UNDERLINE)) content = <u>{content}</u>;
    return content;
  }

  if (type === "link") {
    const href = getSafeUrl(node.url);
    if (!href) return renderChildren(children);
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-80">
        {renderChildren(children)}
      </a>
    );
  }

  if (tag === "ul") {
    return <ul className="mb-4 list-disc pl-6 text-slate-700">{renderChildren(children)}</ul>;
  }

  if (tag === "ol") {
    return <ol className="mb-4 list-decimal pl-6 text-slate-700">{renderChildren(children)}</ol>;
  }

  if (tag === "li") {
    return <li className="mb-1">{renderChildren(children)}</li>;
  }

  if (type === "paragraph" || tag === "p") {
    return <p className="mb-4 leading-7 text-slate-700">{renderChildren(children)}</p>;
  }

  const Tag = (tag || "div") as keyof JSX.IntrinsicElements;
  return <Tag>{renderChildren(children)}</Tag>;
}

export interface RichTextContentProps {
  content?: RichTextV2;
  className?: string;
}

const RichTextContent = ({ content, className }: RichTextContentProps) => {
  const root = content?.json?.root;
  if (!root) return null;

  return <div className={className}>{renderNode(root)}</div>;
};

export default RichTextContent;
