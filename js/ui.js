const UI = {
    // 模拟纸张摩擦声
    playPaperSound() {
        // 此处可添加 Audio 对象逻辑
        console.log("Paper sound...");
    },

    // 随机增加手绘注记
    addMarginalia() {
        const paper = document.getElementById('paper-container');
        const notes = [
            "在此处观测到非欧几何扭曲",
            "f(x) 的极限不存在",
            "谁在凝视 i？",
            "空间塌陷中..."
        ];
        
        const note = document.createElement('div');
        note.innerText = notes[Math.floor(Math.random() * notes.length)];
        note.style.position = 'absolute';
        note.style.left = Math.random() * 80 + 10 + '%';
        note.style.top = Math.random() * 80 + 10 + '%';
        note.style.fontFamily = "'Zhi Mang Xing', cursive";
        note.style.opacity = '0.3';
        note.style.pointerEvents = 'none';
        note.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;
        paper.appendChild(note);
    }
};

export default UI;


