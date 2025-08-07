function getElementWidth(content, border, padding) {
    const contentWidth = Number.parseFloat(content);
    const borderWidth = Number.parseFloat(border);
    const paddingWidth = Number.parseFloat(padding);
return contentWidth + borderWidth * 2 + paddingWidth * 2;
};

console.log(getElementWidth("50px", "8px", "4px")); // 74
console.log(getElementWidth("60px", "12px", "8.5px")); // 101
console.log(getElementWidth("200px", "0px", "0px")); // 200