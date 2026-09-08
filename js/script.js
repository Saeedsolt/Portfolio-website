// el
const navBtn = document.querySelectorAll(".nav-btn");
const HomeBtn = document.querySelector(".Home-btn");
const projectBtn = document.querySelector(".project-btn");
const contcatBtn = document.querySelector(".contact-btn");
const mood = document.querySelector(".mood")







navBtn.forEach((item)=>{
   item.addEventListener("click", ()=>{
    navBtn.forEach((item)=>item.classList.remove("active"))
    item.classList.add("active");

   }) 
})

HomeBtn.addEventListener("click", ()=>{
    document.body.classList.add("fade-out");

    setTimeout(()=>{
        window.location.href = "index.html";
    }, 500)
});
projectBtn.addEventListener("click", ()=>{
    document.body.classList.add("fade-out");
    
        setTimeout(()=>{
        window.location.href = "project.html";
    }, 500)
});
contcatBtn.addEventListener("click", ()=>{
    document.body.classList.add("fade-out");

    setTimeout(()=>{
        window.location.href = "contact.html";
    }, 500)
});


// dark and light mood
mood.addEventListener("click", ()=>{
    document.body.classList.toggle("light-mood");
    
})