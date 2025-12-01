import { MARK_TAG_NAME, REGEX_CLEAR_TAG_MARK } from "../constants";
import { findElementByTitle } from "../helpers/findElementByTitle";

export const renderSearch = (): HTMLDivElement => {
  const searchWrapperElement = document.createElement("div");
  searchWrapperElement.classList.add("search-input-wrapper");
  const searchInputElement = document.createElement("input");
  searchInputElement.type = "text";
  searchInputElement.placeholder = "Поиск по отделам";
  searchInputElement.name = "search";
  searchInputElement.classList.add("search-input");

  searchInputElement.addEventListener("input", function () {
    const itemElement = document.querySelectorAll(".item-element");

    if (!this.value.trim().length) {
      for (let item of itemElement) {
        if (item.classList.contains("hidden")) {
          item.classList.remove("hidden");
        }
        if (item.classList.contains("hidden-content")) {
          item.classList.remove("hidden-content");
        }

        if (
          Array.from(item.children).every(
            (el) => el.tagName.toLowerCase() === MARK_TAG_NAME
          )
        ) {
          item.innerHTML = item.innerHTML.replace(REGEX_CLEAR_TAG_MARK, "");
        }
      }
    } else {
      findElementByTitle(this.value);
    }
  });

  searchWrapperElement.appendChild(searchInputElement);

  return searchWrapperElement;
};
