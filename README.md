# Agent Skills POC

A collection of skills following the [Agent Skills specification](https://agentskills.io/specification) for AI agents.

## 🎯 What is Agent Skills?

Agent Skills is a standardized format for defining reusable capabilities that AI agents can discover and execute. Each skill is defined in a `SKILL.md` file with:

- **YAML frontmatter** with metadata (name, description, license, etc.)
- **Step-by-step instructions** for the agent to follow
- **Examples** showing inputs and expected outputs
- **Edge cases** and error handling guidance

## 📁 Project Structure

```
agent-skills-poc/
├── calculator/
│   ├── SKILL.md              # Arithmetic operations skill
│   └── scripts/
│       └── calculate.sh      # Helper script for calculations
├── text-processor/
│   ├── SKILL.md              # Text manipulation skill
│   └── scripts/
│       └── process_text.sh   # Helper script for text operations
├── data-validator/
│   ├── SKILL.md              # Data validation skill
│   └── references/
│       ├── VALIDATION_RULES.md  # Detailed validation rules
│       └── EXAMPLES.md          # Comprehensive examples
├── get-current-date/
│   ├── SKILL.md              # Current date retrieval skill
│   └── scripts/
│       └── get_date.js       # Node.js script to get current date
└── README.md
```

## 🚀 Available Skills

### 1. Calculator

**Name:** `calculator`  
**Category:** Math  
**Description:** Performs basic arithmetic operations including addition, subtraction, multiplication, and division.

**Use when:**

- User needs mathematical calculations
- Arithmetic operations are required
- Keywords: "calculate", "add", "subtract", "multiply", "divide"

**Location:** [`calculator/SKILL.md`](./calculator/SKILL.md)

### 2. Text Processor

**Name:** `text-processor`  
**Category:** Text  
**Description:** Performs text manipulation operations including case conversion, text reversal, and word counting.

**Use when:**

- Text transformation is needed
- Case conversion required (uppercase, lowercase, capitalize)
- Text analysis needed (word count, reverse)
- Keywords: "convert", "uppercase", "lowercase", "capitalize", "reverse", "count words"

**Location:** [`text-processor/SKILL.md`](./text-processor/SKILL.md)

### 3. Data Validator

**Name:** `data-validator`  
**Category:** Validation  
**Description:** Validates data against specified rules including required fields, email format, and numeric type checks.

**Use when:**

- Form data needs validation
- Data integrity verification required
- Email format validation needed
- Keywords: "validate", "check data", "verify", "required fields"

**Location:** [`data-validator/SKILL.md`](./data-validator/SKILL.md)

### 4. Get Current Date

**Name:** `get-current-date`  
**Category:** Utility  
**Description:** Retrieves the current date in YYYY-MM-DD format using a Node.js script.

**Use when:**

- User asks for today's date
- Current date is needed for logging, timestamps, or records
- Keywords: "what's today's date", "current date", "today", "what day is it"

**Location:** [`get-current-date/SKILL.md`](./get-current-date/SKILL.md)

## 📖 How to Use These Skills

### For AI Agents

1. **Discover** skills by reading the `SKILL.md` files
2. **Match** user requests to skill descriptions
3. **Follow** the step-by-step instructions in each skill
4. **Reference** examples and edge cases as needed
5. **Execute** using available tools (Read, Bash, etc.)

### For Humans

1. Browse the skill directories
2. Read the `SKILL.md` files to understand capabilities
3. Use the helper scripts in `scripts/` directories for quick execution
4. Reference the `references/` directories for detailed documentation

## 🛠️ Helper Scripts

Some skills include optional helper scripts for direct execution:

### Calculator Script

```bash
# Make script executable (first time only)
chmod +x calculator/scripts/calculate.sh

# Usage examples
./calculator/scripts/calculate.sh add 10 5        # Output: Result: 15
./calculator/scripts/calculate.sh multiply 7 8    # Output: Result: 56
./calculator/scripts/calculate.sh divide 100 4    # Output: Result: 25
```

### Text Processor Script

```bash
# Make script executable (first time only)
chmod +x text-processor/scripts/process_text.sh

# Usage examples
./text-processor/scripts/process_text.sh uppercase "hello world"
./text-processor/scripts/process_text.sh capitalize "the quick brown fox"
./text-processor/scripts/process_text.sh wordcount "how many words are here"
./text-processor/scripts/process_text.sh reverse "hello"
```

### Get Current Date Script

```bash
# Make script executable (first time only)
chmod +x get-current-date/scripts/get_date.js

# Usage example
node get-current-date/scripts/get_date.js    # Output: 2026-01-12
```

## 📝 Creating New Skills

To add a new skill following the specification:

### 1. Create Directory Structure

```bash
mkdir my-skill
cd my-skill
```

### 2. Create SKILL.md with Frontmatter

```markdown
---
name: my-skill
description: Clear description of what this skill does and when to use it.
license: MIT
metadata:
  author: your-name
  version: "1.0"
  category: utility
---

# My Skill

[Detailed instructions here]
```

### 3. Add Instructions

Include:

- **When to Use**: Trigger conditions and keywords
- **Instructions**: Step-by-step process
- **Examples**: Input/output examples
- **Edge Cases**: Error handling and special scenarios

### 4. Optional: Add Supporting Files

```bash
mkdir scripts      # Helper scripts
mkdir references   # Detailed documentation
mkdir assets       # Templates, diagrams, data files
```

## 🔍 Specification Compliance

This project follows the [Agent Skills specification](https://agentskills.io/specification):

✅ **Directory structure**: Each skill in its own directory  
✅ **SKILL.md format**: YAML frontmatter + markdown body  
✅ **Name field**: Lowercase, alphanumeric with hyphens  
✅ **Description field**: Clear, keyword-rich descriptions  
✅ **License field**: Specified for each skill  
✅ **Metadata**: Author, version, category included  
✅ **Body content**: Step-by-step instructions with examples  
✅ **Optional directories**: Scripts and references where helpful

## 🎨 Design Principles

1. **Clarity**: Instructions are clear and unambiguous
2. **Completeness**: All edge cases and errors are documented
3. **Examples**: Multiple examples show expected behavior
4. **Modularity**: Each skill is independent and focused
5. **Discoverability**: Rich descriptions help agents find relevant skills

## 📄 License

All skills in this repository are licensed under MIT unless otherwise specified in the individual skill's frontmatter.

## 🤝 Contributing

To contribute a new skill:

1. Follow the Agent Skills specification
2. Create a new directory with `SKILL.md`
3. Include clear instructions and examples
4. Add helper scripts if beneficial
5. Update this README with your skill

## 📚 Resources

- [Agent Skills Specification](https://agentskills.io/specification)
- [Agent Skills Website](https://agentskills.io)

---

**Note:** These skills are designed to be read and executed by AI agents. The markdown format allows agents to understand capabilities and follow instructions to accomplish tasks.
