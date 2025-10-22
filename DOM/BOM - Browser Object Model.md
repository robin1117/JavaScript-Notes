<u><font color="#00b0f0">BOM</font> - Browser Object Model</u>
The BOM is a collection of objects provided by the browser to interact with the browser window and control the browser itself. It allows JavaScript to interact with the browser functionalities that are not directly related to the content of the web page.

<u><font color="#00b0f0">DOM</font> - Document object model</u>
The document property of the Window interface provides a reference to the DOM document that is currently loaded in that window. This allows you to interact with and manipulate the content of the web page through JavaScript.

#### <font color="#9bbb59">window</font> global object
Browser provides us a Global object '<font color="#9bbb59">window</font>' ,By using which we can manipulate browser functionalities and content of the document.
- It acts as the root object,
- The '<font color="#9bbb59">window</font>' object is the global object in a browser environment.
- The <font color="#9bbb59">document</font> object is part of <font color="#f79646">window global object</font>. that we often call it as DOM

#### Common functionalities of Browser provides inside '<font color="#9bbb59">window</font>' object
- <font color="#c0504d">location</font>
     Provides information about the current URL and methods to change it.
- <font color="#c0504d">history</font>
     Provides access to the browser's session history.
- <font color="#c0504d">document</font>
     document object for the current document, allowing access to the HTML content and structure of the current page.
- <font color="#c0504d">innerHeight</font> 
     The` window.innerHeight` property returns the interior height of the window in pixels, including the height of the horizontal scrollbar, if present. 
     `Example: let height = window.innerHeight;`

- <font color="#c0504d">innerWidth</font>
     The `window.innerWidth` property returns the interior width of the window in pixels, including the width of the vertical scrollbar, if present.
     `Example: let width = window.innerWidth;`
 
 - <font color="#e36c09">open()</font>
     The `window.open()` method opens a new browser window or tab with the specified URL. `Example: window.open('https://www.example.com');`
- <font color="#e36c09">close()</font>
     The `window.close()` method closes the current browser window.
     `Example: window.close();`
 - <font color="#e36c09">resizeBy()</font>
     The `window.resizeBy()` method resizes the current window by the specified amounts (in pixels) relative to its current size.
     `Example: window.resizeBy(100, 200); increases the width by 100 pixels and the height by 200 pixels.`
 - <font color="#e36c09">resizeTo()</font>
     The `window.resizeTo()` method resizes the current window to the specified width and height (in pixels).
     `Example: window.resizeTo(1024, 768); resizes the window to 1024 pixels wide and 768 pixels tall.`
- <font color="#e36c09">moveTo()</font>
     The `window.moveTo()` method moves the current window to the specified coordinates (x, y) on the screen.
     `Example: window.moveTo(0, 0); moves the window to the top-left corner of the screen.`
- <font color="#e36c09">moveBy()</font>
      The `window.moveBy()` method moves the current window by the specified amounts (in pixels) relative to its current position.
     ` Example: window.moveBy(50, 100); moves the window 50 pixels to the right and 100 pixels down.`
 - <font color="#e36c09">scrollBy()</font>
     The `window.scrollBy()` method scrolls the document by the specified amounts (in pixels) relative to the current scroll position.
     `Example: window.scrollBy(0, 100); scrolls the document down by 100 pixels`
 - <font color="#e36c09">scroll()</font>
     The `window.scroll()` method scrolls the document to the specified coordinates (x, y).
     `Example: window.scroll(0, 0); scrolls the document to the top-left corner.`
 - <font color="#e36c09">scrollTo()</font>
     The `window.scrollTo()` method scrolls the document to the specified coordinates (x, y), similar to scroll().
     `Example: window.scrollTo(0, 500); scrolls the document to 500 pixels down from the top.`
 - <font color="#e36c09">print()</font>
     The `window.print()`method opens the print dialog to print the current document.
     `Example: window.print();`

- browser venders provides a way for interacting with our browser functionality like closing opening tabs, eventlistener etc and also we can maunuplate content on webpage

```JavaScript
console.log(window)//window object
// window.location.reload()//infinite reload

console.log(window.history)
// console.log(history.length)//return no of pages we open previous(history)
// history.go(-1)//  (directly jump)
// history.back() one step back
// history.forward() one step forward
// window.innerHeight
// window.innerWidth
// window.outerHeight
// window.outerWidth
// window.name
// The name property sets or returns the name of the window,windows name is empty if we not give,
// ----------------------------------------------------
// open(url, _target/name, windowFeatures)
//->url(Optional)-If no URL is specified, a new blank window/tab is opened
//->target(Optional) The target attribute or the `name` of the window.(_blank(This is the default), _parent, _self, name, _top)
//->windowFeatures( Optional) -like resizable etc-

// window.open('url') //http://127.0.0.1:5500/url
// ---------------------------------------------------
// window.resizeTo(width, height);
// window.resizeBy(widthOffset, heightOffset);
// ---------------------------------------------------
// myWindow.moveTo(150, 150);
// myWindow.moveBy(250, 250)
// --------------------------------------------------
// window.scrollTo(500, 0);
// window.scrollBy(100, 0);
// scroll(options)
// we can also implement smooth scroll bheviour !
// element.scroll({
//  top: 100,
//  left: 100,
//  behavior: "smooth",
// });

```

  #DOM
