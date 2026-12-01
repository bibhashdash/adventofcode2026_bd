const inputElement = document.getElementById("input");
inputElement.addEventListener("change", handleFiles);
let dataString;
let dataArray;

const findInstances = (uniques, dataArray, average) => {
    let allInstances = []
    for (let i=0; i< uniques.length; i++) {
        const instancesOfValue = dataArray.filter(item => item === uniques[i])

        if (instancesOfValue.length > average) {
            allInstances.push({
                id: Number(uniques[i].replace(/\n/g, "")),
                numberOfInstances: instancesOfValue.length
            })
        }
    }
    
    const newSorted = allInstances.sort((a, b) => a.numberOfInstances - b.numberOfInstances)
    const topThree = newSorted.slice(-3)
    console.log(topThree[0].id * topThree[1].id * topThree[2].id)

}

function handleFiles() {
  const file = this.files[0];
  const reader = new FileReader();
  reader.onload = () => {
    dataString = reader.result;

    dataArray = dataString.split("\r")

    const uniques = Array.from(new Set(dataArray))
    const average = dataArray.length / uniques.length
    findInstances(uniques, dataArray, average)
  };
  reader.onerror = () => {
    showMessage("Error reading the file. Please try again.", "error");
  };
  reader.readAsText(file);
}