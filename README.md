# 📸 Face Recognition Attendance System  

[![GitHub stars](https://img.shields.io/github/stars/PriyanshuGupta04/Face-Recognition-Attendance-System?style=flat&color=yellow)](https://github.com/PriyanshuGupta04/Face-Recognition-Attendance-System/stargazers)  
[![GitHub issues](https://img.shields.io/github/issues/PriyanshuGupta04/Face-Recognition-Attendance-System?color=blue)](https://github.com/PriyanshuGupta04/Face-Recognition-Attendance-System/issues)  
[![GitHub forks](https://img.shields.io/github/forks/PriyanshuGupta04/Face-Recognition-Attendance-System?style=flat&color=teal)](https://github.com/PriyanshuGupta04/Face-Recognition-Attendance-System/network/members)  
[![GitHub license](https://img.shields.io/github/license/PriyanshuGupta04/Face-Recognition-Attendance-System?color=green)](./LICENSE)  
[![Made with Vite](https://img.shields.io/badge/Made%20with-Vite-blueviolet?logo=vite&logoColor=white)](https://vitejs.dev/)  
[![Made with Firebase](https://img.shields.io/badge/Powered%20by-Firebase-orange?logo=firebase)](https://firebase.google.com/)  

An **AI-powered attendance system** built with **face-api.js**, **Firebase**, and **Vite**.  
It allows registering faces and marking attendance automatically using **real-time face recognition**.  

---

## 🚀 Features  
- ✅ **Real-time face recognition** using [face-api.js](https://github.com/justadudewhohacks/face-api.js)  
- ✅ **Firebase Firestore integration** for storing faces & attendance logs  
- ✅ **Automated attendance** with duplicate-prevention logic  
- ✅ **Modern UI** with TailwindCSS  
- ✅ **Modular codebase** (easy to maintain & extend)  

---

## 📂 Project Structure  

```text
face-attendance/
│── index.html          # Entry point (includes Tailwind + face-api)
│── package.json        # Scripts & dependencies
│── README.md           # Project documentation
│── src/
│   ├── main.js         # App orchestration & UI binding
│   ├── firebase.js     # Firebase initialization & database logic
│   ├── faceService.js  # Face detection & recognition utilities
│   ├── ui.js           # UI helpers (toast, overlays, logs)
```


---

## ⚡️ Getting Started  

### 1️⃣ Clone the Repository  
```bash
git clone https://github.com/PriyanshuGupta04/Face-Recognition-Attendance-System.git
cd Face-Recognition-Attendance-System
```
###2️⃣ Install Dependencies
```bash
npm install
```
###3️⃣ Run Development Server
```bash
npm run dev
```
Vite will start a local dev server → open the shown URL in your browser.
---

## 🔧 Configuration  
- Update your Firebase credentials inside **`src/firebase.js`**.  
- Ensure your browser allows **camera access**.  

---

## 📸 Usage  
1. **Register a face** → Enter a name → click **Register** → stored in Firestore.  
2. **Start attendance** → Click **Start Attendance** → face detected & attendance logged.  
3. **View logs** → Attendance log updates in real-time from Firestore.  

---

## 📊 Tech Stack  
- **Frontend:** Vite, TailwindCSS  
- **AI Models:** face-api.js  
- **Backend/Database:** Firebase Firestore  

---

## 🤝 Contributing  
Contributions, issues, and feature requests are welcome!  

1. Fork the repo  
2. Create your feature branch → `git checkout -b feature-name`  
3. Commit changes → `git commit -m 'Add new feature'`  
4. Push to branch → `git push origin feature-name`  
5. Open a Pull Request 🎉  

---

## 📜 License  
This project is licensed under the **MIT License**.  

---

✨ Made with ❤️ by **Priyanshu Gupta**  


