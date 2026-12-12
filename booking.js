// Replace this example address before accepting requests.
const inbox = 'tables@kado.example'
const dialog = document.querySelector('dialog')
const form = document.querySelector('form')
const day = form.elements.day
const output = form.querySelector('output')

document.querySelector('#print').onclick = () => window.print()
document.querySelector('#close').onclick = () => dialog.close()
for (const button of document.querySelectorAll('.book')) {
  button.onclick = () => {
    day.min = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/New_York' }).format(new Date())
    dialog.showModal()
  }
}

form.oninput = () => {
  output.textContent = ''
  day.setCustomValidity('')
}
form.onsubmit = (event) => {
  event.preventDefault()
  if (day.valueAsDate.getUTCDay() === 1) {
    day.setCustomValidity('We’re closed Mondays. Please choose another day.')
    day.reportValidity()
    return
  }
  const message =
    'Could I reserve a table for ' +
    form.elements.party.value +
    ' on ' +
    day.value +
    ' at ' +
    form.elements.time.value +
    '?'
  output.textContent = 'No email app? Send this request to ' + inbox + ' — ' + message
  location.href = 'mailto:' + inbox + '?subject=Table%20request&body=' + encodeURIComponent(message)
}
