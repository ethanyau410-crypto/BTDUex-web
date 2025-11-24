var lastTime = 0;
var animationElements = [];
const windwMiddle = window.innerHeight - 80;

const db = () => {
    let currentTime = Date.now();
    if (currentTime - lastTime >= 100) {
        lastTime = currentTime;

        return true;
    }

    return false;
};

const getAnimationElements = () => {
    animationElements = document.querySelectorAll('.animationContent');
};

const getElementsRect = () => {
    const tops = [];
    animationElements.forEach(item => {
        const target = item.querySelector('.animationCross');
        const clientRect = target.getBoundingClientRect();
        tops.push(clientRect.y);
    });

    return tops;
};

const onScroll = () => {
    if (!db() || animationElements.length == 0) return;

    const tops = getElementsRect();
    for (let i = 0; i < tops.length; i++) {
        if (tops[i] < windwMiddle) {
            if (!animationElements[i].getAttribute('animationDefault')) {
                animationElements[i].setAttribute('animationDefault', 'animationDefault');
            }
        }
    }
};

export default {
    bind(callback) {
        //缓存元素节点
        getAnimationElements();

        //滚动条还没开始滚动之前先把可视区的视图执行一遍
        onScroll();

        window.onscroll = () => {
            onScroll();

            callback && callback();
        };
    },
    unBind() {
        window.onscroll = null;
    }
};