function isPalindrome(number) {
    const originalStr = String(number);
    const reversedStr = originalStr.split('').reverse().join('');
    
    if (originalStr === reversedStr) {
        return `${number} is a Palindrome!`;
    } else {
        return `${number} is NOT a Palindrome.`;
    }
}

//End of function