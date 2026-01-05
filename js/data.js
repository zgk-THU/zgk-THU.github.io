/**
 * 核心数据库：包含数学知识、生物设定、调查日志及拼图
 */
const DB = {
    regions: {
        logic: {
            id: "logic",
            title: "逻辑荒原",
            math: "∀x∈M, P(x) ⇔ ∃x₀∈M, ¬P(x₀) 是谎言",
            creatures: "集合小章鱼 (Set Octopus)、计数之手",
            img: "assets/集合章鱼.png",
            secondaryImg: "assets/计数之手.png",
            desc: "理性的边缘。这里的生物通过集合的交并补运算来吞噬现实。如果你无法区分充分条件和必要条件，你将被那些触手永远地归入'补集'之中。",
            journal: "10月12日：荒原上的雾越来越浓了，我发现我的笔记开始自动分类。我必须小心，不要被它们归类到'空集'里。那些漂浮的'计数之手'一直在指点着我的错误。",
            puzzle: {
                q: "若集合 A={1,2}, B={2,3}，则 A∩B 是什么？",
                a: "{2}"
            }
        },
        functions: {
            id: "functions",
            title: "函树迷雾森林",
            math: "f(x) = a^x (a > 1) 导致指数级疯狂",
            creatures: "函树 (Function Tree)、斐波那契螺旋",
            img: "assets/函树.png",
            secondaryImg: "assets/斐波那契.png",
            desc: "植被严格遵循函数映射生长。一旦变量发生偏移，森林就会瞬间坍塌重构。小心指数爆炸，它会让你在瞬间老去。",
            journal: "11月5日：我迷路了。在这里，变量的变化不是线性的。我看到指数增长的树枝正在吞噬天空。森林深处隐藏着斐波那契的秘密，每一片叶子都符合黄金分割。",
            puzzle: {
                q: "函数 f(x)=2^x，当 x=3 时 f(x) 是多少？",
                a: "8"
            }
        },
        geometry: {
            id: "geometry",
            title: "几何遗迹",
            math: "a² + b² = c² (在非欧空间失效)",
            creatures: "圆锥曲线石碑、公理圣殿",
            img: "assets/勾股定理.png",
            secondaryImg: "assets/公理圣殿.png",
            desc: "巨大的几何体在空间中自我折叠。如果不建立精准的直角坐标系，你看到的每一个平面都是陷阱。空间在这里是不连续的。",
            journal: "12月1日：空间塌陷了。坐标轴正在扭曲，我无法分辨哪一条是 z 轴。我终于抵达了公理圣殿，但那里的公理已经全部破碎。",
            puzzle: {
                q: "勾股定理中，直角边为3和4，斜边是多少？",
                a: "5"
            }
        },
        chaos: {
            id: "chaos",
            title: "混沌赌场",
            math: "P(A|B) = P(AB)/P(B) - 条件概率的诅咒",
            creatures: "杨辉三角鳐、帕斯卡幽灵",
            img: "assets/杨辉三角.png",
            secondaryImg: "assets/帕斯卡赌场.png",
            desc: "概率的终点。信徒们向大数定律祈祷，试图在千万次掷骰子中寻找那唯一的期望值。运气是这里唯一的通行证。",
            journal: "1月14日：赌场里的筹码都是脑细胞。大数定律告诉我们，只要待得够久，疯狂就是必然的。帕斯卡的赌场里永远没有赢家。",
            puzzle: {
                q: "投掷一枚硬币，正面向上的概率是多少？",
                a: "0.5"
            }
        },
        limits: {
            id: "limits",
            title: "极限深渊",
            math: "lim_{Δx→0} [f(x+Δx)-f(x)]/Δx = ∞",
            creatures: "i海马、芝诺之龟",
            img: "assets/i海马.png",
            secondaryImg: "assets/芝诺之龟.png",
            desc: "时间在无穷小中坍缩。i海马在虚数之海中游弋，它们存在于复平面的阴影里。当你凝视深渊，导数正以无限的速度反观你。",
            journal: "2月29日：时间停止了。不，它只是在趋近于零。我触碰到了切线，它冰冷如铁。芝诺之龟在我脚下爬行，我永远也追不上它。",
            puzzle: {
                q: "导数描述的是曲线在那一点的什么？(两个字)",
                a: "斜率"
            }
        }
    },
    landmarks: {
        beach: {
            title: "常识海滩",
            img: "assets/常识海滩.png",
            desc: "一切调查的起点。当你离开这里，你就离开了理性的庇护。"
        },
        sea: {
            title: "数学之海",
            img: "assets/数学之海.png",
            desc: "连接所有区域的危险水域。水下潜伏着不可描述的公理。"
        }
    }
};

export default DB;
