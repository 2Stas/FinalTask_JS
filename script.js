let ViewBooksButton = document.getElementById("ViewBookShowButton");
let Book_container = document.querySelector(".Books-container");
let AddBookShowButton = document.getElementById("AddBookShowButton");
let AddBookContainer = document.querySelector(".AddBook-container");
let EditBookShowButton = document.getElementById("EditBookShowButton");
let EditBookContainer = document.querySelector(".EditBook-container");
let DeleteBookShowButton = document.getElementById("DeleteShowBookButton");
let DeleteBookContainer = document.querySelector(".DeleteBook-container");
let SearchBookButton = document.querySelector("#SearchBookButton");
let SearchBookInput = document.querySelector("#SearchBookInput");
let SearchBookOptions = document.querySelector("#SearchBookOptions");
let SearchBookSortOptions = document.querySelector("#SearchBookSortOptions");
let addBookButton = document.querySelector("#addBookButton");
let AddBookTitle = document.querySelector("#AddBookTitle");
let AddBookAuthor = document.querySelector("#AddBookAuthor");
let AddBookQuantity = document.querySelector("#AddBookQuantity");
let AddBookPicButton = document.getElementById("AddBookPic");
let AddBookImageInput = document.getElementById("AddBookImageInput");
let selectedBookImage = null;
let EditBookPicButton = document.getElementById("EditBookPic");
let EditBookImageInput = document.getElementById("EditBookImageInput");
let selectedEditBookImage = null;
let EditBookSelect = document.getElementById("EditBookSelect");
let EditBookTitle = document.getElementById("EditBookTitle");
let EditBookAuthor = document.getElementById("EditBookAuthor");
let EditBookQuantity = document.getElementById("EditBookQuantity");
let editBookButton = document.getElementById("editBookButton");
let DeleteBookSelect = document.getElementById("DeleteBookSelect");
let deleteBookButton = document.getElementById("deleteBookButton");

let DeleteBookClicked = false;
let EditBookContainerClicked = false;
let AddBookContainerClicked = false;
let ViewBooksClicked = false;

if (DeleteBookContainer) DeleteBookContainer.style.display = "none";
if (EditBookContainer) EditBookContainer.style.display = "none";
if (AddBookContainer) AddBookContainer.style.display = "none";
if (Book_container) Book_container.style.display = "none";

let books = [
    { title: "To Kill a Mockingbird", author: "Harper Lee", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 5 },
    { title: "1984", author: "George Orwell", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 3 },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 7 },
    { title: "The Catcher in the Rye", author: "J.D. Salinger", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 2 },
    { title: "Pride and Prejudice", author: "Jane Austen", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 6 },
    { title: "The Hobbit", author: "J.R.R. Tolkien", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 4 },
    { title: "Wuthering Heights", author: "Emily Brontë", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 3 },
    { title: "The Lord of the Rings", author: "J.R.R. Tolkien", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 5 },
    { title: "Jane Eyre", author: "Charlotte Brontë", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 4 },
    { title: "Brave New World", author: "Aldous Huxley", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 2 },
    { title: "The Odyssey", author: "Homer", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 8 },
    { title: "Crime and Punishment", author: "Fyodor Dostoevsky", image: "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png", quantity: 1 }
];

if (document.getElementById("BookList")) {
    displayBooks(books);
}

if (ViewBooksButton) {
    ViewBooksButton.addEventListener("click", function() {
        ViewBooksClicked = !ViewBooksClicked;
        if (Book_container) Book_container.style.display = ViewBooksClicked ? "flex" : "none";
        let BooksList = document.getElementById("BookList");
        if (BooksList) BooksList.innerHTML = "";
        if (typeof updateDisplayedBooks === "function") {
            updateDisplayedBooks(false);
        } else {
            displayBooks(books);
        }
    });
}

function displayBooks(books) {
    let BooksList = document.getElementById("BookList");
    if (!BooksList) return;
    books.forEach(book => {
        let listItem = document.createElement("div");
        listItem.innerHTML = `<img src="${book.image}" alt="book cover" class="book-cover"><p class="book-title-author">${book.title}<br>${book.author}</p>`;
        listItem.classList.add("Book-card"); 
        listItem.style.cursor = "pointer";
        listItem.addEventListener("click", function() {
            showQuantityToast(`Книга: "${book.title}" — Доступно примірників: ${book.quantity}`);
        });
        BooksList.appendChild(listItem);
        
    });
}


function sortBooksArray(arr) {
    const key = SearchBookSortOptions ? SearchBookSortOptions.value : "";
    const copy = arr.slice();
    if (!key) return copy;
    if (key === "title") return copy.sort((a, b) => a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
    if (key === "author") return copy.sort((a, b) => a.author.toLowerCase().localeCompare(b.author.toLowerCase()));
    if (key === "quantity") return copy.sort((a, b) => (Number(a.quantity) || 0) - (Number(b.quantity) || 0));
    return copy;
}

function updateDisplayedBooks() {
    let BooksList = document.getElementById("BookList");
    if (!BooksList) return;
    BooksList.innerHTML = "";
    let criterion = SearchBookOptions ? SearchBookOptions.value : "";
    let query = SearchBookInput ? SearchBookInput.value.trim().toLowerCase() : "";
    let listToShow;
    if (query && (criterion === "title" || criterion === "author")) {
        listToShow = books.filter(book => {
            if (criterion === "title") return book.title.toLowerCase().includes(query);
            if (criterion === "author") return book.author.toLowerCase().includes(query);
            return false;
        });
    } else {
        listToShow = books.slice();
    }
    const sorted = sortBooksArray(listToShow);
    displayBooks(sorted);
    if (clearSearchInputAfter && SearchBookInput) SearchBookInput.value = "";
}

if (SearchBookButton) {
    SearchBookButton.addEventListener("click", function() {
        updateDisplayedBooks(true);
    });
}

if (SearchBookSortOptions) {
    SearchBookSortOptions.addEventListener("change", function() {
        updateDisplayedBooks(false);
    });
}


if (AddBookPicButton && AddBookImageInput) {
    AddBookPicButton.addEventListener("click", function() {
        AddBookImageInput.click();
    });

    AddBookImageInput.addEventListener("change", function() {
        const file = this.files[0];
        if (file) {
            selectedBookImage = URL.createObjectURL(file);
        }
    });
}

if (EditBookPicButton && EditBookImageInput) {
    EditBookPicButton.addEventListener("click", function() {
        EditBookImageInput.click();
    });

    EditBookImageInput.addEventListener("change", function() {
        const file = this.files[0];
        if (file) {
            selectedEditBookImage = URL.createObjectURL(file);
        }
    });
}

if (AddBookShowButton) {
    AddBookShowButton.addEventListener("click", function() {
        AddBookContainerClicked = !AddBookContainerClicked;
        if (AddBookContainer) AddBookContainer.style.display = AddBookContainerClicked ? "flex" : "none";
    });
}

if (addBookButton) {
    addBookButton.addEventListener("click", function() {
        let title = AddBookTitle ? AddBookTitle.value.trim() : "";
        let author = AddBookAuthor ? AddBookAuthor.value.trim() : "";
        let quantity = AddBookQuantity ? AddBookQuantity.value.trim() : "";
        
        if (title && author && quantity !== "") {
            if (Number(quantity) < 0) {
                alert("Кількість екземплярів не може бути меншою за 0!");
                return;
            }

            let newBook = {
                title: title,
                author: author,
                quantity: Number(quantity),
                image: selectedBookImage || "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png"
            };
            books.push(newBook);
            
            saveData(); 

            if (AddBookTitle) AddBookTitle.value = "";
            if (AddBookAuthor) AddBookAuthor.value = "";
            if (AddBookQuantity) AddBookQuantity.value = "";
            updateDisplayedBooks(false);
            populateEditBookSelect();
            populateDeleteBookSelect();
            if (typeof populateGiveBookSelects === "function") {
                populateGiveBookSelects();
            }
            alert("Книгу успішно додано!");
        } else {
            alert("Будь ласка, заповніть всі поля для додавання книги.");
        }
    });
}

if (EditBookShowButton) {
    EditBookShowButton.addEventListener("click", function() {
        EditBookContainerClicked = !EditBookContainerClicked;
        if (EditBookContainer) EditBookContainer.style.display = EditBookContainerClicked ? "flex" : "none";
        if (EditBookContainerClicked) {
            populateEditBookSelect();
        }
    });
}


function populateEditBookSelect() {
    if (!EditBookSelect) return;
    EditBookSelect.innerHTML = '<option value="" disabled selected>Оберіть книгу для редагування</option>';
    books.forEach((book, index) => {
        let option = document.createElement("option");
        option.value = index;
        option.textContent = `${book.title} - ${book.author}`;
        EditBookSelect.appendChild(option);
    });
}

if (editBookButton) {
    editBookButton.addEventListener("click", function() {
        let selectedIndex = EditBookSelect ? EditBookSelect.value : "";
        if (selectedIndex !== "") {
            let book = books[selectedIndex];
            let newTitle = EditBookTitle ? EditBookTitle.value.trim() : "";
            let newAuthor = EditBookAuthor ? EditBookAuthor.value.trim() : "";
            let newQuantity = EditBookQuantity ? EditBookQuantity.value.trim() : "";
            
            if (!newTitle && !newAuthor && !newQuantity && !selectedEditBookImage) {
                alert("Будь ласка, заповніть хоча б одне поле для редагування.");
                return;
            }
            
            if (newQuantity !== "" && Number(newQuantity) < 0) {
                alert("Кількість екземплярів не може бути меншою за 0!");
                return;
            }

            if (newTitle) book.title = newTitle;
            if (newAuthor) book.author = newAuthor;
            if (newQuantity !== "") book.quantity = Number(newQuantity);
            if (selectedEditBookImage) book.image = selectedEditBookImage;
            
            if (EditBookTitle) EditBookTitle.value = "";
            if (EditBookAuthor) EditBookAuthor.value = "";
            if (EditBookQuantity) EditBookQuantity.value = "";
            selectedEditBookImage = null;
            
            saveData();

            updateDisplayedBooks(false);
            populateDeleteBookSelect();
            if (typeof populateGiveBookSelects === "function") {
                populateGiveBookSelects();
            }
            alert("Книгу успішно змінено!");
        } else {
            alert("Будь ласка, виберіть книгу для редагування.");
        }
    });
}

if (DeleteBookShowButton) {
    DeleteBookShowButton.addEventListener("click", function() {
        DeleteBookClicked = !DeleteBookClicked;
        if (DeleteBookContainer) DeleteBookContainer.style.display = DeleteBookClicked ? "flex" : "none";
        if (DeleteBookClicked) {
            populateDeleteBookSelect();
        }
    });
}

function populateDeleteBookSelect() {
    if (!DeleteBookSelect) return;
    DeleteBookSelect.innerHTML = '<option value="" disabled selected>Оберіть книгу для видалення</option>';
    books.forEach((book, index) => {
        let option = document.createElement("option");
        option.value = index;
        option.textContent = `${book.title} - ${book.author}`;
        DeleteBookSelect.appendChild(option);
    });
}

if (deleteBookButton) {
    deleteBookButton.addEventListener("click", function() {
        let selectedIndex = DeleteBookSelect ? DeleteBookSelect.value : "";
        if (selectedIndex !== "") {
            if (confirm("Ви впевнені, що хочете видалити цю книгу?")) {
                books.splice(selectedIndex, 1);
                
                saveData();

                populateDeleteBookSelect();
                populateEditBookSelect();
                updateDisplayedBooks(false);
                if (typeof populateGiveBookSelects === "function") {
                    populateGiveBookSelects();
                }
            }
        } else {
            alert("Будь ласка, виберіть книгу для видалення.");
        }
    });
}


/*---------------------------------------------- VISITORS -------------------------------------------*/
let VisitorsContainer = document.querySelector(".visitors-container");
let AddVisitorContainer = document.querySelector(".AddVisitor-container");
let EditVisitorContainer = document.querySelector(".EditVisitor-container");
let ViewUsersButton = document.getElementById("ViewUsersShowButton");
let AddVisitorShowButton = document.getElementById("AddVisitorShowButton");
let EditVisitorShowButton = document.getElementById("EditVisitorShowButton");
let SearchVisitorButton = document.getElementById("SearchVisitorButton");
let SearchVisitorInput = document.getElementById("SearchVisitorInput");
let SearchVisitorOptions = document.getElementById("SearchVisitorOptions");
let AddVisitorName = document.getElementById("AddVisitorName");
let AddVisitorPhone = document.getElementById("AddVisitorPhone");
let AddVisitorButton = document.getElementById("AddVisitorButton");
let EditVisitorOptions = document.getElementById("EditVisitorOptions");
let EditVisitorName = document.getElementById("EditVisitorName");
let EditVisitorPhone = document.getElementById("EditVisitorPhone");
let editVisitorButton = document.getElementById("editVisitorButton");

function validatePhoneNumber(phone) {
    const phoneRegex = /^\d{3}-\d{3}-\d{3}$/;    
    return phoneRegex.test(phone);
}





let ViewUsersClicked = false;
let AddVisitorClicked = false;
let EditVisitorClicked = false;

if (VisitorsContainer) VisitorsContainer.style.display = "none";
if (AddVisitorContainer) AddVisitorContainer.style.display = "none";
if (EditVisitorContainer) EditVisitorContainer.style.display = "none";

let visitors = [
    { id: 1, name: "Іван Іванов", phone: "123-456-7890" },
    { id: 2, name: "Марія Петрова", phone: "987-654-3210" },
    { id: 3, name: "Олександр Сидоров", phone: "555-555-5555" },
    { id: 4, name: "Анна Коваленко", phone: "111-222-3333" },
    { id: 5, name: "Петро Богданов", phone: "444-555-6666" },
    { id: 6, name: "Оксана Морозова", phone: "777-888-9999" },
    { id: 7, name: "Світлана Кравченко", phone: "222-333-4444" },
    { id: 8, name: "Сергій Волков", phone: "666-777-8888" },
    { id: 9, name: "Елена Панова", phone: "333-444-5555" },
    { id: 10, name: "Микола Гузій", phone: "888-999-0000" },
    { id: 11, name: "Валентина Романенко", phone: "999-000-1111" },
    { id: 12, name: "Дмитро Коробов", phone: "111-333-5555" }
];

if (ViewUsersButton) {
    ViewUsersButton.addEventListener("click", function() {
        ViewUsersClicked = !ViewUsersClicked;
        if (VisitorsContainer) VisitorsContainer.style.display = ViewUsersClicked ? "flex" : "none";
        
        let VisitorsList = document.getElementById("VisitorList");
        if (VisitorsList) VisitorsList.innerHTML = "";
        
        if (typeof updateDisplayedVisitors === "function") {
            updateDisplayedVisitors(false);
        } else {
            displayVisitors(visitors);
        }
    });
}

if (AddVisitorShowButton) {
    AddVisitorShowButton.addEventListener("click", function() {
        AddVisitorClicked = !AddVisitorClicked;
        if (AddVisitorContainer) AddVisitorContainer.style.display = AddVisitorClicked ? "flex" : "none";
    });
}

if (EditVisitorShowButton) {
    EditVisitorShowButton.addEventListener("click", function() {
        EditVisitorClicked = !EditVisitorClicked;
        if (EditVisitorContainer) EditVisitorContainer.style.display = EditVisitorClicked ? "flex" : "none";
        if (EditVisitorClicked) {
            populateEditVisitorSelect();
        }
    });
}

if (SearchVisitorButton) {
    SearchVisitorButton.addEventListener("click", function() {
        updateDisplayedVisitors(true);
    });
}

if (SearchVisitorOptions) {
    SearchVisitorOptions.addEventListener("change", function() {
        updateDisplayedVisitors(false);
    });
}

if (AddVisitorButton) {
    AddVisitorButton.addEventListener("click", function() {
        let name = AddVisitorName ? AddVisitorName.value.trim() : "";
        let phone = AddVisitorPhone ? AddVisitorPhone.value.trim() : "";
        
            
        if (name && phone) {
            if (!validatePhoneNumber(phone)) {
                alert("Некоректний формат номера телефону! Будь ласка, використовуйте формат ххх-ххх-ххх.");
                return; 
            }

            let maxId = visitors.reduce((max, v) => v.id > max ? v.id : max, 0);
            visitors.push({ id: maxId + 1, name, phone });
            
            saveData();

            if (AddVisitorName) AddVisitorName.value = "";
            if (AddVisitorPhone) AddVisitorPhone.value = "";
            
            if (ViewUsersClicked) {
                updateDisplayedVisitors(false);
            }
            if (EditVisitorClicked) {
                populateEditVisitorSelect();
            }
            if (typeof populateGiveBookSelects === "function") {
                populateGiveBookSelects();
            }
            alert("Відвідувача успешно додано!");
        } else {
            alert("Будь ласка, заповніть всі поля для додавання відвідувача.");
        }
    });
}

if (editVisitorButton) {
    editVisitorButton.addEventListener("click", function() {
        let selectedIndex = EditVisitorOptions ? EditVisitorOptions.value : "";
        if (selectedIndex !== "") {
            let visitor = visitors[selectedIndex];
            
            let hasActiveCards = cards.some(card => card.visitorName === visitor.name && !card.dateReturned);
            if (hasActiveCards) {
                alert(`Неможливо редагувати відвідувача "${visitor.name}". Спочатку поверніть усі книги.`);
                return;
            }
            
            let newName = EditVisitorName ? EditVisitorName.value.trim() : "";
            let newPhone = EditVisitorPhone ? EditVisitorPhone.value.trim() : "";
            if (!newName && !newPhone) {
                alert("Будь ласка, заповніть хоча б одне поле для редагування.");
                return;
            }

            if (newPhone) {
                if (!validatePhoneNumber(newPhone)) {
                    alert("Некоректний формат нового номера телефону! Будь ласка, використовуйте формат ххх-ххх-ххх.");
                    return;
                }
                visitor.phone = newPhone;
            }

            if (newName) visitor.name = newName;
            
            if (EditVisitorName) EditVisitorName.value = "";
            if (EditVisitorPhone) EditVisitorPhone.value = "";
            
            saveData();
            populateEditVisitorSelect();
            populateGiveBookSelects();
            if (ViewUsersClicked) {
                updateDisplayedVisitors(false);
            }
            alert("Дані відвідувача оновлено!");
        } else {
            alert("Будь ласка, виберіть відвідувача для редагування.");
        }
    });
}

function updateDisplayedVisitors() {
    let VisitorsList = document.getElementById("VisitorList");
    if (!VisitorsList) return;
    VisitorsList.innerHTML = "";
    let criterion = SearchVisitorOptions ? SearchVisitorOptions.value : "";
    let query = SearchVisitorInput ? SearchVisitorInput.value.trim().toLowerCase() : "";
    let listToShow;
    if (query && (criterion === "name" || criterion === "phoneNumber" || criterion === "id")) {
        listToShow = visitors.filter(visitor => {
            if (criterion === "name") return visitor.name.toLowerCase().includes(query);
            if (criterion === "phoneNumber") return visitor.phone.toLowerCase().includes(query);
            if (criterion === "id") return String(visitor.id).includes(query);
            return false;
        });
    } else {
        listToShow = visitors.slice();
    }
    const sorted = sortVisitorsArray(listToShow);
    displayVisitors(sorted);
    if (clearSearchInputAfter && SearchVisitorInput) SearchVisitorInput.value = "";
}

function sortVisitorsArray(arr) {
    const key = SearchVisitorOptions ? SearchVisitorOptions.value : "";
    const copy = arr.slice();
    if (!key) return copy;
    if (key === "name") return copy.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
    if (key === "phoneNumber") return copy.sort((a, b) => a.phone.localeCompare(b.phone));
    if (key === "id") return copy.sort((a, b) => Number(a.id) - Number(b.id));
    return copy;
}

function populateEditVisitorSelect() {
    if (!EditVisitorOptions) return;
    EditVisitorOptions.innerHTML = '<option value="" disabled selected>Оберіть відвідувача для редагування</option>';
    visitors.forEach((visitor, index) => {
        let option = document.createElement("option");
        option.value = index;
        option.textContent = `${visitor.name} - ${visitor.phone}`;
        EditVisitorOptions.appendChild(option);
    });
}

function displayVisitors(visitors) {
    let VisitorsList = document.getElementById("VisitorList");
    if (!VisitorsList) return;
    visitors.forEach(visitor => {
        let listItem = document.createElement("div");
        listItem.innerHTML = `<p class="visitor-id-name-phone"><b>ID:</b> ${visitor.id}<br><b>Ім'я:</b> ${visitor.name}<br><b>Тел:</b> ${visitor.phone}</p>`;
        listItem.classList.add("visitor-card");
        VisitorsList.appendChild(listItem);
    });
}

/*-------------------------------------------------------CARDS------------------------------------------------------*/

let GiveBookVisitorSelect = document.querySelector(".GiveBook-Visitor-Select");
let GiveBookBookSelect = document.querySelector(".GiveBook-Book-Select");
let GiveBookDateField = document.querySelector(".GiveBook-Date-Field");
let GiveBookButton = document.querySelector(".GiveBook-Button");
let ActiveCardsTableBody = document.querySelector(".ActiveCards-TableBody");

let cards = [
    { id: 1, bookTitle: "To Kill a Mockingbird", visitorName: "Іван Іванов", dateGiven: "21/05/26", dateReturned: "" },
    { id: 2, bookTitle: "1984", visitorName: "Марія Петрова", dateGiven: "12/04/26", dateReturned: "15/05/26" },
    { id: 3, bookTitle: "The Great Gatsby", visitorName: "Олександр Сидоров", dateGiven: "17/02/26", dateReturned: "04/04/26" },
    { id: 4, bookTitle: "Pride and Prejudice", visitorName: "Анна Коваленко", dateGiven: "25/05/26", dateReturned: "" },
    { id: 5, bookTitle: "The Hobbit", visitorName: "Петро Богданов", dateGiven: "10/05/26", dateReturned: "20/05/26" },
    { id: 6, bookTitle: "Wuthering Heights", visitorName: "Оксана Морозова", dateGiven: "18/05/26", dateReturned: "" },
    { id: 7, bookTitle: "The Lord of the Rings", visitorName: "Світлана Кравченко", dateGiven: "05/05/26", dateReturned: "22/05/26" },
    { id: 8, bookTitle: "Jane Eyre", visitorName: "Сергій Волков", dateGiven: "20/05/26", dateReturned: "" },
    { id: 9, bookTitle: "Brave New World", visitorName: "Елена Панова", dateGiven: "01/05/26", dateReturned: "16/05/26" },
    { id: 10, bookTitle: "The Odyssey", visitorName: "Микола Гузій", dateGiven: "14/05/26", dateReturned: "" },
    { id: 11, bookTitle: "Crime and Punishment", visitorName: "Валентина Романенко", dateGiven: "08/05/26", dateReturned: "18/05/26" },
    { id: 12, bookTitle: "The Catcher in the Rye", visitorName: "Дмитро Коробов", dateGiven: "23/05/26", dateReturned: "" }
];

function setTodayDate() {
    if (GiveBookDateField) {
        const today = new Date();
        const day = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = String(today.getFullYear()).slice(-2);
        GiveBookDateField.textContent = `${day}/${month}/${year}`;
    }
}

setTodayDate();

function populateGiveBookSelects() {
    if (GiveBookVisitorSelect) {
        GiveBookVisitorSelect.innerHTML = '<option value="" disabled selected>Оберіть відвідувача</option>';
        visitors.forEach(visitor => {
            let option = document.createElement("option");
            option.value = visitor.name;
            option.textContent = visitor.name;
            GiveBookVisitorSelect.appendChild(option);
        });
    }

    if (GiveBookBookSelect) {
        GiveBookBookSelect.innerHTML = '<option value="" disabled selected>Оберіть книгу</option>';
        books.forEach(book => {
            let option = document.createElement("option");
            option.value = book.title;
            option.textContent = book.title;
            GiveBookBookSelect.appendChild(option);
        });
    }
}

function displayCards() {
    if (!ActiveCardsTableBody) return;
    ActiveCardsTableBody.innerHTML = '';
    cards.forEach((card, index) => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${card.id}</td>
            <td>${card.bookTitle}</td>
            <td>${card.visitorName}</td>
            <td>${card.dateGiven}</td>
            <td>${card.dateReturned ? card.dateReturned : '<button class="return-book-btn" data-index="' + index + '">Повернути</button>'}</td>
        `;
        ActiveCardsTableBody.appendChild(row);
    });

    document.querySelectorAll(".return-book-btn").forEach(btn => {
        btn.addEventListener("click", function() {
            let index = this.getAttribute("data-index");
            returnBook(index);
        });
    });
}

displayCards();

function returnBook(index) {
    if (cards[index].dateReturned) {
        alert("Ця книга вже повернена!");
        return;
    }
    
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = String(today.getFullYear()).slice(-2);
    const dateReturned = `${day}/${month}/${year}`;
    
    let returnedBookTitle = cards[index].bookTitle;
    let bookInStock = books.find(b => b.title === returnedBookTitle);
    if (bookInStock) {
        bookInStock.quantity = Number(bookInStock.quantity) + 1;
    }
    
    cards[index].dateReturned = dateReturned;

    saveData();
    
    displayCards();
    if (typeof updateDisplayedBooks === "function") {
        updateDisplayedBooks(false);
    }
    
    alert("Книга успішно повернена!");
}

if (GiveBookButton) {
    GiveBookButton.addEventListener("click", function() {
        let selectedVisitor = GiveBookVisitorSelect ? GiveBookVisitorSelect.value : "";
        let selectedBook = GiveBookBookSelect ? GiveBookBookSelect.value : "";
        
        if (!selectedVisitor || !selectedBook) {
            alert("Будь ласка, виберіть відвідувача та книгу.");
            return;
        }

        let bookInStock = books.find(b => b.title === selectedBook);

        if (!bookInStock || Number(bookInStock.quantity) <= 0) {
            alert(`Неможливо видати книгу "${selectedBook}". Усі екземпляри закінчилися (кількість = 0)!`);
            return;
        }

        bookInStock.quantity = Number(bookInStock.quantity) - 1;

        const today = new Date();
        const day = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = String(today.getFullYear()).slice(-2);
        const dateGiven = `${day}/${month}/${year}`;

        let newCardId = cards.reduce((max, card) => card.id > max ? card.id : max, 0) + 1;
        let newCard = {
            id: newCardId,
            bookTitle: selectedBook,
            visitorName: selectedVisitor,
            dateGiven: dateGiven,
            dateReturned: ""
        };

        cards.push(newCard);

        saveData();

        GiveBookVisitorSelect.value = "";
        GiveBookBookSelect.value = "";
        
        displayCards();
        if (typeof updateDisplayedBooks === "function") {
            updateDisplayedBooks(false);
        }
        
        alert("Книга успішно видана відвідувачу!");
    });
}


/*-------------------------------------------------------STATISTICS------------------------------------------------------*/

function updateStatistics() {
    let booksPopularityMap = {};
    cards.forEach(card => {
        if (booksPopularityMap[card.bookTitle]) {
            booksPopularityMap[card.bookTitle]++;
        } else {
            booksPopularityMap[card.bookTitle] = 1;
        }
    });

    let popularBooksArray = Object.entries(booksPopularityMap).map(([title, count]) => {
        let bookData = books.find(b => b.title === title);
        return {
            title: title,
            author: bookData ? bookData.author : "Невідомо",
            image: bookData ? bookData.image : "img/isolated-black-book-with-blank-cover-perfect-for-design-mockups-educational-themes-and-literary-projects-high-quality-stock-photo-png.png",
            count: count
        };
    }).sort((a, b) => b.count - a.count).slice(0, 5);

    let popularBooksTableBody = document.querySelector(".stats-card:first-child tbody");
    if (popularBooksTableBody) {
        popularBooksTableBody.innerHTML = '';
        if (popularBooksArray.length === 0) {
            popularBooksTableBody.innerHTML = '<tr><td colspan="3">Немає даних</td></tr>';
        } else {
            popularBooksArray.forEach(book => {
                let row = document.createElement("tr");
                row.innerHTML = `
                    <td>${book.title}</td>
                    <td>${book.author}</td>
                    <td class="cover-cell"><img class="cover-icon" src="${book.image}" alt="Book cover"></td>
                `;
                popularBooksTableBody.appendChild(row);
            });
        }
    }

    let visitorActivityMap = {};
    cards.forEach(card => {
        if (!card.dateReturned) {
            if (visitorActivityMap[card.visitorName]) {
                visitorActivityMap[card.visitorName].count++;
            } else {
                let visitorData = visitors.find(v => v.name === card.visitorName);
                visitorActivityMap[card.visitorName] = {
                    name: card.visitorName,
                    phone: visitorData ? visitorData.phone : "Невідомо",
                    count: 1
                };
            }
        }
    });

    let activeUsersArray = Object.values(visitorActivityMap)
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

    let activeUsersTableBody = document.querySelector(".stats-card:last-child tbody");
    if (activeUsersTableBody) {
        activeUsersTableBody.innerHTML = '';
        if (activeUsersArray.length === 0) {
            activeUsersTableBody.innerHTML = '<tr><td colspan="3">Немає активних користувачів</td></tr>';
        } else {
            activeUsersArray.forEach(user => {
                let row = document.createElement("tr");
                row.innerHTML = `
                    <td>${user.name}</td>
                    <td>${user.phone}</td>
                    <td>${user.count}</td>
                `;
                activeUsersTableBody.appendChild(row);
            });
        }
    }
}




function saveData() {
    localStorage.setItem("books", JSON.stringify(books));
    localStorage.setItem("visitors", JSON.stringify(visitors));
    localStorage.setItem("cards", JSON.stringify(cards));
}

function loadData() {
    let savedBooks = JSON.parse(localStorage.getItem("books"));
    let savedVisitors = JSON.parse(localStorage.getItem("visitors"));
    let savedCards = JSON.parse(localStorage.getItem("cards"));
    
    if (savedBooks) books = savedBooks;
    if (savedVisitors) visitors = savedVisitors;
    if (savedCards) cards = savedCards;
}

loadData();
saveData();
populateGiveBookSelects();
displayCards();



updateStatistics();

let originalDisplayCards = displayCards;
displayCards = function() {
    originalDisplayCards.call(this);
    updateStatistics();
};

function showQuantityToast(message) {
    const toast = document.getElementById("book-quantity-toast");
    const toastText = document.getElementById("toast-text");
    
    if (toast && toastText) {
        toastText.textContent = message;
        toast.classList.add("show");
        
        setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }
}