# GLOBAL TREND – Task Manager Frontend

## Overview
This is the **frontend** for the GLOBAL TREND Task Management Web Application.  
It is built with **HTML, CSS, and JavaScript** and connects to the **backend API** for CRUD operations.

---

## Features
- Responsive dashboard UI  
- Add, Edit, Delete tasks  
- Tasks have **Title, Description, Status**  
- Tasks persist in **MongoDB Atlas** via backend

---

## Live Demo
- Frontend (Netlify): https://697da2587a017ce319fb4178--dulcet-bonbon-568092.netlify.app/  
- Backend (Render): https://global-trend-backend.onrender.com/api/tasks

---

## Setup Locally
1. Open `index.html` in a browser  
2. Ensure the API URL in `script.js` points to the backend:

```js
const API_URL = "https://global-trend-backend.onrender.com/api/tasks";
 
