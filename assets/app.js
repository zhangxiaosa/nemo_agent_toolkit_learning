/* 交互：代码块工具条、复制、阅读进度、移动端抽屉 */
(function(){
  // ---- 代码块：包一层 + 语言标签 + 复制 ----
  document.querySelectorAll(".prose pre").forEach(function(pre){
    if(pre.parentElement && pre.parentElement.classList.contains("code")) return;
    const lang = pre.dataset.lang || "code";
    const wrap = document.createElement("div");
    wrap.className = "code";
    const bar = document.createElement("div");
    bar.className = "code-bar";
    bar.innerHTML = '<span class="code-lang">' + lang + '</span>' +
      '<button class="code-copy" type="button">复制</button>';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(bar);
    wrap.appendChild(pre);
    bar.querySelector(".code-copy").addEventListener("click", function(){
      const txt = pre.innerText;
      const btn = this;
      const done = function(){ btn.textContent = "已复制"; setTimeout(function(){ btn.textContent = "复制"; }, 1400); };
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(done, function(){ btn.textContent = "复制失败"; });
      } else {
        const ta = document.createElement("textarea");
        ta.value = txt; document.body.appendChild(ta); ta.select();
        try{ document.execCommand("copy"); done(); }catch(e){ btn.textContent = "复制失败"; }
        document.body.removeChild(ta);
      }
    });
  });

  // ---- 阅读进度 ----
  const bar = document.querySelector(".progress i");
  if(bar){
    const update = function(){
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0) + "%";
    };
    document.addEventListener("scroll", update, {passive:true});
    update();
  }

  // ---- 移动端抽屉 ----
  document.querySelectorAll(".menu-btn").forEach(function(btn){
    btn.addEventListener("click", function(){ document.body.classList.toggle("nav-open"); });
  });
  const scrim = document.querySelector(".scrim");
  if(scrim) scrim.addEventListener("click", function(){ document.body.classList.remove("nav-open"); });

  // ---- 键盘：← → 翻页 ----
  document.addEventListener("keydown", function(e){
    if(e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    const pager = document.getElementById("pager");
    if(!pager) return;
    if(e.key === "ArrowLeft"){
      const a = pager.querySelector("a.prev"); if(a && a.href) location.href = a.href;
    } else if(e.key === "ArrowRight"){
      const a = pager.querySelector("a.next"); if(a && a.href) location.href = a.href;
    }
  });
})();