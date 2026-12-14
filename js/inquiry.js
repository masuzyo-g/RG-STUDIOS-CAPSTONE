// Questionnaire: shows one question at a time; native validation checks each visible step before advancing.
const form = document.getElementById('contact-form');
if (form && form.querySelector('.inquiry-step')) {
 const steps = [...form.querySelectorAll('fieldset')], prev = document.getElementById('prev'), next = document.getElementById('next');
 let step = 0;
 // Progress display: hides other questions and disables their inputs temporarily so only the current question is validated.
 function show(focus = true) {
  steps.forEach((el,i) => {el.hidden = i !== step; el.disabled = i !== step;});
  document.getElementById('step-count').textContent = `${step+1} / ${steps.length}`;
  document.getElementById('progress').value = step+1;
  prev.disabled = step === 0;
  next.firstChild.textContent = step === steps.length-1 ? 'Submit inquiry ' : 'Continue ';
  if(focus) steps[step].querySelector('legend').focus();
 }
 // Back button: restores the previous question without clearing answers, allowing corrections.
 prev.addEventListener('click', () => {if(step>0){step--;show();}});
 // Submit handler: advances validated steps; on the last step enables every field so native POST includes all answers.
 form.addEventListener('submit', e => {
  if(step < steps.length-1){e.preventDefault();step++;show();return;}
  steps.forEach(el => {el.disabled=false;});
  const invalid = [...form.elements].find(el => el.willValidate && !el.validity.valid);
  if(invalid){e.preventDefault();step=steps.indexOf(invalid.closest('fieldset'));show(false);invalid.reportValidity();}
 });
 show(false);
}
