# EndTermProject
🌌 Zenith | Obsidian Edition
📖 Project Overview

Zenith is a modern, minimalistic task management web application built using HTML, CSS, and Vanilla JavaScript.
It focuses on improving user productivity by allowing task prioritization, category management, and real-time progress tracking through dynamic DOM manipulation.

The application provides a smooth and distraction-free experience with a premium dark-themed interface and persistent task storage using the browser’s local storage.

🧩 Problem Statement

Most task management tools are overly complex and visually cluttered, which reduces focus and usability.
The objective of Zenith is to solve this problem by offering:

A simple and elegant task management system

Clear prioritization of important tasks

Visual feedback on daily progress

Real-time updates without page reloads

🚀 Features Implemented

Add new tasks dynamically

Assign tasks to predefined categories

Mark tasks as priority

Mark tasks as completed

Delete tasks

Automatic task sorting (priority → pending → completed)

Live progress bar showing completion percentage

Keyboard support (Enter key to add tasks)

Persistent task storage using localStorage

Fully responsive and premium UI design

🧠 DOM Concepts Used

This project demonstrates extensive use of JavaScript DOM manipulation, including:

document.querySelector() for selecting DOM elements

addEventListener() for handling user events

createElement() for dynamically creating task items

innerHTML for updating UI content

classList.add(), remove(), and toggle() for state-based styling

Event handling using onclick and onchange

Event propagation control using event.stopPropagation()

Dynamic styling using JavaScript (style.width)

Real-time DOM re-rendering after each user action

⚙️ Tech Stack

HTML5 – Structure

CSS3 – Styling & layout

JavaScript (ES6) – Logic & DOM manipulation

▶️ Steps to Run the Project

Download or clone the repository

Ensure the following files are in the same directory:

index.html

style.css

script.js

Open index.html in any modern web browser

Start creating and managing tasks

No additional setup or server is required.

⚠️ Known Limitations

Tasks cannot be edited once added

No user authentication (single-user application)

Data is stored locally and will be cleared if browser storage is cleared

Not designed for very large task lists

📌 Future Enhancements (Optional)

Edit task functionality

Due dates and reminders

User authentication system

Cloud-based storage

Drag-and-drop task reordering
