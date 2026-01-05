import Core from './core.js';
import DB from './data.js';

const ViewManager = {
    init() {
        window.addEventListener('viewChanged', (e) => {
            const { viewId } = e.detail;
            if (viewId === 'bestiary') this.renderBestiary();
            if (viewId === 'journal') this.renderJournal();
        });
    },

    renderBestiary() {
        const grid = document.getElementById('bestiary-grid');
        if (!grid) return;

        grid.innerHTML = "";
        Object.values(DB.regions).forEach(data => {
            const isUnlocked = Core.state.unlocked.has(data.id);
            const card = document.createElement('div');
            card.className = `creature-card ${isUnlocked ? 'unlocked' : 'locked'}`;
            card.style.setProperty('--rot', (Math.random() * 6 - 3) + 'deg');
            
            card.innerHTML = `
                <div class="card-inner">
                    <img src="${data.img}" style="${isUnlocked ? '' : 'filter: grayscale(1) brightness(0.1);'}">
                    <h3>${isUnlocked ? data.title : '???'}</h3>
                    <p>${isUnlocked ? data.creatures : '[ 未解锁 ]'}</p>
                </div>
            `;
            grid.appendChild(card);
        });
    },

    renderJournal() {
        const container = document.getElementById('journal-container');
        if (!container) return;

        container.innerHTML = "";
        const unlockedIds = Array.from(Core.state.unlocked);
        
        if (unlockedIds.length === 0) {
            container.innerHTML = `<p class="empty-msg">笔记中只有空白和混乱的线条。去地图上寻找真相...</p>`;
            return;
        }

        unlockedIds.forEach(id => {
            const data = DB.regions[id];
            const entry = document.createElement('div');
            entry.className = "journal-entry";
            entry.innerHTML = `
                <span class="entry-date">调查记录: ${data.title}</span>
                <p class="entry-content">${data.journal}</p>
                <div class="entry-math-seal">${data.math}</div>
            `;
            container.appendChild(entry);
        });
    }
};

export default ViewManager;

