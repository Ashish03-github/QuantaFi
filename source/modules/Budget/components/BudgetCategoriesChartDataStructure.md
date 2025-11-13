# Budget Categories Chart - API Data Structure

## Expected API Response Structure

This document describes the expected data structure for the Budget Categories Chart API endpoint.

### Endpoint
`GET /auth/category-wise-spent?month={month}&year={year}`  
OR  
`GET /auth/category-wise-spent?startDate={startDate}&endDate={endDate}`

### Response Format

```typescript
interface CategoryExpenditureResponse {
  success: boolean;
  message: string;
  data: CategoryExpenditure[];
}

interface CategoryExpenditure {
  category: string;           // Category name (e.g., "Groceries", "Utilities")
  categoryId: string;         // Unique category identifier (e.g., "groceries_001")
  budgeted: number;           // Budgeted amount for this category (e.g., 1000)
  totalSpent: number;         // Actual amount spent (e.g., 750)
  ids: string[];              // Array of expense IDs in this category (e.g., ["exp1", "exp2"])
}
```

### Example Response

```json
{
  "success": true,
  "message": "Category expenditure data retrieved successfully",
  "data": [
    {
      "category": "Groceries",
      "categoryId": "groceries_001",
      "budgeted": 1000,
      "totalSpent": 750,
      "ids": ["exp1", "exp2", "exp3"]
    },
    {
      "category": "Utilities",
      "categoryId": "utilities_001",
      "budgeted": 500,
      "totalSpent": 450,
      "ids": ["exp4", "exp5"]
    },
    {
      "category": "Shopping",
      "categoryId": "shopping_001",
      "budgeted": 800,
      "totalSpent": 760,
      "ids": ["exp6", "exp7"]
    },
    {
      "category": "Entertainment",
      "categoryId": "entertainment_001",
      "budgeted": 400,
      "totalSpent": 450,
      "ids": ["exp8", "exp9"]
    }
  ]
}
```

### Color Coding Rules

The frontend calculates colors based on the percentage:
- **Green (#4ED28B)**: `(totalSpent / budgeted) * 100 < 80%`
- **Yellow (#FFD700)**: `80% <= (totalSpent / budgeted) * 100 <= 100%`
- **Red (#FF6B6B)**: `(totalSpent / budgeted) * 100 > 100%`

### Filter Parameters

- **Month-based**: `month` (string, full month name like "January") and `year` (number)
- **Date range**: `startDate` (ISO string: "YYYY-MM-DD") and `endDate` (ISO string: "YYYY-MM-DD")

### Multi-Month Periods (6 months, 1 year)

For multi-month periods, the API should:
1. Aggregate data across all months in the range
2. Sum `totalSpent` values for common categories
3. Sum `budgeted` values for common categories
4. Merge `ids` arrays

Example: If fetching last 6 months, aggregate all expenses for each category across those 6 months.

