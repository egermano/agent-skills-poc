# Validation Rules Reference

This document provides detailed technical reference for data validation rules.

## Rule Types

### Required Field Validation

**Purpose:** Ensures that specified fields are present and contain non-empty values.

**Implementation:**
```
For each field in requiredFields:
  1. Check if field exists in data object
  2. Check if value is not null
  3. Check if value is not undefined
  4. Check if value is not empty string ("")
  5. If any check fails, add error
```

**Pass Conditions:**
- Field exists in data
- Value is not null, undefined, or empty string
- For strings: whitespace-only strings may be considered invalid (implementation-specific)

**Fail Conditions:**
- Field does not exist
- Field value is null
- Field value is undefined
- Field value is empty string

### Email Format Validation

**Purpose:** Validates that email fields contain properly formatted email addresses.

**Email Format Requirements:**
- Must contain exactly one @ symbol
- Local part (before @) must have at least one character
- Domain part (after @) must have at least one character
- Domain must contain at least one dot (.)
- Must have characters after the final dot (TLD)

**Regex Pattern:**
```regex
^[^\s@]+@[^\s@]+\.[^\s@]+$
```

**Valid Examples:**
- `user@example.com`
- `john.doe@company.co.uk`
- `test+tag@domain.com`
- `user123@test-domain.org`

**Invalid Examples:**
- `@example.com` (missing local part)
- `user@` (missing domain)
- `user` (missing @ and domain)
- `user@domain` (missing TLD)
- `user @example.com` (contains space)
- `user@@example.com` (multiple @ symbols)

### Numeric Type Validation

**Purpose:** Ensures that specified fields contain numeric values (not string representations).

**Implementation:**
```
For each field in numericFields:
  1. Check if field exists in data
  2. Check if typeof value === 'number'
  3. If not a number, add error
```

**Pass Conditions:**
- Field value is of type `number`
- Includes: integers, floats, negative numbers, zero
- Examples: `0`, `42`, `-10`, `3.14`, `1e5`

**Fail Conditions:**
- Field value is a string (even if it contains digits)
- Field value is null or undefined
- Field value is NaN (implementation-specific)
- Examples: `"123"`, `"3.14"`, `null`, `undefined`

## Validation Order

Recommended order of validation:

1. **Required field validation** - Check presence first
2. **Type validation** - Verify data types
3. **Format validation** - Check specific formats (email, phone, etc.)
4. **Business rule validation** - Apply domain-specific rules

## Error Reporting

### Error Message Format

Each validation error should include:
- **Field name**: The field that failed validation
- **Error message**: Clear description of what went wrong

**Template:**
```
Field '[field_name]' [error_description]
```

**Examples:**
- `Field 'email' is required`
- `Field 'email' must be a valid email address`
- `Field 'age' must be a number`

### Multiple Errors

When multiple validation errors occur:
- Report all errors, not just the first one
- Group errors by field if helpful
- Maintain consistent ordering

## Edge Cases

### Empty Strings vs Null/Undefined

- **Empty string (`""`)**: Fails required field validation
- **Null**: Fails required field validation
- **Undefined**: Fails required field validation

### Whitespace

- **Whitespace-only strings**: Should be treated as empty (implementation-specific)
- **Leading/trailing whitespace**: May be trimmed before validation (implementation-specific)

### Zero Values

- **Numeric zero (`0`)**: Valid number, passes numeric validation
- **String zero (`"0"`)**: Invalid for numeric validation (it's a string)

### Optional Fields

- Fields not listed in any validation rules are ignored
- Fields listed in validation rules but not present in data:
  - If in `requiredFields`: Error
  - If only in `emailFields` or `numericFields`: No error (field is optional)

## Validation Context

### When to Validate

- Form submissions
- API request payloads
- User input processing
- Data imports
- Before database operations

### Validation Scope

- **Field-level**: Validate individual fields
- **Cross-field**: Validate relationships between fields (e.g., end date after start date)
- **Business rules**: Apply domain-specific constraints

## Best Practices

1. **Validate early**: Check data as soon as it enters the system
2. **Fail fast**: Return all errors at once, don't make users fix one at a time
3. **Clear messages**: Provide actionable error messages
4. **Consistent rules**: Apply the same validation rules consistently
5. **Document rules**: Keep validation rules documented and accessible
6. **Test edge cases**: Include tests for boundary conditions and edge cases
