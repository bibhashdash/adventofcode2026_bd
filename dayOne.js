const inputElement = document.getElementById("input");
inputElement.addEventListener("change", handleFiles);

function handleFiles() {
    const file = this.files[0];
    const reader = new FileReader();
    reader.onload = () => {
        const dataArray = reader.result.trim().split("\r").map(item => item.trim())
        const uniques = Array.from(new Set(dataArray))

        const finalSorted = uniques
        .reduce((acc, curr) => [...acc, [curr, dataArray.filter(item => item === curr).length]], [])
        .sort((a, b) => a[1] - b[1])
        .map(item => item[0])

        console.log(finalSorted.slice(-3).reduce((acc, curr) => acc*curr, 1))
        console.log(finalSorted.slice(0, 3).reduce((acc, curr) => acc*curr, 1))
    };
    reader.onerror = () => {
        showMessage("Error reading the file. Please try again.", "error");
    };
    reader.readAsText(file);
}