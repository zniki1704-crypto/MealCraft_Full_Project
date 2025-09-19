
let GlobalArrayForUserData = [];

// Make the click handler async to use await
document.querySelector('.js-sub-btn').addEventListener('click', async function () {
    const name = document.querySelector('.js-name-field').value;
    const email = document.querySelector('.js-E-mail-field').value;        
    const rollno = Number(document.querySelector('.js-RollNo-field').value);
    const age = Number(document.querySelector('.js-Age-field').value);
    const weight = Number(document.querySelector('.js-Weight-field').value);
    const phonenumber = document.querySelector('.js-Phone-Number-field').value;
    const cls = document.querySelector('.js-name-field').value;
    const password = document.querySelector('.js-Password-field').value;
    const gender = document.querySelector('.js-Gender-select').value;

    let validAgeWeight = false;

    if(age >= 6 && age <= 8 && weight > 15 && weight < 30) validAgeWeight = true;
    else if(age >= 9 && age <= 11 && weight > 30 && weight < 55) validAgeWeight = true;
    else if(age >= 12 && age <= 14 && weight > 35 && weight < 65) validAgeWeight = true;
    else if(age >= 15 && age <= 17 && weight > 40 && weight < 80) validAgeWeight = true;

    if(!validAgeWeight) {
        alert("No meal plan available for this weight !!");
        return; // stop execution
    }


    // Create user object
    const user = {
        name,
        email,
        password,
        cls,
        weight,
        age,
        phonenumber,
        gender,
        rollno
    };

    localStorage.setItem('user',JSON.stringify(user));

    // POST user data to API
    try {
        await axios.post("https://localhost:7278/api/Student", {
            stuName: name,
            email: email,
            password: password,
            cls: cls,
            weight: weight,
            age: age,
            phoneNumber: phonenumber,
            gender: gender,
            rollno: rollno
        });
        console.log("Student registered successfully!");
    } catch (err) {
        console.log("Error registering student:", err);
    }

    // Store user locally
    GlobalArrayForUserData.push(user);
    localStorage.setItem("user", JSON.stringify(user));

    // Fetch meal plan dynamically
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
            return plans.find(plan => weight >= plan.weightMin && weight <= plan.weightMax);
        } catch (error) {
            console.error(`Error fetching ${category} meal plans:`, error);
            return null;
        }
    }

    const plan = await GetMealPlanForWeight(weight);

    if (!plan) {
        alert("No plan found for your weight.");
        return;
    }

    showsuccessToast();

    const sliderTrack = document.getElementById('slider-track'); 
    sliderTrack.innerHTML = "";

    plan.days.forEach((dayObj) => {
        const dayTitle = dayObj.day;
        const meals = dayObj.meals;

        meals.forEach((meal) => {
            const slide = document.createElement("div");
            slide.className = "w-[1200px] flex-shrink-0 rounded-2xl shadow-2xl bg-gray-800 p-6";
            slide.style.fontFamily = "'Prosto One', sans-serif";
            slide.style.fontWeight = "400";
            slide.style.fontStyle = "normal";
            slide.style.wordSpacing = "8px";

            const mealHTML = `
                <div class="Box-1 w-full h-full bg-gray-900 text-white p-6 rounded-2xl shadow-xl border-2 border-blue-700 zoom-in">
                    <h1 class="text-2xl font-extrabold italic tracking-wide text-blue-400 mb-6 img-hover">
                        ${dayTitle}
                    </h1>
                    <div class="space-y-2 text-sm img-hover">
                        <p><strong>Breakfast:</strong> ${meal.breakfast}</p>
                        <p><strong>School Snacks:</strong> ${meal.schoolSnacks}</p>
                        <p><strong>Lunch:</strong> ${meal.lunch}</p>
                        <p><strong>Snacks:</strong> ${meal.snacks}</p>
                        <p><strong>Dinner:</strong> ${meal.dinner}</p>
                    </div>
                </div>
            `;
            slide.innerHTML = mealHTML;
            sliderTrack.appendChild(slide);
        });
    });
});

// Slider logic
    let currentSlide = 0;
    const totalSlide = 7;

    const slider = document.getElementById('slider-track');
    const nextBTN = document.getElementById('slide-right');
    const prevBTN = document.getElementById('slide-left');

    nextBTN.addEventListener("click" , () => {
        if(currentSlide < totalSlide - 1){
                currentSlide++;
                updateSlider();
        }
    });

    prevBTN.addEventListener("click" , () => {
            if(currentSlide > 0){
                currentSlide--;
                updateSlider();
            }
    });

    
    function updateSlider(){

        const offset = -currentSlide * 100;
        slider.style.transform = `translateX(${offset}%)`;
        slider.style.transition = "transform 0.5s ease-in-out";
    }


    function showsuccessToast(){

          const showToast = document.querySelector(".show-toast");

          showToast.classList.remove('opacity-0','translate-y-1/2');
          showToast.classList.add('opacity-100','translate-y-0');

          setTimeout(() => {
            showToast.classList.remove('opacity-100','translate-y-0');
            showToast.classList.add('opacity-0','translate-y-1/2');
          }, 3000);
    }

 


