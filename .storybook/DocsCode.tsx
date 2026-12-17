import type { ComponentProps } from 'react';
import { CodeOrSourceMdx, Source, type SourceProps } from '@storybook/addon-docs/blocks';

/** Source defaults also apply to standalone MDX pages without an attached story. */
export function DocsSource(props: SourceProps) {
  return <Source {...props} dark={props.dark ?? true} />;
}

/** Preserve inline code; render fenced Markdown with Storybook's dark syntax theme. */
export function DocsCode({ className, children }: ComponentProps<typeof CodeOrSourceMdx>) {
  if (typeof children !== 'string' || (!className && !/[\n\r]/.test(children))) {
    return <CodeOrSourceMdx className={className}>{children}</CodeOrSourceMdx>;
  }
  const language = (className?.match(/(?:^|\s)language-([\w-]+)/)?.[1] ?? 'text') as SourceProps['language'];
  return <Source code={children} language={language} format={false} dark />;
}
