# 🤖 AI Resume Builder

An AI-powered Resume Builder that enables users to create professional, ATS-friendly resumes with AI assistance, customizable templates, live preview, and PDF export.

---

## 🚀 Features

- 🤖 AI-powered resume content generation
- 📄 ATS-friendly resume templates
- 👀 Real-time resume preview
- 📝 Create, edit, and manage resumes
- 🎨 Template customization
- 📥 Export resumes as PDF
- 🔐 Secure user authentication
- ☁️ Image upload support
- 📱 Responsive design

---

## 📸 Screenshots

### 🏠 Home Page

<img src="./screenshots/home.png" width="100%">

---

### 📊 Dashboard

<img src="D:\RUSUME.BUILDER\client\src\images\dashboard.png" width="100%">

---

### 📝 Resume Builder

<img src="./screenshots/builder.png" width="100%">

---

### 🤖 AI Resume Enhancement

<img src="./screenshots/ai-assistant.png" width="100%">

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- CSS3
- JavaScript

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### AI

- Google Gemini API

### Cloud

- ImageKit

---

## ✨ Key Features

- AI-generated professional summaries
- Resume editing dashboard
- Multiple resume sections
- Live preview while editing
- Professional templates
- PDF download
- Secure authentication using JWT
- Responsive UI for desktop and mobile

---

## 📂 Project Structure

```
AI-Resume-Builder/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/mantukushali-cmyk/ai-resume-builder.git
```

Install dependencies

```bash
cd client
npm install
npm run dev
```

```bash
cd ../server
npm install
npm run server
```

---

## 🔑 Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url

OPENAI_API_KEY=your_api_key
OPENAI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/
OPENAI_MODEL=gemini-3-flash-preview
```

---

## 🔮 Future Improvements

- More ATS resume templates
- Cover Letter Generator
- Resume Score Analyzer
- Job Description Matching
- LinkedIn Import
- Multi-language support
- Dark Mode

---

## 👨‍💻 Author

**Mantu Kushali**

- GitHub: https://github.com/mantukushali-cmyk
- Portfolio: *(Add your portfolio link after deployment)*
- LinkedIn: *(Add your LinkedIn profile)*

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.