const blk_pitn = {
        block1: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
        block2: [[0, 1], [0, 0], [-1, 0], [0, -1]],
        block3: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
        block4: [[0, 1], [0, 0], [-1, 0], [-1, -1]], /* 1 */
        block5: [[-1, 1], [0, 0], [-1, 0], [0, -1]],
        block6: [[0, -1], [0, 0], [-1, 0], [1, -1]],
        block7: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
        block8: [[-1, 1], [0, 0], [-1, 0], [-1, -1]], /* 3 */
        block9: [[0, -1], [0, 0], [-1, 0], [1, 0]],
        block10: [[-1, 1], [0, 0], [-1, 0], [1, 0]],
        block11: [[2, 0], [0, 0], [-1, 0], [1, 0]], /* — */
        block12: [[0, 1], [0, 0], [-1, 0], [0, -1]], /* 2 */
        block13: [[0, 1], [0, 0], [-1, 0], [-1, -1]], /* 1 */
        block14: [[1, 1], [0, 0], [-1, 0], [1, 0]],
        block15: [[1, -1], [0, 0], [-1, 0], [1, 0]],
        block16: [[-1, -1], [0, 0], [-1, 0], [1, 0]], /* 7 */
        block17: [[0, 1], [0, 0], [-1, 0], [0, -1]], /* 2 */
        block18: [[0, 1], [0, 0], [-1, 0], [-1, -1]], /* 1 */
        block19: [[0, -1], [0, 0], [-1, 0], [1, 0]], /* 9 */
        block20: [[1, -1], [0, 0], [-1, 0], [1, 0]],
        block21: [[0, 1], [0, 0], [-1, 0], [-1, -1]], /* 1 */
        block22: [[1, 1], [0, 0], [-1, 0], [1, 0]], /* 14 */
        block23: [[0, 2], [0, 0], [0, -1], [0, 1]],      /* | */
    },
    offset_pitn = {
        block1: [5, 3],
        block2: [5, 1],
        block3: [3, 4],
        block4: [3, 2],
        block5: [3, -1],
        block6: [2, 5],
        block7: [2, 1],
        block8: [1, -1],
        block9: [1, -3],
        block10: [1, 2],
        block11: [0, 3],
        block12: [0, 0], 
        block13: [-1, -4],
        block14: [0, -2],
        block15: [-2, 4],
        block16: [-2, 2],
        block17: [-2, 0],
        block18: [-3, -2],
        block19: [-4, 0],
        block20: [-3, 5],
        block21: [-5, 3],
        block22: [-4, 1],
        block23: [-6, 1],
    };

let blocks = document.getElementsByClassName("block"),
    block = blocks[0],
    love = document.getElementsByClassName("love")[0],
    timer = null,
    index = 0, 
    clone_block;    

block.style.top = "50%";
block.style.left = "50%";
block.style.margin = "-20px 0 0 -20px";
// ascunde complet blocul "template" (ca să nu mai vezi inima aia mică)
block.style.opacity = "0";
block.style.pointerEvents = "none";


const block_left = parseFloat(window.getComputedStyle(block, null).left.slice(0, -2)),
    block_top = parseFloat(window.getComputedStyle(block, null).top.slice(0, -2));

function Next() {
    if (++index >= 26) {
        clearInterval(timer);

        Rise();
        return;
    }

    

    block.style.left = block_left + 40 * offset_pitn["block" + index][0] + "px";
    block.style.top = block_top - 40 * offset_pitn["block" + index][1] + "px";
    for (let i = 0; i < block.children.length; i++) {
        block.children[i].style.left = blk_pitn["block" + index][i][0] * -40 + "px";
        block.children[i].style.top = blk_pitn["block" + index][i][1] * -40 + "px";
    }

    clone_block = block.cloneNode(true);
    clone_block.style.animation = 'fadeInHeart 0.6s ease-in-out forwards';
    if (index <= 23) {
    love.appendChild(clone_block);
}


    if (love.children.length >= 25) {
        block.style.display = "none";   
    }
}

function Rise() {
    console.log("开始升空");
    let timer2 = null,
        distance = 0;
    const target = 120, 
        speed = 2;

    let love_top = parseFloat(window.getComputedStyle(love, null).top.slice(0, -2));
    
    // Trigger text animation
    let loveText = document.getElementById('love-text');
    if (loveText) {
        loveText.classList.add('animate');
    }


    timer2 = setInterval(() => {
        distance += speed;
        // console.log(distance);
        if (distance >= target) {
            clearInterval(timer2);

            console.log("升空完毕");

        }

        love.style.top = (love_top - distance) + "px";

    }, 22);

}

window.onload = function () {
    setTimeout(() => {

        timer = setInterval(() => {
            Next();
        }, 150);


    }, 12000);
    
    // Add fireworks on text click
    let loveText = document.getElementById('love-text');
    if (loveText) {
        loveText.addEventListener('click', createFireworks);
    }
};

function createFireworks(e) {
    const colors = ['#FFD700', '#FFA500', '#FF69B4', '#FF1493', '#FFB6C1', '#FF6347'];
    const particleCount = 30;
    const rect = e.target.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2;
        const velocity = 5 + Math.random() * 10;
        const tx = Math.cos(angle) * velocity * 50;
        const ty = Math.sin(angle) * velocity * 50 + 100;
        
        const firework = document.createElement('div');
        firework.className = 'firework';
        firework.style.left = centerX + 'px';
        firework.style.top = centerY + 'px';
        firework.style.background = colors[Math.floor(Math.random() * colors.length)];
        firework.style.setProperty('--tx', tx + 'px');
        firework.style.setProperty('--ty', ty + 'px');
        firework.style.animation = `fireworkExplode ${1.5 + Math.random() * 0.5}s ease-out forwards`;
        
        document.body.appendChild(firework);
        
        setTimeout(() => {
            firework.remove();
        }, 2000);
    }
    
    // Show thought bubble after fireworks
    setTimeout(() => {
        showThoughtBubble(centerX, centerY);
    }, 800);
}

function showThoughtBubble(x, y) {
    const container = document.createElement('div');
    container.className = 'thought-bubble-container';
    container.style.left = (x + 200) + 'px';
    container.style.top = (y - 150) + 'px';
    
    const emoji = document.createElement('div');
    emoji.className = 'thought-bubble-emoji';
    emoji.innerHTML = '💭';
    
    const text = document.createElement('div');
    text.className = 'thought-bubble-text';
    text.innerHTML = 'te iubesc scumpa mea, mereu o voi face, esti cea mai speciala persoana din viata mea';
    
    container.appendChild(emoji);
    container.appendChild(text);
    document.body.appendChild(container);
}

window.addEventListener("click", () => {
    const music = document.getElementById("bg-music");

    music.play().catch(() => {});

    setTimeout(() => {
        music.muted = false;
    }, 1500);
});

