import data from "./data.json";
import { transformData } from "./helpers/transformData";
import { renderSearch } from "./renders/renderSearch";
import { renderTree } from "./renders/renderTree";

import "./style.css";

const searchInputElement = renderSearch();
const treeElement = renderTree(transformData(data.data));

document.body.appendChild(searchInputElement);
document.body.appendChild(treeElement);
