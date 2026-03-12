import * as React from "react";
import { Gallery, Item } from "react-photoswipe-gallery";
import type { RichTextNode, RichTextV2 } from "../types/yext";

const FORMAT = {
  BOLD: 1,
  ITALIC: 2,
  UNDERLINE: 4,
  STRIKETHROUGH: 8,
};

function hasFormat(node: RichTextNode, flag: number) {
  const format = typeof node.format === "number" ? node.format : 0;
  return (format & flag) === flag;
}

function renderTextNode(node: RichTextNode, key: React.Key) {
  let content: React.ReactNode = node.text ?? "";

  if (hasFormat(node, FORMAT.BOLD)) content = <strong>{content}</strong>;
  if (hasFormat(node, FORMAT.ITALIC)) content = <em>{content}</em>;
  if (hasFormat(node, FORMAT.UNDERLINE)) content = <span className="underline">{content}</span>;
  if (hasFormat(node, FORMAT.STRIKETHROUGH)) content = <span className="line-through">{content}</span>;

  if (node.type === "linebreak") return <br key={key} />;
  return <React.Fragment key={key}>{content}</React.Fragment>;
}

function getImageFromNode(node: RichTextNode) {
  const url =
    (typeof node.src === "string" && node.src) ||
    (typeof node.url === "string" && node.url) ||
    ((node.image as { url?: string } | undefined)?.url) ||
    ((node.fields as {
      image?: { url?: string };
      asset?: { url?: string };
      file?: { url?: string };
      media?: { url?: string };
    } | undefined)?.image?.url) ||
    ((node.fields as { asset?: { url?: string } } | undefined)?.asset?.url) ||
    ((node.fields as { file?: { url?: string } } | undefined)?.file?.url) ||
    ((node.fields as { media?: { url?: string } } | undefined)?.media?.url);

  if (!url) return null;

  const width =
    (typeof node.width === "number" && node.width) ||
    ((node.image as { width?: number } | undefined)?.width) ||
    ((node.fields as {
      image?: { width?: number };
      asset?: { width?: number };
      file?: { width?: number };
    } | undefined)?.image?.width) ||
    ((node.fields as { asset?: { width?: number } } | undefined)?.asset?.width) ||
    ((node.fields as { file?: { width?: number } } | undefined)?.file?.width);
  const height =
    (typeof node.height === "number" && node.height) ||
    ((node.image as { height?: number } | undefined)?.height) ||
    ((node.fields as {
      image?: { height?: number };
      asset?: { height?: number };
      file?: { height?: number };
    } | undefined)?.image?.height) ||
    ((node.fields as { asset?: { height?: number } } | undefined)?.asset?.height) ||
    ((node.fields as { file?: { height?: number } } | undefined)?.file?.height);
  const alt =
    (typeof node.alt === "string" && node.alt) ||
    (typeof node.title === "string" && node.title) ||
    ((node.fields as { alt?: string; title?: string } | undefined)?.alt) ||
    ((node.fields as { alt?: string; title?: string } | undefined)?.title) ||
    "Image";

  return { url, width, height, alt };
}

function renderChildren(children: RichTextNode[] = [], ctx?: { inTableCell?: boolean }) {
  return children.map((child, index) => renderNode(child, index, ctx));
}

function renderNode(
  node: RichTextNode,
  key: React.Key,
  ctx: { inTableCell?: boolean } = {}
): React.ReactNode {
  if (!node) return null;
  if (node.type === "text") return renderTextNode(node, key);

  if (["image", "upload", "media", "asset"].includes(node.type || "")) {
    const image = getImageFromNode(node);
    if (!image) return null;

    return (
      <span key={key} className="inline-flex max-w-full">
        <Item
          original={image.url}
          thumbnail={image.url}
          width={image.width || 1400}
          height={image.height || 900}
          title={image.alt}
        >
          {({ ref, open }) => (
            <button
              type="button"
              onClick={open}
              className="inline-flex items-start leading-none"
              aria-label="Open image"
            >
              <img
                ref={ref as React.LegacyRef<HTMLImageElement>}
                src={image.url}
                alt={image.alt}
                loading="lazy"
                className="block h-auto max-h-[40px] w-[72px] cursor-zoom-in rounded border border-slate-200 bg-white object-contain transition-opacity hover:opacity-90 sm:max-h-[44px] sm:w-[84px]"
              />
            </button>
          )}
        </Item>
      </span>
    );
  }

  if (node.type === "link") {
    const url =
      (typeof node.url === "string" && node.url) ||
      ((node.fields as { url?: string } | undefined)?.url) ||
      "#";

    return (
      <a
        key={key}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="break-words underline underline-offset-2 hover:opacity-80"
      >
        {renderChildren(node.children, ctx)}
      </a>
    );
  }

  if (node.type === "paragraph") {
    return (
      <p key={key} className={`${ctx.inTableCell ? "mb-0" : "mb-4"} leading-relaxed text-slate-800`}>
        {renderChildren(node.children, ctx)}
      </p>
    );
  }

  if (node.type === "heading") {
    const tag = typeof node.tag === "string" ? node.tag : typeof node.format === "string" ? node.format : "";
    const level = tag.startsWith("h") ? tag : `h${typeof node.format === "number" ? node.format : 2}`;
    const base = "mt-6 mb-3 font-semibold text-slate-950";

    if (level === "h1") return <h1 key={key} className={`${base} text-2xl`}>{renderChildren(node.children, ctx)}</h1>;
    if (level === "h2") return <h2 key={key} className={`${base} text-xl`}>{renderChildren(node.children, ctx)}</h2>;
    if (level === "h3") return <h3 key={key} className={`${base} text-lg`}>{renderChildren(node.children, ctx)}</h3>;
    return <h4 key={key} className={`${base} text-base`}>{renderChildren(node.children, ctx)}</h4>;
  }

  if (node.type === "list") {
    const ListTag = node.listType === "bullet" ? "ul" : "ol";
    return (
      <ListTag
        key={key}
        className={`${node.listType === "bullet" ? "list-disc" : "list-decimal"} mb-4 space-y-2 pl-6 text-slate-800`}
      >
        {renderChildren(node.children, ctx)}
      </ListTag>
    );
  }

  if (node.type === "listitem") return <li key={key}>{renderChildren(node.children, ctx)}</li>;
  if (node.type === "horizontalrule") return <hr key={key} className="my-6 border-slate-200" />;

  if (node.type === "table") {
    return (
      <div key={key} className="my-6">
        <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
          <table className="min-w-[640px] w-full text-left text-sm">
            <tbody>{renderChildren(node.children, ctx)}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">(Kui tabel ei mahu ekraanile, libista horisontaalselt.)</p>
      </div>
    );
  }

  if (node.type === "tablerow") {
    return <tr key={key} className="border-b border-slate-200 last:border-b-0">{renderChildren(node.children, ctx)}</tr>;
  }

  if (node.type === "tablecell") {
    const CellTag = (node.headerState === 1 || node.isHeader === true ? "th" : "td") as keyof JSX.IntrinsicElements;
    return (
      <CellTag
        key={key}
        className={`align-top border-r border-slate-200 px-3 py-2 last:border-r-0 ${
          CellTag === "th" ? "bg-slate-50 font-semibold text-slate-900" : "text-slate-800"
        }`}
      >
        <div className="min-w-[100px]">{renderChildren(node.children, { ...ctx, inTableCell: true })}</div>
      </CellTag>
    );
  }

  if (Array.isArray(node.children)) {
    return <React.Fragment key={key}>{renderChildren(node.children, ctx)}</React.Fragment>;
  }

  return null;
}

export interface ServiceRichTextProps {
  json?: RichTextV2["json"];
}

const ServiceRichText = ({ json }: ServiceRichTextProps) => {
  const nodes = React.useMemo(() => {
    const rootChildren = json?.root?.children;
    return Array.isArray(rootChildren) ? rootChildren : [];
  }, [json]);

  if (!nodes.length) return null;

  return (
    <div className="mt-6">
      <Gallery>
        <div className="leading-relaxed text-slate-800">{nodes.map((node, index) => renderNode(node, index))}</div>
      </Gallery>
    </div>
  );
};

export default ServiceRichText;
