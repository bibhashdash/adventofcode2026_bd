const button = document.querySelector("#calculate")
const robotProgram = document.querySelector("#robot-program")
const robotInput = document.querySelector("#robot-input")

let text = ""

const pathProtocol = ["r", "o", "y", "g", "b", "v"]
const startWaypoint = "r"

// const testProgram = "vvvvvv"

const calculateDistance = () => {
    testProgram = robotProgram.value
    const programArray = testProgram.split("")
    let currentIndex = 0;
    let totalDistance = 0;
    for (let i = 0; i < testProgram.length; i++) {
        const targetIndex = pathProtocol.indexOf(testProgram[i])
        if (targetIndex > currentIndex) {
            totalDistance+= targetIndex - currentIndex
        } else if (targetIndex <= currentIndex) {
            totalDistance += (pathProtocol.length - currentIndex) + targetIndex
        }
        currentIndex = targetIndex
    }

    console.log(totalDistance)

}

button.addEventListener("click", calculateDistance)

