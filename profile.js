const result = JSON.parse(localStorage.getItem('user'));

function generateBlock(user){
    let AccHTML = ` 
    <div class="max-w-3xl mx-auto mt-20">
      <div class="rounded-2xl shadow-2xl relative overflow-hidden bg-gray-200">
        
        <!-- Decorative Top Banner -->
        <div class="h-32 bg-[#4163ff] relative">
          <div class="absolute left-1/2 transform -translate-x-1/2 top-16">
            <img src="Pictures/profilepic.png"
                 class="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover z-50">
          </div>
        </div>

        <!-- Profile Content -->
        <div class="pt-20 pb-10 px-10 text-center">
          <h2 id="username" class="text-3xl font-bold text-[#4a322f]">${user.name}</h2>
          <p id="userrole" class="mt-1 text-lg text-[#4a322f]/80">Student</p>

          <!-- Divider -->
          <div class="my-6 border-t-2 border-[#f58a5c]/40 w-2/3 mx-auto"></div>

          <!-- Profile Details -->
          <div id="details" class="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div class="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 class="text-lg font-semibold mb-2 text-[#4a322f]">Contact</h3>
              <p>Email: ${user.email}</p>
              <p>Roll No: ${user.rollno}</p>
            </div>
            <div class="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 class="text-lg font-semibold mb-2 text-[#4a322f]">Details</h3>
              <p>Age: ${user.age}</p>
              <p>Weight: ${user.weight}</p>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="mt-8 flex justify-center gap-6">
            <!-- add buttons if needed -->
          </div>
        </div>
      </div>
    </div>`; 

    document.querySelector('.js-details-container').innerHTML = AccHTML;
}

// ✅ Pass whole object, not rollno
generateBlock(result);


async function GetMealPlanForWeight(weight) {
    let apiUrl = "";
    let category = "";

    // Decide which API to call based on weight
    if (weight >= 14 && weight <= 30) {
        apiUrl = `https://localhost:7278/api/MealPlan/age6to8/${weight}`;
        category = "Age 6-8";
    } else if (weight > 30 && weight <= 40) {
        apiUrl = `https://localhost:7278/api/MealPlan/age9to11/${weight}`;
        category = "Age 9-11";
    } else if (weight > 40 && weight <= 55) {
        apiUrl = `https://localhost:7278/api/MealPlan/age12to14/${weight}`;
        category = "Age 12-14";
    } else if (weight > 55 && weight <= 80) {
        apiUrl = `https://localhost:7278/api/MealPlan/age15to17/${weight}`;
        category = "Age 15-17";
    } else {
        console.error("No meal plan available for this weight!");
        return null;
    }

    try {
        const response = await axios.get(apiUrl);
        const plans = response.data;

        // ✅ Pick correct plan by weight range
        return plans.find(plan => weight >= plan.weightMin && weight <= plan.weightMax);
    } catch (error) {
        console.error(`Error fetching ${category} meal plans:`, error);
        return null;
    }
}

// ✅ Function to render meal plan into cards
function renderMealPlan(plan) {
    const container = document.getElementById("mealPlanContainer");
    container.innerHTML = ""; // clear old data

    if (!plan || !plan.days) {
        container.innerHTML = "<p class='text-red-500'>No meal plan found.</p>";
        return;
    }

    plan.days.forEach(dayPlan => {
        const meals = dayPlan.meals[0]; // assuming 1 meal object per day
        const card = document.createElement("div");
        card.className = "bg-white shadow rounded p-4";

        card.innerHTML = `
          <h2 class="font-bold mb-2">${dayPlan.day}</h2>
          <p><strong>Breakfast:</strong> ${meals.breakfast}</p>
          <p><strong>School Snack:</strong> ${meals.schoolSnacks}</p>
          <p><strong>Lunch:</strong> ${meals.lunch}</p>
          <p><strong>Evening Snack:</strong> ${meals.snacks}</p>
          <p><strong>Dinner:</strong> ${meals.dinner}</p>
        `;

        container.appendChild(card);
    });
}

// ✅ Example: Load meal plan for a logged-in user’s weight
document.addEventListener("DOMContentLoaded", async () => {
    let user = JSON.parse(localStorage.getItem("user"));
    let UserWeight = user.weight;
    const plan = await GetMealPlanForWeight(UserWeight);
    renderMealPlan(plan);
});