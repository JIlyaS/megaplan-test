import {
  MARK_TAG_NAME,
  REGEX_CLEAR_HIGHLIGHT,
  REGEX_MARK_HIGHLIGHT,
  REPLACE_VALUE,
} from "../constants";

export const highlightText = (node: HTMLLIElement, title: string) => {
  const text = node.innerText.replace(REGEX_CLEAR_HIGHLIGHT, "");

  if (
    Array.from(node.children).every((item) => {
      return item?.tagName.toLowerCase() === MARK_TAG_NAME;
    })
  ) {
    node.innerHTML = text;
  }

  if (node && !node.children.length) {
    if (node && !node.children.length) {
      const initText = node.textContent || "";
      let currentText = node.textContent || "";
      let startIndex = currentText.toLowerCase().indexOf(title);

      if (startIndex !== -1) {
        let endIndex = startIndex + title.length;
        let highlightedSubstring = currentText.slice(startIndex, endIndex);
        const regex = new RegExp(title, "gi");
        currentText =
          initText.substring(0, startIndex) +
          highlightedSubstring.replace(REGEX_MARK_HIGHLIGHT, "") +
          initText.substring(endIndex);

        const newText = currentText.replace(regex, REPLACE_VALUE);
        node.innerHTML = newText;
      }
    }
  }
};
