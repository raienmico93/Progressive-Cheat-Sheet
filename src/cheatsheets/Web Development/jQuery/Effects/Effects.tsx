import type { Components } from "../../../../components/Documentation";

export const Effects: Components[] = [
    {
        title: ''
    }
]
/*
# **jQuery Effects Research and Cheat Sheet**

## **1. Definition of jQuery Effects**

**jQuery Effects** are methods provided by the jQuery JavaScript library that allow developers to create animations and visual transitions on HTML elements.

These effects make web pages more interactive by allowing elements to appear, disappear, fade, slide, or move in response to user actions.

jQuery Effects are commonly used to:

- Show and hide HTML elements.
- Create fading animations.
- Create sliding animations.
- Animate CSS properties.
- Control the speed and duration of animations.
- Make web pages more interactive and user-friendly.

**Example:** When a user clicks a button, a paragraph can gradually disappear instead of disappearing instantly.

According to the official jQuery documentation, effects include basic visibility methods, fading, sliding, and custom animations.

[image](https://www.google.com/s2/favicons?domain=https://api.jquery.com\&sz=32)

jQuery API Documentation+1



## **2. Basic Syntax of jQuery Effects**

**General syntax:**

```
$(selector).effectMethod(speed, callback);
```

**Components:**

| Component      | Definition                                                       |
| -------------- | ---------------------------------------------------------------- |
| `$`            | jQuery symbol used to access the jQuery library.                 |
| `selector`     | Identifies the HTML element to which the effect will be applied. |
| `effectMethod` | The jQuery effect method to execute.                             |
| `speed`        | Determines how long the animation takes.                         |
| `callback`     | A function executed after the animation finishes.                |

**Example:**

```
$("#paragraph").hide(1000);
```

**Output:**

The paragraph with the ID `paragraph` gradually disappears over 1 second.

**Explanation:**

- `$()` selects an HTML element.
- `#paragraph` selects the element with the ID `paragraph`.
- `.hide()` hides the selected element.
- `1000` specifies the animation duration in milliseconds.

## **3. Types of jQuery Effects**

There are four major groups of commonly used jQuery Effects:

[How to Show and Hide Content Using JavaScript](https://images.openai.com/static-rsc-4/FIlLhp_Yy7sxDgEY4xuIReN3YgghnLI_wxvbnFtDik3t6PZHX1CErfjb5XtONTGhVtVt8RTFjr5q0zCydWPJ_c_d5VcUi7g1dduDEr-KypwDxs3taGcqx0T0eZAsNvKeeCK8xMlAW5CgHyi-ZayfZ0reU-Hau6IHWLK99g_rCBU?purpose=inline)

**1. Basic Effects**

Show, hide, and toggle HTML elements.

[What is Fade Animation? Opacity Transitions](https://images.openai.com/static-rsc-4/_5Sj3CeqRMoQzmMKWaGxVyjFbKj_R4kgwUDseXocpsdTyRVBUR5LcK6XwYuw-Wwf2Avjmq2zdojAMJHZfUfACz6pjmzKCK713rM2nGtfip6099cd3xQrBrCJH8q8io9MbbIbUT_zYoK9rDSVthpnzLHQuG6BnbsEOZkWFqOyu6A?purpose=inline)

**2. Fading Effects**

Gradually change the visibility of elements using opacity.

[30+ jQuery Accordions - Free Code + Demos](https://images.openai.com/static-rsc-4/y1QazjpG9M9fadfrkQeE-mB0lGt3SzWKZgAJpR3_2od0a0AqpA65w0kYHpfKLdOT3eRJmbEDw92e1h2YrUTuabDU7dP9ExRXeQiXz8_cBke4W-0U9ZPnhan6Ta1Lk7UGz_3hUvYQMHzi0eOZz6ECxsHI-Zc8yCe2fAOkQnxxNWI?purpose=inline)

**3. Sliding Effects**

Display or hide elements using sliding movements.

[Sliding animation using css translateX property](https://images.openai.com/static-rsc-4/vFBMJN7QylSL66rj0-31I5Z2vOg5WVp21caGb3t8513Lj6KYosqAQtGj9JBN8qXDVfQE9k6nVSxqsALTd8HU1lPWmblfSw5Q1jS3oRWCCFYb9KkbaidQoeiO7TdgaoGGS8P3gDMVUODfIdL-qSOTTMX9CpYEG5qBFGragHrF0fE?purpose=inline)

**4. Custom Effects**

Create animations by changing CSS properties.

## **4. Basic Effects**

Basic Effects are jQuery methods used to display, hide, or switch the visibility of HTML elements.

### **A. `hide()` – Hide an Element**

**Definition:** The `hide()` method hides the selected HTML element. It can hide an element instantly or gradually through animation.

**Syntax:**

```
$(selector).hide(speed, callback);
```

**Example:**

```
<p id="demo">Hello, World!</p>

<button id="hideBtn">Hide</button>

<script>
$(document).ready(function(){
    $("#hideBtn").click(function(){
        $("#demo").hide(1000);
    });
});
</script>
```

**Output:**

Before clicking:

Hello, World!

Visible

After clicking the Hide button:

*The paragraph disappears gradually.*

Hidden

**Explanation:**

1. `$(document).ready()` waits until the document is ready.
2. `$("#hideBtn")` selects the Hide button.
3. `.click()` executes a function when the button is clicked.
4. `$("#demo")` selects the paragraph.
5. `.hide(1000)` hides the paragraph over 1 second.

### **B. `show()` – Display an Element**

**Definition:** The `show()` method displays an HTML element that is currently hidden.

**Syntax:**

```
$(selector).show(speed, callback);
```

**Example:**

```
<p id="demo" style="display:none;">
    Welcome to jQuery!
</p>

<button id="showBtn">Show</button>

<script>
$(document).ready(function(){
    $("#showBtn").click(function(){
        $("#demo").show(1000);
    });
});
</script>
```

**Output:**

Before clicking:

*Paragraph is hidden.*

After clicking Show:

**Welcome to jQuery!**

Visible

**Explanation:**

- `display:none` initially hides the paragraph.
- `$("#showBtn")` selects the button.
- `.click()` detects the button click.
- `.show(1000)` displays the paragraph gradually over 1 second.

### **C. `toggle()` – Show or Hide an Element**

**Definition:** The `toggle()` method switches the visibility of an element. If the element is visible, it hides it. If it is hidden, it displays it.

**Syntax:**

```
$(selector).toggle(speed, callback);
```

**Example:**

```
<p id="demo">This is a sample paragraph.</p>

<button id="toggleBtn">Toggle</button>

<script>
$(document).ready(function(){
    $("#toggleBtn").click(function(){
        $("#demo").toggle(1000);
    });
});
</script>
```

**Output:**

- First click: The paragraph disappears.
- Second click: The paragraph appears.
- Third click: The paragraph disappears again.

**Explanation:**

The `toggle()` method automatically determines the current visibility of the selected element and performs the opposite action.

[image](https://www.google.com/s2/favicons?domain=https://api.jquery.com\&sz=32)

jQuery API Documentation+1

## **5. Fading Effects**

Fading Effects are jQuery methods that gradually change the opacity of an HTML element to make it appear or disappear.

Unlike basic show and hide effects, fading effects primarily work by changing an element's CSS `opacity` property.

### **A. `fadeIn()` – Fade In an Element**

**Definition:** The `fadeIn()` method gradually makes a hidden HTML element visible by increasing its opacity.

**Syntax:**

```
$(selector).fadeIn(speed, callback);
```

**Example:**

```
<p id="demo" style="display:none;">
    Welcome to jQuery Effects!
</p>

<button id="fadeInBtn">Fade In</button>

<script>
$(document).ready(function(){
    $("#fadeInBtn").click(function(){
        $("#demo").fadeIn(1000);
    });
});
</script>
```

**Output:**

Before clicking:

```
[Paragraph is hidden]
```

After clicking Fade In:

```
Welcome to jQuery Effects!
```

The paragraph gradually becomes visible over 1 second.

**Explanation:**

- `fadeIn()` displays the hidden element.
- `1000` specifies a duration of 1 second.
- The opacity gradually increases until the element becomes fully visible.

### **B. `fadeOut()` – Fade Out an Element**

**Definition:** The `fadeOut()` method gradually hides an HTML element by decreasing its opacity until it becomes invisible.

**Syntax:**

```
$(selector).fadeOut(speed, callback);
```

**Example:**

```
<p id="demo">This paragraph will fade out.</p>

<button id="fadeOutBtn">Fade Out</button>

<script>
$(document).ready(function(){
    $("#fadeOutBtn").click(function(){
        $("#demo").fadeOut(1000);
    });
});
</script>
```

**Output:**

Before clicking:

```
This paragraph will fade out.
```

After clicking Fade Out:

```
[Paragraph gradually disappears]
```

**Explanation:**

The `fadeOut(1000)` method decreases the paragraph's opacity over 1 second until the element is hidden.

### **C. `fadeToggle()` – Toggle Fading Effect**

**Definition:** The `fadeToggle()` method switches between fading an element in and fading it out depending on its current visibility.

**Syntax:**

```
$(selector).fadeToggle(speed, callback);
```

**Example:**

```
<p id="demo">This is a fading paragraph.</p>

<button id="fadeToggleBtn">Fade Toggle</button>

<script>
$(document).ready(function(){
    $("#fadeToggleBtn").click(function(){
        $("#demo").fadeToggle(1000);
    });
});
</script>
```

**Output:**

- First click: The paragraph fades out.
- Second click: The paragraph fades in.
- Third click: The paragraph fades out again.

**Explanation:**

The `fadeToggle()` method automatically determines whether the element is visible or hidden and performs the opposite fading effect.

### **D. `fadeTo()` – Change Opacity to a Specific Value**

**Definition:** The `fadeTo()` method gradually changes an element's opacity to a specified value without necessarily hiding the element.

**Syntax:**

```
$(selector).fadeTo(speed, opacity, callback);
```

**Components:**

| Component  | Description                                      |
| ---------- | ------------------------------------------------ |
| `selector` | Selects the HTML element.                        |
| `speed`    | Animation duration in milliseconds.              |
| `opacity`  | Target opacity, from `0` to `1`.                 |
| `callback` | Function executed after the animation completes. |

**Example:**

```
<p id="demo">This paragraph will become transparent.</p>

<button id="fadeToBtn">Fade To</button>

<script>
$(document).ready(function(){
    $("#fadeToBtn").click(function(){
        $("#demo").fadeTo(1000, 0.3);
    });
});
</script>
```

**Output:**

Before clicking:

```
This paragraph is fully visible.
```

After clicking:

```
This paragraph becomes 30% opaque.
```

**Explanation:**

- `1000` means the animation lasts 1 second.
- `0.3` means the target opacity is 30%.
- The paragraph remains displayed, but becomes partially transparent.

[image](https://www.google.com/s2/favicons?domain=https://api.jquery.com\&sz=32)

jQuery API Documentation+2

## **6. Sliding Effects**

Sliding Effects are jQuery methods that display or hide HTML elements using vertical sliding animations.

These effects primarily animate the element's height to create the appearance of sliding up or down.

### **A. `slideDown()` – Slide Down an Element**

**Definition:** The `slideDown()` method gradually displays a hidden element by expanding its height.

**Syntax:**

```
$(selector).slideDown(speed, callback);
```

**Example:**

```
<p id="demo" style="display:none;">
    This paragraph will slide down.
</p>

<button id="slideDownBtn">Slide Down</button>

<script>
$(document).ready(function(){
    $("#slideDownBtn").click(function(){
        $("#demo").slideDown(1000);
    });
});
</script>
```

**Output:**

Before clicking:

```
[Paragraph is hidden]
```

After clicking:

```
This paragraph will slide down.
```

The paragraph gradually appears by expanding vertically over 1 second.

**Explanation:**

- `slideDown()` displays the hidden element.
- `1000` specifies the animation duration.
- The element's height gradually increases until it reaches its original height.

### **B. `slideUp()` – Slide Up an Element**

**Definition:** The `slideUp()` method gradually hides an element by reducing its height.

**Syntax:**

```
$(selector).slideUp(speed, callback);
```

**Example:**

```
<p id="demo">This paragraph will slide up.</p>

<button id="slideUpBtn">Slide Up</button>

<script>
$(document).ready(function(){
    $("#slideUpBtn").click(function(){
        $("#demo").slideUp(1000);
    });
});
</script>
```

**Output:**

Before clicking:

```
This paragraph will slide up.
```

After clicking:

```
[Paragraph gradually disappears upward]
```

**Explanation:**

The `slideUp(1000)` method reduces the paragraph's height over 1 second until it is hidden.

### **C. `slideToggle()` – Toggle Sliding Effect**

**Definition:** The `slideToggle()` method switches between sliding an element up and sliding it down based on its current visibility.

**Syntax:**

```
$(selector).slideToggle(speed, callback);
```

**Example:**

```
<p id="demo">This paragraph uses slide toggle.</p>

<button id="slideToggleBtn">Slide Toggle</button>

<script>
$(document).ready(function(){
    $("#slideToggleBtn").click(function(){
        $("#demo").slideToggle(1000);
    });
});
</script>
```

**Output:**

- First click: The paragraph slides up and disappears.
- Second click: The paragraph slides down and appears.
- Third click: The paragraph slides up again.

**Explanation:**

The `slideToggle()` method automatically checks the visibility of the selected element and performs the opposite sliding animation.

[image](https://www.google.com/s2/favicons?domain=https://learn.jquery.com\&sz=32)

jQuery Learning Center+1

## **7. Custom Effects**

Custom Effects allow developers to create their own animations by changing CSS properties such as width, height, opacity, margin, and padding.

### **A. `animate()` – Create Custom Animations**

**Definition:** The `animate()` method performs custom animations by gradually changing one or more CSS properties of an HTML element.

**Syntax:**

```
$(selector).animate(
    {property: value},
    speed,
    callback
);
```

**Components:**

| Component   | Description                                    |
| ----------- | ---------------------------------------------- |
| `selector`  | Selects the HTML element to animate.           |
| `animate()` | Executes a custom animation.                   |
| `property`  | CSS property to be changed.                    |
| `value`     | Target value of the CSS property.              |
| `speed`     | Duration of the animation.                     |
| `callback`  | Function executed when the animation finishes. |

**Example:**

```
<div id="box"
     style="background:blue;
            width:100px;
            height:100px;
            position:relative;">
</div>

<button id="animateBtn">Animate</button>

<script>
$(document).ready(function(){
    $("#animateBtn").click(function(){
        $("#box").animate({
            left: '200px',
            width: '200px',
            height: '150px'
        }, 1000);
    });
});
</script>
```

**Output:**

Before clicking:

Blue box: 100 × 100 pixels.

After clicking Animate:

Blue box: 200 × 150 pixels, positioned 200 pixels to the right of its original position.

**Explanation:**

- `left: '200px'` moves the element 200 pixels to the right relative to its positioned starting point.
- `width: '200px'` increases its width.
- `height: '150px'` increases its height.
- `1000` specifies a 1-second animation.

**Important:** The element must have a positioning context, such as `position: relative`, for the `left` property to work as intended.

### **B. `delay()` – Delay an Animation**

**Definition:** The `delay()` method pauses the execution of subsequent animations in an element's effects queue for a specified amount of time.

**Syntax:**

```
$(selector).delay(duration).effectMethod(speed);
```

**Example:**

```
<p id="demo">This paragraph will disappear later.</p>

<button id="delayBtn">Start Delay</button>

<script>
$(document).ready(function(){
    $("#delayBtn").click(function(){
        $("#demo").delay(2000).fadeOut(1000);
    });
});
</script>
```

**Output:**

1. User clicks Start Delay.
2. The paragraph remains visible for 2 seconds.
3. The paragraph fades out over 1 second.

**Explanation:**

- `delay(2000)` pauses the effects queue for 2 seconds.
- `fadeOut(1000)` fades out the paragraph over 1 second.
- The two effects execute sequentially.

### **C. `stop()` – Stop an Animation**

**Definition:** The `stop()` method immediately stops the currently running animation on the selected element.

**Syntax:**

```
$(selector).stop(clearQueue, jumpToEnd);
```

**Components:**

| Component    | Description                                                                              |
| ------------ | ---------------------------------------------------------------------------------------- |
| `selector`   | Selects the element being animated.                                                      |
| `clearQueue` | Determines whether queued animations should be removed.                                  |
| `jumpToEnd`  | Determines whether the current animation should immediately finish at its target values. |

**Example:**

```
<div id="box"
     style="background:blue;
            width:100px;
            height:100px;
            position:relative;">
</div>

<button id="startBtn">Start</button>
<button id="stopBtn">Stop</button>

<script>
$(document).ready(function(){

    $("#startBtn").click(function(){
        $("#box").animate({
            left: '300px'
        }, 5000);
    });

    $("#stopBtn").click(function(){
        $("#box").stop();
    });

});
</script>
```

**Output:**

- Clicking Start makes the box move toward the right.
- Clicking Stop interrupts the animation.
- The box remains at its current position.

**Explanation:**

- `animate()` starts the movement.
- `5000` sets the animation duration to 5 seconds.
- `stop()` interrupts the current animation.
- The default `stop()` arguments do not clear the remaining queue or force the animation to its final position.

[image](https://www.google.com/s2/favicons?domain=https://api.jquery.com\&sz=32)

jQuery API Documentation+1

## **8. Animation Speed and Duration**

jQuery Effects allow developers to control how quickly an animation occurs.

There are three commonly used speed values:

| Speed      | Duration         | Description             |
| ---------- | ---------------- | ----------------------- |
| `"slow"`   | 600 milliseconds | Slower animation        |
| `"normal"` | 400 milliseconds | Default animation speed |
| `"fast"`   | 200 milliseconds | Faster animation        |
| `1000`     | 1 second         | Custom duration         |
| `2000`     | 2 seconds        | Custom duration         |

**Example:**

```
$("#demo").fadeOut("slow");
$("#demo").fadeIn("fast");
$("#demo").hide(2000);
```

**Output:**

- The first statement fades out the element in approximately 600 milliseconds.
- The second statement fades in the element in approximately 200 milliseconds.
- The third statement hides the element over 2 seconds.

**Explanation:** A higher duration value means the animation takes longer to complete. Duration is measured in milliseconds.

## **9. Callback Function in jQuery Effects**

**Definition:** A callback function is a function that executes after a jQuery effect or animation has completed.

**Syntax:**

```
$(selector).effectMethod(speed, function(){
    // Statements executed after animation
});
```

**Example:**

```
<p id="demo">Hello, World!</p>

<button id="hideBtn">Hide</button>

<script>
$(document).ready(function(){

    $("#hideBtn").click(function(){

        $("#demo").hide(1000, function(){
            alert("The paragraph is now hidden!");
        });

    });

});
</script>
```

**Output:**

1. The user clicks Hide.
2. The paragraph disappears over 1 second.
3. A message box appears:

```
The paragraph is now hidden!
```

**Explanation:**

- `hide(1000)` hides the paragraph over 1 second.
- `function()` defines the callback.
- `alert()` displays a message after the animation finishes.

## **10. Summary of jQuery Effects Methods**

This table serves as a quick-reference cheat sheet.

| Category | Method          | Purpose                                   |
| -------- | --------------- | ----------------------------------------- |
| Basic    | `hide()`        | Hides an element.                         |
| Basic    | `show()`        | Displays an element.                      |
| Basic    | `toggle()`      | Switches visibility.                      |
| Fading   | `fadeIn()`      | Gradually displays an element.            |
| Fading   | `fadeOut()`     | Gradually hides an element.               |
| Fading   | `fadeToggle()`  | Switches between fade in and fade out.    |
| Fading   | `fadeTo()`      | Changes opacity to a specified value.     |
| Sliding  | `slideDown()`   | Displays an element by sliding down.      |
| Sliding  | `slideUp()`     | Hides an element by sliding up.           |
| Sliding  | `slideToggle()` | Switches between slide up and slide down. |
| Custom   | `animate()`     | Creates custom CSS animations.            |
| Custom   | `delay()`       | Delays subsequent queued animations.      |
| Custom   | `stop()`        | Stops a running animation.                |

## **11. Complete jQuery Effects Example**

**Scenario:** Create a simple webpage that demonstrates different jQuery Effects using buttons.

**Complete HTML and jQuery code:**

```
<!DOCTYPE html>
<html>
<head>
    <title>jQuery Effects</title>

    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

</head>
<body>

    <h2>jQuery Effects Demonstration</h2>

    <p id="demo">Welcome to jQuery Effects!</p>

    <button id="hide">Hide</button>
    <button id="show">Show</button>
    <button id="toggle">Toggle</button>
    <button id="fade">Fade Out</button>
    <button id="slide">Slide Up</button>

    <script>

    $(document).ready(function(){

        $("#hide").click(function(){
            $("#demo").hide(1000);
        });

        $("#show").click(function(){
            $("#demo").show(1000);
        });

        $("#toggle").click(function(){
            $("#demo").toggle(1000);
        });

        $("#fade").click(function(){
            $("#demo").fadeOut(1000);
        });

        $("#slide").click(function(){
            $("#demo").slideUp(1000);
        });

    });

    </script>

</body>
</html>
```

### **Expected output**

## **jQuery Effects Demonstration**

Illustrative webpage layout

**Welcome to jQuery Effects!**

Hide

Show

Toggle

Fade Out

Slide Up

These controls illustrate the expected interface; the actual interactions are provided by the HTML and jQuery code above.

### **Explanation of the program**

1. `$(document).ready()` ensures the HTML document is ready before jQuery executes.
2. `$("#hide")` selects the Hide button.
3. `$("#show")` selects the Show button.
4. `$("#toggle")` selects the Toggle button.
5. `$("#fade")` selects the Fade Out button.
6. `$("#slide")` selects the Slide Up button.
7. `.click()` detects when a button is clicked.
8. Each effect method performs a different animation on the paragraph with the ID `demo`.

**Important observation:** Once the paragraph is hidden using Hide, Fade Out, or Slide Up, the Show button can make it visible again.

## **12. Key Takeaways**

1. jQuery Effects add animations and visual transitions to webpages.
2. `hide()` and `show()` control the visibility of HTML elements.
3. `toggle()` switches between showing and hiding elements.
4. Fading Effects change an element's opacity.
5. Sliding Effects animate an element's height.
6. `animate()` creates custom animations using CSS properties.
7. `delay()` pauses subsequent queued animations.
8. `stop()` interrupts currently running animations.
9. Speed determines how long an animation takes.
10. Callback functions execute after an animation completes.

## **13. References and Further Reading**

The following are official jQuery documentation and learning resources:

1. [jQuery API – Effects](https://api.jquery.com/category/effects/?utm_source=chatgpt.com) – Overview of jQuery effect methods.
2. [jQuery Learning Center – Introduction to Effects](https://learn.jquery.com/effects/intro-to-effects/?utm_source=chatgpt.com) – Explanation of basic, fading, and sliding effects.
3. [jQuery API – toggle()](https://api.jquery.com/Toggle/?utm_source=chatgpt.com) – Documentation for visibility toggling.
4. [jQuery API – fadeToggle()](https://api.jquery.com/fadetoggle/?utm_source=chatgpt.com) – Documentation for fading animations.
5. [jQuery API – slideToggle()](https://api.jquery.com/slideToggle/?utm_source=chatgpt.com) – Documentation for sliding animations.
6. [jQuery API – stop()](https://api.jquery.com/stop/?utm_source=chatgpt.com) – Documentation for controlling animations.

Note: This research covers standard jQuery Effects, not the separate jQuery UI Effects library. Examples use jQuery 3.7.1.

**Recommended next topic:** jQuery Events — `click()`, `dblclick()`, `mouseenter()`, `mouseleave()`, `keydown()`, and `submit()`, with definitions, syntax, components, examples, and outputs.
*/