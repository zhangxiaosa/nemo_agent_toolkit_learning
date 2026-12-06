/* 站点导航数据与渲染 —— 所有页面共用 */
const PAGES = [
  { id:"01", file:"01-overview.html",  group:"总览",
    title:"项目定位与架构总览", short:"NeMo Agent Toolkit 是什么、不是什么",
    tags:["概览","定位"] },
  { id:"02", file:"02-install.html",   group:"总览",
    title:"安装、CLI 与快速上手", short:"包结构、extras、nat 命令族",
    tags:["安装","CLI"] },

  { id:"03", file:"03-config.html",    group:"构建工作流",
    title:"配置模型：一份 YAML 定义一切", short:"functions / workflow / 继承 / 插值",
    tags:["YAML","配置"] },
  { id:"04", file:"04-functions.html", group:"构建工作流",
    title:"函数与函数组", short:"最小执行单元与共享上下文的打包方式",
    tags:["Function","Function Group"] },
  { id:"05", file:"05-models.html",    group:"构建工作流",
    title:"模型与数据层", short:"LLM / Embedder / Retriever / Memory / Object Store",
    tags:["模型","RAG","存储"] },
  { id:"06", file:"06-agents.html",    group:"构建工作流",
    title:"Agent 与执行器", short:"九种编排范式的适用边界",
    tags:["Agent","编排"] },

  { id:"07", file:"07-protocols.html", group:"协议与运行",
    title:"MCP 与 A2A 双协议", short:"既能当宿主，也能当服务器",
    tags:["MCP","A2A"] },
  { id:"08", file:"08-serving.html",   group:"协议与运行",
    title:"运行、API 服务与 UI", short:"nat run / serve / 前端 / 接入现有 Agent",
    tags:["服务化","UI"] },

  { id:"09", file:"09-observability.html", group:"可观测与优化",
    title:"可观测性与中间件", short:"遥测 exporter 与横切能力注入",
    tags:["Telemetry","Middleware"] },
  { id:"10", file:"10-evaluation.html", group:"可观测与优化",
    title:"评测、剖析与容量规划", short:"nat eval / profiler / optimize / sizing",
    tags:["Eval","Profiler"] },
  { id:"11", file:"11-finetuning.html", group:"可观测与优化",
    title:"微调与强化学习闭环", short:"Trajectory → Reward → Trainer",
    tags:["Finetune","RL"] },

  { id:"12", file:"12-extend.html",    group:"扩展与决策",
    title:"插件体系与自定义组件", short:"entry point + decorator 的全部扩展点",
    tags:["Plugin","扩展"] },
  { id:"13", file:"13-strategy.html",  group:"扩展与决策",
    title:"与 Intel EAT 的对比与选型", short:"定位差异、能力矩阵、弃用后的迁移路线",
    tags:["对比","选型"] },
  { id:"14", file:"examples/index.html", group:"扩展与决策",
    title:"示例与 Demo", short:"13 个可直接抄的配置骨骼",
    tags:["Demo","配置"] },

  { id:"15", file:"15-dynamic-workflow.html", group:"专题",
    title:"动态工作流：能不能做、怎么做", short:"Agent 自动生成 DAG 并执行的可行路径",
    tags:["DAG","Planner","调度","选型"] }
];

const BASE = (typeof window !== "undefined" && window.NAT_BASE) || "";

const SITE = {
  name: "NeMo Agent Toolkit",
  sub: "架构与模块拆解 · v1.9",
  repo: "https://github.com/zhangxiaosa/nemo_agent_toolkit_learning"
};

(function renderNav(){
  const host = document.getElementById("sidebar");
  if(!host) return;
  const cur = document.body.dataset.page || "";
  const groups = [];
  PAGES.forEach(p => {
    let g = groups.find(x => x.name === p.group);
    if(!g){ g = {name:p.group, items:[]}; groups.push(g); }
    g.items.push(p);
  });

  let html = `
  <div class="sb-top">
    <a class="brand" href="${BASE}index.html" style="border:0">
      <div class="brand-mark">NV</div>
      <div class="brand-txt"><b>${SITE.name}</b><span>${SITE.sub}</span></div>
    </a>
    <div class="sb-search">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      <input id="navSearch" type="search" placeholder="筛选模块…" autocomplete="off">
    </div>
  </div>
  <nav class="sb-nav" id="navList">
    <a class="sb-link ${cur==='home'?'active':''}" href="${BASE}index.html" data-key="首页 概览 导航 home"><em>00</em><span>首页 · 模块地图</span></a>`;

  groups.forEach(g => {
    html += `<div class="sb-group">${g.name}</div>`;
    g.items.forEach(p => {
      const act = (cur === p.id) ? "active" : "";
      html += `<a class="sb-link ${act}" href="${BASE}${p.file}" data-key="${p.id} ${p.title} ${p.short} ${p.tags.join(' ')}">
        <em>${p.id}</em><span>${p.title}</span></a>`;
    });
  });

  html += `</nav>
  <div class="sb-foot">基于官方文档 v1.9 整理<br><b>注意</b>：上游已于 2026-10 标记弃用</div>`;

  host.innerHTML = html;

  // 搜索过滤
  const input = document.getElementById("navSearch");
  const links = Array.prototype.slice.call(host.querySelectorAll(".sb-link"));
  if(input){
    input.addEventListener("input", function(){
      const q = this.value.trim().toLowerCase();
      links.forEach(a => {
        const hit = !q || (a.dataset.key || "").toLowerCase().indexOf(q) > -1;
        a.classList.toggle("hide", !hit);
      });
      host.querySelectorAll(".sb-group").forEach(g => {
        let n = g.nextElementSibling, any = false;
        while(n && !n.classList.contains("sb-group")){
          if(n.classList.contains("sb-link") && !n.classList.contains("hide")) any = true;
          n = n.nextElementSibling;
        }
        g.style.display = any ? "" : "none";
      });
    });
  }

  // 上一页 / 下一页
  const pager = document.getElementById("pager");
  if(pager){
    const i = PAGES.findIndex(p => p.id === cur);
    let prev = null, next = null;
    if(cur === "home"){ next = PAGES[0]; }
    else if(i > -1){
      prev = i > 0 ? PAGES[i-1] : {file:"index.html", title:"首页 · 模块地图"};
      next = i < PAGES.length-1 ? PAGES[i+1] : null;
    }
    pager.innerHTML =
      (prev ? `<a class="prev" href="${BASE}${prev.file}"><span>← 上一节</span><b>${prev.title}</b></a>` : `<a class="empty"></a>`) +
      (next ? `<a class="next" href="${BASE}${next.file}"><span>下一节 →</span><b>${next.title}</b></a>` : `<a class="empty"></a>`);
  }
})();