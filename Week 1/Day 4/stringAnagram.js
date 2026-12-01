// Example 1 & 2 Length of the Last Word (Using Split and Trim)

function lastWordLength(str) {
  let str1 = str.trim().split(" ");
  let lastword = str1[str1.length - 1];
  return lastword.length;
}
console.log(lastWordLength("Hello World"));
console.log(lastWordLength(" fly me to the moon "));

// Example Check Whether Two Strings Are Anagrams

function isAnagram(str1, str2) {
    let s1 = str1.replaceAll(" ", "").toLowerCase().split("").sort().join("");
    let s2 = str2.replaceAll(" ", "").toLowerCase().split("").sort().join("");

    if (s1 === s2) {
        return true;
    } else {
        return false;
    }
}

console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));