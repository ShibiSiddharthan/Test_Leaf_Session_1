// function to check if a string is a palindrome or not

function checkPalindrome(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed = reversed + str[i];
    }

    if (str === reversed) {
        console.log(str + " is a palindrome");
    } else {
        console.log(str + " is not a palindrome");
    }
}

checkPalindrome("madam");
checkPalindrome("hello");
checkPalindrome("level");
checkPalindrome("racecar");