    let position_list = 0;
    let position_inp = 0;
    let position_imgs = 0;
    let position_count = 0;
    let bool_Notification = false;
    let CountUser = document.getElementById("CountUser");

    function Swipe(){
        setTimeout(function(){
            document.getElementById("MainCastomizeTitle").style.height = "50px";
            document.getElementById("Title").style.fontSize = "32px";
            document.getElementById("Title").style.fontWeight = "lighter";
            document.getElementById("MainCastomizeList").style.right = position_list + "px";
        },2000);
    }

    document.getElementById("BtnCast").addEventListener("click",()=>{
        Swipe();
        document.getElementById("MainConstomize").style.left="330px";
        document.getElementById("MainWelcomeBlock").style.left="990px";
        document.getElementById("BtnCast").style.display="none";
    });

document.querySelectorAll(".swipeRight").forEach(element => {
    element.addEventListener("click", function() {
        if(position_list < 3500) {
            position_list += 620;
            document.getElementById("MainCastomizeList").style.right = position_list + "px";
        }
    });
});

document.querySelectorAll(".swipeLeft").forEach(element => {
    element.addEventListener("click", function() {
        if(position_list !== 0) {
            position_list -= 620;
            document.getElementById("MainCastomizeList").style.right = position_list + "px";
        }
    });
});

document.getElementById("swipeUp").addEventListener("click",()=>{
    if(document.getElementById("Formlist").style.top !== "30px"){
        position_inp+=30;
        position_imgs+=140;
        document.getElementById("Formlist").style.top = position_inp + "px";
        document.getElementById("ImgsView").style.top = position_imgs + "px";
    }
});

document.getElementById("swipeDown").addEventListener("click",()=>{
    if(document.getElementById("Formlist").style.top !== "-30px"){
        position_inp-=30;
        position_imgs-=140;
        document.getElementById("Formlist").style.top = position_inp + "px";
        document.getElementById("ImgsView").style.top = position_imgs + "px";
    }
});

document.getElementById("Zoom").addEventListener("click",()=>{
    document.getElementById("Dialog").style.display = "flex";
    if(position_imgs == 0){
        document.getElementById("Foto").src = "/Module-3/imgs/Scrum.png";
    }
    if(position_imgs == 140){
        document.getElementById("Foto").src = "/Module-3/imgs/Gantt.jpg";
    }
    if(position_imgs == -140){
        document.getElementById("Foto").src = "/Module-3/imgs/ToDo.jpg";
    }
});

document.getElementById("Dialog").addEventListener("click",()=>{
   document.getElementById("Dialog").style.display = "none";
});

document.getElementById("swipeUpCount").addEventListener("click",()=>{
    if(position_count !== 0){
        position_count+=50;
        document.getElementById("FormlistCount").style.top = position_count + "px";
    }
        switch (position_count) {
        case 0:
            CountUser.src = "/Module-3/imgs/OneUser.png";
            break;

        case -50:
            CountUser.src = "/Module-3/imgs/TwoUser.png";
            break;
        
        case -100:
            CountUser.src = "/Module-3/imgs/ThreeUser.png";
            break;        
            
        case -150:
            CountUser.src = "/Module-3/imgs/FourUser.png";
            break;

        case -200:
            CountUser.src = "/Module-3/imgs/FiveUser.png";
            break;

        case -250:
            CountUser.src = "/Module-3/imgs/SixUser.png";
            break;
    
        default:
            break;
    }
});

document.getElementById("swipeDownCount").addEventListener("click",()=>{
    if(position_count !== -250){
        position_count-=50;
        document.getElementById("FormlistCount").style.top = position_count + "px";
    }
    switch (position_count) {
        case 0:
            CountUser.src = "/Module-3/imgs/OneUser.png";
            break;

        case -50:
            CountUser.src = "/Module-3/imgs/TwoUser.png";
            break;
        
        case -100:
            CountUser.src = "/Module-3/imgs/ThreeUser.png";
            break;        
            
        case -150:
            CountUser.src = "/Module-3/imgs/FourUser.png";
            break;

        case -200:
            CountUser.src = "/Module-3/imgs/FiveUser.png";
            break;

        case -250:
            CountUser.src = "/Module-3/imgs/SixUser.png";
            break;
    
        default:
            break;
    }
});


document.getElementById("checkbox").addEventListener("click",()=>{
    if(bool_Notification == false){
        document.getElementById("Kolokol").src = "/Module-3/imgs/KolokolYellow.svg";
        document.getElementById("checkbox").style.backgroundImage = "url(/Module-3/imgs/Galochka.svg)";
        bool_Notification = true;
    }else{
        document.getElementById("Kolokol").src = "/Module-3/imgs/Kolokol.svg";
        document.getElementById("checkbox").style.backgroundImage = "";
        bool_Notification = false;
    }
});