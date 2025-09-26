// Bom ==> Browser Object Model
// Window

// var w= window.innerWidth;
// var w= screen.Width;
// var w= screen.availWidth;
// var h= window.innerHeight;
// var h= screen.availHeight;
// var h= screen.Height;

// document.querySelector("#demo").innerHTML= " your width is " +w+ "your height is " +h;


// ---------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------


// scrollY

// window.addEventListener("scroll", function () {
//     var scrollvalue = this.window.scrollY;
//     var navbar = this.document.querySelector(".navbar")
//     if (scrollvalue > 300) {
//         navbar.setAttribute("class", "navbar navbar-expand-lg navbar-dark bg-primary")
//     } else {
//         navbar.setAttribute("class", "navbar navbar-expand-lg navbar-light bg-danger");
//     }
// });

// -----------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------
// -----------------------------------------------------------------------------------------

// Location

// document.querySelector("#demo").innerHTML = window.location.href;
// var x= document.querySelector("#demo").innerHTML = window.location.protocol;
// var x= document.querySelector("#demo").innerHTML = window.location.hostname;
// var x= document.querySelector("#demo").innerHTML = window.location.port;
// var x= document.querySelector("#demo").innerHTML = window.location.pathname;

// function getData() {
//     window.location.href = "https://www.google.com";
// }


// if(x != "http:") {
//     document.body ="";
//     window.close();
// }

// -------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------

// navigator

// document.querySelector("#demo").innerHTML= navigator.appVersion;
// document.querySelector("#demo").innerHTML= navigator.platform;
// document.querySelector("#demo").innerHTML= navigator.appName;
// document.querySelector("#demo").innerHTML= navigator.javaEnabled();
// document.querySelector("#demo").innerHTML= navigator.cookieEnabled;

// --------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------

// setInterval

var mouse = setInterval(myTimer, 1000);

function myTimer() {
    var d = new Date();
    document.querySelector("#demo").innerHTML = d;
}


