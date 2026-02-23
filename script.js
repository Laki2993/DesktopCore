    let position_list = 0;
    let position_inp = 0;
    let position_imgs = 0;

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
        document.getElementById("Foto").src = "/imgs/Scrum.png";
    }
});




