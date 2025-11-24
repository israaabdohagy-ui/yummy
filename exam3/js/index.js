document.addEventListener("DOMContentLoaded", () => {

  
  // ===============   MAIN CONTENT   ===============


  const content = document.getElementById("content");


  // ========================= LOADING ==========================


  function showLoading() {
    content.innerHTML = `
      <div class="vh-100 d-flex justify-content-center align-items-center">
        <i class="fa-solid fa-spinner fa-spin fa-4x text-light"></i>
      </div>
    `;
  }

  // ================   SIDEBAR ANIMATION  ======================
  
  const menuItems = document.querySelectorAll(".offcanvas-body ul li");

  document.getElementById("offcanvasMenu").addEventListener("shown.bs.offcanvas", () => {
    menuItems.forEach((item, index) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(20px)";
      setTimeout(() => {
        item.style.transition = "0.4s";
        item.style.opacity = "1";
        item.style.transform = "translateY(0)";
      }, index * 120);
    });
  });


  // ====================== MENU CLICK EVENTS ===================
  // ====

  document.getElementById("menu-search").addEventListener("click", showSearch);
  document.getElementById("menu-categories").addEventListener("click", getCategories);
  document.getElementById("menu-area").addEventListener("click", getAreas);
  document.getElementById("menu-ingredients").addEventListener("click", getIngredients);
  document.getElementById("menu-contact").addEventListener("click", showContactForm);

  
  // ========================== HOME ============================
  

  async function loadHomeMeals() {
    showLoading();
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
    const data = await res.json();
    displayMeals(data.meals.slice(0,20), "Home");
  }
  loadHomeMeals();

  // ========================= SEARCH PAGE ======================


  function showSearch() {
    content.innerHTML = `
      <h3 class="text-center mb-4 text-light">Search Meals</h3>
      <div class="row g-3 justify-content-center">
        <div class="col-md-4">
          <input type="text" id="searchName" class="form-control" placeholder="Search by meal name">
        </div>
        <div class="col-md-4">
          <input type="text" id="searchLetter" class="form-control" placeholder="Search by first letter" maxlength="1">
        </div>
      </div>
      <div class="row mt-4" id="mealsRow"></div>
    `;
    bindSearchEvents();
  }

  // bind search inputs
  function bindSearchEvents() {
    const searchName = document.getElementById("searchName");
    const searchLetter = document.getElementById("searchLetter");

    searchName.addEventListener("input", async () => {
      const value = searchName.value.trim();
      if (value) {
        showLoading();
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${value}`);
        const data = await res.json();
        displayMeals(data.meals, "Search");
      } else {
        content.querySelector("#mealsRow").innerHTML = "";
      }
    });

    searchLetter.addEventListener("input", async () => {
      const value = searchLetter.value.trim();
      if (value) {
        showLoading();
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${value}`);
        const data = await res.json();
        displayMeals(data.meals, "Search");
      } else {
        content.querySelector("#mealsRow").innerHTML = "";
      }
    });
  }

  // ========================= CATEGORIES =======================
  

  async function getCategories() {
    showLoading();
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
    const data = await res.json();
    displayCategories(data.categories);
  }

  function displayCategories(categories) {
    let html = `<div class="container py-4"><div class="row g-4">`;
    categories.forEach(cat => {
      html += `
        <div class="col-md-3">
          <div class="category-card" onclick="getCategoryMeals('${cat.strCategory}')">
            <img src="${cat.strCategoryThumb}">
            <div class="category-layer">
              <h4>${cat.strCategory}</h4>
              <p>${cat.strCategoryDescription.substring(0,90)}...</p>
            </div>
          </div>
        </div>`;
    });
    html += `</div></div>`;
    content.innerHTML = html;
  }

  window.getCategoryMeals = async function(category) {
    showLoading();
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    const data = await res.json();
    displayMeals(data.meals, "Category");
  }

  // ============================ AREA ==========================


async function getAreas() {
  showLoading();
  const res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
  const data = await res.json();
  displayAreas(data.meals);
}

function displayAreas(areas) {
  let html = `<div class="container py-4"><div class="row g-4">`;
  areas.forEach(area => {
    html += `
      <div class="col-md-3">
        <div class="area-card text-center p-4 bg-dark text-white"
          onclick="getAreaMeals('${area.strArea}')">
          
          <div class="icon-container">
            <i class="fas fa-home" style="font-size: 24px; color: white;"></i>
          </div>
          <h4>${area.strArea}</h4>
        </div>
      </div>`;
  });
  html += `</div></div>`;
  content.innerHTML = html;
}

window.getAreaMeals = async function(area) {
  showLoading();
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
  const data = await res.json();
  displayMeals(data.meals, "Area");
}

  
// ========================= INGREDIENTS ======================
// 
async function getIngredients() {
  showLoading();
  const res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list");
  const data = await res.json();
  const ingredients = data.meals.slice(0, 20);

  let html = `<div class="container py-4"><div class="row g-4">`;

  ingredients.forEach(ing => {
    html += `
      <div class="col-md-3">
        <div class="ingredient-card text-center p-4 bg-dark text-white"
          onclick="getIngredientMeals('${ing.strIngredient}')">
          
         
          <<i class="fa-solid fa-utensils fa-2x mb-2"></i>

          
          <h5>${ing.strIngredient}</h5>
        </div>
      </div>`;
  });
  
  html += `</div></div>`;
  content.innerHTML = html;
}

window.getIngredientMeals = async function(ingredient) {
  showLoading();
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
  const data = await res.json();
  displayMeals(data.meals, "Ingredient");
}

  
  // ====================== DISPLAY MEALS =======================
  
  function displayMeals(meals, fromSection) {
    if (!meals) {
      content.innerHTML = "<h3 class='text-center text-light'>No Meals Found</h3>";
      return;
    }

    let html = `<div class="container py-4"><div class="row g-4">`;
    meals.slice(0,20).forEach(meal => {
      html += `
        <div class="col-md-3">
          <div class="meal-card" onclick="getMealDetails('${meal.idMeal}', '${fromSection}')">
            <img src="${meal.strMealThumb}">
            <div class="meal-layer">
              <h4>${meal.strMeal}</h4>
            </div>
          </div>
        </div>`;
    });

    html += `</div></div>`;
    content.innerHTML = html;
  }

  
  // ======================== MEAL DETAILS ======================
 
  window.getMealDetails = async function(mealID, fromSection) {
    showLoading();
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`);
    const data = await res.json();
    const meal = data.meals[0];

    let ingredientsList = "";
    for (let i = 1; i <= 20; i++) {
      if (meal[`strIngredient${i}`]) {
        ingredientsList += `<li>${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`;
      }
    }

    content.innerHTML = `
      <div class="container py-4">
        <h2 class="text-center text-light mb-4">${fromSection} Meal Details</h2>

        <div class="row g-4">

          <div class="col-md-5">
            <img src="${meal.strMealThumb}" class="img-fluid rounded">
          </div>

          <div class="col-md-7 text-light">
            <h3>${meal.strMeal}</h3>
            <p><strong>Instructions:</strong> ${meal.strInstructions}</p>
            <p><strong>Area:</strong> ${meal.strArea}</p>
            <p><strong>Category:</strong> ${meal.strCategory}</p>

            <p><strong>Recipes:</strong></p>
            <ul>${ingredientsList}</ul>

            <p><strong>Tags:</strong> ${meal.strTags ? meal.strTags : "No Tags"}</p>

            <p><strong>Source:</strong> <a href="${meal.strSource}" target="_blank">Click Here</a></p>
            <p><strong>YouTube:</strong> <a href="${meal.strYoutube}" target="_blank">Watch Video</a></p>
          </div>

        </div>
      </div>
    `;
  }

 
  // ========================= CONTACT FORM =====================
  

  function showContactForm() {
    content.innerHTML = `
      <div class="container py-4">
        <h3 class="text-center mb-4 text-light">Contact Us</h3>

        <form id="contactForm" class="row g-3 justify-content-center">

          <div class="col-md-4">
            <input type="text" id="name" class="form-control" placeholder="Name">
            <small class="text-danger d-none" id="nameError">Invalid Name</small>
          </div>

          <div class="col-md-4">
            <input type="email" id="email" class="form-control" placeholder="Email">
            <small class="text-danger d-none" id="emailError">Invalid Email</small>
          </div>

          <div class="col-md-4">
            <input type="text" id="phone" class="form-control" placeholder="Phone">
            <small class="text-danger d-none" id="phoneError">Invalid Phone</small>
          </div>

          <div class="col-md-4">
            <input type="password" id="password" class="form-control" placeholder="Password">
            <small class="text-danger d-none" id="passwordError">Invalid Password</small>
          </div>
          

          <div class="col-12 text-center mt-3">
            <button type="submit" id="submitBtn" class="btn btn-primary" disabled>Submit</button>
          </div>

        </form>
      </div>
    `;
    validateForm();
  }

  function validateForm() {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const submitBtn = document.getElementById("submitBtn");

    const regex = {
      name: /^[a-zA-Z ]{3,30}$/,
      email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
      phone: /^[0-9]{10,15}$/,
      password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
    };

    [name, email, phone, password].forEach(input => {
      input.addEventListener("input", () => {
        const valid = regex[input.id].test(input.value);
        document.getElementById(input.id + "Error").classList.toggle("d-none", valid);

        const allValid =
          regex.name.test(name.value) &&
          regex.email.test(email.value) &&
          regex.phone.test(phone.value) &&
          regex.password.test(password.value);

        submitBtn.disabled = !allValid;
      });
    });
  }

});
