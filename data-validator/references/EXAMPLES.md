# Data Validation Examples

This document provides comprehensive examples of data validation scenarios.

## User Registration Form

### Valid User Data

```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "age": 25,
  "country": "USA"
}
```

**Validation Rules:**
- Required: `username`, `email`
- Email format: `email`
- Numeric: `age`

**Result:** ✅ All validations pass

### Missing Required Field

```json
{
  "email": "john@example.com",
  "age": 25
}
```

**Validation Rules:**
- Required: `username`, `email`

**Result:** ❌ Validation fails
- Error: `Field 'username' is required`

### Invalid Email Format

```json
{
  "username": "johndoe",
  "email": "not-an-email",
  "age": 25
}
```

**Validation Rules:**
- Required: `username`, `email`
- Email format: `email`

**Result:** ❌ Validation fails
- Error: `Field 'email' must be a valid email address`

### Invalid Numeric Type

```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "age": "25"
}
```

**Validation Rules:**
- Numeric: `age`

**Result:** ❌ Validation fails
- Error: `Field 'age' must be a number`

## Contact Form

### Valid Contact Data

```json
{
  "name": "Jane Smith",
  "email": "jane.smith@company.com",
  "subject": "Inquiry",
  "message": "I would like more information."
}
```

**Validation Rules:**
- Required: `name`, `email`, `message`
- Email format: `email`

**Result:** ✅ All validations pass

### Multiple Validation Errors

```json
{
  "name": "",
  "email": "invalid",
  "subject": "Inquiry"
}
```

**Validation Rules:**
- Required: `name`, `email`, `message`
- Email format: `email`

**Result:** ❌ Validation fails with multiple errors:
1. `Field 'name' is required`
2. `Field 'email' must be a valid email address`
3. `Field 'message' is required`

## E-commerce Order

### Valid Order Data

```json
{
  "customerEmail": "customer@example.com",
  "items": 3,
  "totalAmount": 99.99,
  "shippingAddress": "123 Main St"
}
```

**Validation Rules:**
- Required: `customerEmail`, `items`, `totalAmount`
- Email format: `customerEmail`
- Numeric: `items`, `totalAmount`

**Result:** ✅ All validations pass

### Mixed Type Errors

```json
{
  "customerEmail": "customer@example.com",
  "items": "3",
  "totalAmount": "99.99"
}
```

**Validation Rules:**
- Numeric: `items`, `totalAmount`

**Result:** ❌ Validation fails:
1. `Field 'items' must be a number`
2. `Field 'totalAmount' must be a number`

## Employee Record

### Valid Employee Data

```json
{
  "employeeId": 1001,
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice.johnson@company.com",
  "department": "Engineering",
  "salary": 75000
}
```

**Validation Rules:**
- Required: `employeeId`, `firstName`, `lastName`, `email`
- Email format: `email`
- Numeric: `employeeId`, `salary`

**Result:** ✅ All validations pass

### Optional Field Handling

```json
{
  "employeeId": 1002,
  "firstName": "Bob",
  "lastName": "Smith",
  "email": "bob.smith@company.com"
}
```

**Validation Rules:**
- Required: `employeeId`, `firstName`, `lastName`, `email`
- Email format: `email`
- Numeric: `employeeId`, `salary`

**Result:** ✅ Validation passes
- Note: `salary` is not required, so its absence doesn't cause an error
- Note: `department` is not in any validation rules, so it's ignored

## Edge Cases

### Empty String vs Null

```json
{
  "field1": "",
  "field2": null,
  "field3": "value"
}
```

**Validation Rules:**
- Required: `field1`, `field2`, `field3`

**Result:** ❌ Validation fails:
1. `Field 'field1' is required` (empty string)
2. `Field 'field2' is required` (null value)

### Zero Values

```json
{
  "quantity": 0,
  "price": 0.00,
  "discount": "0"
}
```

**Validation Rules:**
- Numeric: `quantity`, `price`, `discount`

**Result:** ❌ Partial validation failure:
- `quantity`: ✅ Pass (0 is a valid number)
- `price`: ✅ Pass (0.00 is a valid number)
- `discount`: ❌ Fail (`"0"` is a string, not a number)

### Complex Email Addresses

```json
{
  "email1": "user+tag@example.com",
  "email2": "first.last@sub.domain.com",
  "email3": "user@domain.co.uk"
}
```

**Validation Rules:**
- Email format: `email1`, `email2`, `email3`

**Result:** ✅ All pass (these are valid email formats)

### Invalid Email Variations

```json
{
  "email1": "@example.com",
  "email2": "user@",
  "email3": "user",
  "email4": "user @example.com",
  "email5": "user@@example.com"
}
```

**Validation Rules:**
- Email format: `email1`, `email2`, `email3`, `email4`, `email5`

**Result:** ❌ All fail validation:
1. `Field 'email1' must be a valid email address` (missing local part)
2. `Field 'email2' must be a valid email address` (missing domain)
3. `Field 'email3' must be a valid email address` (missing @ and domain)
4. `Field 'email4' must be a valid email address` (contains space)
5. `Field 'email5' must be a valid email address` (multiple @ symbols)
