
# 📚 Book List App | Full-Stack JavaScript Project

## 🔷🔹 Description

A JavaScript-powered full-stack web application to manage a **book list** using a **Node.js + Express** backend and **SQL Server** database.

Users can **add, edit, delete, search, and hide books** through a clean and responsive interface.

---

## ⚡ Features

* CRUD operations (Create, Read, Update, Delete)
* Inline editing of book names
* Live search (real-time filtering)
* Hide / Show book list
* Prevent duplicate books
* Smooth scroll to new items
* Clean and responsive UI

---

### 🛠️ Technologies Used

* **Frontend:** HTML, CSS, Vanilla JavaScript
* **Backend:** Node.js, Express
* **Database:** SQL Server
* **Other:** Fetch API, CORS, dotenv

---

### 🔹 Live Demo
Watch the Book list App demonstration on YouTube:
[▶ Watch video on YouTube](https://youtu.be/IyJyWWPsLXE)

---

### 🔹 Project Structure

```
Book-List-Sql/
│
├─ icon/
├─ images/
├─ modules/
├─ routes/
├─ data/
│
├─ index.html
├─ style.css
├─ main.js
│
├─ server.js
├─ BookListScript.sql     # Database script (schema + data)
├─ .env.example           # Environment variables template
├─ .gitignore
├─ package.json
├─ package-lock.json
└─ README.md
```

**Environment variables:** Create your own `.env` file locally using `.env.example` as a template. The `.env` file is not included in the repository for security reasons.

---

### 🔹 Requirements

- Node.js and npm
- Microsoft SQL Server
- SQL Server Management Studio (SSMS) (for database setup)

---

### ⚙️ Setup & Installation

#### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/books-list-sql.git
cd book-list-sql
```

---

#### 2️⃣ Install dependencies

```bash
npm install
```

---

#### 3️⃣ Setup Environment Variables

Create a `.env` file in the root:

```env
DB_USER=your_username
DB_PASSWORD=your_password
DB_SERVER=localhost
DB_NAME=List
PORT=3000
```
---

#### 4️⃣ Setup Database (IMPORTANT)

1. Open the script in SQL Server Management Studio (SSMS) and execute it.

2. Run the provided SQL script:

```
BookListScript.sql
```

3. This script will automatically:

* Create a database
* Create a table
* Insert sample data

**Note for beginners**:
If a database named List already exists, the script will use it. However, if the table dbo.tblBookList already exists, it will be dropped and recreated, and the sample data will be inserted again. Any existing data in that table will be lost.

---

#### 5️⃣ Start the server

```bash
node server.js
```

Server runs on:

```
http://localhost:3000
```

---

#### 6️⃣ Open the frontend

* Open `index.html` using a Live Server extension (recommended)

Make sure the CORS origin in `server.js` matches
the URL used by Live Server.

(e.g. Live Server):

```js
origin: 'http://127.0.0.1:5500'
```

---

### 🔹 Usage

*  Add a book → Type name → Click **ADD**
*  Edit → Click **Edit**, modify text, press **Enter**
*  Delete → Click **Delete**
*  Search → Type in search box
*  Hide → Use checkbox

---

### 🔹 Resources

* https://nodejs.org/
* https://www.microsoft.com/sql-server/

---

### 📸 Screenshot

#### Desktop view

![Main Book List](images/book-list.jpg)
---
![Book Search Results](images/search.jpg)
---
![Adding A Book To The List](images/add-book-arrow-key-background-change.jpg)
---
![Hidden Book List](images/hide-list.jpg)
---
![Hidden Book List](images/no-added-book.jpg)
---
#### Responsive view

![Responsive Mobile - Book List](images/responsive-tablet-book-list.jpg)
---
![Responsive Mobile - Book List](images/responsive-tablet-book-list-search-result.jpg)
---
![Responsive Mobile - Book List](images/responsive-mobile-book-list.jpg)
---
![Responsive Mobile - Book List](images/responsive-mobile-book-list-search-result.jpg)
