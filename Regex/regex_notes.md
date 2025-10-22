
## JavaScript Regular Expressions - Detailed Notes

### 1. **Basic Syntax**
- A regular expression is written between two slashes: `/pattern/`.
- Flags (modifiers) are written after the second slash, e.g. `/pattern/g`.

---

### 2. **Flags (Modifiers)**
| Flag | Meaning                        |
|------|---------------------------------|
| `g`  | Global search                   |
| `i`  | Case-insensitive                |
| `m`  | Multiline mode                  |
| `s`  | Dot matches newline             |
| `y`  | Sticky search (starts at `lastIndex`) |
| `d`  | Match indices (ES2022+)         |

---

### 3. **Capturing Groups and Backreferences**

#### Syntax:
```js
(pattern)       // Capturing group
\1, \2...       // Backreference by number
$1, $2...       // Backreference in replacement
```

#### Example:
```js
const regex = /free(code)camp/i;
"freecodecamp".replace(regex, "paid$1world")  // "paidcodeworld"
```

#### Named Capturing Groups:
```js
(?<name>pattern)        // Named group
\k<name>                // Named backreference
$<name>                 // Named replacement
```

```js
const regex = /free(?<code>co+de)camp/i;
"freecooodecamp".replace(regex, "paid$<code>world")
```

---

### 4. **Regex Methods**
```js
str.match(regex)         // Basic match
str.matchAll(regex)      // Returns iterator of all matches
regex.test(str)          // Boolean result
str.replace(regex, str)  // Replace match with string
```

#### Example:
```js
const match = [..."boy and his boy".matchAll(/boy/g)];
match.forEach(m => console.log(m.index));
```

---

### 5. **Anchors**
| Symbol | Meaning                    |
|--------|-----------------------------|
| `^`    | Start of string/line        |
| `$`    | End of string/line          |

```js
/^freecodecamp/im     // Matches at beginning (multiline)
/freecodecamp$/im     // Matches at end (multiline)
```

---

### 6. **Lookaheads and Lookbehinds**

| Type               | Syntax               | Meaning                     |
|--------------------|----------------------|-----------------------------|
| Positive Lookahead | `X(?=Y)`             | X only if followed by Y     |
| Negative Lookahead | `X(?!Y)`             | X only if not followed by Y |
| Positive Lookbehind| `(?<=X)Y`            | Y only if preceded by X     |
| Negative Lookbehind| `(?<!X)Y`            | Y only if not preceded by X |

```js
/Robin(?=singh)/i       // Robin only if followed by "singh"
/(?<=Robin)Singh/i      // Singh only if preceded by "Robin"
```

---

### 7. **Quantifiers**

| Syntax     | Meaning                        |
|------------|---------------------------------|
| `*`        | 0 or more                       |
| `+`        | 1 or more                       |
| `?`        | 0 or 1                          |
| `{n}`      | Exactly n times                 |
| `{n,}`     | n or more times                 |
| `{n,m}`    | Between n and m times           |

```js
/^\d{4,6}$/                   // 4 to 6 digits only
/^[a-zA-Z]?\d{4,6}$/           // Optional letter followed by 4–6 digits
/^[a-zA-Z]*\d{4,6}$/           // Zero or more letters followed by 4–6 digits
```

---

### 8. **Non-Capturing Groups**
```js
(?:pattern)      // Grouping without capturing
```

```js
/free(?:code|candy)camp/i     // Match "freecodecamp" or "freecandycamp"
```

|Group Type|Syntax|Stores Match?|
|---|---|---|
|Capturing Group|`(pattern)`|✅ Yes|
|Non-Capturing Group|`(?:pattern)`|❌ No|

---

### 9. **Sticky vs Global Flags**

```js
const r = /sence/y;
console.log(r.test("sence"));        // true
console.log(r.lastIndex);            // 5
console.log(r.test("robin sence"));  // false (doesn't start at lastIndex)
```

---

### 10. **Match Indices with `d` Flag (ES2022+)**

```js
const regex = /^robin/id;
const str = "robin is a good boy and robin";
const match = str.match(regex);
console.log(match.indices); // Shows index ranges of each group
```

---

### Tips:
- Use `matchAll` for iterators and multiple matches.
- Use `replace` with `$<name>` for named groups.
- Use `test()` to quickly check if a string matches.
- `lastIndex` is useful when working with `g` or `y` flags.

#regex