// Function to check the browser version using a callback function
let browser = "Chrome";
function checkBrowserVersion(callback) {
  setTimeout(function () {
    callback(browser);
  }, 2000);
}
function displayBrowserVersion(version) {
  console.log("Browser version is", version);
}
checkBrowserVersion(displayBrowserVersion);
