// Verify if anagram

function isAnagram(wordOne, wordTwo) {
    
    // Words to lowercases
    const normalizedWordOne = wordOne.toLowerCase();
    const normalizedWordTwo = wordTwo.toLowerCase();

    // If equals, they are not anagrams 
    if (normalizedWordOne === normalizedWordTwo) {
        return false;
    }

    // Order words and compare
    const sortedWordOne = normalizedWordOne.split('').sort().join('');
    const sortedWordTwo = normalizedWordTwo.split('').sort().join('');

    return sortedWordOne === sortedWordTwo;
}

// Examples:
console.log(isAnagram("Rose", "Rome")
    ? `✅ Yep, they are anagrams`
    : `❌ No, they are not anagrams`
);
console.log(isAnagram("angel", "angle")
    ? `✅ Yep, they are anagrams`
    : `❌ No, they are not anagrams`
); 
console.log(isAnagram("alter", "alert")
    ? `✅ Yep, they are anagrams`
    : `❌ No, they are not anagrams`
);
console.log(isAnagram("rail safety", "fairy tales")
    ? `✅ Yep, they are anagrams`
    : `❌ No, they are not anagrams`
);