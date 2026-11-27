"use strict";

const branchByKey = new Map(branches.map(branch => [branch.key, branch]));
const visible = branch => branch.upgrades.filter(upgrade => upgrade.visibility !== "unpublished");
const branchContainer = document.getElementById("branches");
const detailContainer = document.getElementById("details");
const graphScroll = document.querySelector(".tree-scroll");
const routeButtons = document.querySelectorAll("[data-route]");
const cards = new Map();

let selected = { branch: "mechanical", tier: 1 };
let route = "all";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function icon(name) {
  const image = el("img");
  image.src = "assets/" + name + ".png";
  image.alt = "";
  image.draggable = false;
  return image;
}

function frame(name, className) {
  const block = el("span", className);
  block.append(icon(name));
  return block;
}

function addCard(panel, branch, tier, title, summary, iconName) {
  const merchant = tier === "merchant";
  const button = el("button", merchant ? "merchant-task" : "upgrade-card");
  button.type = "button";
  button.setAttribute("aria-controls", "details");
  button.id = "upgrade-" + branch.key + "-" + tier;
  if (merchant) button.setAttribute("aria-label", branch.name + "商人任务");

  const info = el("span", "card-info");
  if (!merchant) info.append(el("span", "card-tier", tierNames[tier]));
  info.append(el("strong", "card-title", title), el("span", "card-description", summary));
  button.append(frame(iconName, "node-icon"), info);
  button.addEventListener("click", () => select(branch.key, tier, true));
  cards.set(button.id, button);
  panel.append(button);
}

function buildTree() {
  for (const branch of branches) {
    const panel = el("section", "branch branch-" + branch.key);
    panel.dataset.branch = branch.key;
    const header = el("div", "branch-heading");
    const heading = el("h3");
    heading.append(icon(branch.icon), document.createTextNode(branch.name));
    header.append(heading);
    panel.append(header);

    for (const upgrade of visible(branch)) {
      addCard(panel, branch, upgrade.tier, upgrade.title, upgrade.summary, upgrade.icon);
    }
    addCard(panel, branch, "merchant", "商人任务", "隐藏升级条件", "emerald");
    branchContainer.append(panel);
  }
}

function section(title) {
  const block = el("section", "detail-section");
  block.append(el("h4", "", title));
  return block;
}

function amount(quantity) {
  return "×" + quantity;
}

function materialTile([key, quantity, label]) {
  const item = items[key];
  const row = el("li", "material");
  row.append(icon(item.icon), el("span", "material-name", label || item.name), el("strong", "material-quantity", amount(quantity)));
  return row;
}

function materials(title, entries) {
  const block = section(title);
  const list = el("ul", "material-list");
  for (const entry of entries) list.append(materialTile(entry));
  block.append(list);
  return block;
}

function renderIdentity(branch, title, label, iconName) {
  const identity = el("div", "detail-identity");
  const info = el("div", "detail-text");
  const titleNode = el("h3", "", title);
  titleNode.id = "detail-title";
  titleNode.tabIndex = -1;
  info.append(el("p", "detail-route", branch.name + " · " + label), titleNode);
  identity.append(frame(iconName, "detail-icon"), info);
  return identity;
}

function renderChoices(key) {
  const set = choiceSets[key];
  const block = section(set.label);
  if (set.description) block.append(el("p", "section-note", set.description));

  const list = el("ul", "choice-list");
  for (const item of set.options) {
    const row = el("li", "choice");
    row.append(icon(item.icon), el("span", "", item.name));
    if (item.quantity) row.append(el("strong", "", amount(item.quantity)));
    list.append(row);
  }
  block.append(list);
  return block;
}

function renderExpansion(expansion) {
  const block = section("追加升级");
  const capacities = Array.from({ length: expansion.limit + 1 }, (_, count) => expansion.base + count * expansion.amount);
  block.append(
    el("p", "section-note", expansion.description),
    el("strong", "capacity", capacities.join(" → ") + " " + expansion.unit)
  );
  return block;
}

function renderDetail() {
  const branch = branchByKey.get(selected.branch);
  if (selected.tier === "merchant") {
    const condition = section("解锁条件");
    condition.append(el("p", "section-note", "完成本路线对应的商人任务。"));
    detailContainer.replaceChildren(
      renderIdentity(branch, "商人任务", "隐藏升级", "emerald"),
      el("p", "detail-description", "此路线有一项与商人任务关联的隐藏升级。"),
      condition
    );
    return;
  }

  const upgrade = visible(branch).find(entry => entry.tier === selected.tier);
  const contents = [
    renderIdentity(branch, upgrade.title, tierNames[upgrade.tier], upgrade.icon),
    el("p", "detail-description", upgrade.description),
    materials("升级需求", upgrade.requirements)
  ];
  if (upgrade.choices) contents.push(renderChoices(upgrade.choices));
  if (upgrade.rescue) contents.push(materials("单次救援材料", [upgrade.rescue]));
  if (upgrade.expansion) contents.push(renderExpansion(upgrade.expansion));
  contents.push(el("p", "detail-description route-description", branch.description));
  detailContainer.replaceChildren(...contents);
}

function select(branch, tier, showDetails = false) {
  selected = { branch, tier };
  if (route !== "all" && route !== branch) route = branch;
  render();
  if (showDetails && matchMedia("(max-width: 940px)").matches) {
    document.getElementById("detail-title").focus({ preventScroll: true });
    document.getElementById("upgrade-detail").scrollIntoView({ block: "start", behavior: motionBehavior() });
  }
}

function render() {
  for (const [id, button] of cards) {
    const current = id === "upgrade-" + selected.branch + "-" + selected.tier;
    button.classList.toggle("selected", current);
    button.setAttribute("aria-pressed", String(current));
  }
  for (const button of routeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.route === route));
  }
  for (const branch of branchContainer.children) {
    branch.classList.toggle("route-dim", route !== "all" && route !== branch.dataset.branch);
  }
  renderDetail();
}

function motionBehavior() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function centerBranch(key, smooth = true) {
  const branch = branchContainer.querySelector('[data-branch="' + key + '"]');
  const padding = (graphScroll.clientWidth - branch.offsetWidth) / 2;
  graphScroll.scrollTo({ left: branch.offsetLeft - padding, behavior: smooth ? motionBehavior() : "instant" });
}

for (const button of routeButtons) {
  button.addEventListener("click", () => {
    route = button.dataset.route;
    if (route !== "all" && selected.branch !== route) {
      select(route, 1);
    } else {
      render();
    }
    centerBranch(selected.branch);
  });
}

buildTree();
render();
requestAnimationFrame(() => centerBranch(selected.branch, false));