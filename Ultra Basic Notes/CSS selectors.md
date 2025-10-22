
### **7. CSS Specificity (Precedence Order)**

1. Inline styles (`style="color: red;"`) → Highest priority
2. ID selectors (`#idname`)
3. Class, Attribute, and Pseudo-class selectors (`.class`, `[attr]`, `:hover`)
4. Element selectors (`p`, `div`, `h1`)
5. Universal selector (`*`) → Lowest priority


### **Brief Notes on CSS Selectors**

CSS selectors are used to target HTML elements for styling. Here are the main types:

1. **Basic Selectors**
    - **Universal Selector (`*`)**: Targets all elements.
    - **Element Selector (`tagname`)**: Targets all instances of a specific element.
    - **Class Selector (`.classname`)**: Targets elements with a specific class.
    - **ID Selector (`#idname`)**: Targets an element with a specific ID.

2. **Grouping and Combinator Selectors**
    - **Grouping Selector (`A, B`)**: Targets multiple elements.
    - **Descendant Selector (`A B`)**: Targets elements that are descendants of another element.
    - **Child Selector (`A > B`)**: Targets direct children of an element.
    - **Adjacent Sibling Selector (`A + B`)**: Targets an element immediately following another.
    - **General Sibling Selector (`A ~ B`)**: Targets all siblings of an element.

3. **Attribute Selectors**
    - **Exact Match (`[attr=value]`)**: Targets elements with a specific attribute value.
    - **Partial Match (`[attr*=value]`)**: Targets elements with an attribute containing a value.
    - **Starts With (`[attr^=value]`)**: Targets elements with an attribute starting with a value.
    - **Ends With (`[attr$=value]`)**: Targets elements with an attribute ending with a value.

4. **Pseudo-Class Selectors**
    - **Hover (`:hover`)**: Targets elements when hovered.
    - **Focus (`:focus`)**: Targets elements when focused.
    - **First Child (`:first-child`)**: Targets the first child element.
    - **Last Child (`:last-child`)**: Targets the last child element.
    - **nth-child (`:nth-child(n)`)**: Targets the nth child element.
    - **nth-of-type (`:nth-of-type(n)`)**: Targets the nth element of a specific type.

5. **Pseudo-Element Selectors**
    - **First Letter (`::first-letter`)**: Styles the first letter of an element.
    - **First Line (`::first-line`)**: Styles the first line of an element.
    - **Before (`::before`)**: Inserts content before an element.
    - **After (`::after`)**: Inserts content after an element.

6. **Special Selectors**
    - **:not(selector)**: Excludes elements matching the selector.
    - **:checked**: Targets checked elements.
    - **:disabled / :enabled**: Targets disabled or enabled elements.
    - **:empty**: Targets elements with no children.

#ultra_Basics