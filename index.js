
// Alternatively can use .getElementById('id') without #
const themeToggle = document.querySelector('#themeToggle')


themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('darkmode')
  themeToggle.innerText = isDark ? "Switch to Light" : "Switch to Dark"
})


const clicker = document.querySelector('#clicker')
const counterDisplay = document.querySelector('#counterDisplay')
let counter = 0

clicker.addEventListener('click', () => {
  counter++
  counterDisplay.innerText = counter
})