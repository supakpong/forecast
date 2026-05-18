const app = document.getElementById("app");

const state = {
  currentPage: "dashboard",
  branch: "all",
  period: 7,
  model: "xgboost",
  trainingPeriod: "6m",
  ingredientId: "ING003",
  category: "all",
  supplier: "all",
  priority: "all",
};

const charts = {};

const branches = [
  { id: "all", name: "All Branches / ทุกสาขา", short: "All Branches" },
  { id: "B001", name: "Branch A / สาขาสุขุมวิท 24", short: "สุขุมวิท 24" },
  { id: "B002", name: "Branch B / สาขาสีลม", short: "สีลม" },
  { id: "B003", name: "Branch C / สาขาอารีย์", short: "อารีย์" },
];

const models = [
  {
    id: "moving_average",
    label: "Moving Average / ค่าเฉลี่ยเคลื่อนที่",
    short: "Moving Average",
    color: "#16A34A",
    description: "Simple baseline for stable demand and quick business interpretation.",
    strength: "Fast and easy to explain",
    limitation: "Limited for complex demand signals",
    bestUse: "Stable ingredients with steady usage",
    mae: 8.5,
    rmse: 11.2,
    mape: 16.8,
    accuracy: 83.2,
    trainingTime: "1 sec",
    recommendation: "Baseline",
  },
  {
    id: "random_forest",
    label: "Random Forest / แรนดอมฟอเรสต์",
    short: "Random Forest",
    color: "#7C3AED",
    description: "Nonlinear model for holiday, promotion, and menu-driven demand.",
    strength: "Captures multiple business drivers",
    limitation: "Needs more historical features",
    bestUse: "Ingredients sensitive to promotions or traffic",
    mae: 5.4,
    rmse: 7.8,
    mape: 10.5,
    accuracy: 89.5,
    trainingTime: "8 sec",
    recommendation: "Good",
  },
  {
    id: "xgboost",
    label: "XGBoost / เอกซ์จีบูสต์",
    short: "XGBoost",
    color: "#F59E0B",
    description: "High-accuracy boosting model for production-style tabular forecasting.",
    strength: "Best overall accuracy",
    limitation: "More complex to explain",
    bestUse: "High-variance ingredients with many features",
    mae: 4.7,
    rmse: 6.9,
    mape: 8.9,
    accuracy: 91.1,
    trainingTime: "12 sec",
    recommendation: "Best",
  },
];

const suppliers = [
  { id: "SUP001", name: "Bangkok Grain Co.", leadTime: 2, delayRate: 5, reliability: 95, rating: 4.8 },
  { id: "SUP002", name: "CP Foods Fresh", leadTime: 1, delayRate: 18, reliability: 78, rating: 4.2 },
  { id: "SUP003", name: "Happy Egg Farm", leadTime: 1, delayRate: 2, reliability: 98, rating: 4.9 },
  { id: "SUP004", name: "Green Basket Farm", leadTime: 1, delayRate: 8, reliability: 90, rating: 4.5 },
  { id: "SUP005", name: "Ocean Catch Supply", leadTime: 2, delayRate: 12, reliability: 84, rating: 4.3 },
  { id: "SUP006", name: "Siam Pantry Trading", leadTime: 3, delayRate: 7, reliability: 92, rating: 4.6 },
];

const ingredientSeeds = [
  ["ING001", "Rice / ข้าวสาร", "Dry Food", "kg", 180, "SUP001", 15, 18, 150, 22, 4],
  ["ING002", "Chicken / ไก่สด", "Meat", "kg", 3, "SUP002", 60, 32, 188, 30, 3],
  ["ING003", "Eggs / ไข่ไก่", "Fresh Food", "tray", 14, "SUP003", 24, 18, 210, 24, 5],
  ["ING004", "Cooking Oil / น้ำมันพืช", "Dry Food", "liter", 180, "SUP006", 28, 6, 75, 10, 4],
  ["ING005", "Lettuce / ผักกาดหอม", "Vegetable", "kg", 4, "SUP004", 12, 9, 95, 12, 3],
  ["ING006", "Minced Pork / หมูบด", "Meat", "kg", 3, "SUP002", 15, 22, 165, 22, 4],
  ["ING007", "Shrimp / กุ้ง", "Seafood", "kg", 2, "SUP005", 8, 11, 260, 16, 4],
  ["ING008", "Noodles / เส้นก๋วยเตี๋ยว", "Dry Food", "kg", 30, "SUP006", 45, 10, 55, 9, 3],
  ["ING009", "Fish Sauce / น้ำปลา", "Sauce & Seasoning", "bottle", 365, "SUP006", 64, 5, 38, 8, 2],
  ["ING010", "Sugar / น้ำตาล", "Dry Food", "kg", 365, "SUP001", 70, 7, 40, 9, 2],
  ["ING011", "Garlic / กระเทียม", "Vegetable", "kg", 45, "SUP004", 22, 5, 72, 8, 2],
  ["ING012", "Onion / หอมหัวใหญ่", "Vegetable", "kg", 30, "SUP004", 25, 7, 65, 8, 2],
  ["ING013", "Tomato / มะเขือเทศ", "Vegetable", "kg", 6, "SUP004", 18, 10, 76, 10, 3],
  ["ING014", "Pork Belly / หมูสามชั้น", "Meat", "kg", 4, "SUP002", 38, 19, 195, 24, 4],
  ["ING015", "Beef / เนื้อวัว", "Meat", "kg", 4, "SUP002", 20, 14, 240, 18, 4],
  ["ING016", "Milk / นม", "Dairy", "carton", 7, "SUP006", 36, 8, 24, 10, 2],
  ["ING017", "Cheese / ชีส", "Dairy", "kg", 45, "SUP006", 16, 6, 290, 12, 2],
  ["ING018", "Chili / พริก", "Vegetable", "kg", 10, "SUP004", 9, 4, 180, 8, 4],
  ["ING019", "Cabbage / กะหล่ำปลี", "Vegetable", "kg", 7, "SUP004", 40, 9, 56, 12, 2],
  ["ING020", "Lime / มะนาว", "Fruit", "kg", 12, "SUP004", 10, 3, 210, 8, 4],
];

const ingredients = ingredientSeeds.map((seed, index) => {
  const [
    id,
    name,
    category,
    unit,
    shelfLife,
    supplierId,
    currentStock,
    dailyUsage,
    unitCost,
    safetyStock,
    demandBias,
  ] = seed;
  const supplier = suppliers.find((item) => item.id === supplierId);
  const forecast7 = Math.round(dailyUsage * 7 + demandBias);
  const forecast14 = Math.round(dailyUsage * 14 + demandBias * 2);
  const forecast30 = Math.round(dailyUsage * 30 + demandBias * 3);
  const reorderPoint = dailyUsage * supplier.leadTime + safetyStock;
  const recommendedOrderQty = Math.max(0, forecast7 + safetyStock - currentStock);
  const daysUntilStockout = Number((currentStock / Math.max(dailyUsage, 1)).toFixed(1));
  const shelfLifeRemaining = Math.max(1, shelfLife - (index % 5));
  return {
    id,
    name,
    category,
    unit,
    shelfLife,
    shelfLifeRemaining,
    supplierId,
    supplierName: supplier.name,
    leadTime: supplier.leadTime,
    supplierDelayRate: supplier.delayRate,
    supplierReliability: supplier.reliability,
    supplierRating: supplier.rating,
    currentStock,
    dailyUsage,
    forecast7,
    forecast14,
    forecast30,
    unitCost,
    safetyStock,
    reorderPoint,
    recommendedOrderQty,
    daysUntilStockout,
  };
});

const navItems = [
  ["dashboard", "Executive Dashboard / แดชบอร์ดภาพรวม", "ED"],
  ["forecast", "Stock Forecast / การพยากรณ์สต็อก", "SF"],
  ["models", "Model Selection / เลือกโมเดล", "MS"],
  ["purchase", "Purchase Recommendation / คำแนะนำการสั่งซื้อ", "PR"],
  ["alerts", "Alert Dashboard / แดชบอร์ดความเสี่ยง", "AR"],
];

function statusForIngredient(item) {
  if (item.daysUntilStockout <= item.leadTime) return "Critical";
  if (item.currentStock < item.reorderPoint) return "Warning";
  if (item.currentStock > item.forecast30) return "Overstock";
  return "Normal";
}

function priorityForIngredient(item) {
  const status = statusForIngredient(item);
  if (status === "Critical") return "High";
  if (status === "Warning") return "Medium";
  return "Low";
}

function badgeClass(status) {
  const map = {
    Normal: "bg-green-100 text-green-700",
    Warning: "bg-amber-100 text-amber-700",
    Critical: "bg-red-100 text-red-700",
    Overstock: "bg-violet-100 text-violet-700",
    High: "bg-red-100 text-red-700",
    Medium: "bg-amber-100 text-amber-700",
    Low: "bg-slate-100 text-slate-700",
    New: "bg-blue-100 text-blue-700",
    "In Progress": "bg-amber-100 text-amber-700",
    Resolved: "bg-green-100 text-green-700",
  };
  return map[status] || "bg-slate-100 text-slate-700";
}

function getBranchFactor() {
  const factors = { all: 1, B001: 1.08, B002: 0.97, B003: 1.03 };
  return factors[state.branch] || 1;
}

function getPeriodLabel() {
  return `${state.period} Days / ${state.period} วัน`;
}

function getModelMeta() {
  return models.find((item) => item.id === state.model) || models[2];
}

function getFilteredIngredients() {
  return ingredients
    .filter((item) => state.category === "all" || item.category === state.category)
    .filter((item) => state.supplier === "all" || item.supplierId === state.supplier)
    .filter((item) => state.priority === "all" || priorityForIngredient(item) === state.priority);
}

function getCategoryIngredients() {
  return ingredients.filter((item) => state.category === "all" || item.category === state.category);
}

function scaledForecast(item, days = state.period) {
  const branchFactor = getBranchFactor();
  const modelFactor = { moving_average: 0.98, random_forest: 1.01, xgboost: 1.03 }[state.model];
  const base = days === 7 ? item.forecast7 : days === 14 ? item.forecast14 : item.forecast30;
  return Math.round(base * branchFactor * modelFactor);
}

function computeExecutiveMetrics() {
  const items = getFilteredIngredients();
  const statuses = items.map((item) => statusForIngredient(item));
  const lowStockItems = items.filter((item) => item.currentStock < item.reorderPoint).length;
  const criticalItems = items.filter((item) => statusForIngredient(item) === "Critical").length;
  const overstockItems = items.filter((item) => statusForIngredient(item) === "Overstock").length;
  const wasteRiskItems = items.filter((item) => item.shelfLifeRemaining <= 3).length;
  const recommendedPurchaseCost = items.reduce(
    (sum, item) => sum + Math.max(0, scaledForecast(item) + item.safetyStock - item.currentStock) * item.unitCost,
    0,
  );
  return {
    totalIngredients: items.length,
    lowStockItems,
    criticalItems,
    recommendedPurchaseCost,
    forecastAccuracy: `${getModelMeta().accuracy.toFixed(1)}%`,
    overstockItems,
    wasteRiskItems,
    statuses,
  };
}

function getIngredientById(id) {
  return ingredients.find((item) => item.id === id) || ingredients[0];
}

function getForecastSeries(item) {
  const labels = Array.from({ length: 14 }, (_, index) => `D${index + 1}`);
  const actual = labels.map((_, index) =>
    Math.round(item.dailyUsage * (0.9 + ((index % 5) * 0.08 + (index > 8 ? 0.1 : 0))))
  );
  const movingAverage = actual.map((value, index) => Math.round(value * (0.94 + (index % 3) * 0.02)));
  const randomForest = actual.map((value, index) => Math.round(value * (0.98 + (index % 4) * 0.01)));
  const xgboost = actual.map((value, index) => Math.round(value * (1 + (index % 2) * 0.01)));
  const selected = { moving_average: movingAverage, random_forest: randomForest, xgboost }[state.model];
  const expectedStock = actual.reduce(
    (acc, value, index) => {
      const last = index === 0 ? item.currentStock : acc[index - 1];
      acc.push(Math.max(0, Math.round(last - selected[index])));
      return acc;
    },
    [],
  );
  return { labels, actual, movingAverage, randomForest, xgboost, selected, expectedStock };
}

function getAlerts() {
  return ingredients.flatMap((item) => {
    const alerts = [];
    const status = statusForIngredient(item);
    const branchName = branches.find((branch) => branch.id === (state.branch === "all" ? "B001" : state.branch))?.short || "สุขุมวิท 24";
    if (item.daysUntilStockout <= item.leadTime) {
      alerts.push({
        type: "Critical Stock",
        ingredient: item.name,
        branch: branchName,
        message: `${item.name} will run out in ${Math.ceil(item.daysUntilStockout)} days`,
        action: `Order ${Math.max(item.recommendedOrderQty, item.safetyStock)} ${item.unit} today`,
        priority: "High",
        status: "New",
        time: "09:15",
        impact: "High",
        probability: "High",
      });
    }
    if (item.currentStock < item.reorderPoint) {
      alerts.push({
        type: "Stockout Forecast",
        ingredient: item.name,
        branch: branchName,
        message: `Current stock is below reorder point (${item.reorderPoint} ${item.unit})`,
        action: "Create purchase recommendation",
        priority: status === "Critical" ? "High" : "Medium",
        status: "In Progress",
        time: "10:05",
        impact: "High",
        probability: "Medium",
      });
    }
    if (item.currentStock > item.forecast30) {
      alerts.push({
        type: "Overstock",
        ingredient: item.name,
        branch: branchName,
        message: `Stock exceeds 30-day demand outlook`,
        action: "Adjust purchase cycle",
        priority: "Low",
        status: "Resolved",
        time: "11:20",
        impact: "Medium",
        probability: "Low",
      });
    }
    if (item.shelfLifeRemaining <= 3) {
      alerts.push({
        type: "Expiry Risk",
        ingredient: item.name,
        branch: branchName,
        message: `Shelf life remaining only ${item.shelfLifeRemaining} days`,
        action: "Push menu promotion or transfer stock",
        priority: "Medium",
        status: "New",
        time: "13:10",
        impact: "Medium",
        probability: "High",
      });
    }
    if (item.supplierDelayRate > 15) {
      alerts.push({
        type: "Supplier Delay Risk",
        ingredient: item.name,
        branch: branchName,
        message: `${item.supplierName} delay rate is ${item.supplierDelayRate}%`,
        action: "Confirm alternate supplier",
        priority: "High",
        status: "In Progress",
        time: "14:40",
        impact: "High",
        probability: "Medium",
      });
    }
    return alerts;
  });
}

function formatCurrency(number) {
  return new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 }).format(number);
}

function renderSelect(label, key, options) {
  const value = state[key];
  return `
    <label class="flex flex-col gap-2">
      <span class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">${label}</span>
      <select data-filter="${key}" class="rounded-2xl border border-brand-border bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-brand-blue">
        ${options
          .map((option) => `<option value="${option.value}" ${String(value) === String(option.value) ? "selected" : ""}>${option.label}</option>`)
          .join("")}
      </select>
    </label>
  `;
}

function kpiCard(title, value, subtitle, colorClass) {
  return `
    <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="text-sm font-semibold text-slate-600">${title}</p>
          <p class="mt-3 text-3xl font-bold text-brand-text">${value}</p>
          <p class="mt-2 text-xs text-slate-500">${subtitle}</p>
        </div>
        <div class="rounded-2xl ${colorClass} px-3 py-2 text-xs font-semibold">Live Mock</div>
      </div>
    </div>
  `;
}

function sectionHeader(title, subtitle, actions = "") {
  return `
    <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-brand-text">${title}</h1>
        <p class="mt-2 max-w-3xl text-sm text-slate-500">${subtitle}</p>
      </div>
      ${actions ? `<div class="flex flex-wrap gap-3">${actions}</div>` : ""}
    </div>
  `;
}

function pageShell(content) {
  const activeModel = getModelMeta();
  return `
    <div class="min-h-screen bg-brand-bg">
      <div class="flex min-h-screen">
        <aside class="hidden w-[260px] shrink-0 flex-col border-r border-brand-border bg-white xl:flex">
          <div class="bg-gradient-to-b from-brand-blue to-brand-blueDark px-6 py-7 text-white">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">TasteCraft Inventory Forecasting</p>
            <h2 class="mt-3 text-2xl font-bold">ระบบพยากรณ์สต็อกวัตถุดิบร้านอาหาร</h2>
            <p class="mt-2 text-sm text-blue-100">Restaurant raw-material forecasting prototype</p>
          </div>
          <nav class="flex-1 space-y-2 px-4 py-5">
            ${navItems
              .map(([id, label, tag]) => {
                const active = state.currentPage === id;
                return `
                  <button data-page="${id}" class="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
                    active ? "bg-brand-blue text-white shadow-active" : "text-slate-700 hover:bg-brand-blueSoft hover:text-brand-blue"
                  }">
                    <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl ${
                      active ? "bg-white/15" : "bg-slate-100"
                    } text-xs font-bold">${tag}</span>
                    <span class="text-sm font-semibold leading-5">${label}</span>
                  </button>
                `;
              })
              .join("")}
          </nav>
          <div class="border-t border-brand-border p-4">
            <div class="rounded-xl2 bg-slate-50 p-4">
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Applied Model</p>
              <p class="mt-2 text-sm font-semibold text-brand-text">${activeModel.label}</p>
              <p class="mt-1 text-xs text-slate-500">Accuracy ${activeModel.accuracy}% • ${getPeriodLabel()}</p>
            </div>
          </div>
        </aside>
        <main class="flex-1">
          <header class="border-b border-brand-border bg-white px-5 py-4 lg:px-8">
            <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div class="flex items-center gap-4">
                <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue text-lg font-bold text-white">TC</div>
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Restaurant Profile</p>
                  <h3 class="text-lg font-bold text-brand-text">TasteCraft Bistro Flagship</h3>
                  <p class="text-sm text-slate-500">สุขุมวิท 24, Bangkok • Mock branch control center</p>
                </div>
              </div>
              <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                ${renderSelect("Branch / สาขา", "branch", branches.map((item) => ({ value: item.id, label: item.name })))}
                ${renderSelect("Forecast Period / ช่วงพยากรณ์", "period", [
                  { value: 7, label: "Next 7 Days / 7 วัน" },
                  { value: 14, label: "Next 14 Days / 14 วัน" },
                  { value: 30, label: "Next 30 Days / 30 วัน" },
                ])}
                ${renderSelect("Model / โมเดล", "model", models.map((item) => ({ value: item.id, label: item.label })))}
                <div class="flex items-end">
                  <div class="flex w-full items-center justify-between rounded-2xl border border-brand-border bg-slate-50 px-4 py-3">
                    <div>
                      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Snapshot Date</p>
                      <p class="mt-1 text-sm font-semibold text-slate-700">17 May 2026</p>
                    </div>
                    <div class="rounded-xl bg-emerald-100 px-3 py-2 text-xs font-semibold text-emerald-700">4 Alerts</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-4 flex gap-2 overflow-x-auto pb-1 xl:hidden">
              ${navItems
                .map(([id, label]) => {
                  const active = state.currentPage === id;
                  return `
                    <button data-page="${id}" class="whitespace-nowrap rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                      active ? "bg-brand-blue text-white shadow-active" : "bg-slate-100 text-slate-700"
                    }">
                      ${label}
                    </button>
                  `;
                })
                .join("")}
            </div>
          </header>
          <div class="p-5 lg:p-8">${content}</div>
        </main>
      </div>
    </div>
  `;
}

function renderDashboardPage() {
  const metrics = computeExecutiveMetrics();
  const items = getFilteredIngredients()
    .map((item) => ({
      ...item,
      status: statusForIngredient(item),
      projectedDemand: scaledForecast(item),
      orderQty: Math.max(0, scaledForecast(item) + item.safetyStock - item.currentStock),
    }))
    .sort((a, b) => a.daysUntilStockout - b.daysUntilStockout);

  const alerts = getAlerts().slice(0, 4);
  return `
    ${sectionHeader(
      "Executive Dashboard / แดชบอร์ดภาพรวม",
      "ภาพรวมสถานะวัตถุดิบ การพยากรณ์ความต้องการ และคำแนะนำการสั่งซื้อสำหรับผู้บริหารร้านอาหาร",
    )}
    <section class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      ${kpiCard("Total Ingredients / วัตถุดิบทั้งหมด", metrics.totalIngredients, "Monitored items across selected scope", "bg-blue-100 text-blue-700")}
      ${kpiCard("Low Stock Items / สินค้าใกล้หมด", metrics.lowStockItems, "Below reorder point", "bg-amber-100 text-amber-700")}
      ${kpiCard("Critical Items / รายการวิกฤต", metrics.criticalItems, "Expected to run out within lead time", "bg-red-100 text-red-700")}
      ${kpiCard("Purchase Cost / มูลค่าการสั่งซื้อ", formatCurrency(metrics.recommendedPurchaseCost), "Recommended cost for selected period", "bg-emerald-100 text-emerald-700")}
      ${kpiCard("Forecast Accuracy / ความแม่นยำ", metrics.forecastAccuracy, "Average model accuracy", "bg-indigo-100 text-indigo-700")}
      ${kpiCard("Overstock Items / สต็อกเกิน", metrics.overstockItems, "Above 30-day forecast demand", "bg-violet-100 text-violet-700")}
      ${kpiCard("Waste Risk / เสี่ยงของเสีย", metrics.wasteRiskItems, "Shelf life remaining <= 3 days", "bg-pink-100 text-pink-700")}
      <div class="rounded-xl2 border border-brand-border bg-gradient-to-br from-brand-blue to-brand-blueDark p-5 text-white shadow-card">
        <p class="text-sm font-semibold">Actionable Focus / จุดโฟกัสวันนี้</p>
        <p class="mt-3 text-3xl font-bold">${items[0]?.name || "Eggs / ไข่ไก่"}</p>
        <p class="mt-2 text-sm text-blue-100">Highest stockout urgency for ${getPeriodLabel()}</p>
      </div>
    </section>

    <section class="mt-6 grid gap-4 xl:grid-cols-[1.7fr_1fr]">
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-lg font-semibold">Forecast Demand Trend / แนวโน้มความต้องการ</h2>
            <p class="mt-1 text-sm text-slate-500">Actual usage vs selected model forecast for the next ${state.period} days</p>
          </div>
        </div>
        <div class="chart-canvas mt-5"><canvas id="executiveDemandChart"></canvas></div>
      </div>
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Stock Status / สถานะสต็อก</h2>
        <p class="mt-1 text-sm text-slate-500">Normal, warning, critical, and overstock distribution</p>
        <div class="chart-canvas mt-5 !h-[240px]"><canvas id="stockStatusChart"></canvas></div>
        <div class="mt-4 grid grid-cols-2 gap-3 text-sm">
          ${["Normal", "Warning", "Critical", "Overstock"]
            .map(
              (status) => `
                <div class="rounded-2xl bg-slate-50 p-3">
                  <p class="font-semibold text-slate-700">${status}</p>
                  <p class="mt-1 text-xs text-slate-500">${metrics.statuses.filter((item) => item === status).length} items</p>
                </div>
              `,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="mt-6 grid gap-4 xl:grid-cols-[1.1fr_1fr]">
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Top Ingredients at Risk / วัตถุดิบเสี่ยง</h2>
        <p class="mt-1 text-sm text-slate-500">Days until stockout ranked by operational urgency</p>
        <div class="chart-canvas mt-5"><canvas id="riskBarChart"></canvas></div>
      </div>
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Alerts / การแจ้งเตือน</h2>
        <div class="mt-5 space-y-3">
          ${alerts
            .map(
              (alert) => `
                <div class="rounded-2xl border border-slate-200 p-4">
                  <div class="flex items-center justify-between gap-4">
                    <span class="rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(alert.priority)}">${alert.type}</span>
                    <span class="text-xs text-slate-400">${alert.time}</span>
                  </div>
                  <p class="mt-3 text-sm font-semibold text-slate-800">${alert.message}</p>
                  <p class="mt-1 text-sm text-slate-500">${alert.action}</p>
                </div>
              `,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="mt-6 rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 class="text-lg font-semibold">At-Risk Ingredients / รายการวัตถุดิบเสี่ยง</h2>
          <p class="mt-1 text-sm text-slate-500">Top ingredients that may require intervention soon</p>
        </div>
        <button data-page="purchase" class="rounded-2xl bg-brand-blue px-4 py-3 text-sm font-semibold text-white">Open Purchase Recommendation / ไปหน้าคำแนะนำการสั่งซื้อ</button>
      </div>
      <div class="mt-5 overflow-x-auto">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-slate-50 text-slate-600">
            <tr>
              <th class="rounded-l-2xl px-4 py-3 font-semibold">Ingredient / วัตถุดิบ</th>
              <th class="px-4 py-3 font-semibold">Category / หมวด</th>
              <th class="px-4 py-3 font-semibold">Current Stock / คงเหลือ</th>
              <th class="px-4 py-3 font-semibold">Forecast Demand / คาดการณ์</th>
              <th class="px-4 py-3 font-semibold">Days Until Stockout / จะหมดใน</th>
              <th class="px-4 py-3 font-semibold">Recommended Order Qty / ปริมาณที่แนะนำ</th>
              <th class="px-4 py-3 font-semibold">Status / สถานะ</th>
              <th class="rounded-r-2xl px-4 py-3 font-semibold">Action / การดำเนินการ</th>
            </tr>
          </thead>
          <tbody>
            ${items
              .slice(0, 8)
              .map(
                (item) => `
                  <tr class="border-b border-slate-100">
                    <td class="px-4 py-4 font-semibold text-slate-800">${item.name}</td>
                    <td class="px-4 py-4 text-slate-500">${item.category}</td>
                    <td class="px-4 py-4 text-slate-500">${item.currentStock} ${item.unit}</td>
                    <td class="px-4 py-4 text-slate-500">${item.projectedDemand} ${item.unit}</td>
                    <td class="px-4 py-4 text-slate-500">${item.daysUntilStockout} days</td>
                    <td class="px-4 py-4 text-slate-500">${item.orderQty} ${item.unit}</td>
                    <td class="px-4 py-4"><span class="rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(item.status)}">${item.status}</span></td>
                    <td class="px-4 py-4">
                      <button data-open-ingredient="${item.id}" class="rounded-xl border border-brand-blue px-3 py-2 text-xs font-semibold text-brand-blue">View Forecast</button>
                    </td>
                  </tr>
                `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderForecastPage() {
  const item = getIngredientById(state.ingredientId);
  const series = getForecastSeries(item);
  const model = getModelMeta();
  const forecastTable = series.labels.map((label, index) => {
    const expectedStock = series.expectedStock[index];
    const status = expectedStock <= item.leadTime * item.dailyUsage ? "Critical" : expectedStock < item.reorderPoint ? "Warning" : "Normal";
    return {
      label,
      forecastUsage: series.selected[index],
      expectedStock,
      reorderPoint: item.reorderPoint,
      status,
    };
  });

  return `
    ${sectionHeader(
      "Stock Forecast Dashboard / การพยากรณ์สต็อก",
      "วิเคราะห์แนวโน้มการใช้วัตถุดิบรายตัว พร้อม stock projection, reorder point และความเชื่อมั่นของโมเดล",
    )}
    <section class="mt-6 rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        ${renderSelect("Ingredient Category / หมวดวัตถุดิบ", "category", [
          { value: "all", label: "All Categories / ทุกหมวด" },
          ...Array.from(new Set(ingredients.map((ingredient) => ingredient.category))).map((category) => ({ value: category, label: category })),
        ])}
        ${renderSelect(
          "Ingredient / วัตถุดิบ",
          "ingredientId",
          getCategoryIngredients().map((ingredient) => ({ value: ingredient.id, label: ingredient.name })),
        )}
        ${renderSelect("Forecast Horizon / ช่วงพยากรณ์", "period", [
          { value: 7, label: "7 Days / 7 วัน" },
          { value: 14, label: "14 Days / 14 วัน" },
          { value: 30, label: "30 Days / 30 วัน" },
        ])}
        ${renderSelect("Model / โมเดล", "model", models.map((entry) => ({ value: entry.id, label: entry.label })))}
        <div class="rounded-2xl bg-slate-50 px-4 py-3">
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Confidence Level / ความเชื่อมั่น</p>
          <p class="mt-2 text-lg font-bold text-slate-800">${Math.min(98, model.accuracy + 4.2)}%</p>
          <p class="text-xs text-slate-500">Calibrated from mock model stability</p>
        </div>
      </div>
    </section>

    <section class="mt-6 grid gap-4 xl:grid-cols-[1.1fr_1.2fr]">
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Ingredient Summary / สรุปวัตถุดิบ</h2>
        <div class="mt-5 grid gap-4 sm:grid-cols-2">
          ${[
            ["Ingredient / วัตถุดิบ", item.name],
            ["Category / หมวด", item.category],
            ["Unit / หน่วย", item.unit],
            ["Current Stock / คงเหลือ", `${item.currentStock} ${item.unit}`],
            ["Average Daily Usage / ใช้เฉลี่ยต่อวัน", `${item.dailyUsage} ${item.unit}`],
            ["Forecast 7 Days / คาดการณ์ 7 วัน", `${item.forecast7} ${item.unit}`],
            ["Forecast 14 Days / คาดการณ์ 14 วัน", `${item.forecast14} ${item.unit}`],
            ["Forecast 30 Days / คาดการณ์ 30 วัน", `${item.forecast30} ${item.unit}`],
            ["Days Until Stockout / จะหมดใน", `${item.daysUntilStockout} days`],
            ["Supplier / ผู้ขาย", item.supplierName],
            ["Lead Time / ระยะเวลาจัดส่ง", `${item.leadTime} days`],
            ["Shelf Life / อายุสินค้า", `${item.shelfLife} days`],
          ]
            .map(
              ([label, value]) => `
                <div class="rounded-2xl bg-slate-50 p-4">
                  <p class="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">${label}</p>
                  <p class="mt-2 text-sm font-semibold text-slate-800">${value}</p>
                </div>
              `,
            )
            .join("")}
        </div>
      </div>
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Planning Rule / สูตรการคำนวณ</h2>
        <div class="mt-5 space-y-4">
          <div class="rounded-2xl bg-blue-50 p-4">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Reorder Point</p>
            <p class="mt-2 text-sm font-semibold text-slate-800">Forecast Demand During Lead Time + Safety Stock</p>
            <p class="mt-1 text-sm text-slate-500">(${item.dailyUsage} x ${item.leadTime}) + ${item.safetyStock} = ${item.reorderPoint} ${item.unit}</p>
          </div>
          <div class="rounded-2xl bg-emerald-50 p-4">
            <p class="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">Recommended Order Qty</p>
            <p class="mt-2 text-sm font-semibold text-slate-800">Forecast Demand + Safety Stock - Current Stock</p>
            <p class="mt-1 text-sm text-slate-500">${scaledForecast(item)} + ${item.safetyStock} - ${item.currentStock} = ${Math.max(0, scaledForecast(item) + item.safetyStock - item.currentStock)} ${item.unit}</p>
          </div>
          <div class="rounded-2xl border border-slate-200 p-4">
            <p class="text-sm font-semibold text-slate-800">Selected Model / โมเดลที่เลือก</p>
            <p class="mt-2 text-xl font-bold" style="color:${model.color}">${model.label}</p>
            <p class="mt-1 text-sm text-slate-500">Accuracy ${model.accuracy}% • MAPE ${model.mape}%</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-6 grid gap-4 xl:grid-cols-2">
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Actual vs Forecast / เปรียบเทียบข้อมูลจริงกับค่าพยากรณ์</h2>
        <div class="chart-canvas mt-5"><canvas id="forecastComparisonChart"></canvas></div>
      </div>
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Projected Stock / แนวโน้มสต็อกคงเหลือ</h2>
        <div class="chart-canvas mt-5"><canvas id="projectedStockChart"></canvas></div>
      </div>
    </section>

    <section class="mt-6 rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
      <h2 class="text-lg font-semibold">Forecast Table / ตารางการพยากรณ์</h2>
      <div class="mt-5 overflow-x-auto">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-slate-50 text-slate-600">
            <tr>
              <th class="rounded-l-2xl px-4 py-3 font-semibold">Date / วันที่</th>
              <th class="px-4 py-3 font-semibold">Ingredient / วัตถุดิบ</th>
              <th class="px-4 py-3 font-semibold">Forecast Usage / คาดการณ์การใช้</th>
              <th class="px-4 py-3 font-semibold">Expected Stock / สต็อกคาดการณ์</th>
              <th class="px-4 py-3 font-semibold">Reorder Point / จุดสั่งซื้อ</th>
              <th class="rounded-r-2xl px-4 py-3 font-semibold">Status / สถานะ</th>
            </tr>
          </thead>
          <tbody>
            ${forecastTable
              .map(
                (row) => `
                  <tr class="border-b border-slate-100">
                    <td class="px-4 py-4 text-slate-500">${row.label}</td>
                    <td class="px-4 py-4 font-semibold text-slate-800">${item.name}</td>
                    <td class="px-4 py-4 text-slate-500">${row.forecastUsage} ${item.unit}</td>
                    <td class="px-4 py-4 text-slate-500">${row.expectedStock} ${item.unit}</td>
                    <td class="px-4 py-4 text-slate-500">${row.reorderPoint} ${item.unit}</td>
                    <td class="px-4 py-4"><span class="rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(row.status)}">${row.status}</span></td>
                  </tr>
                `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderModelsPage() {
  const focusIngredient = getIngredientById(state.ingredientId);
  return `
    ${sectionHeader(
      "Model Selection & Comparison / การเลือกและเปรียบเทียบโมเดล",
      "เปรียบเทียบความแม่นยำ ความเร็ว และความเหมาะสมเชิงธุรกิจของโมเดลพยากรณ์แต่ละแบบ",
      `
        <button id="compareModelsBtn" class="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white">Compare Models / เปรียบเทียบโมเดล</button>
        <button id="applyModelBtn" class="rounded-2xl bg-brand-blue px-4 py-3 text-sm font-semibold text-white">Apply Model / ใช้โมเดลนี้</button>
      `,
    )}
    <section class="mt-6 rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        ${renderSelect("Forecast Horizon / ช่วงพยากรณ์", "period", [
          { value: 7, label: "7 Days / 7 วัน" },
          { value: 14, label: "14 Days / 14 วัน" },
          { value: 30, label: "30 Days / 30 วัน" },
        ])}
        ${renderSelect("Training Period / ช่วงข้อมูลย้อนหลัง", "trainingPeriod", [
          { value: "3m", label: "3 Months / 3 เดือน" },
          { value: "6m", label: "6 Months / 6 เดือน" },
          { value: "12m", label: "12 Months / 12 เดือน" },
        ])}
        ${renderSelect("Ingredient / วัตถุดิบ", "ingredientId", ingredients.slice(0, 8).map((ingredient) => ({ value: ingredient.id, label: ingredient.name })))}
        ${renderSelect("Model Dropdown / เลือกโมเดล", "model", models.map((entry) => ({ value: entry.id, label: entry.label })))}
      </div>
      <div class="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        ${[
          "Promotion / โปรโมชัน",
          "Holiday / วันหยุด",
          "Day of Week / วันในสัปดาห์",
          "Menu Sales / ยอดขายเมนู",
          "Lead Time / ระยะเวลาจัดส่ง",
        ]
          .map(
            (label, index) => `
              <div class="rounded-2xl border border-brand-border p-4">
                <div class="flex items-center justify-between gap-4">
                  <p class="text-sm font-semibold text-slate-700">${label}</p>
                  <span class="inline-flex h-6 w-11 items-center rounded-full ${index < 4 ? "bg-emerald-500" : "bg-slate-300"} p-1">
                    <span class="h-4 w-4 rounded-full bg-white ${index < 4 ? "translate-x-5" : "translate-x-0"} transition"></span>
                  </span>
                </div>
              </div>
            `,
          )
          .join("")}
      </div>
    </section>

    <section class="mt-6 grid gap-4 xl:grid-cols-3">
      ${models
        .map((model) => {
          const active = state.model === model.id;
          return `
            <article class="rounded-xl2 border ${active ? "border-brand-blue" : "border-brand-border"} bg-white p-5 shadow-card">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <h2 class="text-lg font-semibold text-slate-800">${model.label}</h2>
                  <p class="mt-2 text-sm text-slate-500">${model.description}</p>
                </div>
                <span class="rounded-full px-3 py-1 text-xs font-semibold ${active ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-700"}">${active ? "Selected / เลือกแล้ว" : model.recommendation}</span>
              </div>
              <div class="mt-5 space-y-3 text-sm">
                <div class="rounded-2xl bg-slate-50 p-3">
                  <p class="font-semibold text-slate-700">Strength / จุดเด่น</p>
                  <p class="mt-1 text-slate-500">${model.strength}</p>
                </div>
                <div class="rounded-2xl bg-slate-50 p-3">
                  <p class="font-semibold text-slate-700">Limitation / ข้อจำกัด</p>
                  <p class="mt-1 text-slate-500">${model.limitation}</p>
                </div>
                <div class="rounded-2xl bg-slate-50 p-3">
                  <p class="font-semibold text-slate-700">Best Use Case / เหมาะกับ</p>
                  <p class="mt-1 text-slate-500">${model.bestUse}</p>
                </div>
              </div>
              <div class="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div class="rounded-2xl border border-slate-200 p-3">
                  <p class="text-xs uppercase tracking-[0.14em] text-slate-500">MAE</p>
                  <p class="mt-2 font-bold text-slate-800">${model.mae}</p>
                </div>
                <div class="rounded-2xl border border-slate-200 p-3">
                  <p class="text-xs uppercase tracking-[0.14em] text-slate-500">RMSE</p>
                  <p class="mt-2 font-bold text-slate-800">${model.rmse}</p>
                </div>
                <div class="rounded-2xl border border-slate-200 p-3">
                  <p class="text-xs uppercase tracking-[0.14em] text-slate-500">MAPE</p>
                  <p class="mt-2 font-bold text-slate-800">${model.mape}%</p>
                </div>
                <div class="rounded-2xl border border-slate-200 p-3">
                  <p class="text-xs uppercase tracking-[0.14em] text-slate-500">Accuracy</p>
                  <p class="mt-2 font-bold text-slate-800">${model.accuracy}%</p>
                </div>
              </div>
            </article>
          `;
        })
        .join("")}
    </section>

    <section class="mt-6 grid gap-4 xl:grid-cols-[1.2fr_1fr]">
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Actual vs Forecast Comparison / เปรียบเทียบข้อมูลจริงกับค่าพยากรณ์</h2>
        <p class="mt-1 text-sm text-slate-500">${focusIngredient.name} forecast under all models</p>
        <div class="chart-canvas mt-5"><canvas id="modelComparisonChart"></canvas></div>
      </div>
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Feature Importance / ความสำคัญของตัวแปร</h2>
        <div class="chart-canvas mt-5"><canvas id="featureImportanceChart"></canvas></div>
      </div>
    </section>

    <section class="mt-6 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Model Comparison Table / ตารางเปรียบเทียบโมเดล</h2>
        <div class="mt-5 overflow-x-auto">
          <table class="min-w-full text-left text-sm">
            <thead class="bg-slate-50 text-slate-600">
              <tr>
                <th class="rounded-l-2xl px-4 py-3 font-semibold">Model / โมเดล</th>
                <th class="px-4 py-3 font-semibold">MAE</th>
                <th class="px-4 py-3 font-semibold">RMSE</th>
                <th class="px-4 py-3 font-semibold">MAPE</th>
                <th class="px-4 py-3 font-semibold">Accuracy / ความแม่นยำ</th>
                <th class="px-4 py-3 font-semibold">Training Time / เวลาเทรน</th>
                <th class="rounded-r-2xl px-4 py-3 font-semibold">Recommendation / คำแนะนำ</th>
              </tr>
            </thead>
            <tbody>
              ${models
                .map(
                  (model) => `
                    <tr class="border-b border-slate-100">
                      <td class="px-4 py-4 font-semibold text-slate-800">${model.short}</td>
                      <td class="px-4 py-4 text-slate-500">${model.mae}</td>
                      <td class="px-4 py-4 text-slate-500">${model.rmse}</td>
                      <td class="px-4 py-4 text-slate-500">${model.mape}%</td>
                      <td class="px-4 py-4 text-slate-500">${model.accuracy}%</td>
                      <td class="px-4 py-4 text-slate-500">${model.trainingTime}</td>
                      <td class="px-4 py-4"><span class="rounded-full px-3 py-1 text-xs font-semibold ${model.id === "xgboost" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"}">${model.recommendation}</span></td>
                    </tr>
                  `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Model Insight / ข้อมูลเชิงลึก</h2>
        <div class="mt-5 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-700 p-5 text-white">
          <p class="text-xs uppercase tracking-[0.18em] text-slate-300">Best Recommended Model</p>
          <p class="mt-3 text-2xl font-bold">XGBoost / เอกซ์จีบูสต์</p>
          <ul class="mt-4 space-y-2 text-sm text-slate-200">
            <li>- Lowest MAPE and strongest accuracy in this mock simulation</li>
            <li>- Handles promotion, menu sales, and supplier lead-time signals well</li>
            <li>- Better for complex ingredient demand like ${focusIngredient.name}</li>
            <li>- Good presentation story for production-scale roadmap</li>
          </ul>
        </div>
      </div>
    </section>
  `;
}

function renderPurchasePage() {
  const items = getFilteredIngredients()
    .map((item) => {
      const forecastDemand = scaledForecast(item);
      const recommendedOrderQty = Math.max(0, forecastDemand + item.safetyStock - item.currentStock);
      return {
        ...item,
        forecastDemand,
        recommendedOrderQty,
        estimatedCost: recommendedOrderQty * item.unitCost,
        priority: priorityForIngredient(item),
      };
    })
    .filter((item) => item.recommendedOrderQty > 0)
    .sort((a, b) => b.estimatedCost - a.estimatedCost);

  const summary = {
    itemsToOrder: items.length,
    totalEstimatedCost: items.reduce((sum, item) => sum + item.estimatedCost, 0),
    highPriorityItems: items.filter((item) => item.priority === "High").length,
    supplierLeadTimeRisk: suppliers.filter((supplier) => supplier.delayRate > 15).length,
  };

  return `
    ${sectionHeader(
      "Purchase Recommendation / คำแนะนำการสั่งซื้อ",
      "แปลงผลการพยากรณ์ให้เป็น action เชิงจัดซื้อ พร้อมต้นทุน ผู้ขาย และลำดับความเร่งด่วน",
      `
        <button class="rounded-2xl bg-brand-blue px-4 py-3 text-sm font-semibold text-white">Generate Purchase Plan / สร้างแผนสั่งซื้อ</button>
        <button class="rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white">Export Excel / ส่งออก Excel</button>
        <button class="rounded-2xl border border-brand-blue px-4 py-3 text-sm font-semibold text-brand-blue">Create Purchase Order / สร้างใบสั่งซื้อ</button>
      `,
    )}
    <section class="mt-6 rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        ${renderSelect("Supplier / ผู้ขาย", "supplier", [{ value: "all", label: "All Suppliers / ผู้ขายทั้งหมด" }].concat(
          suppliers.map((supplier) => ({ value: supplier.id, label: supplier.name })),
        ))}
        ${renderSelect("Ingredient Category / หมวดวัตถุดิบ", "category", [{ value: "all", label: "All Categories / ทุกหมวด" }].concat(
          Array.from(new Set(ingredients.map((ingredient) => ingredient.category))).map((category) => ({ value: category, label: category })),
        ))}
        ${renderSelect("Priority / ความเร่งด่วน", "priority", [
          { value: "all", label: "All Priorities / ทุกระดับ" },
          { value: "High", label: "High / สูง" },
          { value: "Medium", label: "Medium / กลาง" },
          { value: "Low", label: "Low / ต่ำ" },
        ])}
        ${renderSelect("Forecast Period / ช่วงพยากรณ์", "period", [
          { value: 7, label: "Next 7 Days / 7 วัน" },
          { value: 14, label: "Next 14 Days / 14 วัน" },
          { value: 30, label: "Next 30 Days / 30 วัน" },
        ])}
        <div class="rounded-2xl bg-slate-50 px-4 py-3">
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Applied Formula</p>
          <p class="mt-2 text-sm font-semibold text-slate-800">Forecast + Safety - Current</p>
          <p class="mt-1 text-xs text-slate-500">Business rule displayed in UI for client clarity</p>
        </div>
      </div>
    </section>

    <section class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      ${kpiCard("Items to Order Today / รายการที่ต้องสั่ง", summary.itemsToOrder, "Recommended order lines", "bg-blue-100 text-blue-700")}
      ${kpiCard("Total Estimated Cost / มูลค่าประมาณการ", formatCurrency(summary.totalEstimatedCost), "Selected period cost", "bg-emerald-100 text-emerald-700")}
      ${kpiCard("High Priority Items / รายการเร่งด่วน", summary.highPriorityItems, "Critical stock risk", "bg-red-100 text-red-700")}
      ${kpiCard("Supplier Lead Time Risk / ผู้ขายเสี่ยงล่าช้า", summary.supplierLeadTimeRisk, "Delay rate over 15%", "bg-amber-100 text-amber-700")}
    </section>

    <section class="mt-6 grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Purchase Recommendation Table / ตารางคำแนะนำการสั่งซื้อ</h2>
        <div class="mt-5 overflow-x-auto">
          <table class="min-w-full text-left text-sm">
            <thead class="bg-slate-50 text-slate-600">
              <tr>
                <th class="rounded-l-2xl px-4 py-3 font-semibold">Ingredient / วัตถุดิบ</th>
                <th class="px-4 py-3 font-semibold">Current Stock / คงเหลือ</th>
                <th class="px-4 py-3 font-semibold">Forecast Demand / คาดการณ์</th>
                <th class="px-4 py-3 font-semibold">Safety Stock / สต็อกสำรอง</th>
                <th class="px-4 py-3 font-semibold">Reorder Point / จุดสั่งซื้อ</th>
                <th class="px-4 py-3 font-semibold">Recommended Qty / ปริมาณที่แนะนำ</th>
                <th class="px-4 py-3 font-semibold">Supplier / ผู้ขาย</th>
                <th class="px-4 py-3 font-semibold">Lead Time / Lead Time</th>
                <th class="px-4 py-3 font-semibold">Estimated Cost / ต้นทุน</th>
                <th class="px-4 py-3 font-semibold">Priority / ความเร่งด่วน</th>
                <th class="rounded-r-2xl px-4 py-3 font-semibold">Action / การดำเนินการ</th>
              </tr>
            </thead>
            <tbody>
              ${items
                .map(
                  (item) => `
                    <tr class="border-b border-slate-100">
                      <td class="px-4 py-4 font-semibold text-slate-800">${item.name}</td>
                      <td class="px-4 py-4 text-slate-500">${item.currentStock} ${item.unit}</td>
                      <td class="px-4 py-4 text-slate-500">${item.forecastDemand} ${item.unit}</td>
                      <td class="px-4 py-4 text-slate-500">${item.safetyStock} ${item.unit}</td>
                      <td class="px-4 py-4 text-slate-500">${item.reorderPoint} ${item.unit}</td>
                      <td class="px-4 py-4 text-slate-500">${item.recommendedOrderQty} ${item.unit}</td>
                      <td class="px-4 py-4 text-slate-500">${item.supplierName}</td>
                      <td class="px-4 py-4 text-slate-500">${item.leadTime} days</td>
                      <td class="px-4 py-4 text-slate-500">${formatCurrency(item.estimatedCost)}</td>
                      <td class="px-4 py-4"><span class="rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(item.priority)}">${item.priority}</span></td>
                      <td class="px-4 py-4">
                        <div class="flex gap-2">
                          <button class="rounded-xl bg-brand-blue px-3 py-2 text-xs font-semibold text-white">Create PO</button>
                          <button class="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600">Ignore</button>
                        </div>
                      </td>
                    </tr>
                  `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="space-y-4">
        <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
          <h2 class="text-lg font-semibold">Formula / สูตรคำนวณ</h2>
          <div class="mt-4 space-y-3 text-sm">
            <div class="rounded-2xl bg-blue-50 p-4">
              <p class="font-semibold text-blue-700">Reorder Point</p>
              <p class="mt-2 text-slate-700">Forecast Demand During Lead Time + Safety Stock</p>
            </div>
            <div class="rounded-2xl bg-emerald-50 p-4">
              <p class="font-semibold text-emerald-700">Recommended Order Qty</p>
              <p class="mt-2 text-slate-700">Forecast Demand + Safety Stock - Current Stock</p>
            </div>
          </div>
        </div>
        <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
          <h2 class="text-lg font-semibold">Supplier Summary / สรุปข้อมูลผู้ขาย</h2>
          <div class="mt-4 space-y-3">
            ${suppliers
              .slice(0, 4)
              .map(
                (supplier) => `
                  <div class="rounded-2xl border border-slate-200 p-4">
                    <div class="flex items-center justify-between gap-4">
                      <p class="font-semibold text-slate-800">${supplier.name}</p>
                      <span class="rounded-full px-3 py-1 text-xs font-semibold ${supplier.delayRate > 15 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}">${supplier.delayRate}% delay</span>
                    </div>
                    <p class="mt-2 text-sm text-slate-500">Lead time ${supplier.leadTime} days • Rating ${supplier.rating}/5 • Reliability ${supplier.reliability}</p>
                  </div>
                `,
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAlertsPage() {
  const alerts = getAlerts();
  const summary = {
    critical: alerts.filter((alert) => alert.priority === "High").length,
    warning: alerts.filter((alert) => alert.priority === "Medium").length,
    overstock: alerts.filter((alert) => alert.type === "Overstock").length,
    expiry: alerts.filter((alert) => alert.type === "Expiry Risk").length,
  };

  const matrix = [
    ["High", "Critical Stock", "Stockout Forecast"],
    ["Medium", "Supplier Delay Risk", "Expiry Risk"],
    ["Low", "Forecast Error High", "Overstock"],
  ];

  return `
    ${sectionHeader(
      "Alert / Risk Dashboard / แดชบอร์ดความเสี่ยง",
      "รวมประเด็นเร่งด่วนด้านสต็อก ของเสีย ผู้ขาย และคุณภาพการพยากรณ์ เพื่อใช้จัดลำดับการแก้ปัญหา",
    )}
    <section class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      ${kpiCard("Critical Alerts / การแจ้งเตือนวิกฤต", summary.critical, "Immediate intervention needed", "bg-red-100 text-red-700")}
      ${kpiCard("Warning Alerts / การแจ้งเตือนเตือน", summary.warning, "Needs monitoring and action", "bg-amber-100 text-amber-700")}
      ${kpiCard("Overstock Alerts / สต็อกเกิน", summary.overstock, "Potential waste and cash lockup", "bg-violet-100 text-violet-700")}
      ${kpiCard("Expiry Risk / เสี่ยงหมดอายุ", summary.expiry, "Short shelf-life items", "bg-pink-100 text-pink-700")}
    </section>

    <section class="mt-6 grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
      <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
        <h2 class="text-lg font-semibold">Alert List / รายการแจ้งเตือน</h2>
        <div class="mt-5 space-y-3">
          ${alerts
            .slice(0, 10)
            .map(
              (alert) => `
                <div class="rounded-2xl border border-slate-200 p-4">
                  <div class="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(alert.priority)}">${alert.type}</span>
                        <span class="rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(alert.status)}">${alert.status}</span>
                      </div>
                      <p class="mt-3 text-base font-semibold text-slate-800">${alert.ingredient} • ${alert.branch}</p>
                      <p class="mt-1 text-sm text-slate-500">${alert.message}</p>
                      <p class="mt-2 text-sm font-semibold text-slate-700">Recommended action: ${alert.action}</p>
                    </div>
                    <div class="text-right text-xs text-slate-400">
                      <p>${alert.time}</p>
                      <p class="mt-1">Priority ${alert.priority}</p>
                    </div>
                  </div>
                </div>
              `,
            )
            .join("")}
        </div>
      </div>
      <div class="space-y-4">
        <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
          <h2 class="text-lg font-semibold">Risk Matrix / เมทริกซ์ความเสี่ยง</h2>
          <div class="mt-5 grid gap-3">
            ${matrix
              .map(
                ([impact, cellA, cellB]) => `
                  <div class="grid grid-cols-[70px_1fr_1fr] gap-3">
                    <div class="risk-cell flex items-center justify-center rounded-2xl bg-slate-100 text-sm font-semibold text-slate-700">${impact}</div>
                    <div class="risk-cell rounded-2xl border border-slate-200 p-3">
                      <p class="text-sm font-semibold text-slate-800">${cellA}</p>
                      <p class="mt-1 text-xs text-slate-500">Probability aligned with current mock pattern</p>
                    </div>
                    <div class="risk-cell rounded-2xl border border-slate-200 p-3">
                      <p class="text-sm font-semibold text-slate-800">${cellB}</p>
                      <p class="mt-1 text-xs text-slate-500">Business response suggested in alert list</p>
                    </div>
                  </div>
                `,
              )
              .join("")}
          </div>
        </div>
        <div class="rounded-xl2 border border-brand-border bg-white p-5 shadow-card">
          <h2 class="text-lg font-semibold">Action Status / สถานะการดำเนินการ</h2>
          <div class="chart-canvas mt-5 !h-[240px]"><canvas id="actionStatusChart"></canvas></div>
        </div>
      </div>
    </section>
  `;
}

function renderPage() {
  const contentMap = {
    dashboard: renderDashboardPage,
    forecast: renderForecastPage,
    models: renderModelsPage,
    purchase: renderPurchasePage,
    alerts: renderAlertsPage,
  };
  app.innerHTML = pageShell(contentMap[state.currentPage]());
  bindEvents();
  requestAnimationFrame(renderCharts);
}

function bindEvents() {
  document.querySelectorAll("[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      state.currentPage = button.dataset.page;
      renderPage();
    });
  });

  document.querySelectorAll("[data-filter]").forEach((select) => {
    select.addEventListener("change", (event) => {
      const key = event.target.dataset.filter;
      const rawValue = event.target.value;
      state[key] = ["period"].includes(key) ? Number(rawValue) : rawValue;

      if (key === "category") {
        const source = ["forecast", "models"].includes(state.currentPage) ? getCategoryIngredients() : getFilteredIngredients();
        if (!source.some((ingredient) => ingredient.id === state.ingredientId)) {
          state.ingredientId = source[0]?.id || ingredients[0].id;
        }
      }

      renderPage();
    });
  });

  document.querySelectorAll("[data-open-ingredient]").forEach((button) => {
    button.addEventListener("click", () => {
      state.ingredientId = button.dataset.openIngredient;
      state.currentPage = "forecast";
      renderPage();
    });
  });

  const applyModelBtn = document.getElementById("applyModelBtn");
  if (applyModelBtn) {
    applyModelBtn.addEventListener("click", () => {
      state.currentPage = "dashboard";
      renderPage();
    });
  }
}

function destroyChart(id) {
  if (charts[id]) {
    charts[id].destroy();
    delete charts[id];
  }
}

function makeChart(id, config) {
  const canvas = document.getElementById(id);
  if (!canvas || typeof Chart === "undefined") return;
  destroyChart(id);
  charts[id] = new Chart(canvas, config);
}

function renderCharts() {
  Object.keys(charts).forEach(destroyChart);

  if (state.currentPage === "dashboard") {
    const topItems = getFilteredIngredients().slice(0, 6);
    makeChart("executiveDemandChart", {
      type: "line",
      data: {
        labels: Array.from({ length: state.period }, (_, index) => `Day ${index + 1}`),
        datasets: [
          {
            label: "Actual / ข้อมูลจริง",
            data: Array.from({ length: state.period }, (_, index) => 130 + Math.round(Math.sin(index / 1.7) * 18) + index * 3),
            borderColor: "#0B63CE",
            backgroundColor: "#0B63CE",
            tension: 0.35,
          },
          {
            label: "Forecast / ค่าพยากรณ์",
            data: Array.from({ length: state.period }, (_, index) => 136 + Math.round(Math.sin(index / 1.9) * 14) + index * 2.6),
            borderColor: "#16A34A",
            backgroundColor: "#16A34A",
            tension: 0.35,
          },
        ],
      },
      options: commonLineOptions(),
    });

    const counts = ["Normal", "Warning", "Critical", "Overstock"].map(
      (status) => getFilteredIngredients().filter((item) => statusForIngredient(item) === status).length,
    );
    makeChart("stockStatusChart", {
      type: "doughnut",
      data: {
        labels: ["Normal", "Warning", "Critical", "Overstock"],
        datasets: [{ data: counts, backgroundColor: ["#16A34A", "#F59E0B", "#DC2626", "#7C3AED"] }],
      },
      options: { plugins: { legend: { position: "bottom" } }, cutout: "70%" },
    });

    makeChart("riskBarChart", {
      type: "bar",
      data: {
        labels: topItems.map((item) => item.name.split(" / ")[0]),
        datasets: [
          {
            label: "Days Until Stockout",
            data: topItems.map((item) => item.daysUntilStockout),
            backgroundColor: "#0B63CE",
            borderRadius: 12,
          },
        ],
      },
      options: commonBarOptions(true),
    });
  }

  if (state.currentPage === "forecast") {
    const item = getIngredientById(state.ingredientId);
    const series = getForecastSeries(item);
    makeChart("forecastComparisonChart", {
      type: "line",
      data: {
        labels: series.labels,
        datasets: [
          lineDataset("Actual / ข้อมูลจริง", series.actual, "#0B63CE"),
          lineDataset("Moving Average / ค่าเฉลี่ยเคลื่อนที่", series.movingAverage, "#16A34A"),
          lineDataset("Random Forest / แรนดอมฟอเรสต์", series.randomForest, "#7C3AED"),
          lineDataset("XGBoost / เอกซ์จีบูสต์", series.xgboost, "#F59E0B"),
        ],
      },
      options: commonLineOptions(),
    });

    makeChart("projectedStockChart", {
      type: "line",
      data: {
        labels: series.labels,
        datasets: [
          lineDataset("Expected Stock / สต็อกคาดการณ์", series.expectedStock, "#0B63CE"),
          lineDataset("Reorder Point / จุดสั่งซื้อ", Array(series.labels.length).fill(item.reorderPoint), "#F59E0B"),
          lineDataset("Safety Stock / สต็อกสำรอง", Array(series.labels.length).fill(item.safetyStock), "#16A34A"),
        ],
      },
      options: commonLineOptions(),
    });
  }

  if (state.currentPage === "models") {
    const item = getIngredientById(state.ingredientId);
    const series = getForecastSeries(item);
    makeChart("modelComparisonChart", {
      type: "line",
      data: {
        labels: series.labels,
        datasets: [
          lineDataset("Actual", series.actual, "#0B63CE"),
          lineDataset("Moving Average", series.movingAverage, "#16A34A"),
          lineDataset("Random Forest", series.randomForest, "#7C3AED"),
          lineDataset("XGBoost", series.xgboost, "#F59E0B"),
        ],
      },
      options: commonLineOptions(),
    });

    makeChart("featureImportanceChart", {
      type: "bar",
      data: {
        labels: ["used_qty_lag_7", "rolling_mean_7", "promotion_flag", "holiday_flag", "menu_sales_qty", "current_stock", "lead_time_days"],
        datasets: [
          {
            label: "Importance",
            data: [0.92, 0.88, 0.64, 0.42, 0.74, 0.57, 0.46],
            backgroundColor: ["#0B63CE", "#16A34A", "#7C3AED", "#F59E0B", "#0891B2", "#DC2626", "#64748B"],
            borderRadius: 12,
          },
        ],
      },
      options: commonBarOptions(false),
    });
  }

  if (state.currentPage === "alerts") {
    const alerts = getAlerts();
    makeChart("actionStatusChart", {
      type: "doughnut",
      data: {
        labels: ["New", "In Progress", "Resolved"],
        datasets: [
          {
            data: [
              alerts.filter((alert) => alert.status === "New").length,
              alerts.filter((alert) => alert.status === "In Progress").length,
              alerts.filter((alert) => alert.status === "Resolved").length,
            ],
            backgroundColor: ["#2563EB", "#F59E0B", "#16A34A"],
          },
        ],
      },
      options: { plugins: { legend: { position: "bottom" } }, cutout: "65%" },
    });
  }
}

function lineDataset(label, data, color) {
  return {
    label,
    data,
    borderColor: color,
    backgroundColor: color,
    tension: 0.35,
    pointRadius: 2.5,
    pointHoverRadius: 4,
  };
}

function commonLineOptions() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "bottom" } },
    scales: {
      x: { grid: { display: false } },
      y: { border: { display: false }, grid: { color: "#E5EAF0" } },
    },
  };
}

function commonBarOptions(horizontal) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: horizontal ? "y" : "x",
    plugins: { legend: { display: false } },
    scales: {
      x: { border: { display: false }, grid: { color: "#E5EAF0" } },
      y: { border: { display: false }, grid: { display: false } },
    },
  };
}

renderPage();
