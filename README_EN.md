# PomoFlow - Pomodoro Timer

A clean and elegant Pomodoro Timer web application that helps you stay focused and complete tasks efficiently.

[中文版本](README.md)

## Project Structure

```
PomoFlow/
├── index.html      # Main page with timer and task list layout
├── style.css       # Stylesheet with multi-theme and responsive design
├── script.js       # Core logic: timer / tasks / i18n / theme switching
├── favicon.svg     # Tomato-clock icon (browser tab + page header)
├── README.md       # Project documentation (Chinese)
└── README_EN.md    # Project documentation (English)
```

## Page Layout

- **Top-right Settings Panel**: Fixed in the top-right corner, containing language and theme dropdown buttons
- **Header Bar**: Centered PomoFlow brand name with tomato-clock icon
- **Timer Card**: Centered large countdown display with focus/break tabs, status indicator, and start/reset buttons
- **Task Card**: Task input field, task list, and bottom statistics (total / completed / pending)

## Features

### Pomodoro Timer

- Supports **25-minute focus** and **5-minute break** modes
- Timer controls: **Start / Pause / Reset**
- Auto-reset when switching between focus and break modes
- Plays a notification sound on completion (Web Audio API, three beeps)
- Automatically switches to the next mode after completion (focus → break → focus)

### Task Management

- Type a task and press Enter or click the add button to create it
- Checkbox before each task to mark as complete/incomplete
- Completed tasks display with strikethrough effect
- Delete button after each task to remove it individually
- Real-time task statistics at the bottom: total, completed, and pending counts

### Multi-language Support

- Supports **中文** and **English**
- All UI text (buttons, labels, status, placeholders) updates instantly on switch

### Theme Colors

- **System Default**: Automatically detects system dark/light mode
- **Light**: Soft pink gradient background + white cards
- **Dark**: Deep blue-black gradient background + dark cards
- **Blue**: Light blue background + blue primary color + blue-toned functional areas
- **Pink**: Light pink background + pink primary color + pink-toned functional areas

### Data Persistence

- Task list saved in `localStorage`, survives page refresh
- Language and theme preferences saved in `localStorage`, auto-restored on next visit

## Tech Stack

- HTML5 / CSS3 / Vanilla JavaScript
- CSS Custom Properties (CSS Variables) for theme switching
- Flexbox responsive layout
- Web Audio API for notification sounds
- Font Awesome icon library
- Zero external framework dependencies

## Development Tools

- **Editor**: Visual Studio Code
- **AI Assistant**: OpenCode
- **Model**: Qwen3.6 Plus

## Usage

Simply open `index.html` in your browser. No dependencies or build tools required.
