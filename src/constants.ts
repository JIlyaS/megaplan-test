export const REGEX_CLEAR_HIGHLIGHT = /<mark>|<\/mark>/g;
export const REGEX_MARK_HIGHLIGHT = /(<mark class="highlight">|<\/mark>)/gim;
export const REGEX_CLEAR_TAG_MARK = /<[^>]*>/g;

export const MARK_TAG_NAME = "mark";
export const REPLACE_VALUE = '<mark class="highlight">$&</mark>';
