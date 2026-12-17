const utils = require("../utils");

(async () => {
    const file_data = await utils.readFile();

    var input = [...file_data];

    part1(input);
    part2(input);
})();

const pattern = [..."roygbv"];

function part1(input) {
    var letterStepMap = createLetterStepMap();

    console.log(letterStepMap);

    let totalSteps = 0;
    let currentLetter = pattern[0];
    
    for (let i = 0; i < input.length; i ++) {
        const stepMap = letterStepMap.get(currentLetter);
        
        totalSteps += stepMap.get(input[i]);
        currentLetter = input[i];
    }

    console.log(totalSteps);
}

function part2(input) {
    var sortMap = new Map();
    sortMap.set("r", 6);
    sortMap.set("o", 1);
    sortMap.set("y", 2);
    sortMap.set("g", 3);
    sortMap.set("b", 4);
    sortMap.set("v", 5);

    input.sort((a, b) => sortMap.get(b) - sortMap.get(a));
    part1(input);
}

function createLetterStepMap() {
    var outerMap = new Map();

    for (let i = 0; i < pattern.length; i ++) {
        var innerMap = new Map();
        innerMap.set(pattern[i], pattern.length);

        for (let j = i+1; j < pattern.length; j ++) {
            innerMap.set(pattern[j], j-i);
        }

        for (let j = i-1; j >= 0; j --) {
            innerMap.set(pattern[j], j + (pattern.length - i));
        }

        outerMap.set(pattern[i], innerMap);
    }
    
    return outerMap;
} 