const button = document.querySelector('#btn');
const par = document.querySelector('#par');

const predictions = ['The time is right to make new friends.',
    'Welcome the change coming into your life.',
    'You can make your own happiness.',
    'To be old and wise, you must first be young and stupid.',
    'Life always gets harder near the summit.',
    'Accept your past without regrets. Handle your present with confidence. Face your future without fear.',
    'Get off to a new start - come out of your shell.',
    'The eyes believe themselves; the ears believe other people.',
    'good things take time.', 'The best way to give credit is to give it away.',
    'Become who you are.', 'There are no shortcuts to any place worth going.',
    'You are admired for your adventuous ways.',
    'You will discover your hidden talents.',
    'A single kind work will keep one warm for years.',
    'You are one of the people who "goes places in life."',
    'Everything will be ok.']

button.addEventListener('click', function(){
    let randomFortunes = predictions[Math.floor(Math.random()*predictions.length)]
    par.textContent = randomFortunes;
})