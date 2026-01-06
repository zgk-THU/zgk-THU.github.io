import DB from './data.js';

const Core = {
    state: {
        san: 100,
        unlocked: new Set(JSON.parse(localStorage.getItem('math_map_unlocked')) || []),
        currentView: 'map'
    },

    init() {
        this.loadState();
        this.updateSANUI();
        console.log("Core initialized.");
    },

    switchView(viewId) {
        this.state.currentView = viewId;
        
        // 切换 DOM 显隐
        document.querySelectorAll('.view-section').forEach(el => {
            el.style.display = 'none';
        });
        const targetView = document.getElementById(`${viewId}-view`);
        if (targetView) targetView.style.display = (viewId === 'map' ? 'flex' : 'block');

        // 更新导航高亮
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.view === viewId);
        });

        // 触发特定视图的渲染逻辑
        window.dispatchEvent(new CustomEvent('viewChanged', { detail: { viewId } }));
    },

    updateSAN(delta) {
        this.state.san = Math.max(0, Math.min(100, this.state.san + delta));
        this.updateSANUI();
        
        // Broadcast SAN update
        window.dispatchEvent(new CustomEvent('san-update', { detail: { san: this.state.san } }));

        if (this.state.san <= 0) {
            alert("【警告】认知崩坏。理智清零。");
            this.resetProject();
        }
    },

    updateSANUI() {
        const sanVal = document.getElementById('san-val');
        const sanFill = document.getElementById('san-fill');
        if (sanVal) sanVal.innerText = this.state.san;
        if (sanFill) sanFill.style.width = this.state.san + "%";

        // SAN值低时的全屏效果
        if (this.state.san < 40) {
            document.body.style.filter = `contrast(1.2) sepia(0.5) blur(${(40 - this.state.san) / 10}px)`;
        } else {
            document.body.style.filter = 'none';
        }
    },

    unlockRegion(id) {
        if (!this.state.unlocked.has(id)) {
            this.state.unlocked.add(id);
            this.saveState();
        }
    },

    getRegionData(id) {
        return DB.regions[id];
    },

    saveState() {
        localStorage.setItem('math_map_unlocked', JSON.stringify(Array.from(this.state.unlocked)));
    },

    loadState() {
        // 已在初始化时从 localStorage 读取
    },

    resetProject() {
        localStorage.clear();
        location.reload();
    }
};

export default Core;

