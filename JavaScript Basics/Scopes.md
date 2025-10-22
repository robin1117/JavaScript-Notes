#### ***GLOBALLY VARIABLE DECLERATION***
If we define variable <font color="#00b0f0">globally</font> using <font color="#00b050">let</font> or <font color="#00b050">const</font> they were goes to Script Scope (Temporal dead zone).
<font color="#e36c09">Considered in memory creation phase</font>
<font color="#e36c09">And can`t` accessible until it initialize properly.</font>

variables with <font color="#ff0000">var</font> they were goes to global <font color="#00b0f0">windows object</font> and <font color="#00b0f0">pollute global space.</font>
<font color="#e36c09">Considered in memory creation phase</font>
<font color="#e36c09">They are accessible even as undefine also.</font>

<font color="#ff0000">Direct variable</font> , they were also goes to global windows object and pollute global space. 
<font color="#e36c09">Not Considered in memory creation phase</font>
<font color="#e36c09">They are accessible only after Execution Phase</font>

#### ***BLOCK LEVEL SCOPE***
Variables with in the block { } can`t` be accessible outside until it`s decleared with var or direct variable
![[Pasted image 20250111172225.png |500]]
![[Pasted image 20250111172314.png | 500]]

#### ***FUNCTION LEVEL SCOPE*** 
Variables with the <font color="#76923c">var, let, const</font> can`t` be accessible outside of function all these variables decleared with in the local Scope of function and distroyed with the function.

Only <font color="#fac08f">direct variable</font> accessible outside the function even after function ends.
![[Pasted image 20250111172627.png |500]]

![[Pasted image 20250111172649.png | 500]]


#### ***LEXICAL SCOPE***

If we define a <font color="#ff0000">function inside another function</font>, the inner function can access the variables from outer function this phenomenon  is called Lexical Scope.
<font color="#92d050">The scope is determined when innerFunction is defined (within outerFunction), not when it is invoked.</font>

|                     |                                      |                                                           |
| ------------------- | ------------------------------------ | --------------------------------------------------------- |
| **Feature**         | **Global Scope**                     | **Local Scope**                                           |
| **Declaration**     | Outside any function or block        | Inside a function or block                                |
| **Accessibility**   | Anywhere in the code                 | Only within the function/block                            |
| **Lifetime**        | Exists throughout the program's life | Created when the function/block runs; destroyed afterward |
| **Risk of Overlap** | High risk of variable collisions     | Lower risk due to isolated visibility                     |
==**Best Practices**==

1. Avoid declaring too many global variables.
2. Use <font color="#d83931">let</font> and <font color="#d83931">const</font> to define block-scoped variables.
3. Encapsulate variables in functions or modules to reduce the risk of conflicts.
4. Use strict mode<font color="#d83931"> ("use strict";) </font>to avoid unintentional global variable creation.

#basicsJS