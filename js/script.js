"use strict";

// トップSwiperスライダー
{
  const swiper = new Swiper(".swiper", {
    loop:true,
    speed:2000,
    effect:"fade",
    autoplay:{
      delay:3000,
    },
  });
}




// 紅葉パーティクル
let leafContainer = document.querySelector("#slider");
let leafContainer2 = document.querySelector("#slider");

const createLeaf = () => {
  // 紅葉の要素を生成
  let leaf = document.createElement("span");
  leaf.className = "leaf";
  
  // 紅葉が落ち始める位置を決める
  leaf.style.left = Math.random() * 100 + "%";
  leafContainer.appendChild(leaf);

  // 10秒後に紅葉を消す
  setTimeout(() => {
    leaf.remove();
  }, 10000);
};

const createLeaf2 = () => {
  // 紅葉の要素を生成
  let leaf2 = document.createElement("span");
  leaf2.className = "leaf2";
  
  // 紅葉が落ち始める位置を決める
  leaf2.style.left = Math.random() * 100 + "%";
  leafContainer2.appendChild(leaf2);

  // 10秒後に紅葉を消す
  setTimeout(() => {
    leaf2.remove();
  }, 10000);
};

setInterval(createLeaf, 1000);
setInterval(createLeaf2, 1000);


// ハンバーガーメニュー
const hmb = document.querySelector(".hmb");
const drawerNav = document.querySelector(".drawer-nav");
const links = document.querySelectorAll(".drawer-nav a");

// ボタンで開閉
function drawer(){
  hmb.classList.toggle("active");
  drawerNav.classList.toggle("open");
}

document.querySelector(".hmb").addEventListener("click", function(){
  drawer(),false;
});

// aタグクリックで閉じる
links.forEach(link => {
  link.addEventListener("click", () => {
    hmb.classList.remove("active");
    drawerNav.classList.remove("open");
  });
});

// スクロールイベント
// 全体指定
ScrollReveal({
  reset:true,
  distance: "60px",
  delay:500,
  duration:2000
});

// セクション1
ScrollReveal().reveal('#sec-01 dt',{origin:"bottom"});
ScrollReveal().reveal('#sec-01 dd',{origin:"bottom", delay:1000});
ScrollReveal().reveal('#sec-01 img',{origin:"bottom",delay:2000, distance:"1px"});

// セクション2
ScrollReveal().reveal('.sec-02-child1 img',{origin:"left"});
ScrollReveal().reveal('.sec-02-child1 p',{origin:"right", delay:1000});
ScrollReveal().reveal('.sec-02-child1 span',{origin:"right", delay:1500});

ScrollReveal().reveal('.sec-02-child2 img',{origin:"right"});
ScrollReveal().reveal('.sec-02-child2 p',{origin:"left",delay:1000});
ScrollReveal().reveal('.sec-02-child2 span',{origin:"left",delay:1500});

// フッター
ScrollReveal().reveal('footer li',{origin:"bottom",delay:500, interval:200});