var arr=[
    {
       Team:"CSK",
       Primary_Color:"Yellow",
       Secondary_Color:"Blue",
       Captain:"MS Dhoni",
       Vicecaptain:"Ravindra Jadeja"
    },
    {
        Team:"MI",
        Primary_Color:"Blue",
        Secondary_Color:"gold",
        Captain:"Rohit Sharma",
        Vicecaptain:"Kieron Pollard"
    },
    {
        Team:"RCB",
        Primary_Color:"Red",
        Secondary_Color:"Black" ,
        Captain:"Virat Kohli",
        Vicecaptain:"Faf du Plessis"
    },
    {
        Team:"SRH",
        Primary_Color:"Red",
        Secondary_Color:"White" ,
        Captain:"Kane Williamson",
        Vicecaptain:"Rashid Khan"
    },
    {
        Team:"KKR",
        Primary_Color:"Purple",
        Secondary_Color:"White"  ,  
        Captain:"Eoin Morgan" 
        ,Vicecaptain:"Shivam Mavi"           
    }   ,
    {
        Team:"DC",
        Primary_Color:"Blue",
        Secondary_Color:"Red"  ,
        Captain:"Rishabh Pant"  ,
        Vicecaptain:"Shreyas Iyer"         
    },
    {
        Team:"RR",
        Primary_Color:"Pink",
        Secondary_Color:"Blue" ,
        Captain:"Sanju Samson"   
        ,Vicecaptain:"Jos Buttler"         
    }
]

var h1=document.querySelector("h1");
var btn =document.querySelector("button");
var main=document.querySelector("main");
var cap=document.getElementById("cap");
btn.addEventListener("click",function(){
    var random=arr[Math.floor(Math.random()*arr.length)]
    h1.textContent=random.Team ;
    cap.textContent="Captain:"+random.Captain  ;
    cap.textContent +="\n"+"ViceCaptain:"+random.Vicecaptain;
    cap.style.fontSize="30px";
main.style.backgroundColor=random.Primary_Color;
btn.style.backgroundColor=random.Secondary_Color;
});

