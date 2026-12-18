import type { ComponentPropsWithoutRef } from "react";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import { Callout } from "@/components/blog/callout";
import { CodeBlock } from "@/components/blog/code-block";

type MdxComponentMap = NonNullable<MDXRemoteProps["components"]>;

function MdxLink({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) {
  const isExternal = /^https?:\/\//.test(href);

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

function MdxTable({ children, ...props }: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="scrollbar-thin -mx-1 my-7 overflow-x-auto px-1">
      <table {...props}>{children}</table>
    </div>
  );
}

/**
 * Component map handed to MDXRemote. Created per render so no shared
 * mutable state is kept between requests.
 */
export function getMdxComponents(): MdxComponentMap {
  return {
    Callout,
    pre: CodeBlock,
    a: MdxLink,
    table: MdxTable,
  };
}
