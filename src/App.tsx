import { useMemo, useState } from "react";
import "./App.css";

// Mock 食物数据
const foodCategories = [
  "常见", "自定义", "已购", "食谱", "收藏", "套餐", "我的上传", "我的菜肴",
  "主食", "蔬果", "肉蛋奶", "豆类坚果", "零食饮料", "中西菜肴"
];

const commonFoods = [
  { id: 1, name: "米饭", calories: 209, unit: "1.00碗", icon: "🍚" },
  { id: 2, name: "煮鸡蛋", calories: 74, unit: "1.00个(中)带壳", icon: "🥚" },
  { id: 3, name: "馒头", calories: 114, unit: "1.00个", icon: "🍞" },
  { id: 4, name: "蒸红薯", calories: 84, unit: "1.00个(小)", icon: "🍠" },
  { id: 5, name: "煎蛋", calories: 117, unit: "1.00个", icon: "🍳" },
  { id: 6, name: "苹果", calories: 95, unit: "1.00个(中)", icon: "🍎" },
  { id: 7, name: "香蕉", calories: 82, unit: "1.00根", icon: "🍌" },
  { id: 8, name: "葡萄", calories: 39, unit: "10.00粒", icon: "🍇" },
  { id: 9, name: "牛奶", calories: 54, unit: "100ml", icon: "🥛" },
];

export default function App() {
  const [screen, setScreen] = useState<"setup" | "dashboard" | "food-select">("setup");
  const [currentWeight, setCurrentWeight] = useState(60);
  const [targetWeight, setTargetWeight] = useState(55);
  const [weeks, setWeeks] = useState(8);
  const [selectedMeal, setSelectedMeal] = useState<string>("晚餐");
  const [selectedCategory, setSelectedCategory] = useState("常见");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFoods, setSelectedFoods] = useState<Array<{id: number; name: string; calories: number; unit: string}>>([]);

  const error =
    targetWeight >= currentWeight
      ? "目标体重需要小于当前体重"
      : weeks <= 0
      ? "周期至少 1 周"
      : "";

  const deficitPerDay = useMemo(() => {
    if (error) return null;
    const lossKg = currentWeight - targetWeight;
    const days = weeks * 7;
    if (lossKg <= 0 || days <= 0) return null;
    return Math.round((lossKg * 7700) / days);
  }, [currentWeight, targetWeight, weeks, error]);

  // Mock 数据用于第二屏
  const totalDietCalories = selectedFoods.reduce((sum, food) => sum + food.calories, 0);
  const mockData = {
    initialWeight: currentWeight,
    targetWeight: targetWeight,
    currentWeightDisplay: currentWeight,
    weekProgress: `第 1/${weeks} 周`,
    remainingCalories: Math.max(0, 1207 - totalDietCalories),
    dietCalories: totalDietCalories,
    exerciseCalories: 0,
    weightUpdateTime: "18:59",
    weeklyExerciseDays: 0,
    dailyAvgCalories: 0,
  };

  const handleOpenFoodPanel = (meal?: string) => {
    if (meal) setSelectedMeal(meal);
    setScreen("food-select");
  };

  const handleAddFood = (food: typeof commonFoods[0]) => {
    setSelectedFoods([...selectedFoods, food]);
  };

  const filteredFoods = commonFoods.filter(food => 
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 第一屏：设定减脂目标
  if (screen === "setup") {
    return (
      <div className="app">
        <div className="container">
          <div style={{ textAlign: "center", paddingTop: 6, paddingBottom: 6 }}>
            <div style={{ fontSize: 22, fontWeight: 800 }}>设定减脂目标</div>
            <div style={{ fontSize: 13, color: "#6b7280", marginTop: 6 }}>
              输入 3 个值，先算每日建议热量缺口
            </div>
          </div>

          <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>
              当前体重（kg）
            </div>
            <input
              type="number"
              value={currentWeight}
              onChange={(e) => setCurrentWeight(Number(e.target.value))}
              style={{
                height: 44,
                borderRadius: 12,
                border: "1px solid #e5e7eb",
                padding: "0 12px",
                fontSize: 16,
                outline: "none",
              }}
            />
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>
              目标体重（kg）
            </div>
            <input
              type="number"
              value={targetWeight}
              onChange={(e) => setTargetWeight(Number(e.target.value))}
              style={{
                height: 44,
                borderRadius: 12,
                border: "1px solid #e5e7eb",
                padding: "0 12px",
                fontSize: 16,
                outline: "none",
              }}
            />
          </label>

          <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>
              减重周期（周）
            </div>
            <input
              type="number"
              value={weeks}
              onChange={(e) => setWeeks(Number(e.target.value))}
              style={{
                height: 44,
                borderRadius: 12,
                border: "1px solid #e5e7eb",
                padding: "0 12px",
                fontSize: 16,
                outline: "none",
              }}
            />
            <div style={{ fontSize: 12, color: "#6b7280" }}>
              建议：每周 0.3–1.0 kg 更可持续
            </div>
          </label>

          {error ? (
            <div
              style={{
                background: "#fef2f2",
                color: "#991b1b",
                padding: "10px 12px",
                borderRadius: 12,
                fontSize: 13,
              }}
            >
              {error}
            </div>
          ) : null}

          <div
            style={{
              background: "#f3f4f6",
              borderRadius: 12,
              padding: 12,
            }}
          >
            {deficitPerDay ? (
              <>
                <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 6 }}>
                  计算结果
                </div>
                <div style={{ fontSize: 13, color: "#111827" }}>
                  建议每日热量缺口：<b>{deficitPerDay}</b> kcal
                </div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 6 }}>
                  下一步：补充身高/年龄/活动量 → 算"每日能吃多少"
                </div>
              </>
            ) : (
              <div style={{ fontSize: 12, color: "#6b7280" }}>
                填写完会自动计算
              </div>
            )}
          </div>

          <button
            disabled={!!error || !deficitPerDay}
            onClick={() => setScreen("dashboard")}
            style={{
              height: 46,
              border: "none",
              borderRadius: 14,
              background: "#22c55e",
              color: "#fff",
              fontSize: 15,
              fontWeight: 800,
              opacity: !!error || !deficitPerDay ? 0.5 : 1,
              cursor: !!error || !deficitPerDay ? "not-allowed" : "pointer",
            }}
          >
            下一步
          </button>
        </div>
      </div>
    );
  }

  // 第二屏：健康管理主界面
  return (
    <div className="app dashboard-app">
      <div className="dashboard-container">
        {/* 返回按钮 */}
        <button className="back-button" onClick={() => setScreen("setup")}>
          <span className="back-icon">←</span>
        </button>

        {/* 顶部搜索栏 */}
        <div className="dashboard-header">
          <div className="profile-avatar">👤</div>
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <span className="search-text">搜索食物营养和热量</span>
          </div>
          <div className="header-icons">
            <span className="icon-badge">📷</span>
            <span className="icon-badge">✉️</span>
          </div>
        </div>

        {/* 体重管理方案 */}
        <div className="card weight-plan-card">
          <div className="card-header">
            <span className="card-title">体重管理方案</span>
            <span className="card-icon">👁️</span>
          </div>
          <div className="weight-plan-content">
            <div className="weight-plan-item">
              <div className="weight-label">初始</div>
              <div className="weight-value">{mockData.initialWeight.toFixed(2)}</div>
            </div>
            <div className="weight-plan-center">
              <div className="progress-arc">
                <div className="progress-text">
                  <div className="progress-number">0</div>
                  <div className="progress-label">已减(公斤)</div>
                </div>
                <div className="progress-dot"></div>
              </div>
              <div className="week-progress">{mockData.weekProgress}</div>
            </div>
            <div className="weight-plan-item">
              <div className="weight-label">目标</div>
              <div className="weight-value">{mockData.targetWeight.toFixed(2)}</div>
            </div>
          </div>
        </div>

        {/* 饮食热量 */}
        <div className="card diet-card">
          <div className="card-header">
            <span className="card-title">饮食热量</span>
            <span className="glp-tag">GLP 饮食</span>
          </div>
          <div className="diet-main">
            <div className="remaining-calories">
              <div className="remaining-label">还可吃</div>
              <div className="remaining-value">{mockData.remainingCalories} 千卡</div>
            </div>
            <div className="calorie-boxes">
              <div className="calorie-box">
                <div className="calorie-number">{mockData.dietCalories}</div>
                <div className="calorie-label">饮食</div>
              </div>
              <div className="calorie-box">
                <div className="calorie-number">{mockData.exerciseCalories}</div>
                <div className="calorie-label">运动*0.9</div>
              </div>
            </div>
          </div>
          <div className="meal-icons">
            <div 
              className={`meal-item ${selectedMeal === "早餐" ? "active" : ""}`}
              onClick={() => handleOpenFoodPanel("早餐")}
            >
              <div className="meal-icon">🍳</div>
              <div className="meal-label">早餐</div>
            </div>
            <div 
              className={`meal-item ${selectedMeal === "午餐" ? "active" : ""}`}
              onClick={() => handleOpenFoodPanel("午餐")}
            >
              <div className="meal-icon">🍔</div>
              <div className="meal-label">午餐</div>
            </div>
            <div 
              className={`meal-item ${selectedMeal === "晚餐" ? "active" : ""}`}
              onClick={() => handleOpenFoodPanel("晚餐")}
            >
              <div className="meal-icon">🍜</div>
              <div className="meal-label">晚餐</div>
            </div>
            <div 
              className={`meal-item ${selectedMeal === "加餐" ? "active" : ""}`}
              onClick={() => handleOpenFoodPanel("加餐")}
            >
              <div className="meal-icon">🍎</div>
              <div className="meal-label">加餐</div>
            </div>
            <div 
              className={`meal-item ${selectedMeal === "运动" ? "active" : ""}`}
              onClick={() => handleOpenFoodPanel("运动")}
            >
              <div className="meal-icon">👟</div>
              <div className="meal-label">运动</div>
            </div>
          </div>
          <button className="camera-btn" onClick={() => handleOpenFoodPanel()}>
            <span className="camera-icon">📷</span>
            薄荷相机
          </button>
        </div>

        {/* 体重记录 */}
        <div className="card weight-record-card">
          <div className="card-header">
            <span className="card-title">体重记录</span>
            <span className="update-time">{mockData.weightUpdateTime} 更新</span>
          </div>
          <div className="weight-display">
            <div className="current-weight">{mockData.currentWeightDisplay.toFixed(2)} 公斤</div>
            <div className="weight-chart">
              <div className="chart-line"></div>
            </div>
          </div>
          <div className="weight-actions">
            <button className="scale-btn">
              <span>⚖️</span>
              智能秤
            </button>
            <button className="add-btn">+</button>
          </div>
        </div>

        {/* 运动记录 */}
        <div className="card exercise-card">
          <div className="card-header">
            <span className="card-title">运动记录</span>
          </div>
          <div className="exercise-stats">
            <div className="stat-item">
              <div className="stat-label">本周达成</div>
              <div className="stat-value">{mockData.weeklyExerciseDays} 天</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">每日平均</div>
              <div className="stat-value">{mockData.dailyAvgCalories} kcal</div>
            </div>
          </div>
          <div className="exercise-chart">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="chart-bar" style={{ height: `${Math.random() * 60 + 20}%` }}></div>
            ))}
          </div>
        </div>

        {/* 底部导航栏 */}
        <div className="bottom-nav">
          <div className="nav-item active">
            <span className="nav-icon">🍃</span>
            <span className="nav-label">记录</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">🤖</span>
            <span className="nav-label">广场</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">📊</span>
            <span className="nav-label">减重中心</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">🛍️</span>
            <span className="nav-label">商店</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">👤</span>
            <span className="nav-label">我的</span>
          </div>
        </div>

        {/* 浮动添加按钮 */}
        <button className="float-add-btn" onClick={() => handleOpenFoodPanel()}>+</button>
      </div>
    </div>
  );

  // 第三屏：食物选择面板
  if (screen === "food-select") {
    const currentDate = new Date();
    const month = currentDate.getMonth() + 1;
    const day = currentDate.getDate();
    
    return (
      <div className="app food-select-app">
        <div className="food-select-container">
          {/* 顶部导航栏 */}
          <div className="food-header">
            <button className="food-back-btn" onClick={() => setScreen("dashboard")}>
              <span className="back-icon">←</span>
            </button>
            <div className="food-date-selector">
              {month}月{day}日 {selectedMeal}
              <span className="dropdown-arrow">▼</span>
            </div>
            <button className="food-search-btn">🔍</button>
          </div>

          {/* 搜索栏和快捷操作 */}
          <div className="food-search-section">
            <div className="food-search-input">
              <span className="search-icon">Q</span>
              <input
                type="text"
                placeholder="请输入食物名称"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="quick-actions">
              <button className="quick-action-btn">
                <span>📋</span>
                复制记录
              </button>
              <button className="quick-action-btn">
                <span>⚡</span>
                快速记录
              </button>
              <button className="quick-action-btn">
                <span>📷</span>
                扫条形码
              </button>
            </div>
          </div>

          {/* 主内容区 */}
          <div className="food-content">
            {/* 左侧分类 */}
            <div className="food-categories">
              {foodCategories.map((category) => (
                <div
                  key={category}
                  className={`food-category-item ${selectedCategory === category ? "active" : ""}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </div>
              ))}
            </div>

            {/* 右侧食物列表 */}
            <div className="food-list">
              {filteredFoods.map((food) => (
                <div key={food.id} className="food-item">
                  <div className="food-item-left">
                    <div className="food-icon">{food.icon}</div>
                    <div className="food-info">
                      <div className="food-name">{food.name}</div>
                      <div className="food-calories">{food.calories} 千卡/{food.unit}</div>
                    </div>
                  </div>
                  <div className="food-item-right">
                    <div className="food-select-dot"></div>
                    <button 
                      className="food-add-btn"
                      onClick={() => handleAddFood(food)}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 底部操作栏 */}
          <div className="food-bottom-bar">
            <div className="food-meal-selector">
              <span className="meal-icon">🍽️</span>
              {selectedMeal}
              <span className="up-arrow">▲</span>
            </div>
            <button 
              className="food-complete-btn"
              onClick={() => setScreen("dashboard")}
            >
              完成
            </button>
          </div>
        </div>
      </div>
    );
  }
}
