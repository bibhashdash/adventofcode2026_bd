const inputElement = document.getElementById("input");
inputElement.addEventListener("change", handleFiles);
let dataString;
let dataArray;

const findInstances = (uniques, dataArray) => {
    let allInstances = []
    for (let i = 0; i < uniques.length; i++) {
        const instancesOfValue = dataArray.filter(item => item === uniques[i])
        allInstances.push({
            id: Number(uniques[i]),
            numberOfInstances: instancesOfValue.length
        })
    }
    const newArray = allInstances.sort((a, b) => a.numberOfInstances - b.numberOfInstances);
    const newSorted = allInstances.sort((a, b) => a.numberOfInstances - b.numberOfInstances).map(item => item.id)
    const topThree = newSorted.slice(-3)
    console.log(`The product of the top 3 is: ${topThree[0] * topThree[1] * topThree[2]}`)

    const bottomThree = newSorted.slice(0, 3)
    console.log(`The product of the bottom 3 is: ${bottomThree[0] * bottomThree[1] * bottomThree[2]}`)

}

function handleFiles() {
    const file = this.files[0];
    const reader = new FileReader();
    reader.onload = () => {
        dataString = reader.result.trim();
        dataArray = dataString.split("\r").map(item => item.trim())
        const uniques = Array.from(new Set(dataArray))
        console.log(uniques)
        findInstances(uniques, dataArray)
    };
    reader.onerror = () => {
        showMessage("Error reading the file. Please try again.", "error");
    };
    reader.readAsText(file);
}