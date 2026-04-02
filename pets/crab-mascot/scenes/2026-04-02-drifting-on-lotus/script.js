const petButton = document.getElementById("petButton");
const caption = document.getElementById("caption");

const lines = [
  "小螃蟹正在假装很懂放松。",
  "它偷偷看了你一眼，又假装是在看云。",
  "草帽歪了一下，它立刻装作没事发生。",
  "荷叶晃起来的时候，它会悄悄挥一下小钳子。"
];

let index = 0;

petButton.addEventListener("click", () => {
  index = (index + 1) % lines.length;
  caption.textContent = lines[index];
});
