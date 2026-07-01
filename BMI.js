let calculateButton = document.getElementById("calculatebmi")
calculateButton.addEventListener("click",calculate)
function calculate(){
    let height = Number(document.getElementById("height").value);
    let weight = Number(document.getElementById("weight").value);
    if(height <= 0 || weight <= 0){
    alert("⚠️ Please enter valid height and weight.");
    return;
}
    let heightInMeters = height/100;
    let bmi =weight/(heightInMeters*heightInMeters) ;
    document.getElementById("bmiresult").textContent ="Your BMI: " + bmi.toFixed(2);
    if(bmi < 18.5){
        document.getElementById("categoryresult").textContent="Category: Underweight" ;
        document.getElementById("categoryresult").style.color="blue";
    }else if(bmi >= 18.5 && bmi < 25){
        document.getElementById("categoryresult").textContent="Category: Normal Weight";
        document.getElementById("categoryresult").style.color="green";    
    }else if(bmi >= 25 && bmi < 30){
        document.getElementById("categoryresult").textContent="Category: Overweight"; 
        document.getElementById("categoryresult").style.color="orange";         
    }else{
        document.getElementById("categoryresult").textContent="Category: Obese";
        document.getElementById("categoryresult").style.color="red";
    }
}
let resetButton = document.getElementById("reset")
resetButton.addEventListener("click",removedetails)
function removedetails(){
    document.getElementById("height").value="";
    document.getElementById("weight").value="";
    document.getElementById("bmiresult").textContent = "Your BMI: ";
    document.getElementById("categoryresult").textContent="Category:";
    document.getElementById("categoryresult").style.color="black";
}

