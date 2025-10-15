
const countLetterFrequency = (sentence) =>{
    const frequency = {};
    for(let i = 0; i < sentence.length; i++){
        const char = sentence[i];
        // exclude all special characters and spaces
        if(!/[a-zA-Z]/.test(char)){
            continue;
        }
        
        if(frequency[char]){
            frequency[char]++; 
        }else{
            frequency[char] = 1;
        }
    }
    return frequency;
};

console.log(countLetterFrequency("Hhello everyone!"));