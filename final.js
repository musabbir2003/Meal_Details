function connect() {
    var searchTerm = document.getElementById("searchBox").value ; 
    var no_of_result= document.getElementById("resultLimit").value ;

    var url  = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;
   

    fetch (url)
    .then (res => res.json() )
    .then (data => display(data));
}

function display (data){
 var oldContent = document.getElementById("displayArea"); 
  oldContent.textContent = " "; 
 for (var i=1 ; i<=no_of_result ; i++) {
    var newDiv = document.createElement("div");
    newDiv.classList.add("innerStyle");
    newDiv.innerHTML = `Meal Title: <b> ${data.meals[i-1].strMeal} </b>
                       <br> <img src="${data.meals[i-1].strMealThumb}"><br>
                       Meal ID: <b> ${data.meals[i-1].idMeal} </b><br>
                       Instructions:  ${data.meals[i-1].strInstructions} <br>

                       `;
    oldContent.appendChild(newDiv);

                      

 }

}

  function showAll() {
    var searchTerm = document.getElementById("searchBox").value ; 
    var url  = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;
   
    fetch (url)
    .then (res => res.json() )
    .then (data => display(data));
}

function display (data){
 var oldContent = document.getElementById("displayArea"); 
  oldContent.textContent = " "; 
 for (var i=1 ; i<=data.meals.length ; i++) {
    var newDiv = document.createElement("div");
    newDiv.classList.add("innerStyle");
    newDiv.innerHTML = `Meal Title: <b> ${data.meals[i-1].strMeal} </b>
                       <br> <img src="${data.meals[i-1].strMealThumb}"><br> 
                       Meal ID: <b> ${data.meals[i-1].idMeal} </b><br>
                       Instructions:  ${data.meals[i-1].strInstructions} <br>`;
    oldContent.appendChild(newDiv);

                      

 }

}