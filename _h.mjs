import { parseFrontmatter } from './src/book/frontmatter.js'
import { segmentBody, collectCitations, linkCitations, firstHeading } from './src/book/markdown.js'

const show = (label, v) => console.log('\n=== ' + label + ' ===\n' + JSON.stringify(v, null, 1))

// 1. CRLF frontmatter
show('crlf frontmatter', parseFrontmatter('---\r\nchapter: creation\r\nlens: physical\r\ndepth: core\r\ncites: [a, b]\r\nstatus: placeholder\r\n---\r\n\r\nBody line one.\r\nBody line two.\r\n'))

// 2. no frontmatter
show('no frontmatter', parseFrontmatter('# Bibliography\n\nText'))

// 3. missing closing fence
show('unterminated frontmatter', parseFrontmatter('---\nchapter: creation\nlens: physical\n\nBody.'))

// 4. body starting with thematic break
show('body starts with hr', parseFrontmatter('---\n\nSome prose here\n\n---\n\nMore prose'))

// 4b. frontmatter with a --- inside a quoted value
show('reordered/blank-first frontmatter', parseFrontmatter('\n---\nchapter: creation\n---\nBody'))

// 5. nested fences
const nested = ['Intro.', '', '````markdown', '```', '> [!reflect]', '> hidden', '```', '````', '', 'Outro [@wright2003].'].join('\n')
show('nested fences segments', segmentBody(nested).map((s) => ({ t: s.type, k: s.kind, n: s.name, text: s.text })))
show('nested fences citations', collectCitations(nested))
show('nested fences linkCitations', linkCitations(nested))

// 6. simple fence
const mixed = ['```', 'code', '```', '', 'Cite [@wright2003].'].join('\n')
show('simple fence citations', collectCitations(mixed))

// 7. widget indented in a list
show('indented widget', segmentBody('- item\n  :::print-profile\n').map((s) => s.type))

// 8. callout with a bare > line
show('callout blankline', segmentBody('> [!reflect]\n>\n> second para').map((s) => ({ t: s.type, text: s.text })))

// 9. two callouts adjacent
show('adjacent callouts', segmentBody('> [!reflect]\n> a\n> [!note]\n> b').map((s) => ({ t: s.type, k: s.kind, text: s.text })))

// 10. firstHeading
show('firstHeading crlf', firstHeading('## Title\r\n\r\nx'))
show('firstHeading in fence', firstHeading('```sh\n# not a heading\n```\n\n## Real'))

// 11. dedupe order
show('citation dedupe order', collectCitations('a [@b] c [@a] d [@b]'))

// 12. widget right after callout
show('callout then widget no blank', segmentBody('> [!reflect]\n> a\n:::print-profile').map((s) => ({ t: s.type, n: s.name, text: s.text })))

// 13. unterminated fence
show('unterminated fence link', linkCitations('```\nx\n\n[@key] after'))
show('unterminated fence collect', collectCitations('```\nx\n\n[@key] after'))

// 14. blockquote following a callout separated by blank line
show('callout then quote', segmentBody('> [!reflect]\n> a\n\n> plain quote').map((s) => ({ t: s.type, k: s.kind, text: s.text })))

// 15. fence inside a callout
show('fence inside callout', segmentBody('> [!note]\n> ```\n> :::print-profile\n> ```\n\nAfter :::print-profile line\n\n:::print-profile').map((s) => ({ t: s.type, n: s.name, text: s.text })))

// 16. a markdown table row starting with > ? no. A quoted citation numbering check
const b = 'Text [@one].\n\n> [!reflect]\n> quoted [@two]\n\nMore [@one] and [@three].'
show('numbering body order', collectCitations(b))
show('segments', segmentBody(b).map((s) => ({ t: s.type, text: s.text })))
