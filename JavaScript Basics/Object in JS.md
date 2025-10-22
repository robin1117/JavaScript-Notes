✅When we make any simple object using object literals { } or in any way.

![[Pasted image 20250111155410.png | 350]]

✅Both of the object will have there own separate space in Memory, No matter  they have same Data in it.

✅We can compare both the Object using Comparision operators (`==,===`) in the case of non primitives it compares based on Reference rather than values.

![[Pasted image 20250111155423.png | 400]]

✅When comparing objects (or any non-primitive types like arrays, functions), JavaScript compares their **references** (memory addresses) rather than their **values**.

✅The == and === operators behave the same way for _objects_—> they both check for _reference equality._

🔥Two Same String can have same/different Address (Primitives compared with values)
🔥 Non-Primitives compared with their Reference Addresses

🔥 All variables in JavaScript hold **references** to the memory location of the data, except for primitive types like `numbers`, `strings`, and `booleans`, which are directly stored as values.

👍 `var` and `let` allow reassignment of the reference.
👍 `const` does not allow reassignment of the reference.
   ![[Pasted image 20250110235045.png |400]]
   
#### Object.freeze | Object.

| **Feature**           | **Object.freeze**        | **Object.seal**          |
| --------------------- | ------------------------ | ------------------------ |
| **Add properties**    | ❌ Not allowed            | ❌ Not allowed            |
| **Delete properties** | ❌ Not allowed            | ❌ Not allowed            |
| **Modify properties** | ❌ Not allowed            | ✅ Allowed                |
| **Nested objects**    | ❌ Not affected (shallow) | ❌ Not affected (shallow) |

#### Deep vs Shallow Copy ?

**Shallow Copy**
A shallow copy will include functions because it copies references. You can use the spread operator (...) or Object.assign().

**Deep Copy**
**Using JSON.parse(JSON.stringify()):** This is a quick way but has limitations (e.g., it cannot copy functions, undefined, or circular references).

If the object is small and you know which functions to copy, you can <font color="#00b0f0">manually reassign</font> them after creating a deep copy.

[https://chatgpt.com/c/676f60ec-cce4-8011-8eb4-779ef3c33ad3](https://chatgpt.com/c/676f60ec-cce4-8011-8eb4-779ef3c33ad3)

|   |   |   |
|---|---|---|
|**Aspect**|**Shallow Copy**|**Deep Copy**|
|**Depth of Copy**|Only first-level properties are copied.|Entire object hierarchy is copied.|
|**References**|Nested objects share the same reference.|Nested objects are independently copied.|
|**Performance**|Faster but less safe for nested objects.|Slower but ensures independence of copied data.|
|**Use Case**|Use when the object has only primitive types.|Use when the object contains nested or complex structures.|

#basicsJS