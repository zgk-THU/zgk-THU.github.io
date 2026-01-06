// 从 knowledge_framework.md 提取的层级数据结构
export const knowledgeTree = [
  {
    id: "topic-1",
    name: "专题一 集合、常用逻辑用语与不等式",
    level: 0,
    x: 100, y: 100,
    children: [
      {
        id: "1.1", name: "1.1 集合", level: 1, x: 50, y: 80,
        children: [
          { id: "1.1.1", name: "集合间基本关系的求解与应用", level: 2, x: 30, y: 60 },
          { id: "1.1.2", name: "集合运算问题的求解", level: 2, x: 70, y: 60 }
        ]
      },
      {
        id: "1.2", name: "1.2 常用逻辑用语", level: 1, x: 100, y: 130,
        children: [
          { id: "1.2.1", name: "充分条件与必要条件的判断及应用", level: 2, x: 80, y: 150 },
          { id: "1.2.2", name: "与全称（存在）量词命题有关的参数的求解", level: 2, x: 120, y: 150 }
        ]
      },
      {
        id: "1.3", name: "1.3 不等式的性质与解法", level: 1, x: 150, y: 80,
        children: [
          { id: "1.3.1", name: "一元二次不等式的解法", level: 2, x: 140, y: 60 },
          { id: "1.3.2", name: "二次不等式恒成立问题", level: 2, x: 160, y: 60 }
        ]
      },
      {
        id: "1.4", name: "1.4 基本不等式", level: 1, x: 150, y: 130,
        children: [
          { id: "1.4.1", name: "利用基本不等式求最值", level: 2, x: 150, y: 150 }
        ]
      }
    ]
  },
  {
    id: "topic-2",
    name: "专题二 函数及其性质",
    level: 0,
    x: 300, y: 100,
    children: [
      { id: "2.1", name: "2.1 函数的概念及表示", level: 1, x: 250, y: 70 },
      { id: "2.2", name: "2.2 函数的单调性和最值", level: 1, x: 300, y: 70 },
      { id: "2.3", name: "2.3 函数的奇偶性、周期性和对称性", level: 1, x: 350, y: 70 },
      { id: "2.4", name: "2.4 二次函数与幂函数", level: 1, x: 250, y: 130 },
      { id: "2.5", name: "2.5 指数与指数函数", level: 1, x: 300, y: 130 },
      { id: "2.6", name: "2.6 对数与对数函数", level: 1, x: 350, y: 130 },
      { id: "2.7", name: "2.7 函数的图象", level: 1, x: 270, y: 160 },
      { id: "2.8", name: "2.8 函数的零点与方程的根", level: 1, x: 330, y: 160 },
      { id: "2.9", name: "2.9 函数模型及应用", level: 1, x: 300, y: 190 }
    ]
  },
  {
    id: "topic-3",
    name: "专题三 导数及其应用",
    level: 0,
    x: 500, y: 100,
    children: [
      { id: "3.1", name: "3.1 导数的概念及运算", level: 1, x: 470, y: 80 },
      { id: "3.2", name: "3.2 导数与函数的单调性、极值和最值", level: 1, x: 530, y: 80 },
      { id: "3.3", name: "3.3 导数的综合应用", level: 1, x: 500, y: 130 }
    ]
  },
  {
    id: "topic-4",
    name: "专题四 三角函数与解三角形",
    level: 0,
    x: 700, y: 100,
    children: [
      { id: "4.1", name: "4.1 三角函数的概念、同角三角函数的基本关系及诱导公式", level: 1, x: 660, y: 70 },
      { id: "4.2", name: "4.2 三角恒等变换", level: 1, x: 740, y: 70 },
      { id: "4.3", name: "4.3 三角函数的图象与性质", level: 1, x: 660, y: 130 },
      { id: "4.4", name: "4.4 解三角形", level: 1, x: 740, y: 130 }
    ]
  },
  {
    id: "topic-5",
    name: "专题五 平面向量与复数",
    level: 0,
    x: 100, y: 280,
    children: [
      { id: "5.1", name: "5.1 平面向量的概念及线性运算、基本定理及坐标表示", level: 1, x: 70, y: 250 },
      { id: "5.2", name: "5.2 平面向量的数量积", level: 1, x: 130, y: 250 },
      { id: "5.3", name: "5.3 复数", level: 1, x: 100, y: 310 }
    ]
  },
  {
    id: "topic-6",
    name: "专题六 数列",
    level: 0,
    x: 300, y: 280,
    children: [
      { id: "6.1", name: "6.1 数列的概念及表示", level: 1, x: 260, y: 250 },
      { id: "6.2", name: "6.2 等差数列", level: 1, x: 340, y: 250 },
      { id: "6.3", name: "6.3 等比数列", level: 1, x: 260, y: 310 },
      { id: "6.4", name: "6.4 数列求和", level: 1, x: 340, y: 310 }
    ]
  },
  {
    id: "topic-7",
    name: "专题七 立体几何与空间向量",
    level: 0,
    x: 500, y: 280,
    children: [
      { id: "7.1", name: "7.1 空间几何体的结构特征、表面积和体积", level: 1, x: 450, y: 250 },
      { id: "7.2", name: "7.2 空间点、线、面的位置关系", level: 1, x: 550, y: 250 },
      { id: "7.3", name: "7.3 直线、平面平行的判定与性质", level: 1, x: 450, y: 310 },
      { id: "7.4", name: "7.4 直线、平面垂直的判定与性质", level: 1, x: 550, y: 310 },
      { id: "7.5", name: "7.5 空间角与空间距离、空间向量及应用", level: 1, x: 500, y: 350 }
    ]
  },
  {
    id: "topic-8",
    name: "专题八 平面解析几何",
    level: 0,
    x: 700, y: 280,
    children: [
      { id: "8.1", name: "8.1 直线和圆", level: 1, x: 660, y: 250 },
      { id: "8.2", name: "8.2 椭圆", level: 1, x: 740, y: 250 },
      { id: "8.3", name: "8.3 双曲线", level: 1, x: 660, y: 310 },
      { id: "8.4", name: "8.4 抛物线", level: 1, x: 740, y: 310 },
      { id: "8.5", name: "8.5 圆锥曲线的综合问题", level: 1, x: 700, y: 350 }
    ]
  },
  {
    id: "topic-9",
    name: "专题九 计数原理",
    level: 0,
    x: 200, y: 450,
    children: [
      { id: "9.1", name: "9.1 计数原理、排列与组合", level: 1, x: 170, y: 420 },
      { id: "9.2", name: "9.2 二项式定理", level: 1, x: 230, y: 420 }
    ]
  },
  {
    id: "topic-10",
    name: "专题十 概率",
    level: 0,
    x: 400, y: 450,
    children: [
      { id: "10.1", name: "10.1 随机事件、古典模型与条件概率", level: 1, x: 350, y: 420 },
      { id: "10.2", name: "10.2 离散型随机变量及其分布列、均值、方差", level: 1, x: 450, y: 420 },
      { id: "10.3", name: "10.3 二项分布、超几何分布及正态分布", level: 1, x: 400, y: 480 }
    ]
  },
  {
    id: "topic-11",
    name: "专题十一 统计",
    level: 0,
    x: 600, y: 450,
    children: [
      { id: "11.1", name: "11.1 用样本估计总体", level: 1, x: 560, y: 420 },
      { id: "11.2", name: "11.2 成对数据的统计分析", level: 1, x: 640, y: 420 }
    ]
  }
];

// 颜色映射
export const topicColors = {
  "topic-1": "#e74c3c",  // 红 - 集合逻辑
  "topic-2": "#3498db",  // 蓝 - 函数
  "topic-3": "#9b59b6",  // 紫 - 导数
  "topic-4": "#e67e22",  // 橙 - 三角
  "topic-5": "#1abc9c",  // 青 - 向量复数
  "topic-6": "#f1c40f",  // 黄 - 数列
  "topic-7": "#34495e",  // 深灰 - 立体几何
  "topic-8": "#27ae60",  // 绿 - 解析几何
  "topic-9": "#e91e63",  // 粉 - 计数
  "topic-10": "#00bcd4", // 浅蓝 - 概率
  "topic-11": "#795548"  // 棕 - 统计
};

