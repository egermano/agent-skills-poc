# Markdown Quick Reference Guide

## Basic Syntax

### Headings
```markdown
# H1 - Main Title
## H2 - Section
### H3 - Subsection
#### H4 - Sub-subsection
```

### Text Formatting
```markdown
**bold text**
*italic text*
***bold and italic***
`inline code`
~~strikethrough~~
```

### Lists

#### Unordered Lists
```markdown
- Item 1
- Item 2
  - Nested item 2.1
  - Nested item 2.2
- Item 3
```

#### Ordered Lists
```markdown
1. First item
2. Second item
3. Third item
```

### Links and Images
```markdown
[Link text](https://example.com)
[Link with title](https://example.com "Title on hover")
![Alt text for image](image-url.png)
```

### Code Blocks

#### Inline Code
```markdown
Use `const variable = value;` for inline code.
```

#### Fenced Code Blocks
````markdown
```javascript
function example() {
  console.log("Hello, world!");
}
```
````

### Blockquotes
```markdown
> This is a blockquote
> It can span multiple lines
>
> And have multiple paragraphs
```

### Horizontal Rules
```markdown
---
or
***
or
___
```

### Tables
```markdown
| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |

Alignment:
| Left | Center | Right |
|:-----|:------:|------:|
| L1   | C1     | R1    |
```

## Advanced Syntax

### Task Lists
```markdown
- [x] Completed task
- [ ] Incomplete task
- [ ] Another task
```

### Footnotes
```markdown
Here's a sentence with a footnote[^1].

[^1]: This is the footnote content.
```

### Definition Lists
```markdown
Term 1
: Definition 1

Term 2
: Definition 2a
: Definition 2b
```

### Emoji (GitHub Flavored Markdown)
```markdown
:smile: :rocket: :thumbsup:
```

## Best Practices

### Document Structure
1. Start with a clear H1 title
2. Use H2 for main sections
3. Use H3 for subsections
4. Don't skip heading levels

### Code Examples
- Always specify language for syntax highlighting
- Include comments for complex code
- Show expected output when relevant
- Keep examples concise but complete

### Formatting
- Use blank lines to separate sections
- Indent nested lists with 2 or 4 spaces
- Use consistent list markers (- or *)
- Add alt text to all images

### Links
- Use descriptive link text (not "click here")
- Verify all links work
- Use relative links for internal documentation

### Tables
- Keep tables simple and readable
- Use alignment for better presentation
- Consider lists for simple data

## Common Pitfalls

### Avoid
- Mixing heading styles (#, ##, ===, ---)
- Forgetting blank lines around code blocks
- Using HTML when markdown suffices
- Inconsistent indentation
- Missing language tags on code blocks
- Overly complex tables

### Do
- Use consistent formatting throughout
- Test all code examples
- Preview rendered markdown
- Keep lines under 80-100 characters when possible
- Use semantic markup
