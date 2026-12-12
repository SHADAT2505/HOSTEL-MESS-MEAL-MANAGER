function calculate() {
    let name = document.getElementById("name").value;
    let meal = document.getElementById("meal").value;
    let cost = document.getElementById("cost").value;

    if (name == "" || meal == "" || cost == "") {
        alert("Please fill all boxes!");
        return;
    }
        let mealRate = cost / meal;
        let total = meal * mealRate;

    let result = document.getElementById("result");
        result.style.display = "block";
    result.innerHTML =
        "<b>Name:</b> " + name + "<br>" +
        "<b>Total Meal:</b> " + meal + "<br>" +
        "<b>Total Cost:</b> " + cost + " Taka<br>" +
        "<b>Per Meal:</b> " + mealRate.toFixed(2) + " Taka<br>" +
        "<b>" + name + " will pay:</b> " + total.toFixed(2) + " Taka";
}
function clearAll() {
    document.getElementById("name").value = "";
    document.getElementById("meal").value = "";
    document.getElementById("cost").value = "";
    document.getElementById("result").style.display = "none";
}