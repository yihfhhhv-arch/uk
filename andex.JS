let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

//get total
function getTotal() {
    if (price.value != '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    } else {
        total.innerHTML = '';
        total.style.background = '#a00d02';
    }
}

//create product
let datapro;
let lastDeletedData; // متغير لحفظ آخر حالة قبل الحذف
if (localStorage.product != null) {
    datapro = JSON.parse(localStorage.product)
} else {
    datapro = [];
}

// clear inputs
function clearData() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

//read and display
function showData() {
    let table = '';
    let index = 0;
    for(let i = 0; i < datapro.length; i++){
        // كرر المنتج حسب العدد المدخل
        for(let j = 0; j < datapro[i].count; j++){
            table += `
              <tr>
                  <td>${index}</td>
                  <td>${datapro[i].title}</td>
                  <td>${datapro[i].price}</td>
                  <td>${datapro[i].taxes}</td>
                  <td>${datapro[i].ads}</td>
                  <td>${datapro[i].discount}</td>
                  <td>${datapro[i].total}</td>
                  <td>${datapro[i].category}</td>
                  <td><button onclick="updateProduct(${i})">update</button></td>
                  <td><button onclick="deleteProduct(${i})">delete</button></td>
                </tr>
            `
            index++;
        }
    }
    document.getElementById('tbody').innerHTML = table;
    toggleDeleteAllButton();
}

// delete product (decrease count by 1)
function deleteProduct(index) {
    if(datapro[index].count > 1) {
        // قلل العدد بـ 1
        datapro[index].count = parseInt(datapro[index].count) - 1;
    } else {
        // إذا كان العدد 1، احذف المنتج بالكامل
        datapro.splice(index, 1);
    }
    localStorage.setItem('product', JSON.stringify(datapro))
    showData()
}

// delete all products
function deleteAllProducts() {
    if(datapro.length > 0) {
        // احفظ البيانات قبل الحذف
        lastDeletedData = JSON.parse(JSON.stringify(datapro));
        datapro = [];
        localStorage.setItem('product', JSON.stringify(datapro));
        showData();
        toggleDeleteAllButton();
        showUndoButton();
    }
}

// toggle delete all button visibility
function toggleDeleteAllButton() {
    let btnDeleteContainer = document.getElementById('deleteAll');
    if(datapro.length > 0) {
        // احسب العدد الكلي للصفوف (مع التكرارات)
        let totalRows = 0;
        for(let i = 0; i < datapro.length; i++){
            totalRows += parseInt(datapro[i].count) || 1;
        }
        btnDeleteContainer.innerHTML = `<button onclick="deleteAllProducts()" class="deleteAllBtn">حذف الكل (${totalRows})</button>`;
    } else {
        btnDeleteContainer.innerHTML = '';
    }
}

// show undo button
function showUndoButton() {
    let btnDeleteContainer = document.getElementById('deleteAll');
    if(lastDeletedData && lastDeletedData.length > 0) {
        btnDeleteContainer.innerHTML += `<button onclick="undoDelete()" class="undoBtn">تراجع عن الحذف</button>`;
    }
}

// undo delete
function undoDelete() {
    if(lastDeletedData && lastDeletedData.length > 0) {
        datapro = JSON.parse(JSON.stringify(lastDeletedData));
        localStorage.setItem('product', JSON.stringify(datapro));
        lastDeletedData = null;
        showData();
        toggleDeleteAllButton();
    }
}

// update product
function updateProduct(index) {
    title.value = datapro[index].title;
    price.value = datapro[index].price;
    taxes.value = datapro[index].taxes;
    ads.value = datapro[index].ads;
    discount.value = datapro[index].discount;
    total.innerHTML = datapro[index].total;
    count.value = datapro[index].count;
    category.value = datapro[index].category;
    
    // Change button text and behavior
    submit.innerHTML = 'Update';
    submit.onclick = function() {
        datapro[index].title = title.value;
        datapro[index].price = price.value;
        datapro[index].taxes = taxes.value;
        datapro[index].ads = ads.value;
        datapro[index].discount = discount.value;
        datapro[index].total = total.innerHTML;
        datapro[index].count = count.value;
        datapro[index].category = category.value;
        
        localStorage.setItem('product', JSON.stringify(datapro))
        clearData()
        showData()
        submit.innerHTML = 'Create';
        submit.onclick = createProduct;
    }
}

// create product function
function createProduct() {
    // التحقق من البيانات الفارغة
    if (title.value == '' || price.value == '' || count.value == '' || category.value == '') {
        alert('  البيانات مينفعش ولله لازم تملا ');
        return;
    }
    
    let newpro = {
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    }
    datapro.push(newpro);
    localStorage.setItem('product', JSON.stringify(datapro))
    clearData()
    showData()
}

submit.onclick = createProduct;

showData()


// search
let searchMood = 'title';
function getSearchMood(id){
    let search = document.getElementById('serch');
    if(id == 'searchTitle'){
        searchMood = 'title';
        search.placeholder = 'ابحث بالعنوان';
    }else{
        searchMood = 'price';
        search.placeholder = 'ابحث بالسعر';
    }
    search.focus();
    search.value = '';
    showData();
}


function searchData(value){
    let table = '';
    let index = 0;
    for(let i = 0; i < datapro.length; i++){
        if(searchMood == 'title'){
            if(datapro[i].title.toLowerCase().includes(value.toLowerCase())){
                // كرر المنتج حسب العدد
                for(let j = 0; j < datapro[i].count; j++){
                    table += `
                      <tr>
                          <td>${index}</td>
                            <td>${datapro[i].title}</td>
                            <td>${datapro[i].price}</td>
                            <td>${datapro[i].taxes}</td>
                            <td>${datapro[i].ads}</td>
                            <td>${datapro[i].discount}</td>
                            <td>${datapro[i].total}</td>
                            <td>${datapro[i].category}</td>
                            <td><button onclick="updateProduct(${i})">update</button></td>
                            <td><button onclick="deleteProduct(${i})">delete</button></td>
                        </tr>
                    `
                    index++;
                }
            }
        }else{
            if(datapro[i].price.toString().includes(value.toString())){
                // كرر المنتج حسب العدد
                for(let j = 0; j < datapro[i].count; j++){
                    table += `
                        <tr>
                            <td>${index}</td>
                            <td>${datapro[i].title}</td>
                            <td>${datapro[i].price}</td>
                            <td>${datapro[i].taxes}</td>
                            <td>${datapro[i].ads}</td>
                            <td>${datapro[i].discount}</td>
                            <td>${datapro[i].total}</td>
                            <td>${datapro[i].category}</td>
                            <td><button onclick="updateProduct(${i})">update</button></td>
                            <td><button onclick="deleteProduct(${i})">delete</button></td>
                        </tr>
                    `
                    index++;
                }
            }
        }
    }
    document.getElementById('tbody').innerHTML = table;
}

// connect search input to search function
document.getElementById('serch').addEventListener('keyup', function() {
    searchData(this.value);
});

// connect search buttons
document.getElementById('searchTitle').onclick = function() {
    getSearchMood('searchTitle');
};

document.getElementById('searchTCategory').onclick = function() {
    getSearchMood('searchTCategory');
};

// Theme Toggle
let isDarkMode = localStorage.getItem('theme') === 'light' ? false : true;
const themeToggle = document.getElementById('themeToggle');

// Apply saved theme on page load
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.textContent = '☀️';
}

// Theme toggle functionality
themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('light-mode');
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = '🌙';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '☀️';
    }
});




