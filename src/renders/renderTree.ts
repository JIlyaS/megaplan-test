import type { ITransformUnit } from "../types";

export const createTree = (
  container: HTMLElement,
  treeData: ITransformUnit[]
) => {
  const listElement = document.createElement("ul");
  listElement.classList.add("list-element");

  treeData.forEach((item) => {
    const itemElement = document.createElement("li");
    itemElement.textContent = item.name;
    itemElement.classList.add("item-element");
    itemElement.addEventListener("click", function (evt) {
      evt.stopPropagation();
    });

    if (Array.isArray(item.children) && item.children.length > 0) {
      itemElement.classList.add("arrow");
      itemElement.addEventListener("click", function (evt) {
        evt.stopPropagation();
        if (this.classList.contains("hidden-content")) {
          this.classList.remove("hidden-content");
        } else {
          this.classList.add("hidden-content");
        }
      });
      createTree(itemElement, item.children);
    }

    listElement.appendChild(itemElement);
  });

  container.appendChild(listElement);
};

export const renderTree = (treeData: ITransformUnit[]): HTMLElement => {
  const rootTreeElement = document.createElement("ul");
  rootTreeElement.classList.add("list-element");

  const topTextTree = document.createElement("li");
  topTextTree.classList.add("arrow");
  topTextTree.addEventListener("click", function (evt) {
    evt.stopPropagation();
    if (this.classList.contains("hidden-content")) {
      this.classList.remove("hidden-content");
    } else {
      this.classList.add("hidden-content");
    }
  });

  topTextTree.textContent = "Все отделы";
  topTextTree.classList.add("item-element");

  rootTreeElement.appendChild(topTextTree);

  createTree(topTextTree, treeData);

  return rootTreeElement;
};
