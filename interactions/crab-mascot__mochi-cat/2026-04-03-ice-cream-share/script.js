const memoryLine = document.getElementById("memoryLine");

document.getElementById("crab").addEventListener("click", () => {
  memoryLine.textContent = "小螃蟹先嘴硬地说自己不爱吃甜的，下一秒又偷看了冰淇淋一眼。";
});

document.getElementById("cat").addEventListener("click", () => {
  memoryLine.textContent = "麻薯猫把冰淇淋往中间推了推，像是在说“我们一起吃刚刚好”。";
});

document.getElementById("iceCream").addEventListener("click", () => {
  memoryLine.textContent = "融化的甜味让它们都安静了几秒，这一口像一个小小的夏天。";
});
