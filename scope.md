# scope.md

## Project Title
Restaurant Ingredient Stock Forecasting Web Prototype

## Objective
Create a UX/UI web prototype for a restaurant inventory forecasting system. The prototype will help restaurant owners or managers forecast ingredient stock requirements in advance, compare multiple forecasting models, identify stockout risks, and generate recommended purchase quantities.

The system should focus on clarity, business usability, and decision support. The prototype does not need to connect to a real database or production ML pipeline, but it must use realistic mock data and show how the system would work in practice.

---

## Core Business Questions
The prototype must help users answer the following questions:

1. Which ingredients are likely to run out soon?
2. When will each ingredient run out?
3. How much should the restaurant reorder?
4. Which forecasting model gives the best result?
5. Which ingredients are overstocked or at risk of waste?
6. Which suppliers may cause stock risk due to long or delayed lead time?

---

## Target Users

### Primary Users
- Restaurant owner
- Restaurant manager
- Purchasing officer
- Inventory staff

### Secondary Users
- Branch manager
- Operations manager
- Data/IT admin

---

## Prototype Type
Create a clickable web prototype using mock data.

Recommended frontend stack:

- React.js or Next.js
- Tailwind CSS
- Chart library such as Recharts, Chart.js, or ECharts
- Mock JSON data stored locally

The prototype should be visually clean, modern, dashboard-oriented, and suitable for presentation to a client.

---

## Visual Design Direction

Use a clean business dashboard style.

### Recommended Style
- White or very light background
- Blue, cyan, or teal as primary accent color
- Soft gray borders
- Rounded cards
- Large KPI numbers
- Simple charts
- Clear risk badges
- Minimal visual clutter

### Status Colors
Use clear color indicators:

| Status | Meaning | Suggested Color |
|---|---|---|
| Normal | Stock level is safe | Green |
| Warning | Stock requires attention | Yellow/Orange |
| Critical | High stockout risk | Red |
| Overstock | Too much stock | Purple/Blue |

---

## Main Navigation
The prototype should include the following menu items:

1. Dashboard
2. Forecasting
3. Model Selection
4. Purchase Recommendation
5. Inventory Movement
6. Supplier Report
7. Alert / Risk Dashboard
8. Settings

For MVP prototype, prioritize these 5 pages:

1. Executive Dashboard
2. Stock Forecast Dashboard
3. Model Selection & Comparison
4. Purchase Recommendation
5. Alert / Risk Dashboard

---

# Page Requirements

---

## 1. Executive Dashboard

### Purpose
Provide a high-level summary of ingredient stock status, forecast demand, purchasing needs, and operational risk.

### Required Filters
- Branch selector: All Branches, Branch A, Branch B, Branch C
- Forecast period selector: Next 7 Days, Next 14 Days, Next 30 Days
- Forecasting model selector: Moving Average, Random Forest, XGBoost

### KPI Cards
Display the following KPI cards:

| KPI | Description | Example Value |
|---|---|---|
| Total Ingredients | Total number of ingredients monitored | 120 |
| Low Stock Items | Ingredients below reorder point | 18 |
| Critical Items | Ingredients expected to run out soon | 7 |
| Recommended Purchase Cost | Estimated total cost of recommended purchase | ฿38,500 |
| Forecast Accuracy | Average model accuracy | 91.1% |
| Overstock Items | Ingredients with excessive stock | 5 |
| Waste Risk Items | Ingredients at risk of expiry or spoilage | 8 |

### Charts
Include the following charts:

1. Forecast Demand Line Chart
   - Actual usage vs forecasted usage
   - Show data for selected period

2. Stock Status Donut Chart
   - Normal
   - Warning
   - Critical
   - Overstock

3. Top 10 Ingredients at Risk Bar Chart
   - Ingredient name
   - Days until stockout

4. Purchase Cost by Category Bar Chart
   - Meat
   - Seafood
   - Vegetable
   - Dry Food
   - Sauce & Seasoning

### Table: Top Ingredients at Risk
Columns:

| Column | Description |
|---|---|
| Ingredient | Ingredient name |
| Category | Ingredient category |
| Current Stock | Current stock quantity |
| Forecast Demand | Expected usage within selected period |
| Days Until Stockout | Number of days before stock runs out |
| Recommended Order Qty | Suggested purchase quantity |
| Status | Normal / Warning / Critical / Overstock |

### Alert Panel
Show short actionable messages, for example:

- Critical: Egg will run out in 4 days. Recommended order: 250 pcs.
- Warning: Vegetable stock is 35% higher than forecast demand.
- Critical: Rice stock will fall below reorder point within 5 days.

---

## 2. Stock Forecast Dashboard

### Purpose
Allow users to inspect forecast results for each ingredient and understand expected usage over time.

### Required Filters
- Branch
- Ingredient category
- Ingredient
- Forecast horizon: 7 / 14 / 30 days
- Forecasting model

### Required Information Elements

| Element | Description |
|---|---|
| Current Stock | Current remaining stock |
| Forecast Demand | Predicted usage over selected horizon |
| Daily Forecast | Forecasted daily usage |
| Days Until Stockout | Estimated number of days before stock reaches zero |
| Safety Stock | Minimum buffer stock |
| Reorder Point | Stock level where reorder should happen |
| Recommended Order Qty | Suggested quantity to order |
| Lead Time | Supplier delivery time |
| Confidence Level | Confidence or reliability of forecast |

### Main Chart
Line chart showing:

- Actual usage
- Forecast usage
- Current stock line
- Reorder point line
- Safety stock line

### Forecast Table
Columns:

| Column | Description |
|---|---|
| Date | Forecast date |
| Ingredient | Ingredient name |
| Forecast Usage | Predicted usage |
| Expected Stock | Projected remaining stock |
| Reorder Point | Reorder threshold |
| Status | Normal / Warning / Critical |

### Ingredient Summary Card
For selected ingredient, show:

- Ingredient name
- Category
- Unit
- Current stock
- Average daily usage
- Forecast demand 7 days
- Forecast demand 14 days
- Forecast demand 30 days
- Days until stockout
- Supplier
- Lead time
- Shelf life

---

## 3. Model Selection & Comparison Page

### Purpose
Allow users to select and compare forecasting models.

The system must support at least 3 forecasting models:

1. Moving Average / Weighted Moving Average
2. Random Forest Regressor
3. XGBoost Regressor or LightGBM Regressor

### Required Controls

| Control | Description |
|---|---|
| Model Dropdown | Select one model to apply |
| Forecast Horizon | 7, 14, or 30 days |
| Training Period | 3 months, 6 months, 12 months |
| Feature Options | Enable/disable promotion, holiday, day of week, menu sales, supplier lead time |
| Run Forecast Button | Generate forecast result |
| Compare Models Button | Compare all models |
| Apply Model Button | Apply selected model to dashboard |

### Model Cards
Each model should have a card showing:

- Model name
- Description
- Strength
- Limitation
- Best use case
- Latest MAE
- Latest RMSE
- Latest MAPE
- Accuracy percentage

### Model Comparison Table
Columns:

| Model | MAE | RMSE | MAPE | Accuracy | Training Time | Recommendation |
|---|---:|---:|---:|---:|---:|---|
| Moving Average | 8.50 | 11.20 | 16.8% | 83.2% | 1 sec | Baseline |
| Random Forest | 5.40 | 7.80 | 10.5% | 89.5% | 8 sec | Good |
| XGBoost | 4.70 | 6.90 | 8.9% | 91.1% | 12 sec | Best |

### Charts
Include:

1. Model Error Comparison Bar Chart
   - MAE, RMSE, MAPE

2. Actual vs Forecast Line Chart
   - Show each model forecast compared with actual usage

3. Feature Importance Chart for Random Forest or XGBoost
   - used_qty_lag_7
   - rolling_mean_7
   - promotion_flag
   - holiday_flag
   - menu_sales_qty
   - current_stock
   - lead_time_days

---

## 4. Purchase Recommendation Page

### Purpose
Convert forecast results into purchase actions.

### Required Filters
- Branch
- Supplier
- Ingredient category
- Priority
- Forecast period

### Required KPI Cards

| KPI | Description |
|---|---|
| Items to Order Today | Count of ingredients that should be ordered |
| Total Estimated Cost | Estimated purchase cost |
| High Priority Items | Critical ingredients |
| Supplier Lead Time Risk | Suppliers with high delay risk |

### Purchase Recommendation Table
Columns:

| Column | Description |
|---|---|
| Ingredient | Ingredient name |
| Category | Ingredient category |
| Current Stock | Current available stock |
| Forecast Demand | Predicted demand |
| Safety Stock | Buffer stock |
| Reorder Point | Reorder threshold |
| Recommended Order Qty | Suggested order quantity |
| Unit Cost | Cost per unit |
| Estimated Cost | Order quantity x unit cost |
| Supplier | Supplier name |
| Lead Time | Delivery days |
| Priority | High / Medium / Low |
| Action | Create PO / Export / Ignore |

### Formula to Display
Show these formulas somewhere in the UI as tooltip or info box:

```text
Reorder Point = Forecast Demand During Lead Time + Safety Stock
```

```text
Recommended Order Qty = Forecast Demand + Safety Stock - Current Stock
```

### Action Buttons
- Generate Purchase Plan
- Export Excel
- Create Purchase Order
- Mark as Reviewed

---

## 5. Alert / Risk Dashboard

### Purpose
Show urgent issues and inventory risks.

### Alert Categories

| Alert Type | Meaning |
|---|---|
| Critical Stock | Ingredient level is critically low |
| Stockout Forecast | Ingredient is predicted to run out soon |
| Overstock | Ingredient stock is excessive |
| Expiry Risk | Ingredient may expire soon |
| Supplier Delay Risk | Supplier may deliver late |
| Forecast Error High | Model forecast error is high |

### Required Elements

1. Alert Summary Cards
   - Critical alerts
   - Warning alerts
   - Overstock alerts
   - Expiry risk alerts

2. Alert List
   Each alert should show:
   - Alert type
   - Ingredient
   - Branch
   - Risk message
   - Recommended action
   - Priority
   - Time generated

3. Risk Matrix
   A simple matrix using:
   - Impact
   - Probability

4. Action Status
   - New
   - In Progress
   - Resolved

---

## 6. Inventory Movement Report

### Purpose
Show daily movement of ingredient stock.

### Required Filters
- Branch
- Date range
- Ingredient category
- Ingredient

### Table Columns

| Column | Description |
|---|---|
| Date | Transaction date |
| Ingredient | Ingredient name |
| Opening Stock | Start-of-day stock |
| Received Qty | Quantity received |
| Used Qty | Quantity consumed |
| Waste Qty | Quantity wasted |
| Adjustment Qty | Manual adjustment |
| Closing Stock | End-of-day stock |
| Unit Cost | Cost per unit |

### Charts
- Stock movement line chart
- Usage trend chart
- Waste quantity chart

---

## 7. Supplier & Lead Time Report

### Purpose
Evaluate supplier reliability and lead time risk.

### Table Columns

| Column | Description |
|---|---|
| Supplier Name | Supplier name |
| Ingredients Supplied | Ingredients supplied by this supplier |
| Average Lead Time | Average delivery duration |
| Delay Rate | Percentage of delayed deliveries |
| Minimum Order Quantity | MOQ |
| Unit Price | Price per unit |
| Reliability Score | Supplier performance score |
| Risk Level | Low / Medium / High |

### KPI Examples
- Supplier A: Average lead time 2 days, delay rate 5%
- Supplier B: Average lead time 4 days, delay rate 18%
- Supplier C: Average lead time 1 day, delay rate 2%

---

# Mock Data Requirements

The prototype should use realistic mock data. Data can be stored as JSON, CSV, or JavaScript objects.

## Dataset Scale

Generate mock data with the following size:

| Item | Suggested Value |
|---|---:|
| Branches | 3 |
| Ingredients | 30-50 |
| Historical Period | 12 months |
| Data Frequency | Daily |
| Approximate Records | 3 branches x 50 ingredients x 365 days = 54,750 rows |

For a lightweight prototype, it is acceptable to generate fewer records but keep the same structure.

---

## Branches

Example branches:

| branch_id | branch_name | location |
|---|---|---|
| B001 | Branch A | Bangkok |
| B002 | Branch B | Nonthaburi |
| B003 | Branch C | Pathum Thani |

---

## Ingredient Master Data

Create a mock ingredient master table.

### Fields

| Field | Type | Description |
|---|---|---|
| ingredient_id | string | Unique ingredient ID |
| ingredient_name | string | Ingredient name |
| category | string | Ingredient category |
| unit | string | Unit of measurement |
| shelf_life_days | number | Shelf life in days |
| default_supplier | string | Supplier ID |
| lead_time_days | number | Delivery lead time |
| unit_cost | number | Cost per unit |
| safety_stock | number | Safety stock |
| reorder_point | number | Reorder point |

### Example Ingredients

| ingredient_id | ingredient_name | category | unit | shelf_life_days | default_supplier | lead_time_days |
|---|---|---|---|---:|---|---:|
| ING001 | Rice | Dry Food | kg | 180 | SUP001 | 2 |
| ING002 | Chicken | Meat | kg | 3 | SUP002 | 1 |
| ING003 | Egg | Fresh Food | pcs | 14 | SUP003 | 1 |
| ING004 | Cooking Oil | Dry Food | liter | 180 | SUP001 | 3 |
| ING005 | Lettuce | Vegetable | kg | 4 | SUP004 | 1 |
| ING006 | Minced Pork | Meat | kg | 3 | SUP002 | 1 |
| ING007 | Shrimp | Seafood | kg | 2 | SUP005 | 1 |
| ING008 | Noodles | Dry Food | kg | 30 | SUP006 | 2 |

### Ingredient Categories

Use these categories:

- Meat
- Seafood
- Vegetable
- Fruit
- Dry Food
- Sauce & Seasoning
- Beverage
- Dairy
- Frozen Food
- Fresh Food

---

## Daily Ingredient Usage Data

Create table or dataset named `ingredient_daily_usage`.

### Fields

| Field | Type | Description |
|---|---|---|
| date | date | Date of record |
| branch_id | string | Branch ID |
| branch_name | string | Branch name |
| ingredient_id | string | Ingredient ID |
| ingredient_name | string | Ingredient name |
| category | string | Ingredient category |
| unit | string | Unit |
| opening_stock | number | Stock at beginning of day |
| received_qty | number | Quantity received during the day |
| used_qty | number | Quantity used during the day |
| waste_qty | number | Quantity wasted/spoiled |
| adjustment_qty | number | Manual stock adjustment |
| closing_stock | number | Stock at end of day |
| unit_cost | number | Cost per unit |
| menu_sales_qty | number | Total related menu sales |
| promotion_flag | number | 1 if promotion exists, otherwise 0 |
| holiday_flag | number | 1 if holiday, otherwise 0 |
| day_of_week | number | Day of week, 0-6 |
| month | number | Month number, 1-12 |
| supplier_id | string | Supplier ID |
| lead_time_days | number | Supplier lead time |
| reorder_point | number | Reorder threshold |
| safety_stock | number | Safety stock |

### Example Records

| date | branch | ingredient | category | unit | opening_stock | received_qty | used_qty | waste_qty | closing_stock | promotion | holiday |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| 2026-01-01 | Branch A | Rice | Dry Food | kg | 120 | 0 | 18 | 0 | 102 | 0 | 1 |
| 2026-01-02 | Branch A | Rice | Dry Food | kg | 102 | 50 | 20 | 0 | 132 | 0 | 0 |
| 2026-01-03 | Branch A | Rice | Dry Food | kg | 132 | 0 | 22 | 0 | 110 | 1 | 0 |
| 2026-01-01 | Branch A | Chicken | Meat | kg | 60 | 20 | 24 | 1 | 55 | 0 | 1 |
| 2026-01-02 | Branch A | Chicken | Meat | kg | 55 | 0 | 28 | 2 | 25 | 1 | 0 |
| 2026-01-03 | Branch A | Egg | Fresh Food | pcs | 500 | 0 | 90 | 3 | 407 | 1 | 0 |

---

## Forecast Result Data

Create table or mock data named `forecast_results`.

### Fields

| Field | Type | Description |
|---|---|---|
| date | date | Forecast date |
| branch_id | string | Branch ID |
| ingredient_id | string | Ingredient ID |
| ingredient_name | string | Ingredient name |
| actual_used_qty | number | Actual usage, if available |
| forecast_moving_avg | number | Forecast from Moving Average |
| forecast_random_forest | number | Forecast from Random Forest |
| forecast_xgboost | number | Forecast from XGBoost |
| selected_model | string | Currently applied model |
| selected_forecast_qty | number | Forecast from selected model |
| expected_stock | number | Projected stock |
| stock_status | string | Normal / Warning / Critical / Overstock |

### Example Records

| date | ingredient | actual_used_qty | forecast_moving_avg | forecast_random_forest | forecast_xgboost |
|---|---|---:|---:|---:|---:|
| 2026-02-01 | Chicken | 25 | 23 | 24 | 25 |
| 2026-02-02 | Chicken | 27 | 24 | 26 | 27 |
| 2026-02-03 | Chicken | 31 | 25 | 29 | 30 |
| 2026-02-04 | Chicken | 29 | 25 | 28 | 29 |
| 2026-02-05 | Chicken | 33 | 26 | 31 | 32 |

---

## Supplier Data

Create table named `suppliers`.

### Fields

| Field | Type | Description |
|---|---|---|
| supplier_id | string | Supplier ID |
| supplier_name | string | Supplier name |
| average_lead_time | number | Average delivery time in days |
| delay_rate | number | Delay rate percentage |
| reliability_score | number | 0-100 score |
| minimum_order_qty | number | Minimum order quantity |
| contact_name | string | Supplier contact |
| phone | string | Supplier phone |

### Example Suppliers

| supplier_id | supplier_name | average_lead_time | delay_rate | reliability_score |
|---|---|---:|---:|---:|
| SUP001 | Supplier A | 2 | 5 | 95 |
| SUP002 | Supplier B | 4 | 18 | 78 |
| SUP003 | Supplier C | 1 | 2 | 98 |
| SUP004 | Supplier D | 1 | 8 | 90 |
| SUP005 | Supplier E | 2 | 12 | 84 |

---

# Feature Engineering Requirements

For ML forecasting simulation, create or display these features:

| Feature | Description |
|---|---|
| used_qty_lag_1 | Usage quantity from previous day |
| used_qty_lag_7 | Usage quantity from 7 days ago |
| used_qty_lag_14 | Usage quantity from 14 days ago |
| rolling_mean_7 | Average usage over last 7 days |
| rolling_mean_14 | Average usage over last 14 days |
| rolling_std_7 | Usage volatility over last 7 days |
| day_of_week | Day of week |
| month | Month |
| holiday_flag | Holiday indicator |
| promotion_flag | Promotion indicator |
| menu_sales_qty | Related menu sales volume |
| current_stock | Current stock level |
| lead_time_days | Supplier delivery lead time |
| safety_stock | Buffer stock |

---

# Forecasting Models

The prototype must support the selection of at least 3 models.

## Model 1: Moving Average / Weighted Moving Average

### Description
A simple baseline model that predicts future usage based on average usage over a recent window, such as 7 or 14 days.

### Best For
- Stable ingredient usage
- Simple explanation to business users
- Baseline comparison

### Strengths
- Easy to understand
- Fast
- Works with small data
- Good for prototype

### Limitations
- Does not learn promotion effects
- Does not learn holiday patterns
- Not suitable for complex demand patterns

---

## Model 2: Random Forest Regressor

### Description
A machine learning model that uses multiple decision trees to forecast ingredient usage from historical and business features.

### Best For
- Business data with many factors
- Ingredient demand affected by day of week, promotion, holiday, and menu sales

### Strengths
- Handles nonlinear patterns
- Supports many input features
- Can show feature importance
- Works well without heavy preprocessing

### Limitations
- May not capture long-term trend as well as sequence models
- Needs enough historical data

---

## Model 3: XGBoost Regressor or LightGBM Regressor

### Description
A gradient boosting model that learns from previous prediction errors and usually performs strongly with tabular business data.

### Best For
- High accuracy forecasting
- Tabular datasets with many engineered features
- Production-oriented forecasting system

### Strengths
- Often very accurate for tabular forecasting
- Handles many features
- Supports feature importance
- Good for model comparison

### Limitations
- Requires parameter tuning
- More complex to explain than Moving Average
- May overfit if data is too small

---

# Model Performance Metrics

The prototype should display model performance using:

| Metric | Meaning |
|---|---|
| MAE | Mean Absolute Error |
| RMSE | Root Mean Squared Error |
| MAPE | Mean Absolute Percentage Error |
| Accuracy % | 100 - MAPE, for simple business display |

### Example Model Performance

| Model | MAE | RMSE | MAPE | Accuracy | Recommendation |
|---|---:|---:|---:|---:|---|
| Moving Average | 8.50 | 11.20 | 16.8% | 83.2% | Baseline |
| Random Forest | 5.40 | 7.80 | 10.5% | 89.5% | Good |
| XGBoost | 4.70 | 6.90 | 8.9% | 91.1% | Best |

---

# Business Rules

Implement these business rules in mock logic or frontend calculations.

## Reorder Point

```text
Reorder Point = Forecast Demand During Lead Time + Safety Stock
```

Example:

```text
Average forecast usage = 25 kg/day
Lead time = 2 days
Safety stock = 15 kg
Reorder Point = (25 x 2) + 15 = 65 kg
```

## Recommended Order Quantity

```text
Recommended Order Qty = Forecast Demand + Safety Stock - Current Stock
```

Example:

```text
Forecast demand for 7 days = 180 kg
Safety stock = 30 kg
Current stock = 90 kg
Recommended order qty = 180 + 30 - 90 = 120 kg
```

## Stock Status Logic

| Condition | Status |
|---|---|
| Days Until Stockout <= Lead Time | Critical |
| Current Stock < Reorder Point | Warning |
| Current Stock > Forecast Demand 30 Days | Overstock |
| Otherwise | Normal |

## Alert Logic

Generate alerts using these rules:

| Rule | Alert Type |
|---|---|
| Days Until Stockout <= Lead Time | Critical Stock |
| Current Stock < Reorder Point | Stockout Forecast |
| Current Stock > Forecast Demand 30 Days | Overstock |
| Shelf life remaining <= 3 days | Expiry Risk |
| Supplier delay rate > 15% | Supplier Delay Risk |
| MAPE > 20% | Forecast Error High |

---

# Example User Flow

The prototype should support this user flow:

1. User opens Executive Dashboard.
2. System shows critical stock items and forecast summary.
3. User selects Branch A and forecast period Next 7 Days.
4. User sees top ingredients at risk.
5. User clicks Chicken.
6. System opens Stock Forecast Dashboard for Chicken.
7. User compares forecast from Moving Average, Random Forest, and XGBoost.
8. System highlights XGBoost as the recommended model.
9. User opens Purchase Recommendation page.
10. System recommends order quantity, supplier, lead time, and estimated cost.
11. User clicks Export Excel or Create Purchase Plan.

---

# Prototype Screens to Build

Build the following screens:

## Screen 1: Executive Dashboard
Must include:
- KPI cards
- Forecast demand chart
- Stock status donut chart
- Top ingredients at risk table
- Alert panel

## Screen 2: Stock Forecast Dashboard
Must include:
- Filters
- Selected ingredient summary card
- Actual vs forecast chart
- Projected stock chart
- Forecast table

## Screen 3: Model Selection & Comparison
Must include:
- Model selector
- Feature toggles
- Model cards
- Model comparison table
- Error comparison chart
- Feature importance chart

## Screen 4: Purchase Recommendation
Must include:
- KPI cards
- Purchase recommendation table
- Estimated purchase cost
- Priority badges
- Export and create purchase order buttons

## Screen 5: Alert / Risk Dashboard
Must include:
- Alert summary cards
- Alert list
- Risk matrix
- Action status

Optional additional screens:
- Inventory Movement Report
- Supplier & Lead Time Report
- Settings

---

# UI Component Requirements

Use reusable UI components:

1. Sidebar navigation
2. Top filter bar
3. KPI card
4. Line chart card
5. Bar chart card
6. Donut chart card
7. Data table
8. Status badge
9. Alert card
10. Model card
11. Action button
12. Empty state
13. Loading state

---

# Mock Data Generation Logic

When generating mock data, include realistic patterns:

1. Weekend demand should be higher than weekday demand.
2. Promotion days should increase ingredient usage.
3. Holidays should affect demand.
4. Fresh ingredients should have shorter shelf life.
5. Supplier delay risk should vary by supplier.
6. Meat and seafood should have higher spoilage risk.
7. Dry food should have longer shelf life and lower waste.
8. Some ingredients should be intentionally critical to show alerts.
9. Some ingredients should be intentionally overstocked.
10. XGBoost should usually show the best mock performance, followed by Random Forest, then Moving Average.

---

# Suggested Mock Ingredients

Use at least these ingredients:

1. Rice
2. Chicken
3. Egg
4. Cooking Oil
5. Lettuce
6. Minced Pork
7. Shrimp
8. Noodles
9. Fish Sauce
10. Sugar
11. Garlic
12. Onion
13. Tomato
14. Pork Belly
15. Beef
16. Milk
17. Cheese
18. Chili
19. Cabbage
20. Lime

---

# Expected Output

The AI agent should produce a working web prototype with:

1. Clean dashboard UI
2. Realistic mock data
3. At least 5 main pages
4. Navigation between pages
5. Filters for branch, ingredient, period, and model
6. At least 3 selectable forecasting models
7. Model comparison table and charts
8. Purchase recommendation table
9. Stock risk alerts
10. Charts showing actual vs forecast and stock status
11. Business formulas displayed or explained in UI
12. Responsive layout for desktop and tablet

---

# Acceptance Criteria

The prototype is considered successful if:

1. A client can understand which ingredients need to be ordered.
2. The dashboard clearly shows stock risk and forecast results.
3. The user can switch between at least 3 forecasting models.
4. The model comparison page shows MAE, RMSE, MAPE, and accuracy.
5. The system shows recommended order quantity.
6. Alerts are generated for critical stock, overstock, expiry risk, and supplier delay risk.
7. Mock data looks realistic for a restaurant business.
8. The UI is clean, modern, and presentation-ready.
9. The prototype can be demonstrated without backend setup.
10. The output can be extended later into a real system.

---

# Recommended Development Notes for AI Agent

- Use mock JSON or generated JavaScript arrays.
- Do not require backend integration.
- Keep code modular.
- Use reusable components.
- Prioritize dashboard clarity over complex ML implementation.
- Simulate ML output rather than training real models inside the prototype.
- Use realistic values for forecast and stock calculations.
- Make the selected model affect forecast values in the UI.
- Make status badges visually obvious.
- Add tooltips or info boxes explaining formulas.

---

# Final Prototype Concept

The final prototype should communicate this value proposition:

> The system helps restaurants forecast ingredient usage, prevent stockouts, reduce waste, compare forecasting models, and generate purchase recommendations before problems occur.

