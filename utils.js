import {words} from './words.js';
export function getRandomWord(){
    const randomIndex=Math.floor(Math.random()*words.length);
    return words[randomIndex];
}
export function getFarewellText(language){
    const options=[
        `Farewell, ${language}`,
        `Goodbye, ${language}`,
        `See you later, ${language}`,
        `Take care, ${language}`,
        `Until next time, ${language}`,
        `Adieu, ${language}`,
        `Sayonara, ${language}`
    ];

    const randomIndex=Math.floor(Math.random()*options.length)
    return options[randomIndex];
}