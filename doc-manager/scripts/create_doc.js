#!/usr/bin/env node

/**
 * Documentation Manager Script
 * Creates or updates markdown documentation files
 */

const fs = require('fs');
const path = require('path');

/**
 * Creates a new documentation file with basic structure
 * @param {string} title - Document title
 * @param {string} outputPath - Path where the file will be created
 * @param {Object} options - Additional options for the document
 */
function createDocumentation(title, outputPath, options = {}) {
  const {
    description = '',
    sections = [],
    includeTableOfContents = false,
    addCodeExamples = true
  } = options;

  let content = `# ${title}\n\n`;

  if (description) {
    content += `${description}\n\n`;
  }

  if (includeTableOfContents && sections.length > 0) {
    content += `## Table of Contents\n\n`;
    sections.forEach((section, index) => {
      content += `${index + 1}. [${section.title}](#${section.title.toLowerCase().replace(/\s+/g, '-')})\n`;
    });
    content += '\n';
  }

  sections.forEach(section => {
    content += `## ${section.title}\n\n`;
    content += `${section.content}\n\n`;

    if (addCodeExamples && section.codeExample) {
      content += `### Example\n\n`;
      content += '```' + (section.language || 'javascript') + '\n';
      content += section.codeExample + '\n';
      content += '```\n\n';
    }
  });

  // Ensure directory exists
  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Write file
  fs.writeFileSync(outputPath, content, 'utf8');
  console.log(`✓ Documentation created: ${outputPath}`);
}

/**
 * Updates existing documentation by appending new sections
 * @param {string} filePath - Path to existing documentation file
 * @param {Array} newSections - Array of sections to add
 */
function updateDocumentation(filePath, newSections) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  let content = fs.readFileSync(filePath, 'utf8');

  newSections.forEach(section => {
    content += `\n## ${section.title}\n\n`;
    content += `${section.content}\n`;

    if (section.codeExample) {
      content += `\n### Example\n\n`;
      content += '```' + (section.language || 'javascript') + '\n';
      content += section.codeExample + '\n';
      content += '```\n';
    }
  });

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`✓ Documentation updated: ${filePath}`);
}

// Example usage
if (require.main === module) {
  const exampleDoc = {
    title: 'API Documentation',
    outputPath: './docs/api.md',
    options: {
      description: 'Complete API reference for our application.',
      includeTableOfContents: true,
      sections: [
        {
          title: 'Authentication',
          content: 'All API requests require authentication using JWT tokens.',
          codeExample: `const response = await fetch('/api/data', {
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN_HERE'
  }
});`,
          language: 'javascript'
        },
        {
          title: 'Rate Limiting',
          content: 'API requests are limited to 100 requests per minute per user.',
          codeExample: `# Check rate limit headers
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640000000`,
          language: 'http'
        }
      ]
    }
  };

  createDocumentation(
    exampleDoc.title,
    exampleDoc.outputPath,
    exampleDoc.options
  );
}

module.exports = { createDocumentation, updateDocumentation };
