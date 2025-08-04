const inputName = document.querySelector("#input-name")
const inputAge = document.querySelector("#input-age")
const inputEyse = document.querySelector("#input-eyse")

const textElem = document.querySelectorAll(".text")

const nameElem = document.querySelector("#name")
const ageElem = document.querySelector("#age")
const eyseElem = document.querySelector("#eyse")

const submitElem = document.querySelector("#submit")
const resetElem = document.querySelector("#reset")
const reloadElem = document.querySelector("#reload")


submitElem.addEventListener("click", () => {
  const inputValueName = inputName.value.trim()
  const inputValueAge = inputAge.value.trim()
  const inputValueEyse = inputEyse.value.trim()

  nameElem.insertAdjacentHTML("beforeend", `
    <p class="text">نام شما ${inputValueName} است</p>
  `)
  ageElem.insertAdjacentHTML("beforeend", `
    <p class="text">سن شما ${inputValueAge} است</p>
  `)
  eyseElem.insertAdjacentHTML("beforeend", `
    <p class="text">رنگ چشم شما ${inputValueEyse} است</p>
  `)

  inputName.value = "";
  inputAge.value = "";
  inputEyse.value = "";
})

resetElem.addEventListener("click", () => {
  inputName.value = "";
  inputAge.value = "";
  inputEyse.value = "";
})

reloadElem.addEventListener("click", () => {

  window.location.reload()

})
