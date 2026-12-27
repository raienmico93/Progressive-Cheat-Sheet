import type { Components } from "../../../../components/Documentation";

export const Intro: Components[] = [
    {
        title: 'What is PyGame?', definitions: [
            'PyGame is one of the most popular Python libraries for developing video games and multimedia applications.',
            'It is a free, open-source, and cross-platform library built on top of the Simple DirectMedia Layer (SDL), a low-level multimedia framework that provides access to graphics, sound, input devices, and other system resources.',
            'PyGame simplifies game development by offering Python-friendly abstractions for SDL\'s complex functionality.',
            'Developers can create 2D games, simulations, educational software, visualizations, and interactive multimedia applications with relatively little code.',
            'Originally developed by Peter Shinners, Lenard Lindstrom, Ren Dudfield, and other contributors in October 2000, PyGame has evolved into a mature and feature-rich framework.',
            'The latest stable release is PyGame 2.6.1 (June 2024), which supports modern versions of Python and SDL.',
            <>Beyond basic game development, PyGame includes advanced capabilities such as:<ul>
                <li>Vector mathematics</li><li>Collision detection</li><li>Camera support</li>
                <li>MIDI input/output</li><li>Sound and music playback</li><li>Sprite management</li>
                <li>Surface transformations</li><li>Touch input support</li><li>Android compatibility</li>
            </ul></>,
            'Because of its simplicity and extensive documentation, PyGame is widely used by beginners learning game development as well as experienced developers creating prototypes and indie games.'
        ]
    }
]

/*
# Key Features of PyGame

### 1. Cross-Platform Support

PyGame applications can run on multiple operating systems, including:

* Windows
* Linux
* macOS
* Raspberry Pi
* Android (with additional tools)

This allows developers to write code once and deploy it across different platforms.

### 2. Easy-to-Learn API

PyGame provides a straightforward and beginner-friendly API that makes game development accessible even to programmers with limited experience.

### 3. Graphics Rendering

Developers can:

* Draw shapes and lines
* Display images
* Create animations
* Handle transparency
* Perform transformations such as rotation and scaling

### 4. Audio Support

PyGame includes modules for:

* Sound effects
* Background music
* Audio mixing
* MIDI devices

### 5. Input Handling

The library supports multiple input methods:

* Keyboard
* Mouse
* Joysticks
* Gamepads
* Touchscreens

### 6. Sprite System

PyGame provides sprite classes and groups that simplify:

* Character management
* Collision detection
* Animation handling
* Object organization

### 7. Time Management

Built-in timing functions allow developers to:

* Control frame rates
* Create delays
* Schedule events

---

# Environment Setup

## Installing PyGame with pip

The easiest way to install PyGame is using Python's package manager, **pip**.

It is recommended to install PyGame inside a virtual environment.

```bash
pip install pygame
```

Example installation output:

```text
Collecting pygame
Downloading pygame-2.6.1.whl
Installing collected packages: pygame
Successfully installed pygame-2.6.1
```

### Verify Installation

Start the Python interpreter and import PyGame:

```python
import pygame
print(pygame.__version__)
```

Expected output:

```text
pygame 2.6.1 (SDL 2.28.4, Python 3.12.1)
Hello from the pygame community.
2.6.1
```

---

## Linux Installation

### Ubuntu / Debian

```bash
sudo apt-get install pygame
```

### Fedora

```bash
sudo yum install pygame
```

### Raspberry Pi

PyGame is usually pre-installed in the Raspberry Pi OS (formerly Raspbian) distribution.

---

## macOS Installation

Recent versions of macOS require **PyGame 2.x** or later. Installation through pip is generally recommended:

```bash
pip install pygame
```

---

## Building from Source

Developers can also compile PyGame from source code when prebuilt packages are unavailable or custom configurations are required.

Source code is available from the official GitHub repository:

```text
https://github.com/pygame/pygame
```

Building from source requires:

* A C/C++ compiler
* Python development headers
* setuptools
* SDL development libraries

---

# PyGame Architecture

Most PyGame applications follow a standard structure:

```text
Initialize PyGame
        ↓
Create Display Window
        ↓
Game Loop Starts
        ↓
Process Events
        ↓
Update Game State
        ↓
Render Graphics
        ↓
Repeat Until Exit
```

Typical game loop:

```python
import pygame

pygame.init()

screen = pygame.display.set_mode((800, 600))
running = True

while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False

    screen.fill((0, 0, 0))
    pygame.display.update()

pygame.quit()
```

---

# PyGame Modules

PyGame consists of many specialized modules that handle different aspects of game development.

| Module               | Purpose                                        |
| -------------------- | ---------------------------------------------- |
| `pygame._sdl2.touch` | Handle touch-screen input                      |
| `pygame.camera`      | Camera access and image capture                |
| `pygame.cdrom`       | Audio CD control                               |
| `pygame.cursors`     | Cursor resources and customization             |
| `pygame.display`     | Window and screen management                   |
| `pygame.draw`        | Drawing geometric shapes                       |
| `pygame.event`       | Event handling and event queues                |
| `pygame.examples`    | Collection of example programs                 |
| `pygame.fastevent`   | Multi-threaded event handling                  |
| `pygame.font`        | Font loading and text rendering                |
| `pygame.freetype`    | Advanced font rendering                        |
| `pygame.gfxdraw`     | Enhanced drawing functions                     |
| `pygame.image`       | Loading and saving images                      |
| `pygame.joystick`    | Joystick and gamepad support                   |
| `pygame.key`         | Keyboard input handling                        |
| `pygame.locals`      | Common constants and settings                  |
| `pygame.mask`        | Pixel-perfect collision detection              |
| `pygame.math`        | Vector and mathematical operations             |
| `pygame.midi`        | MIDI device interaction                        |
| `pygame.mixer`       | Sound effect playback                          |
| `pygame.mixer.music` | Streaming music playback                       |
| `pygame.mouse`       | Mouse input handling                           |
| `pygame.pixelcopy`   | Pixel array copying                            |
| `pygame.scrap`       | Clipboard support                              |
| `pygame.sndarray`    | Sound data manipulation                        |
| `pygame.sprite`      | Sprite classes and management                  |
| `pygame.surfarray`   | Surface pixel access through arrays            |
| `pygame.tests`       | Unit testing package                           |
| `pygame.time`        | Time and frame-rate control                    |
| `pygame.transform`   | Surface scaling, rotation, and transformations |

---

# Why Learn PyGame?

PyGame is an excellent choice for learning game development because it:

* Uses Python, one of the easiest programming languages to learn.
* Provides direct access to graphics, sound, and input devices.
* Encourages understanding of game loops and game architecture.
* Has extensive community support and tutorials.
* Allows rapid prototyping of game ideas.
* Serves as a foundation for understanding more advanced game engines.

Whether you're building a simple arcade game, a platformer, a puzzle game, or an educational application, PyGame provides the tools necessary to transform your ideas into interactive experiences.

---

## Summary

PyGame is a powerful and beginner-friendly Python library designed for creating 2D games and multimedia applications. Built on SDL, it offers comprehensive support for graphics, audio, input handling, sprite management, collision detection, and timing. With its simple API, cross-platform compatibility, and active community, PyGame remains one of the best frameworks for learning and developing games in Python.

*/