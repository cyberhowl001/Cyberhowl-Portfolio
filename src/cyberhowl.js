window.onscroll = function() {myFunction()};

var header = document.getElementById("myHeader");
var sticky = header.offsetTop;

function myFunction(){
    if(window.scrollY > sticky ) {
    header.classList.add("sticky"); 
}
else{
    header.classList.remove("sticky");
}
}



window.onscroll = function() {myFunction()};

var header = document.getElementById("myHeader");
var sticky = header.offsetTop;

function myFunction() {
  if (window.pageYOffset > sticky) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}


function openNav() {
    document.getElementById("mySidenav").style.width = "60vh";
  }
  
  function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
  }

//       appering of footer
function fooTer(){
  document.getElementById("footer").style.display = "block";
}setTimeout(fooTer, 3000 );

function myfunc(){
  var x = document.getElementById("question");
  if (x.style.display === "none"  )    {
    x.style.display = "block";    
  }    
  else {
    x.style.display = "none"      
  }                                                                     
}

function myfuncn(){
  var x = document.getElementById("questio");
  if (x.style.display === "none"  )    {
    x.style.display = "block";    
  }    
  else {
    x.style.display = "none"      
  }                                                                     
}
function myfuncnn(){
  var x = document.getElementById("questi");
  if (x.style.display === "none"  )    {
    x.style.display = "block";    
  }    
  else {
    x.style.display = "none"      
  }                                                                     
}
function myfunct(){
  var x = document.getElementById("quest");
  if (x.style.display === "none"  )    {
    x.style.display = "block";    
  }    
  else {
    x.style.display = "none"      
  }                                                                     
}
function myfu(){
  var x = document.getElementById("ques");
  if (x.style.display === "none"  )    {
    x.style.display = "block";    
  }    
  else {
    x.style.display = "none"      
  }                                                                     
}
function myfuc(){
  var x = document.getElementById("que");
  if (x.style.display === "none"  )    {
    x.style.display = "block";    
  }    
  else {
    x.style.display = "none"      
  }                                                                     
}

function whatsapp(){
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;


  var url = "https://wa.me/7036647594?text="
  +"*Name :*"+name+"%0a"
  +"*Email :*"+email+"%0a"
  +"*Message :* "+message;

  window.open(url, "_blank").focus();
}