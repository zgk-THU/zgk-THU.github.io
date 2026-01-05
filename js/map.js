import Core from './core.js';
import DB from './data.js';

const MapEngine = {
    svg: null,
    g: null,
    viewport: null,
    transform: { x: 0, y: 0, scale: 0.8 },
    isDragging: false,
    startPos: { x: 0, y: 0 },

    init() {
        this.svg = document.getElementById('map-svg');
        this.g = document.getElementById('map-g');
        this.viewport = document.getElementById('viewport');

        if (!this.svg) return;

        this.setupListeners();
        this.initialFit();
    },

    setupListeners() {
        // 滚轮缩放
        this.viewport.addEventListener('wheel', (e) => {
            e.preventDefault();
            const factor = Math.pow(1.1, -e.deltaY / 100);
            this.zoom(factor, e.clientX, e.clientY);
        }, { passive: false });

        // 鼠标平移
        this.viewport.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            this.isDragging = true;
            this.startPos = { x: e.clientX - this.transform.x, y: e.clientY - this.transform.y };
        });

        window.addEventListener('mousemove', (e) => {
            if (!this.isDragging) return;
            this.transform.x = e.clientX - this.startPos.x;
            this.transform.y = e.clientY - this.startPos.y;
            this.apply();
        });

        window.addEventListener('mouseup', () => this.isDragging = false);

        // 板块点击
        document.querySelectorAll('.map-region').forEach(reg => {
            reg.addEventListener('click', (e) => {
                const id = reg.dataset.id;
                this.handleRegionClick(id);
            });
        });
    },

    zoom(factor, centerX, centerY) {
        const rect = this.svg.getBoundingClientRect();
        const mouseX = centerX - rect.left;
        const mouseY = centerY - rect.top;

        const newScale = Math.min(Math.max(0.4, this.transform.scale * factor), 5);
        
        this.transform.x = mouseX - (mouseX - this.transform.x) * (newScale / this.transform.scale);
        this.transform.y = mouseY - (mouseY - this.transform.y) * (newScale / this.transform.scale);
        this.transform.scale = newScale;
        
        this.apply();
    },

    apply() {
        if (this.g) {
            this.g.setAttribute('transform', `translate(${this.transform.x}, ${this.transform.y}) scale(${this.transform.scale})`);
        }
    },

    handleRegionClick(id) {
        const data = DB.regions[id];
        if (!data) return;

        // 解锁逻辑
        Core.unlockRegion(id);
        Core.updateSAN(-5);

        // 触发 UI 详情弹窗
        window.dispatchEvent(new CustomEvent('showDetails', { detail: data }));
    },

    initialFit() {
        const rect = this.viewport.getBoundingClientRect();
        this.transform.scale = 0.8;
        this.transform.x = (rect.width - 1000 * 0.8) / 2;
        this.transform.y = (rect.height - 800 * 0.8) / 2;
        this.apply();
    }
};

export default MapEngine;

