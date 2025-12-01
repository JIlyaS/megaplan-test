import { highlightText } from "./highlightText";

export const findElementByTitle = (title: string) => {
  const itemListElement = document.querySelectorAll(".item-element");
  const matchingElements: HTMLLIElement[] = [];

  itemListElement.forEach((item) => {
    if (item?.textContent?.toLowerCase().includes(title.toLowerCase())) {
      matchingElements.push(item as HTMLLIElement);
    }
  });

  for (let item of itemListElement) {
    item.classList.add("hidden");
  }

  for (let item of matchingElements) {
    item.classList.remove("hidden");
    highlightText(item, title.toLowerCase());
  }
};
