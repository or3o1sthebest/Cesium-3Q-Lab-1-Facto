function calculateRelativeKineticEnergy(){
    let m = Number(document.getElementById("mass-input").value);
    let v = Number(document.getElementById("velocity-input").value);
    const C = 2.9978 * (10**8);
    let result = (m * (C**2)) / Math.sqrt(1 / (1 - ((v**2)/(C**2))));
    document.getElementById("result").innerText = `The Relativistic Kinetic Energy is ${result}`;
}