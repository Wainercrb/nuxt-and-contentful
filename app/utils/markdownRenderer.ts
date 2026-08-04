import MarkdownIt from 'markdown-it'

// A single shared instance avoids re-parsing the ruleset on every render call.
const markdownIt = new MarkdownIt({
  html: false,
  linkify: true,
})

export function renderMarkdown(markdown: string): string {
  if (!markdown) return ''
  return markdownIt.render(markdown)
}
