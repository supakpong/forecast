# UX/UI Design Specification: Restaurant Raw Material Stock Forecasting Prototype

## 1. Project Overview

This document defines the UX/UI design specification for a **modern web prototype** of a restaurant raw-material inventory forecasting system.

The prototype is intended for client presentation and should demonstrate how the system helps restaurant managers forecast raw-material stock needs in advance, compare forecasting models, and generate purchase recommendations.

## 2. Product Name

**TasteCraft Inventory Forecasting**

Thai display name:

**ระบบพยากรณ์สต็อกวัตถุดิบร้านอาหาร**

## 3. Design Direction

### 3.1 Visual Style

Use a **modern, clean, SaaS dashboard style**.

Main characteristics:

- White background
- Clean blue and green primary colors
- Rounded cards
- Subtle shadows
- Clear typography
- Spacious layout
- Data-driven dashboard presentation
- Bilingual Thai/English labels
- Professional enterprise look suitable for client presentation

### 3.2 Mood Keywords

```text
Modern
Clean
Professional
Trustworthy
Data-driven
Restaurant operation
Inventory intelligence
Forecasting assistant
```

### 3.3 Primary Design Goal

The UI should help users answer these business questions quickly:

```text
1. วัตถุดิบอะไรจะหมด?
   Which ingredients are running out?

2. จะหมดเมื่อไหร่?
   When will they run out?

3. ควรสั่งซื้อเท่าไหร่?
   How much should we order?

4. โมเดลพยากรณ์ตัวไหนเหมาะสมที่สุด?
   Which forecasting model performs best?
```

---

# 4. Color System

## 4.1 Primary Colors

```css
--color-primary-blue: #0B63CE;
--color-primary-blue-dark: #064EA8;
--color-primary-blue-light: #EAF3FF;

--color-primary-green: #16A34A;
--color-primary-green-dark: #15803D;
--color-primary-green-light: #EAF8EF;
```

## 4.2 Status Colors

```css
--color-success: #16A34A;
--color-warning: #F59E0B;
--color-danger: #DC2626;
--color-info: #2563EB;
--color-purple: #7C3AED;
```

## 4.3 Neutral Colors

```css
--color-bg: #F7FAFC;
--color-surface: #FFFFFF;
--color-border: #E5EAF0;
--color-text-primary: #0F172A;
--color-text-secondary: #475569;
--color-text-muted: #94A3B8;
```

## 4.4 Chart Colors

```css
--chart-blue: #0B63CE;
--chart-green: #16A34A;
--chart-orange: #F59E0B;
--chart-red: #DC2626;
--chart-purple: #7C3AED;
--chart-gray: #94A3B8;
```

---

# 5. Typography

Use a clean sans-serif font.

Recommended font stack:

```css
font-family: "Inter", "Noto Sans Thai", "Prompt", "Arial", sans-serif;
```

## 5.1 Font Sizes

```css
--font-xs: 12px;
--font-sm: 14px;
--font-md: 16px;
--font-lg: 20px;
--font-xl: 24px;
--font-2xl: 30px;
```

## 5.2 Font Usage

| Usage | Size | Weight |
|---|---:|---:|
| Page title | 24-30px | 700 |
| Section title | 18-20px | 600 |
| KPI value | 28-36px | 700 |
| Table header | 13-14px | 600 |
| Table body | 13-14px | 400 |
| Helper text | 12-13px | 400 |

---

# 6. Layout System

## 6.1 Application Layout

Use a desktop-first dashboard layout.

```text
---------------------------------------------------------------
| Sidebar | Top Header                                        |
|         |---------------------------------------------------|
|         | Main Content                                      |
|         |                                                   |
---------------------------------------------------------------
```

## 6.2 Sidebar

Width:

```css
width: 260px;
```

Sidebar background:

```css
background: #FFFFFF;
```

Brand header background:

```css
background: linear-gradient(180deg, #0B63CE 0%, #064EA8 100%);
```

## 6.3 Top Header

Height:

```css
height: 78px;
```

Header should include:

- Restaurant logo
- Restaurant name
- Branch selector
- Date range selector
- Notification icon
- User profile

## 6.4 Main Content

```css
padding: 24px;
background: #F7FAFC;
```

Use responsive grid layout.

Recommended:

```css
display: grid;
gap: 16px;
```

---

# 7. Bilingual Labeling Rule

Every important label should use the following format:

```text
English / ภาษาไทย
```

Examples:

```text
Dashboard / แดชบอร์ด
Forecasting / การพยากรณ์
Purchase Recommendation / คำแนะนำการสั่งซื้อ
Current Stock / คงเหลือ
Forecast Demand / คาดการณ์ความต้องการ
```

For long table headers, place Thai and English on separate lines:

```text
Current Stock
คงเหลือ
```

or

```text
Current Stock / คงเหลือ
(หน่วย / Unit)
```

---

# 8. Navigation Structure

## 8.1 Sidebar Menu Items

Use icons with bilingual labels.

```text
Dashboard / แดชบอร์ด
Forecasting / การพยากรณ์
Model Selection / เลือกโมเดล
Purchase Recommendation / คำแนะนำการสั่งซื้อ
Inventory Movement / การเคลื่อนไหวสต็อก
Supplier / ผู้ขาย
Reports / รายงาน
Settings / ตั้งค่า
```

## 8.2 Active Menu Style

```css
background: #0B63CE;
color: #FFFFFF;
border-radius: 12px;
box-shadow: 0 8px 18px rgba(11, 99, 206, 0.25);
```

## 8.3 Inactive Menu Style

```css
color: #334155;
background: transparent;
```

On hover:

```css
background: #EAF3FF;
color: #0B63CE;
```

---

# 9. Global Components

## 9.1 KPI Card

### Purpose

Show quick summary metrics.

### Layout

Each KPI card should include:

- Icon
- English/Thai title
- Large numeric value
- Unit
- Optional trend indicator
- Optional comparison text

### Example

```text
Total Ingredients
วัตถุดิบทั้งหมด

428
รายการ / Items
```

### Component Fields

```ts
type KpiCard = {
  titleEn: string;
  titleTh: string;
  value: string | number;
  unit?: string;
  icon: string;
  color: "blue" | "green" | "orange" | "red" | "purple";
  trendValue?: string;
  trendDirection?: "up" | "down";
  trendLabel?: string;
};
```

### Recommended Style

```css
.kpi-card {
  background: #FFFFFF;
  border: 1px solid #E5EAF0;
  border-radius: 18px;
  padding: 20px;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.04);
}
```

---

## 9.2 Chart Card

### Purpose

Display forecasting trends, stock status, model comparison, and alert trends.

### Structure

```text
Card Header
- Title
- Subtitle
- Optional export icon

Chart Area
Legend
Footer note
```

### Recommended Charts

Use Recharts, Chart.js, or ECharts.

Preferred for React:

```text
Recharts
```

---

## 9.3 Status Badge

### Status Types

```text
Normal / ปกติ
Low / ใกล้หมด
Critical / เสี่ยงขาดสต็อก
Overstock / สต็อกเกิน
Warning / เตือน
Info / ข้อมูล
Resolved / แก้ไขแล้ว
Open / เปิดอยู่
```

### Style Examples

```css
.badge-critical {
  background: #FEE2E2;
  color: #DC2626;
}

.badge-low {
  background: #FEF3C7;
  color: #D97706;
}

.badge-normal {
  background: #DCFCE7;
  color: #15803D;
}

.badge-info {
  background: #DBEAFE;
  color: #2563EB;
}
```

---

## 9.4 Data Table

### Table Style

```css
.table {
  width: 100%;
  border-collapse: collapse;
  background: #FFFFFF;
}

.table th {
  background: #F8FAFC;
  color: #334155;
  font-weight: 600;
  font-size: 13px;
}

.table td {
  color: #0F172A;
  font-size: 14px;
}
```

### Requirements

- Use rounded card container
- Keep column headers bilingual
- Use status badges
- Use icons or emoji-style ingredient thumbnails
- Use pagination at bottom
- Use action buttons in rightmost column

---

# 10. Page 1: Executive Dashboard

## 10.1 Page Title

```text
Executive Dashboard / แดชบอร์ดภาพรวม
```

Subtitle:

```text
ภาพรวมสถานะวัตถุดิบ และการพยากรณ์ความต้องการ
Overview of ingredient stock status and demand forecasting
```

## 10.2 KPI Cards

Display 5 KPI cards:

```text
Total Ingredients / วัตถุดิบทั้งหมด
Low Stock Items / สินค้าใกล้หมด
Critical Risk / เสี่ยงขาดสต็อก
Forecast Accuracy / ความแม่นยำการพยากรณ์
Recommended Purchase Cost / มูลค่าการสั่งซื้อแนะนำ
```

### Sample Values

```json
{
  "totalIngredients": 428,
  "lowStockItems": 18,
  "criticalRisk": 6,
  "forecastAccuracy": "86.4%",
  "recommendedPurchaseCost": "฿142,680"
}
```

## 10.3 Charts

### Chart 1: Forecast Demand Trend

Title:

```text
Forecast Demand Trend / แนวโน้มความต้องการ
```

Show:

- Actual line
- Forecast line
- 7 days actual
- 7 days forecast
- Unit: kg

### Chart 2: Stock Status Donut

Title:

```text
Stock Status / สถานะสต็อก
```

Segments:

```text
Normal / ปกติ
Low / ใกล้หมด
Critical / เสี่ยงขาดสต็อก
Overstock / สต็อกเกิน
```

### Chart 3: Top Ingredients at Risk

Title:

```text
Top Ingredients at Risk / วัตถุดิบเสี่ยง
```

Horizontal bar chart.

Sample items:

```text
ไข่ไก่ / Eggs
ไก่สด / Fresh Chicken
น้ำมันพืช / Vegetable Oil
ข้าวสาร / Rice
ผักกาดขาว / Chinese Cabbage
```

## 10.4 At-Risk Ingredients Table

Title:

```text
At-Risk Ingredients / รายการวัตถุดิบเสี่ยง
```

Columns:

```text
Ingredient / วัตถุดิบ
Current Stock / คงเหลือ
Forecast 7 Days / คาดการณ์ 7 วัน
Stockout / จะหมดใน
Order Qty / ควรสั่งซื้อ
Status / สถานะ
```

Sample rows:

| Ingredient | Current Stock | Forecast 7 Days | Stockout | Order Qty | Status |
|---|---:|---:|---:|---:|---|
| ไข่ไก่ / Eggs | 24 trays | 32 trays | 2 days | 60 trays | Critical |
| ไก่สด / Fresh Chicken | 18 kg | 42 kg | 3 days | 30 kg | Low |
| น้ำมันพืช / Vegetable Oil | 5 liters | 12 liters | 4 days | 15 liters | Low |
| ข้าวสาร / Rice | 40 kg | 55 kg | 5 days | 30 kg | Low |

## 10.5 Alert Panel

Title:

```text
Alerts / การแจ้งเตือน
```

Example alerts:

```text
[Critical] ไข่ไก่จะหมดใน 2 วัน / Eggs will run out in 2 days
[Warning] สินค้าใกล้หมด 18 รายการ / 18 items are running low
[Info] ความแม่นยำการพยากรณ์เพิ่มขึ้น 3.2% / Forecast accuracy improved by 3.2%
[Success] สร้างคำแนะนำการสั่งซื้อเรียบร้อย / Purchase recommendations generated successfully
```

---

# 11. Page 2: Forecasting & Model Selection

## 11.1 Page Title

```text
Forecasting & Model Selection / การพยากรณ์และการเลือกโมเดล
```

Subtitle:

```text
เลือกปัจจัยและโมเดลที่เหมาะสมเพื่อพยากรณ์ความต้องการวัตถุดิบ
Select factors and forecasting models for ingredient demand prediction
```

## 11.2 Filter Controls

Show filter controls:

```text
Branch / สาขา
Ingredient Category / หมวดวัตถุดิบ
Ingredient / วัตถุดิบ
Forecast Horizon / ช่วงพยากรณ์
Training Period / ช่วงข้อมูลย้อนหลัง
```

### Sample Options

```json
{
  "branches": ["สาขาสุขุมวิท 24", "สาขาสีลม", "สาขาอารีย์"],
  "categories": ["Protein / โปรตีน", "Vegetable / ผัก", "Dry Food / ของแห้ง", "Sauce / เครื่องปรุง"],
  "ingredients": ["ไก่สด / Fresh Chicken", "ไข่ไก่ / Eggs", "ข้าวสาร / Rice"],
  "forecastHorizons": ["7 วัน", "14 วัน", "30 วัน"],
  "trainingPeriods": ["3 เดือน", "6 เดือน", "12 เดือน"]
}
```

## 11.3 External Factor Toggles

Show toggle controls:

```text
Promotion / โปรโมชัน
Holiday / วันหยุด
Weather / สภาพอากาศ
Menu Sales / ยอดขายเมนู
```

Use green toggle when enabled.

## 11.4 Forecasting Model Cards

Display 3 model cards.

### Model 1: Moving Average

```text
Moving Average / ค่าเฉลี่ยเคลื่อนที่
Simple baseline model using average of past values.
เหมาะสำหรับข้อมูลที่มีความผันผวนน้อยและแนวโน้มคงที่
```

Status example:

```text
Selected / เลือกแล้ว
```

### Model 2: Random Forest

```text
Random Forest / แรนดอมฟอเรสต์
Ensemble of decision trees. Good at capturing nonlinear patterns.
เหมาะสำหรับข้อมูลที่มีหลายปัจจัย เช่น วันหยุด โปรโมชัน และยอดขายเมนู
```

### Model 3: XGBoost

```text
XGBoost / เอกซ์จีบูสต์
High-performance boosting model. Accurate and robust.
เหมาะสำหรับข้อมูลซับซ้อนและต้องการความแม่นยำสูง
```

## 11.5 Actual vs Forecast Chart

Title:

```text
Actual vs Forecast Comparison / เปรียบเทียบข้อมูลจริงกับค่าพยากรณ์
```

Chart lines:

```text
Actual / ข้อมูลจริง
Moving Average / ค่าเฉลี่ยเคลื่อนที่
Random Forest / แรนดอมฟอเรสต์
XGBoost / เอกซ์จีบูสต์
```

Use different colors:

```text
Actual: Blue
Moving Average: Green
Random Forest: Purple
XGBoost: Orange
```

## 11.6 Model Performance Table

Columns:

```text
Model / โมเดล
MAE
RMSE
MAPE
Accuracy / ความแม่นยำ
Training Time / เวลาเทรน
Status / สถานะ
```

Sample data:

| Model | MAE | RMSE | MAPE | Accuracy | Training Time | Status |
|---|---:|---:|---:|---:|---:|---|
| Moving Average | 8.74 | 11.23 | 6.82% | 93.18% | < 1 min | Best Recommended |
| Random Forest | 6.58 | 8.91 | 5.19% | 94.81% | 3.42 min | 2nd Best |
| XGBoost | 6.12 | 8.35 | 4.86% | 95.14% | 5.78 min | 3rd |

Note:

In prototype mode, it is acceptable to choose the best recommended model by business rules, not only by lowest error. For example, Moving Average can be recommended when accuracy is sufficient and interpretability is important.

## 11.7 Model Insight Panel

Title:

```text
Model Insight / ข้อมูลเชิงลึก
```

Show:

```text
Best Recommended Model
Moving Average (MA)
ค่าเฉลี่ยเคลื่อนที่
```

Example reasons:

```text
- MAPE ต่ำกว่า 10% อยู่ในเกณฑ์ดี
- ใช้เวลาเทรนน้อยมาก
- เข้าใจง่ายและบำรุงรักษาง่าย
- เหมาะสำหรับการพยากรณ์สต็อกวัตถุดิบที่มีการใช้ค่อนข้างสม่ำเสมอ
```

---

# 12. Page 3: Purchase Recommendation

## 12.1 Page Title

```text
Purchase Recommendation / คำแนะนำการสั่งซื้อ
```

Subtitle:

```text
ระบบแนะนำการสั่งซื้อวัตถุดิบตามการพยากรณ์และระดับสต็อก
Purchase recommendation based on forecast demand and stock level
```

## 12.2 KPI Cards

Display:

```text
Items to Order / รายการที่ต้องสั่ง
Estimated Cost / มูลค่าประมาณการ
High Priority / เร่งด่วน
Supplier Orders / จำนวนผู้ขาย
Potential Stockout Prevented / ป้องกันการขาดสต็อก
```

Sample values:

```json
{
  "itemsToOrder": 5,
  "estimatedCost": "฿48,560",
  "highPriority": 2,
  "supplierOrders": 4,
  "stockoutPrevented": 8
}
```

## 12.3 Action Buttons

Buttons:

```text
Create PO / สร้างใบสั่งซื้อ
Export Excel / ส่งออก Excel
Send to Supplier / ส่งให้ผู้ขาย
```

Button style:

```text
Create PO: Blue primary
Export Excel: Green
Send to Supplier: White with blue border
```

## 12.4 Purchase Recommendation Table

Columns:

```text
Ingredient / วัตถุดิบ
Current Stock / คงเหลือ
Forecast Demand / คาดการณ์ความต้องการ
Safety Stock / สต็อกสำรอง
Reorder Point / จุดสั่งซื้อ
Recommended Order Qty / ปริมาณที่แนะนำ
Supplier / ผู้ขาย
Lead Time / ระยะเวลาจัดส่ง
Estimated Cost / ต้นทุนประมาณ
Priority / ความเร่งด่วน
Action / การดำเนินการ
```

Sample rows:

| Ingredient | Current Stock | Forecast Demand | Safety Stock | Reorder Point | Recommended Order Qty | Supplier | Lead Time | Estimated Cost | Priority |
|---|---:|---:|---:|---:|---:|---|---:|---:|---|
| ข้าวสาร | 40 kg | 55 kg | 20 kg | 75 kg | 60 kg | บริษัท ข้าวดี จำกัด | 2 days | ฿1,200 | High |
| ไข่ไก่ | 24 trays | 32 trays | 10 trays | 35 trays | 25 trays | ฟาร์มสุข ไข่สด | 1 day | ฿1,250 | High |
| ไก่สด | 18 kg | 42 kg | 15 kg | 45 kg | 45 kg | บริษัท ซีพี ฟู้ดส์ | 1 day | ฿2,700 | High |
| หมูบด | 12 kg | 28 kg | 10 kg | 30 kg | 30 kg | สยามฟู้ด ซัพพลาย | 2 days | ฿1,860 | Medium |
| ผักกาดขาว | 5 heads | 18 heads | 8 heads | 15 heads | 20 heads | ผักสดดี ฟาร์ม | 1 day | ฿1,150 | Medium |

## 12.5 Supplier Summary Panel

Title:

```text
Supplier Summary / สรุปข้อมูลผู้ขาย
```

Columns:

```text
Supplier / ผู้ขาย
Pending Orders / ใบสั่งซื้อค้างอยู่
Estimated Cost / มูลค่าประมาณการ
On-time Delivery / ส่งตรงเวลา
Rating / คะแนน
```

## 12.6 Purchase Timeline

Title:

```text
Purchase Timeline / ไทม์ไลน์การสั่งซื้อ
```

Timeline stages:

```text
Order Today / สั่งซื้อวันนี้
Ordered / สั่งซื้อแล้ว
Delivery Due / กำหนดส่ง
Delivered / ส่งแล้ว
```

---

# 13. Page 4: Reports & Alerts

## 13.1 Page Title

```text
Reports & Alerts / รายงานและการแจ้งเตือน
```

## 13.2 Report Tabs

Tabs:

```text
Inventory Movement / การเคลื่อนไหวสต็อก
Supplier Performance / ประสิทธิภาพผู้ขาย
Forecast Performance / ประสิทธิภาพการพยากรณ์
Alerts History / ประวัติการแจ้งเตือน
```

## 13.3 KPI Cards

Display:

```text
Today's Alerts / การแจ้งเตือนวันนี้
Forecast Accuracy / ความแม่นยำ
Supplier Delay Rate / อัตราส่งล่าช้า
Waste Risk / ความเสี่ยงของเสีย
Overstock Value / มูลค่าสต็อกเกิน
```

Sample values:

```json
{
  "todaysAlerts": 18,
  "forecastAccuracy": "86.4%",
  "supplierDelayRate": "7.6%",
  "wasteRisk": "฿26,450",
  "overstockValue": "฿142,680"
}
```

## 13.4 Charts

### Chart 1: Forecast Accuracy by Category

Categories:

```text
Vegetables / ผัก
Meat / เนื้อสัตว์
Dairy / ผลิตภัณฑ์นม
Pantry / วัตถุดิบแห้ง
Seafood / อาหารทะเล
Beverage / เครื่องดื่ม
```

### Chart 2: Supplier Performance

Show:

```text
On-time Delivery / ส่งตรงเวลา
Quality Score / คุณภาพ
```

### Chart 3: Alert Trend

Show 7-day line chart with:

```text
Critical / วิกฤต
Warning / เตือน
Info / ข้อมูล
```

## 13.5 Recent Alerts Table

Columns:

```text
Time / เวลา
Type / ประเภท
Ingredient / วัตถุดิบ
Message / ข้อความ
Severity / ระดับ
Status / สถานะ
Owner / ผู้รับผิดชอบ
```

Sample rows:

| Time | Type | Ingredient | Message | Severity | Status | Owner |
|---|---|---|---|---|---|---|
| 1 มิ.ย. 2567 09:30 | Stockout Risk | ไข่ไก่ / Eggs | Expected to run out in 1 day | Critical | Open | Kittipong R. |
| 1 มิ.ย. 2567 09:25 | Supplier Delay | อกไก่ / Chicken Breast | Delivery delayed by 2 days | Warning | Open | Waraporn P. |
| 1 มิ.ย. 2567 09:20 | Overstock Risk | นมสด / Fresh Milk | Stock exceeds forecast by 35% | Warning | Open | Supachai J. |
| 1 มิ.ย. 2567 09:15 | Forecast Accuracy | กุ้งขาว / White Shrimp | Forecast accuracy dropped to 68% | Info | Open | Piyada S. |
| 1 มิ.ย. 2567 08:45 | Resolved | ผักสลัด / Salad Mix | Purchase quantity adjusted | Info | Resolved | Kittipong R. |

## 13.6 Export Report Panel

Title:

```text
Export Report / ส่งออกรายงาน
```

Controls:

```text
Choose Report / เลือกรายงาน
PDF / PDF
Excel / Excel
Email Report / ส่งออกรายงานทางอีเมล
```

---

# 14. Optional Page: Inventory Movement

This page can be implemented if time allows.

## 14.1 Page Title

```text
Inventory Movement / การเคลื่อนไหวสต็อก
```

## 14.2 Required Elements

```text
Opening Stock / ยอดยกมา
Purchase In / รับเข้า
Usage / ใช้ไป
Waste / สูญเสีย
Closing Stock / คงเหลือ
Adjustment / ปรับปรุงสต็อก
```

## 14.3 Table Columns

```text
Date / วันที่
Ingredient / วัตถุดิบ
Opening Stock / ยอดยกมา
Received Qty / รับเข้า
Used Qty / ใช้ไป
Waste Qty / สูญเสีย
Closing Stock / คงเหลือ
Unit Cost / ต้นทุนต่อหน่วย
```

---

# 15. Optional Page: Supplier

This page can be implemented if time allows.

## 15.1 Page Title

```text
Supplier / ผู้ขาย
```

## 15.2 Required Elements

```text
Supplier Name / ชื่อผู้ขาย
Average Lead Time / ระยะเวลาจัดส่งเฉลี่ย
Delay Rate / อัตราการส่งล่าช้า
Minimum Order Quantity / จำนวนสั่งขั้นต่ำ
Unit Price / ราคาต่อหน่วย
Reliability Score / คะแนนความน่าเชื่อถือ
Ingredients Supplied / วัตถุดิบที่จัดส่ง
```

---

# 16. Mock Data Specification

## 16.1 Ingredients

```ts
type Ingredient = {
  ingredientId: string;
  ingredientNameTh: string;
  ingredientNameEn: string;
  category: string;
  unit: string;
  shelfLifeDays: number;
  defaultSupplierId: string;
  leadTimeDays: number;
};
```

Sample:

```json
[
  {
    "ingredientId": "ING001",
    "ingredientNameTh": "ข้าวสาร",
    "ingredientNameEn": "Rice",
    "category": "Dry Food",
    "unit": "kg",
    "shelfLifeDays": 180,
    "defaultSupplierId": "SUP001",
    "leadTimeDays": 2
  },
  {
    "ingredientId": "ING002",
    "ingredientNameTh": "ไก่สด",
    "ingredientNameEn": "Fresh Chicken",
    "category": "Meat",
    "unit": "kg",
    "shelfLifeDays": 3,
    "defaultSupplierId": "SUP002",
    "leadTimeDays": 1
  },
  {
    "ingredientId": "ING003",
    "ingredientNameTh": "ไข่ไก่",
    "ingredientNameEn": "Eggs",
    "category": "Fresh Food",
    "unit": "trays",
    "shelfLifeDays": 14,
    "defaultSupplierId": "SUP003",
    "leadTimeDays": 1
  }
]
```

## 16.2 Daily Usage

```ts
type IngredientDailyUsage = {
  date: string;
  branchId: string;
  branchName: string;
  ingredientId: string;
  ingredientNameTh: string;
  ingredientNameEn: string;
  category: string;
  unit: string;
  openingStock: number;
  receivedQty: number;
  usedQty: number;
  wasteQty: number;
  closingStock: number;
  unitCost: number;
  menuSalesQty: number;
  promotionFlag: boolean;
  holidayFlag: boolean;
  dayOfWeek: number;
  month: number;
  supplierId: string;
  leadTimeDays: number;
  reorderPoint: number;
  safetyStock: number;
};
```

Sample rows:

```json
[
  {
    "date": "2026-01-01",
    "branchId": "BR001",
    "branchName": "สาขาสุขุมวิท 24",
    "ingredientId": "ING001",
    "ingredientNameTh": "ข้าวสาร",
    "ingredientNameEn": "Rice",
    "category": "Dry Food",
    "unit": "kg",
    "openingStock": 120,
    "receivedQty": 0,
    "usedQty": 18,
    "wasteQty": 0,
    "closingStock": 102,
    "unitCost": 35,
    "menuSalesQty": 180,
    "promotionFlag": false,
    "holidayFlag": true,
    "dayOfWeek": 4,
    "month": 1,
    "supplierId": "SUP001",
    "leadTimeDays": 2,
    "reorderPoint": 75,
    "safetyStock": 20
  }
]
```

## 16.3 Forecast Result

```ts
type ForecastResult = {
  date: string;
  ingredientId: string;
  ingredientNameTh: string;
  ingredientNameEn: string;
  actualUsedQty?: number;
  forecastMovingAverage: number;
  forecastRandomForest: number;
  forecastXGBoost: number;
};
```

Sample:

```json
[
  {
    "date": "2026-02-01",
    "ingredientId": "ING002",
    "ingredientNameTh": "ไก่สด",
    "ingredientNameEn": "Fresh Chicken",
    "actualUsedQty": 25,
    "forecastMovingAverage": 23,
    "forecastRandomForest": 24,
    "forecastXGBoost": 25
  },
  {
    "date": "2026-02-02",
    "ingredientId": "ING002",
    "ingredientNameTh": "ไก่สด",
    "ingredientNameEn": "Fresh Chicken",
    "actualUsedQty": 27,
    "forecastMovingAverage": 24,
    "forecastRandomForest": 26,
    "forecastXGBoost": 27
  }
]
```

---

# 17. Forecasting Models to Present in UI

The prototype must allow the user to select at least 3 forecasting models.

## 17.1 Model 1: Moving Average

Use case:

```text
Simple baseline model for stable ingredient usage.
```

Thai explanation:

```text
โมเดลพื้นฐานที่ใช้ค่าเฉลี่ยของการใช้วัตถุดิบย้อนหลัง เหมาะกับวัตถุดิบที่มีการใช้ค่อนข้างสม่ำเสมอ
```

## 17.2 Model 2: Random Forest Regressor

Use case:

```text
Machine learning model suitable for multiple business factors such as promotions, holidays, menu sales, and lead time.
```

Thai explanation:

```text
โมเดล ML ที่เหมาะกับข้อมูลหลายปัจจัย เช่น วันหยุด โปรโมชัน ยอดขายเมนู และระยะเวลาจัดส่ง
```

## 17.3 Model 3: XGBoost Regressor

Use case:

```text
High-performance gradient boosting model suitable for complex demand patterns.
```

Thai explanation:

```text
โมเดลที่ให้ความแม่นยำสูง เหมาะกับข้อมูลที่มีรูปแบบซับซ้อนและต้องการประสิทธิภาพสูง
```

---

# 18. Forecasting Metrics

Show these metrics in the model comparison page:

```text
MAE
RMSE
MAPE
Accuracy
Training Time
```

## 18.1 Metric Display Rule

Use lower-is-better note for MAE, RMSE, MAPE.

```text
Lower MAE, RMSE, and MAPE indicate better forecasting performance.
ค่า MAE, RMSE และ MAPE ที่ต่ำกว่า หมายถึงผลการพยากรณ์ที่ดีกว่า
```

---

# 19. Business Logic for Prototype

## 19.1 Reorder Point

```text
Reorder Point = Forecast Demand During Lead Time + Safety Stock
```

Thai:

```text
จุดสั่งซื้อ = ปริมาณที่คาดว่าจะใช้ระหว่างรอสินค้า + สต็อกสำรอง
```

## 19.2 Recommended Order Quantity

```text
Recommended Order Qty = Forecast Demand + Safety Stock - Current Stock
```

Thai:

```text
ปริมาณที่ควรสั่งซื้อ = ปริมาณที่คาดว่าจะใช้ + สต็อกสำรอง - สต็อกปัจจุบัน
```

## 19.3 Stock Status Rules

```ts
if (daysUntilStockout <= leadTimeDays) status = "Critical";
else if (currentStock < reorderPoint) status = "Low";
else if (currentStock > forecastDemand30Days * 1.3) status = "Overstock";
else status = "Normal";
```

## 19.4 Alert Rules

```text
Critical Stock:
Current Stock is lower than forecast demand during lead time.

Stockout Forecast:
Ingredient will run out within X days.

Overstock:
Current stock is higher than forecast demand by more than 30%.

Expiry Risk:
Shelf life remaining is less than 3 days.

Supplier Delay Risk:
Supplier delay rate is higher than 15%.

Forecast Error High:
MAPE is higher than 20%.
```

---

# 20. Recommended Frontend Implementation

## 20.1 Suggested Stack

```text
React
TypeScript
Tailwind CSS
Recharts
Lucide React Icons
```

Alternative:

```text
Next.js
TypeScript
Tailwind CSS
Recharts
```

## 20.2 Suggested Folder Structure

```text
src/
  components/
    layout/
      Sidebar.tsx
      TopHeader.tsx
      AppLayout.tsx
    cards/
      KpiCard.tsx
      ChartCard.tsx
      ModelCard.tsx
    tables/
      DataTable.tsx
      PurchaseRecommendationTable.tsx
      AlertsTable.tsx
    charts/
      ForecastDemandChart.tsx
      StockStatusDonut.tsx
      TopRiskBarChart.tsx
      ModelComparisonChart.tsx
      AlertTrendChart.tsx
    badges/
      StatusBadge.tsx
      PriorityBadge.tsx
  pages/
    DashboardPage.tsx
    ForecastingPage.tsx
    PurchaseRecommendationPage.tsx
    ReportsAlertsPage.tsx
  data/
    mockIngredients.ts
    mockForecasts.ts
    mockPurchaseRecommendations.ts
    mockAlerts.ts
    mockSuppliers.ts
  utils/
    stockRules.ts
    formatters.ts
  App.tsx
```

---

# 21. UI Copy Bank

## 21.1 Common Labels

```text
Last updated / อัปเดตล่าสุด
Branch / สาขา
Date Range / ช่วงเวลา
View all / ดูทั้งหมด
Export / ส่งออก
Create PO / สร้างใบสั่งซื้อ
Send to Supplier / ส่งให้ผู้ขาย
Recommended / แนะนำ
Selected / เลือกแล้ว
Select / เลือก
Apply / ใช้งาน
Compare Models / เปรียบเทียบโมเดล
```

## 21.2 Common Status Labels

```text
Normal / ปกติ
Low / ใกล้หมด
Critical / เสี่ยงขาดสต็อก
Overstock / สต็อกเกิน
High Priority / เร่งด่วนสูง
Medium Priority / ปานกลาง
Open / เปิดอยู่
Resolved / แก้ไขแล้ว
```

---

# 22. Acceptance Criteria

The web prototype is acceptable when it satisfies all criteria below.

## 22.1 Visual Requirements

- Uses modern, clean dashboard style
- Uses white background with blue/green primary colors
- Uses rounded cards and subtle shadows
- Uses bilingual Thai/English labels
- Uses consistent sidebar and top header across pages
- Looks professional enough for client presentation

## 22.2 Functional Prototype Requirements

The prototype must include at least 4 main screens:

```text
1. Executive Dashboard / แดชบอร์ดภาพรวม
2. Forecasting & Model Selection / การพยากรณ์และการเลือกโมเดล
3. Purchase Recommendation / คำแนะนำการสั่งซื้อ
4. Reports & Alerts / รายงานและการแจ้งเตือน
```

## 22.3 Model Selection Requirements

The prototype must allow selection or visual comparison of at least 3 forecasting models:

```text
1. Moving Average
2. Random Forest
3. XGBoost
```

## 22.4 Dashboard Requirements

The dashboard must show:

```text
KPI cards
Forecast trend chart
Stock status chart
Top ingredients at risk
At-risk ingredient table
Alerts panel
```

## 22.5 Purchase Recommendation Requirements

The purchase recommendation page must show:

```text
Recommended order quantity
Supplier
Lead time
Estimated cost
Priority
Action buttons
```

## 22.6 Report Requirements

The reports page must show:

```text
Report tabs
KPI cards
Charts
Recent alerts table
Export panel
```

---

# 23. Notes for Codex / AI Agent

When implementing the prototype:

1. Prioritize visual quality and client presentation.
2. Mock all data locally; no backend is required.
3. Use realistic sample values.
4. Keep Thai/English labels visible.
5. Make layout responsive, but optimize first for desktop 16:9 presentation.
6. Charts do not need real ML computation; use mock forecast values.
7. Model selection can update selected card and recommended model state.
8. Purchase recommendations can be generated from static mock data.
9. Export buttons do not need actual file generation unless requested.
10. Keep code modular and reusable.

---

# 24. Final Prototype Goal

The final prototype should make the client immediately understand that the system can:

```text
- Forecast raw material demand
- Detect stockout risk
- Compare forecasting models
- Recommend purchase quantities
- Monitor supplier and inventory risks
- Support restaurant purchasing decisions with dashboards and reports
```
