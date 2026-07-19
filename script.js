function calculate() {
    wei = document.getElementById('Weight').value
    hei = document.getElementById('Height').value
    meter = hei / 100;
    bmi = Math.ceil(wei / (meter * meter));
    mercury = document.getElementById('mercury')
    if (bmi < 0) bmi = 0;
    if (bmi > 100) bmi = 100;
    let height = bmi;
    mercury.style.height = height + "%"
    if (bmi >= 18 && bmi < 25) {
        document.getElementById('boom').innerHTML = `${bmi} kg/m<sup>2</sup>` ;
        document.getElementById('phy').innerHTML = "HEALTHY";
        document.getElementById('mes').innerHTML = "Maintain a balanced diet and regular physical activity to sustain overall health."
        mercury.style.background = "green"
    }
    else if (bmi < 18) {
        document.getElementById('boom').innerHTML = `${bmi} kg/m<sup>2</sup>` ;
        document.getElementById('phy').innerHTML = "UNDER WEIGHT";
        document.getElementById('mes').innerHTML = "Focus on nutrient-dense foods to gain weight gradually. Regular exercise can help build muscle mass."
        mercury.style.background = "yellow"
    }
    else if (bmi >= 25 && bmi < 30) {
        document.getElementById('boom').innerHTML = `${bmi} kg/m<sup>2</sup>` ;
        document.getElementById('phy').innerHTML = "OVER WEIGHT";
        document.getElementById('mes').innerHTML = "Adopt healthy eating habits, increase physical activity, and consider consulting a healthcare professional for guidance."
        mercury.style.background = "orange"
    } else {
        document.getElementById('boom').innerHTML = `${bmi} kg/m<sup>2</sup>` ;
        document.getElementById('phy').innerHTML = "obese";
        document.getElementById('mes').innerHTML = "Focus on gradual weight loss through a combination of diet changes, increased exercise, and professional support."
        mercury.style.background = "red"
    }

}

function reset(){
mercury.style.height = "";
    Weight.value='';
    Height.value='';
    age.value='';
    bmi.value=""
    boom.innerHTML=''
    phy.innerHTML=''
    mes.innerHTML=''
}